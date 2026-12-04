# v16.0.3 → v16.0.4 · 最優先の変更候補 (83)

[一覧の目次](README.md)

<a id="compare-aa2fd3bf750054e1b7521a60faadc686"></a>

### [`00bd8e14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8e14.md) → [`00bd9098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9098.md) _ZN8firebase4auth8user_idp15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bd90f0",
      "incomplete_value": true,
      "site": "00bd90f0",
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
            "const:fd0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8e6c",
      "incomplete_value": true,
      "site": "00bd8e6c",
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
            "const:d50:8"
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
      "definition_site": "00bd90cc",
      "incomplete_value": true,
      "site": "00bd90d8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:fc8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8e48",
      "incomplete_value": true,
      "site": "00bd8e54",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:d48:8"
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
      "00bd90ac",
      "READ",
      [
        "storage",
        "01127d50",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd90cc",
      "READ",
      [
        "storage",
        "01127d48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd90f0",
      "WRITE",
      [
        "storage",
        "01127d50",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd90ac",
      "READ",
      [
        "storage",
        "01127fd0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd90cc",
      "READ",
      [
        "storage",
        "01127fc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd90f0",
      "WRITE",
      [
        "storage",
        "01127fd0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd8e54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8e14.md#insn-00bd8e54) · [`00bd8e6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8e14.md#insn-00bd8e6c) · [`00bd8e28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8e14.md#insn-00bd8e28)
- 新版 [`00bd90d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9098.md#insn-00bd90d8) · [`00bd90f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9098.md#insn-00bd90f0) · [`00bd90ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9098.md#insn-00bd90ac)

~~~diff
- 00bd8e54 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd8e54 ["INT_ADD", "register:40f0:8", ["const:bd8e54:8", "const:4:8"]]
- 00bd8e54 ["CALLIND", null, ["register:0:8"]]
+ 00bd90d8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd90d8 ["INT_ADD", "register:40f0:8", ["const:bd90d8:8", "const:4:8"]]
+ 00bd90d8 ["CALLIND", null, ["register:0:8"]]
- 00bd8e54 bytes 00013fd6
+ 00bd90d8 bytes 00013fd6
- 00bd8e6c ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bd8e6c ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:d50:8"]]
- 00bd8e6c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bd90f0 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bd90f0 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:fd0:8"]]
+ 00bd90f0 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bd8e6c bytes a0423539
+ 00bd90f0 bytes a0423f39
- 00bd8e28 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:d50:8"]]
- 00bd8e28 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00bd8e28 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00bd90ac ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:fd0:8"]]
+ 00bd90ac ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00bd90ac ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00bd8e28 bytes a8427539
+ 00bd90ac bytes a8427f39
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-15b2f3c544e4bf0d687023e86303e8a0"></a>

### [`00bd8e80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8e80.md) → [`00bd9104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9104.md) _ZN8firebase4auth8user_idp12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00bd9140",
      "incomplete_value": true,
      "site": "00bd9140",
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
            "const:fd0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8ebc",
      "incomplete_value": true,
      "site": "00bd8ebc",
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
            "const:d50:8"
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
      "definition_site": "00bd9160",
      "incomplete_value": true,
      "site": "00bd9160",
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
            "const:fc8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8edc",
      "incomplete_value": true,
      "site": "00bd8edc",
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
            "const:d48:8"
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
      "definition_site": "00bd911c",
      "incomplete_value": true,
      "site": "00bd911c",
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
      "definition_site": "00bd8e98",
      "incomplete_value": true,
      "site": "00bd8e98",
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
      "00bd9118",
      "READ",
      [
        "storage",
        "01127d48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd9124",
      "READ",
      [
        "storage",
        "01127d50",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd9140",
      "WRITE",
      [
        "storage",
        "01127d50",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd9118",
      "READ",
      [
        "storage",
        "01127fc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd9124",
      "READ",
      [
        "storage",
        "01127fd0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd9140",
      "WRITE",
      [
        "storage",
        "01127fd0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd8ebc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8e80.md#insn-00bd8ebc) · [`00bd8ed8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8e80.md#insn-00bd8ed8) · [`00bd8edc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8e80.md#insn-00bd8edc)
- 新版 [`00bd9140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9104.md#insn-00bd9140) · [`00bd915c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9104.md#insn-00bd915c) · [`00bd9160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9104.md#insn-00bd9160)

~~~diff
- 00bd8ebc ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd8ebc ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd8ebc ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:d50:8"]]
- 00bd8ebc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bd9140 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bd9140 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bd9140 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:fd0:8"]]
+ 00bd9140 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd8ebc bytes bf423539
+ 00bd9140 bytes bf423f39
- 00bd8ed8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd8ed8 ["INT_ADD", "register:40f0:8", ["const:bd8ed8:8", "const:4:8"]]
- 00bd8ed8 ["CALLIND", null, ["register:0:8"]]
+ 00bd915c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd915c ["INT_ADD", "register:40f0:8", ["const:bd915c:8", "const:4:8"]]
+ 00bd915c ["CALLIND", null, ["register:0:8"]]
- 00bd8ed8 bytes 00013fd6
+ 00bd915c bytes 00013fd6
- 00bd8edc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d48:8"]]
- 00bd8edc ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bd8edc ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bd9160 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:fc8:8"]]
+ 00bd9160 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bd9160 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bd8edc bytes 9fa606f9
+ 00bd9160 bytes 9fe607f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-10bab289aae454c63537d040271c9b1d"></a>

### [`00bd8ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8ef0.md) → [`00bd9174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9174.md) _ZN8firebase4auth8user_idp14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd91b4",
      "incomplete_value": true,
      "site": "00bd91b4",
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
            "const:fc8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8f30",
      "incomplete_value": true,
      "site": "00bd8f30",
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
            "const:d48:8"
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
      "definition_site": "00bd9190",
      "incomplete_value": true,
      "site": "00bd9190",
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
      "definition_site": "00bd8f0c",
      "incomplete_value": true,
      "site": "00bd8f0c",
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
      "definition_site": "00bd9198",
      "incomplete_value": false,
      "site": "00bd91ac",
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
            "const:8f8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8f14",
      "incomplete_value": false,
      "site": "00bd8f28",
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
            "const:983:8"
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
      "00bd9188",
      "READ",
      [
        "storage",
        "01127d48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd9198",
      "PARAM",
      [
        "storage",
        "002a9983",
        null,
        "string"
      ]
    ],
    [
      "00bd91b4",
      "WRITE",
      [
        "storage",
        "01127d48",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd9188",
      "READ",
      [
        "storage",
        "01127fc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd9198",
      "PARAM",
      [
        "storage",
        "002a98f8",
        null,
        "string"
      ]
    ],
    [
      "00bd91b4",
      "WRITE",
      [
        "storage",
        "01127fc8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd8f28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8ef0.md#insn-00bd8f28) · [`00bd8f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8ef0.md#insn-00bd8f30) · [`00bd8f04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8ef0.md#insn-00bd8f04)
- 新版 [`00bd91ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9174.md#insn-00bd91ac) · [`00bd91b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9174.md#insn-00bd91b4) · [`00bd9188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9174.md#insn-00bd9188)

~~~diff
- 00bd8f28 ["INT_ADD", "register:40f0:8", ["const:bd8f28:8", "const:4:8"]]
- 00bd8f28 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd91ac ["INT_ADD", "register:40f0:8", ["const:bd91ac:8", "const:4:8"]]
+ 00bd91ac ["CALL", null, ["callee:00c5c240:8"]]
- 00bd8f28 bytes 220c0294
+ 00bd91ac bytes 250c0294
- 00bd8f30 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d48:8"]]
- 00bd8f30 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd91b4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:fc8:8"]]
+ 00bd91b4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd8f30 bytes 80a606f9
+ 00bd91b4 bytes 80e607f9
- 00bd8f04 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d48:8"]]
- 00bd8f04 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd9188 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:fc8:8"]]
+ 00bd9188 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd8f04 bytes 81a646f9
+ 00bd9188 bytes 81e647f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-36890220a9126a2e6f25e04d3380ae4b"></a>

### [`00bd8f60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8f60.md) → [`00bd91e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd91e4.md) _ZN8firebase4auth8user_idp11GetMethodIdENS1_6MethodE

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
      "definition_site": "00bd9200",
      "incomplete_value": false,
      "site": "00bd9204",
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
      "definition_site": "00bd8f7c",
      "incomplete_value": false,
      "site": "00bd8f80",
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
      "definition_site": "00bd9210",
      "incomplete_value": true,
      "site": "00bd921c",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bd8f8c",
      "incomplete_value": true,
      "site": "00bd8f98",
      "value": [
        "LOAD",
        "8",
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
      "00bd9200",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bd9210",
      "DATA",
      [
        "storage",
        "01127d58",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd9200",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bd9210",
      "DATA",
      [
        "storage",
        "01127fd8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd8f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8f60.md#insn-00bd8f80) · [`00bd8f7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8f60.md#insn-00bd8f7c) · [`00bd8f88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8f60.md#insn-00bd8f88)
- 新版 [`00bd9204`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd91e4.md#insn-00bd9204) · [`00bd9200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd91e4.md#insn-00bd9200) · [`00bd920c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd91e4.md#insn-00bd920c)

~~~diff
- 00bd8f80 ["INT_ADD", "register:40f0:8", ["const:bd8f80:8", "const:4:8"]]
- 00bd8f80 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd9204 ["INT_ADD", "register:40f0:8", ["const:bd9204:8", "const:4:8"]]
+ 00bd9204 ["CALL", null, ["callee:00c5c330:8"]]
- 00bd8f80 bytes 480c0294
+ 00bd9204 bytes 4b0c0294
- 00bd8f7c ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bd8f7c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd8f7c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd8f7c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd9200 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bd9200 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd9200 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd9200 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd8f7c bytes 008c1191
+ 00bd9200 bytes 00600f91
- 00bd8f88 ["COPY", "tmp:0:8", ["const:d58:8"]]
- 00bd8f88 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd8f88 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd8f88 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd920c ["COPY", "tmp:0:8", ["const:fd8:8"]]
+ 00bd920c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd920c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd920c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd8f88 bytes 08613591
+ 00bd920c bytes 08613f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-08b97ae8eefe52970beb7de4c486f358"></a>

### [`00bd8f9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8f9c.md) → [`00bd9220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9220.md) _ZN8firebase4auth8user_idp13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd9260",
      "incomplete_value": true,
      "site": "00bd9260",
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
            "const:fc8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8fdc",
      "incomplete_value": true,
      "site": "00bd8fdc",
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
            "const:d48:8"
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
      "definition_site": "00bd923c",
      "incomplete_value": true,
      "site": "00bd923c",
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
      "definition_site": "00bd8fb8",
      "incomplete_value": true,
      "site": "00bd8fb8",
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
      "definition_site": "00bd9244",
      "incomplete_value": false,
      "site": "00bd9258",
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
            "const:8f8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8fc0",
      "incomplete_value": false,
      "site": "00bd8fd4",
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
            "const:983:8"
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
      "00bd9234",
      "READ",
      [
        "storage",
        "01127d48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd9244",
      "PARAM",
      [
        "storage",
        "002a9983",
        null,
        "string"
      ]
    ],
    [
      "00bd9260",
      "WRITE",
      [
        "storage",
        "01127d48",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd9234",
      "READ",
      [
        "storage",
        "01127fc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd9244",
      "PARAM",
      [
        "storage",
        "002a98f8",
        null,
        "string"
      ]
    ],
    [
      "00bd9260",
      "WRITE",
      [
        "storage",
        "01127fc8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd8fd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8f9c.md#insn-00bd8fd4) · [`00bd8fdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8f9c.md#insn-00bd8fdc) · [`00bd8fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8f9c.md#insn-00bd8fb0)
- 新版 [`00bd9258`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9220.md#insn-00bd9258) · [`00bd9260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9220.md#insn-00bd9260) · [`00bd9234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9220.md#insn-00bd9234)

~~~diff
- 00bd8fd4 ["INT_ADD", "register:40f0:8", ["const:bd8fd4:8", "const:4:8"]]
- 00bd8fd4 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd9258 ["INT_ADD", "register:40f0:8", ["const:bd9258:8", "const:4:8"]]
+ 00bd9258 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd8fd4 bytes f70b0294
+ 00bd9258 bytes fa0b0294
- 00bd8fdc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d48:8"]]
- 00bd8fdc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd9260 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:fc8:8"]]
+ 00bd9260 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd8fdc bytes 80a606f9
+ 00bd9260 bytes 80e607f9
- 00bd8fb0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d48:8"]]
- 00bd8fb0 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd9234 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:fc8:8"]]
+ 00bd9234 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd8fb0 bytes 81a646f9
+ 00bd9234 bytes 81e647f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a1a81b3dcd538a5f7c4d7805f0b6d5ab"></a>

### [`00bd900c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd900c.md) → [`00bd9290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9290.md) _ZN8firebase4auth8user_idp10GetFieldIdENS1_5FieldE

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
      "definition_site": "00bd92ac",
      "incomplete_value": false,
      "site": "00bd92b0",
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
      "definition_site": "00bd9028",
      "incomplete_value": false,
      "site": "00bd902c",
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
      "definition_site": "00bd92bc",
      "incomplete_value": true,
      "site": "00bd92c8",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bd9038",
      "incomplete_value": true,
      "site": "00bd9044",
      "value": [
        "LOAD",
        "8",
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
      "00bd92ac",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bd92bc",
      "DATA",
      [
        "storage",
        "01127d68",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd92ac",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bd92bc",
      "DATA",
      [
        "storage",
        "01127fe8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd902c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd900c.md#insn-00bd902c) · [`00bd9028`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd900c.md#insn-00bd9028) · [`00bd9034`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd900c.md#insn-00bd9034)
- 新版 [`00bd92b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9290.md#insn-00bd92b0) · [`00bd92ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9290.md#insn-00bd92ac) · [`00bd92b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9290.md#insn-00bd92b8)

~~~diff
- 00bd902c ["INT_ADD", "register:40f0:8", ["const:bd902c:8", "const:4:8"]]
- 00bd902c ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd92b0 ["INT_ADD", "register:40f0:8", ["const:bd92b0:8", "const:4:8"]]
+ 00bd92b0 ["CALL", null, ["callee:00c5c330:8"]]
- 00bd902c bytes 1d0c0294
+ 00bd92b0 bytes 200c0294
- 00bd9028 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bd9028 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd9028 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd9028 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd92ac ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bd92ac ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd92ac ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd92ac ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd9028 bytes 00681891
+ 00bd92ac bytes 003c1691
- 00bd9034 ["COPY", "tmp:0:8", ["const:d68:8"]]
- 00bd9034 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd9034 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd9034 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd92b8 ["COPY", "tmp:0:8", ["const:fe8:8"]]
+ 00bd92b8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd92b8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd92b8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd9034 bytes 08a13591
+ 00bd92b8 bytes 08a13f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-10298631f938272d36b01f4de0083aec"></a>

### [`00bd9048`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd9048.md) → [`00bd92cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd92cc.md) _ZN8firebase4auth8jniphone19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS_4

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
      "definition_site": "00bd92f8",
      "incomplete_value": true,
      "site": "00bd92f8",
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
            "const:ff0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd9074",
      "incomplete_value": true,
      "site": "00bd9074",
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
            "const:d70:8"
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
      "definition_site": "00bd92e0",
      "incomplete_value": true,
      "site": "00bd92e0",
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
      "definition_site": "00bd905c",
      "incomplete_value": true,
      "site": "00bd905c",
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
      "definition_site": "00bd92ec",
      "incomplete_value": false,
      "site": "00bd92f0",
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
            "const:7a7:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd9068",
      "incomplete_value": false,
      "site": "00bd906c",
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
            "const:832:8"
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
      "00bd92dc",
      "READ",
      [
        "storage",
        "01127d70",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd92ec",
      "PARAM",
      [
        "storage",
        "002b2832",
        null,
        "string"
      ]
    ],
    [
      "00bd92f8",
      "WRITE",
      [
        "storage",
        "01127d70",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd92dc",
      "READ",
      [
        "storage",
        "01127ff0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd92ec",
      "PARAM",
      [
        "storage",
        "002b27a7",
        null,
        "string"
      ]
    ],
    [
      "00bd92f8",
      "WRITE",
      [
        "storage",
        "01127ff0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd906c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd9048.md#insn-00bd906c) · [`00bd9074`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd9048.md#insn-00bd9074) · [`00bd9058`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd9048.md#insn-00bd9058)
- 新版 [`00bd92f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd92cc.md#insn-00bd92f0) · [`00bd92f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd92cc.md#insn-00bd92f8) · [`00bd92dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd92cc.md#insn-00bd92dc)

~~~diff
- 00bd906c ["INT_ADD", "register:40f0:8", ["const:bd906c:8", "const:4:8"]]
- 00bd906c ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd92f0 ["INT_ADD", "register:40f0:8", ["const:bd92f0:8", "const:4:8"]]
+ 00bd92f0 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd906c bytes d10b0294
+ 00bd92f0 bytes d40b0294
- 00bd9074 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d70:8"]]
- 00bd9074 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd92f8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ff0:8"]]
+ 00bd92f8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd9074 bytes 60ba06f9
+ 00bd92f8 bytes 60fa07f9
- 00bd9058 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d70:8"]]
- 00bd9058 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd92dc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ff0:8"]]
+ 00bd92dc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd9058 bytes 68ba46f9
+ 00bd92dc bytes 68fa47f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a68dade8dfb3b7b08c5c3613f955e3be"></a>

### [`00bd9088`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd9088.md) → [`00bd930c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd930c.md) _ZN8firebase4auth8jniphone19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00bd9338",
      "incomplete_value": true,
      "site": "00bd9338",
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
            "const:ff0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd90b4",
      "incomplete_value": true,
      "site": "00bd90b4",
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
            "const:d70:8"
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
      "definition_site": "00bd9320",
      "incomplete_value": true,
      "site": "00bd9320",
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
      "definition_site": "00bd909c",
      "incomplete_value": true,
      "site": "00bd909c",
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
      "definition_site": "00bd9328",
      "incomplete_value": false,
      "site": "00bd9330",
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
            "const:7a7:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd90a4",
      "incomplete_value": false,
      "site": "00bd90ac",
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
            "const:832:8"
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
      "00bd931c",
      "READ",
      [
        "storage",
        "01127d70",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd9328",
      "PARAM",
      [
        "storage",
        "002b2832",
        null,
        "string"
      ]
    ],
    [
      "00bd9338",
      "WRITE",
      [
        "storage",
        "01127d70",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd931c",
      "READ",
      [
        "storage",
        "01127ff0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd9328",
      "PARAM",
      [
        "storage",
        "002b27a7",
        null,
        "string"
      ]
    ],
    [
      "00bd9338",
      "WRITE",
      [
        "storage",
        "01127ff0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd90ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd9088.md#insn-00bd90ac) · [`00bd90b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd9088.md#insn-00bd90b4) · [`00bd9098`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd9088.md#insn-00bd9098)
- 新版 [`00bd9330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd930c.md#insn-00bd9330) · [`00bd9338`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd930c.md#insn-00bd9338) · [`00bd931c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd930c.md#insn-00bd931c)

~~~diff
- 00bd90ac ["INT_ADD", "register:40f0:8", ["const:bd90ac:8", "const:4:8"]]
- 00bd90ac ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd9330 ["INT_ADD", "register:40f0:8", ["const:bd9330:8", "const:4:8"]]
+ 00bd9330 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd90ac bytes c10b0294
+ 00bd9330 bytes c40b0294
- 00bd90b4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d70:8"]]
- 00bd90b4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd9338 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ff0:8"]]
+ 00bd9338 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd90b4 bytes 60ba06f9
+ 00bd9338 bytes 60fa07f9
- 00bd9098 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d70:8"]]
- 00bd9098 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd931c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ff0:8"]]
+ 00bd931c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd9098 bytes 68ba46f9
+ 00bd931c bytes 68fa47f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b9b9c0c9c4fd95411df4577eeeaaa330"></a>

### [`00bd90c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd90c8.md) → [`00bd934c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd934c.md) _ZN8firebase4auth8jniphone10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 76.47% / 新版 76.47%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd937c",
      "incomplete_value": true,
      "site": "00bd937c",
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
            "const:ff0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd90f8",
      "incomplete_value": true,
      "site": "00bd90f8",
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
            "const:d70:8"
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
      "definition_site": "00bd9360",
      "incomplete_value": true,
      "site": "00bd9360",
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
      "definition_site": "00bd90dc",
      "incomplete_value": true,
      "site": "00bd90dc",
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
      "definition_site": "00bd936c",
      "incomplete_value": false,
      "site": "00bd9374",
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
            "const:7a7:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd90e8",
      "incomplete_value": false,
      "site": "00bd90f0",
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
            "const:832:8"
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
      "00bd935c",
      "READ",
      [
        "storage",
        "01127d70",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd936c",
      "PARAM",
      [
        "storage",
        "002b2832",
        null,
        "string"
      ]
    ],
    [
      "00bd937c",
      "WRITE",
      [
        "storage",
        "01127d70",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd935c",
      "READ",
      [
        "storage",
        "01127ff0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd936c",
      "PARAM",
      [
        "storage",
        "002b27a7",
        null,
        "string"
      ]
    ],
    [
      "00bd937c",
      "WRITE",
      [
        "storage",
        "01127ff0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd90f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd90c8.md#insn-00bd90f0) · [`00bd90f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd90c8.md#insn-00bd90f8) · [`00bd90d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd90c8.md#insn-00bd90d8)
- 新版 [`00bd9374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd934c.md#insn-00bd9374) · [`00bd937c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd934c.md#insn-00bd937c) · [`00bd935c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd934c.md#insn-00bd935c)

~~~diff
- 00bd90f0 ["INT_ADD", "register:40f0:8", ["const:bd90f0:8", "const:4:8"]]
- 00bd90f0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd9374 ["INT_ADD", "register:40f0:8", ["const:bd9374:8", "const:4:8"]]
+ 00bd9374 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd90f0 bytes b00b0294
+ 00bd9374 bytes b30b0294
- 00bd90f8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d70:8"]]
- 00bd90f8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd937c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ff0:8"]]
+ 00bd937c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd90f8 bytes 60ba06f9
+ 00bd937c bytes 60fa07f9
- 00bd90d8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d70:8"]]
- 00bd90d8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd935c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ff0:8"]]
+ 00bd935c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd90d8 bytes 68ba46f9
+ 00bd935c bytes 68fa47f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6b9ee38be033971d1af9ef159a6825df"></a>

### [`00bd910c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd910c.md) → [`00bd9390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9390.md) _ZN8firebase4auth8jniphone10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd93c0",
      "incomplete_value": true,
      "site": "00bd93c0",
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
            "const:ff0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd913c",
      "incomplete_value": true,
      "site": "00bd913c",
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
            "const:d70:8"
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
      "definition_site": "00bd93a4",
      "incomplete_value": true,
      "site": "00bd93a4",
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
      "definition_site": "00bd9120",
      "incomplete_value": true,
      "site": "00bd9120",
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
        "00bd9120"
      ],
      [
        "FALL_THROUGH",
        "00bd93a4"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd93a4",
      "incomplete_value": true,
      "site": "00bd93c0",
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
      "definition_site": "00bd9120",
      "incomplete_value": true,
      "site": "00bd913c",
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
      "00bd93a0",
      "READ",
      [
        "storage",
        "01127d70",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd93ac",
      "PARAM",
      [
        "storage",
        "002b2832",
        null,
        "string"
      ]
    ],
    [
      "00bd93c0",
      "WRITE",
      [
        "storage",
        "01127d70",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd93a0",
      "READ",
      [
        "storage",
        "01127ff0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd93ac",
      "PARAM",
      [
        "storage",
        "002b27a7",
        null,
        "string"
      ]
    ],
    [
      "00bd93c0",
      "WRITE",
      [
        "storage",
        "01127ff0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd913c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd910c.md#insn-00bd913c) · [`00bd911c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd910c.md#insn-00bd911c) · [`00bd9128`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd910c.md#insn-00bd9128)
- 新版 [`00bd93c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9390.md#insn-00bd93c0) · [`00bd93a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9390.md#insn-00bd93a0) · [`00bd93ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9390.md#insn-00bd93ac)

~~~diff
- 00bd913c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d70:8"]]
- 00bd913c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd93c0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ff0:8"]]
+ 00bd93c0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd913c bytes 60ba06f9
+ 00bd93c0 bytes 60fa07f9
- 00bd911c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d70:8"]]
- 00bd911c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd93a0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ff0:8"]]
+ 00bd93a0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd911c bytes 68ba46f9
+ 00bd93a0 bytes 68fa47f9
- 00bd9128 ["COPY", "tmp:0:8", ["const:832:8"]]
- 00bd9128 ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
- 00bd9128 ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
- 00bd9128 ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
+ 00bd93ac ["COPY", "tmp:0:8", ["const:7a7:8"]]
+ 00bd93ac ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
+ 00bd93ac ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
+ 00bd93ac ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
- 00bd9128 bytes 63c82091
+ 00bd93ac bytes 639c1e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dc20e4b39c98ab859f93d2ba8daeb42f"></a>

### [`00bd915c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd915c.md) → [`00bd93e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd93e0.md) _ZN8firebase4auth8jniphone15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bd9438",
      "incomplete_value": true,
      "site": "00bd9438",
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
            "const:ff8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd91b4",
      "incomplete_value": true,
      "site": "00bd91b4",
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
            "const:d78:8"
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
      "00bd93f4",
      "READ",
      [
        "storage",
        "01127d78",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd9414",
      "READ",
      [
        "storage",
        "01127d70",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd9438",
      "WRITE",
      [
        "storage",
        "01127d78",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd93f4",
      "READ",
      [
        "storage",
        "01127ff8",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd9414",
      "READ",
      [
        "storage",
        "01127ff0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd9438",
      "WRITE",
      [
        "storage",
        "01127ff8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd91b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd915c.md#insn-00bd91b4) · [`00bd9170`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd915c.md#insn-00bd9170) · [`00bd9190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd915c.md#insn-00bd9190)
- 新版 [`00bd9438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd93e0.md#insn-00bd9438) · [`00bd93f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd93e0.md#insn-00bd93f4) · [`00bd9414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd93e0.md#insn-00bd9414)

~~~diff
- 00bd91b4 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bd91b4 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:d78:8"]]
- 00bd91b4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bd9438 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bd9438 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:ff8:8"]]
+ 00bd9438 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bd91b4 bytes a0e23539
+ 00bd9438 bytes a0e23f39
- 00bd9170 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:d78:8"]]
- 00bd9170 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00bd9170 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00bd93f4 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:ff8:8"]]
+ 00bd93f4 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00bd93f4 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00bd9170 bytes a8e27539
+ 00bd93f4 bytes a8e27f39
- 00bd9190 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:d70:8"]]
- 00bd9190 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd9414 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:ff0:8"]]
+ 00bd9414 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd9190 bytes 21b946f9
+ 00bd9414 bytes 21f947f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8cb0ef3eee1b608f9ad68c68277a59f2"></a>

### [`00bd91c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd91c8.md) → [`00bd944c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd944c.md) _ZN8firebase4auth8jniphone12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00bd9488",
      "incomplete_value": true,
      "site": "00bd9488",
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
            "const:ff8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd9204",
      "incomplete_value": true,
      "site": "00bd9204",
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
            "const:d78:8"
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
      "definition_site": "00bd94a8",
      "incomplete_value": true,
      "site": "00bd94a8",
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
            "const:ff0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd9224",
      "incomplete_value": true,
      "site": "00bd9224",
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
            "const:d70:8"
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
      "definition_site": "00bd9464",
      "incomplete_value": true,
      "site": "00bd9464",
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
      "definition_site": "00bd91e0",
      "incomplete_value": true,
      "site": "00bd91e0",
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
      "00bd9460",
      "READ",
      [
        "storage",
        "01127d70",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd946c",
      "READ",
      [
        "storage",
        "01127d78",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd9488",
      "WRITE",
      [
        "storage",
        "01127d78",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd9460",
      "READ",
      [
        "storage",
        "01127ff0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd946c",
      "READ",
      [
        "storage",
        "01127ff8",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd9488",
      "WRITE",
      [
        "storage",
        "01127ff8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd9204`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd91c8.md#insn-00bd9204) · [`00bd9220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd91c8.md#insn-00bd9220) · [`00bd9224`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd91c8.md#insn-00bd9224)
- 新版 [`00bd9488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd944c.md#insn-00bd9488) · [`00bd94a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd944c.md#insn-00bd94a4) · [`00bd94a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd944c.md#insn-00bd94a8)

~~~diff
- 00bd9204 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd9204 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd9204 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:d78:8"]]
- 00bd9204 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bd9488 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bd9488 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bd9488 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:ff8:8"]]
+ 00bd9488 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd9204 bytes bfe23539
+ 00bd9488 bytes bfe23f39
- 00bd9220 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd9220 ["INT_ADD", "register:40f0:8", ["const:bd9220:8", "const:4:8"]]
- 00bd9220 ["CALLIND", null, ["register:0:8"]]
+ 00bd94a4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd94a4 ["INT_ADD", "register:40f0:8", ["const:bd94a4:8", "const:4:8"]]
+ 00bd94a4 ["CALLIND", null, ["register:0:8"]]
- 00bd9220 bytes 00013fd6
+ 00bd94a4 bytes 00013fd6
- 00bd9224 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d70:8"]]
- 00bd9224 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bd9224 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bd94a8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ff0:8"]]
+ 00bd94a8 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bd94a8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bd9224 bytes 9fba06f9
+ 00bd94a8 bytes 9ffa07f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9f17042ecde26544510d2953f5c79e10"></a>

### [`00bd9238`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd9238.md) → [`00bd94bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd94bc.md) _ZN8firebase4auth8jniphone14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd94fc",
      "incomplete_value": true,
      "site": "00bd94fc",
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
            "const:ff0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd9278",
      "incomplete_value": true,
      "site": "00bd9278",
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
            "const:d70:8"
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
      "definition_site": "00bd94d8",
      "incomplete_value": true,
      "site": "00bd94d8",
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
      "definition_site": "00bd9254",
      "incomplete_value": true,
      "site": "00bd9254",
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
      "definition_site": "00bd94e0",
      "incomplete_value": false,
      "site": "00bd94f4",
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
            "const:7a7:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd925c",
      "incomplete_value": false,
      "site": "00bd9270",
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
            "const:832:8"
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
      "00bd94d0",
      "READ",
      [
        "storage",
        "01127d70",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd94e0",
      "PARAM",
      [
        "storage",
        "002b2832",
        null,
        "string"
      ]
    ],
    [
      "00bd94fc",
      "WRITE",
      [
        "storage",
        "01127d70",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd94d0",
      "READ",
      [
        "storage",
        "01127ff0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd94e0",
      "PARAM",
      [
        "storage",
        "002b27a7",
        null,
        "string"
      ]
    ],
    [
      "00bd94fc",
      "WRITE",
      [
        "storage",
        "01127ff0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd9270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd9238.md#insn-00bd9270) · [`00bd9278`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd9238.md#insn-00bd9278) · [`00bd924c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd9238.md#insn-00bd924c)
- 新版 [`00bd94f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd94bc.md#insn-00bd94f4) · [`00bd94fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd94bc.md#insn-00bd94fc) · [`00bd94d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd94bc.md#insn-00bd94d0)

~~~diff
- 00bd9270 ["INT_ADD", "register:40f0:8", ["const:bd9270:8", "const:4:8"]]
- 00bd9270 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd94f4 ["INT_ADD", "register:40f0:8", ["const:bd94f4:8", "const:4:8"]]
+ 00bd94f4 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd9270 bytes 500b0294
+ 00bd94f4 bytes 530b0294
- 00bd9278 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d70:8"]]
- 00bd9278 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd94fc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ff0:8"]]
+ 00bd94fc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd9278 bytes 80ba06f9
+ 00bd94fc bytes 80fa07f9
- 00bd924c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d70:8"]]
- 00bd924c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd94d0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ff0:8"]]
+ 00bd94d0 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd924c bytes 81ba46f9
+ 00bd94d0 bytes 81fa47f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-85e368a78900abafcd1df4361371edc9"></a>

### [`00bd92a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd92a8.md) → [`00bd952c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd952c.md) _ZN8firebase4auth8jniphone11GetMethodIdENS1_6MethodE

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
      "definition_site": "00bd9548",
      "incomplete_value": false,
      "site": "00bd954c",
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
      "definition_site": "00bd92c4",
      "incomplete_value": false,
      "site": "00bd92c8",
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
      "definition_site": "00bd9558",
      "incomplete_value": true,
      "site": "00bd9564",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bd92d4",
      "incomplete_value": true,
      "site": "00bd92e0",
      "value": [
        "LOAD",
        "8",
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
      "00bd9548",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bd9558",
      "DATA",
      [
        "storage",
        "01127d80",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd9548",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bd9558",
      "DATA",
      [
        "storage",
        "01128000",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd92c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd92a8.md#insn-00bd92c8) · [`00bd92c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd92a8.md#insn-00bd92c4) · [`00bd92cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd92a8.md#insn-00bd92cc)
- 新版 [`00bd954c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd952c.md#insn-00bd954c) · [`00bd9548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd952c.md#insn-00bd9548) · [`00bd9550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd952c.md#insn-00bd9550)

~~~diff
- 00bd92c8 ["INT_ADD", "register:40f0:8", ["const:bd92c8:8", "const:4:8"]]
- 00bd92c8 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd954c ["INT_ADD", "register:40f0:8", ["const:bd954c:8", "const:4:8"]]
+ 00bd954c ["CALL", null, ["callee:00c5c330:8"]]
- 00bd92c8 bytes 760b0294
+ 00bd954c bytes 790b0294
- 00bd92c4 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bd92c4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd92c4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd92c4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd9548 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bd9548 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd9548 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd9548 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd92c4 bytes 008c1191
+ 00bd9548 bytes 00600f91
- 00bd92cc ["COPY", "register:4040:8", ["const:1127000:8"]]
+ 00bd9550 ["COPY", "register:4040:8", ["const:1128000:8"]]
- 00bd92cc bytes 682a00d0
+ 00bd9550 bytes 682a00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0d5348519360b6839ac536ce96a129fa"></a>

### [`00bd92e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd92e4.md) → [`00bd9568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9568.md) _ZN8firebase4auth8jniphone13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd95a8",
      "incomplete_value": true,
      "site": "00bd95a8",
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
            "const:ff0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd9324",
      "incomplete_value": true,
      "site": "00bd9324",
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
            "const:d70:8"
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
      "definition_site": "00bd9584",
      "incomplete_value": true,
      "site": "00bd9584",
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
      "definition_site": "00bd9300",
      "incomplete_value": true,
      "site": "00bd9300",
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
      "definition_site": "00bd958c",
      "incomplete_value": false,
      "site": "00bd95a0",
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
            "const:7a7:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd9308",
      "incomplete_value": false,
      "site": "00bd931c",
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
            "const:832:8"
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
      "00bd957c",
      "READ",
      [
        "storage",
        "01127d70",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd958c",
      "PARAM",
      [
        "storage",
        "002b2832",
        null,
        "string"
      ]
    ],
    [
      "00bd95a8",
      "WRITE",
      [
        "storage",
        "01127d70",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd957c",
      "READ",
      [
        "storage",
        "01127ff0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd958c",
      "PARAM",
      [
        "storage",
        "002b27a7",
        null,
        "string"
      ]
    ],
    [
      "00bd95a8",
      "WRITE",
      [
        "storage",
        "01127ff0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd931c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd92e4.md#insn-00bd931c) · [`00bd9324`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd92e4.md#insn-00bd9324) · [`00bd92f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd92e4.md#insn-00bd92f8)
- 新版 [`00bd95a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9568.md#insn-00bd95a0) · [`00bd95a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9568.md#insn-00bd95a8) · [`00bd957c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9568.md#insn-00bd957c)

~~~diff
- 00bd931c ["INT_ADD", "register:40f0:8", ["const:bd931c:8", "const:4:8"]]
- 00bd931c ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd95a0 ["INT_ADD", "register:40f0:8", ["const:bd95a0:8", "const:4:8"]]
+ 00bd95a0 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd931c bytes 250b0294
+ 00bd95a0 bytes 280b0294
- 00bd9324 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d70:8"]]
- 00bd9324 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd95a8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ff0:8"]]
+ 00bd95a8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd9324 bytes 80ba06f9
+ 00bd95a8 bytes 80fa07f9
- 00bd92f8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d70:8"]]
- 00bd92f8 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd957c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ff0:8"]]
+ 00bd957c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd92f8 bytes 81ba46f9
+ 00bd957c bytes 81fa47f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dd5f780ec99fb9b1ce6278a1799aa1e3"></a>

### [`00bd9354`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd9354.md) → [`00bd95d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd95d8.md) _ZN8firebase4auth8jniphone10GetFieldIdENS1_5FieldE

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
      "definition_site": "00bd95f4",
      "incomplete_value": false,
      "site": "00bd95f8",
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
      "definition_site": "00bd9370",
      "incomplete_value": false,
      "site": "00bd9374",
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
      "definition_site": "00bd9604",
      "incomplete_value": true,
      "site": "00bd9610",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bd9380",
      "incomplete_value": true,
      "site": "00bd938c",
      "value": [
        "LOAD",
        "8",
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
      "00bd95f4",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bd9604",
      "DATA",
      [
        "storage",
        "01127d90",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd95f4",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bd9604",
      "DATA",
      [
        "storage",
        "01128010",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd9374`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd9354.md#insn-00bd9374) · [`00bd9370`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd9354.md#insn-00bd9370) · [`00bd9378`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd9354.md#insn-00bd9378)
- 新版 [`00bd95f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd95d8.md#insn-00bd95f8) · [`00bd95f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd95d8.md#insn-00bd95f4) · [`00bd95fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd95d8.md#insn-00bd95fc)

~~~diff
- 00bd9374 ["INT_ADD", "register:40f0:8", ["const:bd9374:8", "const:4:8"]]
- 00bd9374 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd95f8 ["INT_ADD", "register:40f0:8", ["const:bd95f8:8", "const:4:8"]]
+ 00bd95f8 ["CALL", null, ["callee:00c5c330:8"]]
- 00bd9374 bytes 4b0b0294
+ 00bd95f8 bytes 4e0b0294
- 00bd9370 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bd9370 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd9370 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd9370 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd95f4 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bd95f4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd95f4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd95f4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd9370 bytes 00681891
+ 00bd95f4 bytes 003c1691
- 00bd9378 ["COPY", "register:4040:8", ["const:1127000:8"]]
+ 00bd95fc ["COPY", "register:4040:8", ["const:1128000:8"]]
- 00bd9378 bytes 682a00d0
+ 00bd95fc bytes 682a00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cbcd793577821eb4f3423db95f73357d"></a>

### [`00bd9390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd9390.md) → [`00bd9614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9614.md) _ZN8firebase4auth15phonecredential19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_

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
      "definition_site": "00bd9640",
      "incomplete_value": true,
      "site": "00bd9640",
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
            "const:18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd93bc",
      "incomplete_value": true,
      "site": "00bd93bc",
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
            "const:d98:8"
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
      "definition_site": "00bd9628",
      "incomplete_value": true,
      "site": "00bd9628",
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
      "definition_site": "00bd93a4",
      "incomplete_value": true,
      "site": "00bd93a4",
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
      "definition_site": "00bd9634",
      "incomplete_value": false,
      "site": "00bd9638",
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
            "const:cdc:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd93b0",
      "incomplete_value": false,
      "site": "00bd93b4",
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
            "const:dfb:8"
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
      "00bd9624",
      "READ",
      [
        "storage",
        "01127d98",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd9634",
      "PARAM",
      [
        "storage",
        "002b5dfb",
        null,
        "string"
      ]
    ],
    [
      "00bd9640",
      "WRITE",
      [
        "storage",
        "01127d98",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd9624",
      "READ",
      [
        "storage",
        "01128018",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd9634",
      "PARAM",
      [
        "storage",
        "002b5cdc",
        null,
        "string"
      ]
    ],
    [
      "00bd9640",
      "WRITE",
      [
        "storage",
        "01128018",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd93b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd9390.md#insn-00bd93b4) · [`00bd93bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd9390.md#insn-00bd93bc) · [`00bd939c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd9390.md#insn-00bd939c)
- 新版 [`00bd9638`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9614.md#insn-00bd9638) · [`00bd9640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9614.md#insn-00bd9640) · [`00bd9620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9614.md#insn-00bd9620)

~~~diff
- 00bd93b4 ["INT_ADD", "register:40f0:8", ["const:bd93b4:8", "const:4:8"]]
- 00bd93b4 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd9638 ["INT_ADD", "register:40f0:8", ["const:bd9638:8", "const:4:8"]]
+ 00bd9638 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd93b4 bytes ff0a0294
+ 00bd9638 bytes 020b0294
- 00bd93bc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d98:8"]]
- 00bd93bc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd9640 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:18:8"]]
+ 00bd9640 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd93bc bytes 60ce06f9
+ 00bd9640 bytes 600e00f9
- 00bd939c ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bd9620 ["COPY", "register:4098:8", ["const:1128000:8"]]
- 00bd939c bytes 732a00d0
+ 00bd9620 bytes 732a00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9947aa8f3943793a04cffdcec0d7b872"></a>

### [`00bd93d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd93d0.md) → [`00bd9654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9654.md) _ZN8firebase4auth15phonecredential19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_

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
      "definition_site": "00bd9680",
      "incomplete_value": true,
      "site": "00bd9680",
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
            "const:18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd93fc",
      "incomplete_value": true,
      "site": "00bd93fc",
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
            "const:d98:8"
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
      "definition_site": "00bd9668",
      "incomplete_value": true,
      "site": "00bd9668",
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
      "definition_site": "00bd93e4",
      "incomplete_value": true,
      "site": "00bd93e4",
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
      "definition_site": "00bd9670",
      "incomplete_value": false,
      "site": "00bd9678",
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
            "const:cdc:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd93ec",
      "incomplete_value": false,
      "site": "00bd93f4",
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
            "const:dfb:8"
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
      "00bd9664",
      "READ",
      [
        "storage",
        "01127d98",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd9670",
      "PARAM",
      [
        "storage",
        "002b5dfb",
        null,
        "string"
      ]
    ],
    [
      "00bd9680",
      "WRITE",
      [
        "storage",
        "01127d98",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd9664",
      "READ",
      [
        "storage",
        "01128018",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd9670",
      "PARAM",
      [
        "storage",
        "002b5cdc",
        null,
        "string"
      ]
    ],
    [
      "00bd9680",
      "WRITE",
      [
        "storage",
        "01128018",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd93f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd93d0.md#insn-00bd93f4) · [`00bd93fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd93d0.md#insn-00bd93fc) · [`00bd93dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd93d0.md#insn-00bd93dc)
- 新版 [`00bd9678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9654.md#insn-00bd9678) · [`00bd9680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9654.md#insn-00bd9680) · [`00bd9660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9654.md#insn-00bd9660)

~~~diff
- 00bd93f4 ["INT_ADD", "register:40f0:8", ["const:bd93f4:8", "const:4:8"]]
- 00bd93f4 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd9678 ["INT_ADD", "register:40f0:8", ["const:bd9678:8", "const:4:8"]]
+ 00bd9678 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd93f4 bytes ef0a0294
+ 00bd9678 bytes f20a0294
- 00bd93fc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d98:8"]]
- 00bd93fc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd9680 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:18:8"]]
+ 00bd9680 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd93fc bytes 60ce06f9
+ 00bd9680 bytes 600e00f9
- 00bd93dc ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bd9660 ["COPY", "register:4098:8", ["const:1128000:8"]]
- 00bd93dc bytes 732a00d0
+ 00bd9660 bytes 732a00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-688de179b7d696f64d6652179fc39c75"></a>

### [`00bd9410`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd9410.md) → [`00bd9694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9694.md) _ZN8firebase4auth15phonecredential10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bd96c4",
      "incomplete_value": true,
      "site": "00bd96c4",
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
            "const:18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd9440",
      "incomplete_value": true,
      "site": "00bd9440",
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
            "const:d98:8"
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
      "definition_site": "00bd96a8",
      "incomplete_value": true,
      "site": "00bd96a8",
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
      "definition_site": "00bd9424",
      "incomplete_value": true,
      "site": "00bd9424",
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
      "definition_site": "00bd96b4",
      "incomplete_value": false,
      "site": "00bd96bc",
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
            "const:cdc:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd9430",
      "incomplete_value": false,
      "site": "00bd9438",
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
            "const:dfb:8"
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
      "00bd96a4",
      "READ",
      [
        "storage",
        "01127d98",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd96b4",
      "PARAM",
      [
        "storage",
        "002b5dfb",
        null,
        "string"
      ]
    ],
    [
      "00bd96c4",
      "WRITE",
      [
        "storage",
        "01127d98",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd96a4",
      "READ",
      [
        "storage",
        "01128018",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd96b4",
      "PARAM",
      [
        "storage",
        "002b5cdc",
        null,
        "string"
      ]
    ],
    [
      "00bd96c4",
      "WRITE",
      [
        "storage",
        "01128018",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd9438`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd9410.md#insn-00bd9438) · [`00bd9440`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd9410.md#insn-00bd9440) · [`00bd941c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd9410.md#insn-00bd941c)
- 新版 [`00bd96bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9694.md#insn-00bd96bc) · [`00bd96c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9694.md#insn-00bd96c4) · [`00bd96a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9694.md#insn-00bd96a0)

~~~diff
- 00bd9438 ["INT_ADD", "register:40f0:8", ["const:bd9438:8", "const:4:8"]]
- 00bd9438 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd96bc ["INT_ADD", "register:40f0:8", ["const:bd96bc:8", "const:4:8"]]
+ 00bd96bc ["CALL", null, ["callee:00c5c240:8"]]
- 00bd9438 bytes de0a0294
+ 00bd96bc bytes e10a0294
- 00bd9440 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d98:8"]]
- 00bd9440 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd96c4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:18:8"]]
+ 00bd96c4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd9440 bytes 60ce06f9
+ 00bd96c4 bytes 600e00f9
- 00bd941c ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bd96a0 ["COPY", "register:4098:8", ["const:1128000:8"]]
- 00bd941c bytes 732a00d0
+ 00bd96a0 bytes 732a00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a8779f4957b0994b3b8d2cd8e07230ac"></a>

### [`00bd9454`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd9454.md) → [`00bd96d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd96d8.md) _ZN8firebase4auth15phonecredential10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd9708",
      "incomplete_value": true,
      "site": "00bd9708",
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
            "const:18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd9484",
      "incomplete_value": true,
      "site": "00bd9484",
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
            "const:d98:8"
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
      "definition_site": "00bd96ec",
      "incomplete_value": true,
      "site": "00bd96ec",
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
      "definition_site": "00bd9468",
      "incomplete_value": true,
      "site": "00bd9468",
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
      "definition_site": "00bd96f4",
      "incomplete_value": false,
      "site": "00bd9700",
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
            "const:cdc:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd9470",
      "incomplete_value": false,
      "site": "00bd947c",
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
            "const:dfb:8"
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
      "00bd96e8",
      "READ",
      [
        "storage",
        "01127d98",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd96f4",
      "PARAM",
      [
        "storage",
        "002b5dfb",
        null,
        "string"
      ]
    ],
    [
      "00bd9708",
      "WRITE",
      [
        "storage",
        "01127d98",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd96e8",
      "READ",
      [
        "storage",
        "01128018",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd96f4",
      "PARAM",
      [
        "storage",
        "002b5cdc",
        null,
        "string"
      ]
    ],
    [
      "00bd9708",
      "WRITE",
      [
        "storage",
        "01128018",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd947c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd9454.md#insn-00bd947c) · [`00bd9484`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd9454.md#insn-00bd9484) · [`00bd9460`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd9454.md#insn-00bd9460)
- 新版 [`00bd9700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd96d8.md#insn-00bd9700) · [`00bd9708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd96d8.md#insn-00bd9708) · [`00bd96e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd96d8.md#insn-00bd96e4)

~~~diff
- 00bd947c ["INT_ADD", "register:40f0:8", ["const:bd947c:8", "const:4:8"]]
- 00bd947c ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd9700 ["INT_ADD", "register:40f0:8", ["const:bd9700:8", "const:4:8"]]
+ 00bd9700 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd947c bytes cd0a0294
+ 00bd9700 bytes d00a0294
- 00bd9484 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d98:8"]]
- 00bd9484 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd9708 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:18:8"]]
+ 00bd9708 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd9484 bytes 60ce06f9
+ 00bd9708 bytes 600e00f9
- 00bd9460 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bd96e4 ["COPY", "register:4098:8", ["const:1128000:8"]]
- 00bd9460 bytes 732a00d0
+ 00bd96e4 bytes 732a00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-87aefb5ca4ecc8a260ccc9e6ead7d2a3"></a>

### [`00bd94a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd94a4.md) → [`00bd9728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9728.md) _ZN8firebase4auth15phonecredential15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bd9780",
      "incomplete_value": true,
      "site": "00bd9780",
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
            "const:20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd94fc",
      "incomplete_value": true,
      "site": "00bd94fc",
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
            "const:da0:8"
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
      "definition_site": "00bd975c",
      "incomplete_value": true,
      "site": "00bd9768",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1128000:8"
              ],
              [
                "leaf",
                "const:18:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd94d8",
      "incomplete_value": true,
      "site": "00bd94e4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:d98:8"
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
      "00bd973c",
      "READ",
      [
        "storage",
        "01127da0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd975c",
      "READ",
      [
        "storage",
        "01127d98",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd9780",
      "WRITE",
      [
        "storage",
        "01127da0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd973c",
      "READ",
      [
        "storage",
        "01128020",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd975c",
      "READ",
      [
        "storage",
        "01128018",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd9780",
      "WRITE",
      [
        "storage",
        "01128020",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd94e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd94a4.md#insn-00bd94e4) · [`00bd94fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd94a4.md#insn-00bd94fc) · [`00bd94b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd94a4.md#insn-00bd94b4)
- 新版 [`00bd9768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9728.md#insn-00bd9768) · [`00bd9780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9728.md#insn-00bd9780) · [`00bd9738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9728.md#insn-00bd9738)

~~~diff
- 00bd94e4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd94e4 ["INT_ADD", "register:40f0:8", ["const:bd94e4:8", "const:4:8"]]
- 00bd94e4 ["CALLIND", null, ["register:0:8"]]
+ 00bd9768 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd9768 ["INT_ADD", "register:40f0:8", ["const:bd9768:8", "const:4:8"]]
+ 00bd9768 ["CALLIND", null, ["register:0:8"]]
- 00bd94e4 bytes 00013fd6
+ 00bd9768 bytes 00013fd6
- 00bd94fc ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bd94fc ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:da0:8"]]
- 00bd94fc ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bd9780 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bd9780 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:20:8"]]
+ 00bd9780 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bd94fc bytes a0823639
+ 00bd9780 bytes a0820039
- 00bd94b4 ["COPY", "register:40a8:8", ["const:1127000:8"]]
+ 00bd9738 ["COPY", "register:40a8:8", ["const:1128000:8"]]
- 00bd94b4 bytes 752a00d0
+ 00bd9738 bytes 752a00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-79cd41331044bbfb61361edd1ccf70d6"></a>

### [`00bd9510`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd9510.md) → [`00bd9794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9794.md) _ZN8firebase4auth15phonecredential12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00bd97d0",
      "incomplete_value": true,
      "site": "00bd97d0",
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
            "const:20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd954c",
      "incomplete_value": true,
      "site": "00bd954c",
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
            "const:da0:8"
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
      "definition_site": "00bd97f0",
      "incomplete_value": true,
      "site": "00bd97f0",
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
            "const:18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd956c",
      "incomplete_value": true,
      "site": "00bd956c",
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
            "const:d98:8"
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
      "definition_site": "00bd97ac",
      "incomplete_value": true,
      "site": "00bd97ac",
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
      "definition_site": "00bd9528",
      "incomplete_value": true,
      "site": "00bd9528",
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
      "00bd97a8",
      "READ",
      [
        "storage",
        "01127d98",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd97b4",
      "READ",
      [
        "storage",
        "01127da0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd97d0",
      "WRITE",
      [
        "storage",
        "01127da0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd97a8",
      "READ",
      [
        "storage",
        "01128018",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd97b4",
      "READ",
      [
        "storage",
        "01128020",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd97d0",
      "WRITE",
      [
        "storage",
        "01128020",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd954c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd9510.md#insn-00bd954c) · [`00bd9568`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd9510.md#insn-00bd9568) · [`00bd956c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd9510.md#insn-00bd956c)
- 新版 [`00bd97d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9794.md#insn-00bd97d0) · [`00bd97ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9794.md#insn-00bd97ec) · [`00bd97f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9794.md#insn-00bd97f0)

~~~diff
- 00bd954c ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd954c ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd954c ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:da0:8"]]
- 00bd954c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bd97d0 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bd97d0 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bd97d0 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:20:8"]]
+ 00bd97d0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd954c bytes bf823639
+ 00bd97d0 bytes bf820039
- 00bd9568 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd9568 ["INT_ADD", "register:40f0:8", ["const:bd9568:8", "const:4:8"]]
- 00bd9568 ["CALLIND", null, ["register:0:8"]]
+ 00bd97ec ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd97ec ["INT_ADD", "register:40f0:8", ["const:bd97ec:8", "const:4:8"]]
+ 00bd97ec ["CALLIND", null, ["register:0:8"]]
- 00bd9568 bytes 00013fd6
+ 00bd97ec bytes 00013fd6
- 00bd956c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d98:8"]]
- 00bd956c ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bd956c ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bd97f0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:18:8"]]
+ 00bd97f0 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bd97f0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bd956c bytes 9fce06f9
+ 00bd97f0 bytes 9f0e00f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5e7e475a367290b3789319c7ca12f252"></a>

### [`00bd9580`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd9580.md) → [`00bd9804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9804.md) _ZN8firebase4auth15phonecredential14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd9844",
      "incomplete_value": true,
      "site": "00bd9844",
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
            "const:18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd95c0",
      "incomplete_value": true,
      "site": "00bd95c0",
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
            "const:d98:8"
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
      "definition_site": "00bd9820",
      "incomplete_value": true,
      "site": "00bd9820",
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
      "definition_site": "00bd959c",
      "incomplete_value": true,
      "site": "00bd959c",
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
      "definition_site": "00bd9828",
      "incomplete_value": false,
      "site": "00bd983c",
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
            "const:cdc:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd95a4",
      "incomplete_value": false,
      "site": "00bd95b8",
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
            "const:dfb:8"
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
      "00bd9818",
      "READ",
      [
        "storage",
        "01127d98",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd9828",
      "PARAM",
      [
        "storage",
        "002b5dfb",
        null,
        "string"
      ]
    ],
    [
      "00bd9844",
      "WRITE",
      [
        "storage",
        "01127d98",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd9818",
      "READ",
      [
        "storage",
        "01128018",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd9828",
      "PARAM",
      [
        "storage",
        "002b5cdc",
        null,
        "string"
      ]
    ],
    [
      "00bd9844",
      "WRITE",
      [
        "storage",
        "01128018",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd95b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd9580.md#insn-00bd95b8) · [`00bd95c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd9580.md#insn-00bd95c0) · [`00bd958c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd9580.md#insn-00bd958c)
- 新版 [`00bd983c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9804.md#insn-00bd983c) · [`00bd9844`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9804.md#insn-00bd9844) · [`00bd9810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9804.md#insn-00bd9810)

~~~diff
- 00bd95b8 ["INT_ADD", "register:40f0:8", ["const:bd95b8:8", "const:4:8"]]
- 00bd95b8 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd983c ["INT_ADD", "register:40f0:8", ["const:bd983c:8", "const:4:8"]]
+ 00bd983c ["CALL", null, ["callee:00c5c240:8"]]
- 00bd95b8 bytes 7e0a0294
+ 00bd983c bytes 810a0294
- 00bd95c0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d98:8"]]
- 00bd95c0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd9844 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:18:8"]]
+ 00bd9844 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd95c0 bytes 80ce06f9
+ 00bd9844 bytes 800e00f9
- 00bd958c ["COPY", "register:40a0:8", ["const:1127000:8"]]
+ 00bd9810 ["COPY", "register:40a0:8", ["const:1128000:8"]]
- 00bd958c bytes 742a00d0
+ 00bd9810 bytes 742a00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c6d088495ac0a0489177350b3f3ca169"></a>

### [`00bd95f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd95f0.md) → [`00bd9874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9874.md) _ZN8firebase4auth15phonecredential11GetMethodIdENS1_6MethodE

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
      "definition_site": "00bd9890",
      "incomplete_value": false,
      "site": "00bd9894",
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
      "definition_site": "00bd960c",
      "incomplete_value": false,
      "site": "00bd9610",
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
      "definition_site": "00bd98a0",
      "incomplete_value": true,
      "site": "00bd98ac",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bd961c",
      "incomplete_value": true,
      "site": "00bd9628",
      "value": [
        "LOAD",
        "8",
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
      "00bd9890",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bd98a0",
      "DATA",
      [
        "storage",
        "01127da8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd9890",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bd98a0",
      "DATA",
      [
        "storage",
        "01128028",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd9610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd95f0.md#insn-00bd9610) · [`00bd960c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd95f0.md#insn-00bd960c) · [`00bd9614`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd95f0.md#insn-00bd9614)
- 新版 [`00bd9894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9874.md#insn-00bd9894) · [`00bd9890`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9874.md#insn-00bd9890) · [`00bd9898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9874.md#insn-00bd9898)

~~~diff
- 00bd9610 ["INT_ADD", "register:40f0:8", ["const:bd9610:8", "const:4:8"]]
- 00bd9610 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd9894 ["INT_ADD", "register:40f0:8", ["const:bd9894:8", "const:4:8"]]
+ 00bd9894 ["CALL", null, ["callee:00c5c330:8"]]
- 00bd9610 bytes a40a0294
+ 00bd9894 bytes a70a0294
- 00bd960c ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bd960c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd960c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd960c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd9890 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bd9890 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd9890 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd9890 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd960c bytes 008c1191
+ 00bd9890 bytes 00600f91
- 00bd9614 ["COPY", "register:4040:8", ["const:1127000:8"]]
+ 00bd9898 ["COPY", "register:4040:8", ["const:1128000:8"]]
- 00bd9614 bytes 682a00d0
+ 00bd9898 bytes 682a00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-10970536a8f5a75fbe30d8a8bf23605b"></a>

### [`00bd962c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd962c.md) → [`00bd98b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd98b0.md) _ZN8firebase4auth15phonecredential13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd98f0",
      "incomplete_value": true,
      "site": "00bd98f0",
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
            "const:18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd966c",
      "incomplete_value": true,
      "site": "00bd966c",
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
            "const:d98:8"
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
      "definition_site": "00bd98cc",
      "incomplete_value": true,
      "site": "00bd98cc",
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
      "definition_site": "00bd9648",
      "incomplete_value": true,
      "site": "00bd9648",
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
      "definition_site": "00bd98d4",
      "incomplete_value": false,
      "site": "00bd98e8",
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
            "const:cdc:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd9650",
      "incomplete_value": false,
      "site": "00bd9664",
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
            "const:dfb:8"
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
      "00bd98c4",
      "READ",
      [
        "storage",
        "01127d98",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd98d4",
      "PARAM",
      [
        "storage",
        "002b5dfb",
        null,
        "string"
      ]
    ],
    [
      "00bd98f0",
      "WRITE",
      [
        "storage",
        "01127d98",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd98c4",
      "READ",
      [
        "storage",
        "01128018",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd98d4",
      "PARAM",
      [
        "storage",
        "002b5cdc",
        null,
        "string"
      ]
    ],
    [
      "00bd98f0",
      "WRITE",
      [
        "storage",
        "01128018",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd9664`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd962c.md#insn-00bd9664) · [`00bd966c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd962c.md#insn-00bd966c) · [`00bd9638`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd962c.md#insn-00bd9638)
- 新版 [`00bd98e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd98b0.md#insn-00bd98e8) · [`00bd98f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd98b0.md#insn-00bd98f0) · [`00bd98bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd98b0.md#insn-00bd98bc)

~~~diff
- 00bd9664 ["INT_ADD", "register:40f0:8", ["const:bd9664:8", "const:4:8"]]
- 00bd9664 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd98e8 ["INT_ADD", "register:40f0:8", ["const:bd98e8:8", "const:4:8"]]
+ 00bd98e8 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd9664 bytes 530a0294
+ 00bd98e8 bytes 560a0294
- 00bd966c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d98:8"]]
- 00bd966c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd98f0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:18:8"]]
+ 00bd98f0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd966c bytes 80ce06f9
+ 00bd98f0 bytes 800e00f9
- 00bd9638 ["COPY", "register:40a0:8", ["const:1127000:8"]]
+ 00bd98bc ["COPY", "register:40a0:8", ["const:1128000:8"]]
- 00bd9638 bytes 742a00d0
+ 00bd98bc bytes 742a00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c014f91bbe9f201019dfbf1cd3b6dc75"></a>

### [`00bd969c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd969c.md) → [`00bd9920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9920.md) _ZN8firebase4auth15phonecredential10GetFieldIdENS1_5FieldE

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
      "definition_site": "00bd993c",
      "incomplete_value": false,
      "site": "00bd9940",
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
      "definition_site": "00bd96b8",
      "incomplete_value": false,
      "site": "00bd96bc",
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
      "definition_site": "00bd994c",
      "incomplete_value": true,
      "site": "00bd9958",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bd96c8",
      "incomplete_value": true,
      "site": "00bd96d4",
      "value": [
        "LOAD",
        "8",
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
      "00bd993c",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bd994c",
      "DATA",
      [
        "storage",
        "01127db0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd993c",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bd994c",
      "DATA",
      [
        "storage",
        "01128030",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd96bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd969c.md#insn-00bd96bc) · [`00bd96b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd969c.md#insn-00bd96b8) · [`00bd96c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd969c.md#insn-00bd96c0)
- 新版 [`00bd9940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9920.md#insn-00bd9940) · [`00bd993c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9920.md#insn-00bd993c) · [`00bd9944`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9920.md#insn-00bd9944)

~~~diff
- 00bd96bc ["INT_ADD", "register:40f0:8", ["const:bd96bc:8", "const:4:8"]]
- 00bd96bc ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd9940 ["INT_ADD", "register:40f0:8", ["const:bd9940:8", "const:4:8"]]
+ 00bd9940 ["CALL", null, ["callee:00c5c330:8"]]
- 00bd96bc bytes 790a0294
+ 00bd9940 bytes 7c0a0294
- 00bd96b8 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bd96b8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd96b8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd96b8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd993c ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bd993c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd993c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd993c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd96b8 bytes 00681891
+ 00bd993c bytes 003c1691
- 00bd96c0 ["COPY", "register:4040:8", ["const:1127000:8"]]
+ 00bd9944 ["COPY", "register:4040:8", ["const:1128000:8"]]
- 00bd96c0 bytes 682a00d0
+ 00bd9944 bytes 682a00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-705d2354ee2971fb836aaed25423e536"></a>

### [`00bd96d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd96d8.md) → [`00bd995c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd995c.md) _ZN8firebase4auth24CacheCredentialMethodIdsEP7_JNIEnvP8_jobjectRKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5ed50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ed50.md) · 呼出先 4件 [`00c5bf90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bf90.md) [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md) [`00c5bfd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfd0.md) [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md)
- 新版 呼出元 1件 [`00c5efe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5efe0.md) · 呼出先 4件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 80.78% / 新版 80.78%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 2件, `call_argument_candidate` 47件, `store_condition` 2件, `store_destination` 18件

アドレスに依存する影響 `branch_value` 14件, `call_argument_candidate` 1件, `store_condition` 14件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd999c",
      "incomplete_value": true,
      "site": "00bd999c",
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
            "const:ff0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd9718",
      "incomplete_value": true,
      "site": "00bd9718",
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
            "const:d70:8"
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
      "definition_site": "00bd9a14",
      "incomplete_value": true,
      "site": "00bd9a14",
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
            "const:ff8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd9790",
      "incomplete_value": true,
      "site": "00bd9790",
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
            "const:d78:8"
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd9a50",
      "incomplete_value": true,
      "site": "00bd9a50",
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
            "const:d88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd97cc",
      "incomplete_value": true,
      "site": "00bd97cc",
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
            "const:b08:8"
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
      "00bd9974",
      "READ",
      [
        "storage",
        "01127d70",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd9984",
      "PARAM",
      [
        "storage",
        "002b2832",
        null,
        "string"
      ]
    ],
    [
      "00bd999c",
      "WRITE",
      [
        "storage",
        "01127d70",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd9974",
      "READ",
      [
        "storage",
        "01127ff0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd9984",
      "PARAM",
      [
        "storage",
        "002b27a7",
        null,
        "string"
      ]
    ],
    [
      "00bd999c",
      "WRITE",
      [
        "storage",
        "01127ff0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd9700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd96d8.md#insn-00bd9700) · [`00bd9718`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd96d8.md#insn-00bd9718) · [`00bd9734`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd96d8.md#insn-00bd9734)
- 新版 [`00bd9984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd995c.md#insn-00bd9984) · [`00bd999c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd995c.md#insn-00bd999c) · [`00bd99b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd995c.md#insn-00bd99b8)

~~~diff
- 00bd9700 ["COPY", "tmp:0:8", ["const:832:8"]]
- 00bd9700 ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
- 00bd9700 ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
- 00bd9700 ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
+ 00bd9984 ["COPY", "tmp:0:8", ["const:7a7:8"]]
+ 00bd9984 ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
+ 00bd9984 ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
+ 00bd9984 ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
- 00bd9700 bytes 63c82091
+ 00bd9984 bytes 639c1e91
- 00bd9718 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:d70:8"]]
- 00bd9718 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd999c ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:ff0:8"]]
+ 00bd999c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd9718 bytes a0ba06f9
+ 00bd999c bytes a0fa07f9
- 00bd9734 ["COPY", "tmp:0:8", ["const:832:8"]]
- 00bd9734 ["INT_CARRY", "register:105:1", ["register:4028:8", "tmp:0:8"]]
- 00bd9734 ["INT_SCARRY", "register:106:1", ["register:4028:8", "tmp:0:8"]]
- 00bd9734 ["INT_ADD", "tmp:1:8", ["register:4028:8", "tmp:0:8"]]
+ 00bd99b8 ["COPY", "tmp:0:8", ["const:7a7:8"]]
+ 00bd99b8 ["INT_CARRY", "register:105:1", ["register:4028:8", "tmp:0:8"]]
+ 00bd99b8 ["INT_SCARRY", "register:106:1", ["register:4028:8", "tmp:0:8"]]
+ 00bd99b8 ["INT_ADD", "tmp:1:8", ["register:4028:8", "tmp:0:8"]]
- 00bd9734 bytes a5c82091
+ 00bd99b8 bytes a59c1e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-13deecf89b2d951648029d48bd9674d2"></a>

### [`00bd9d44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd9d44.md) → [`00bd9fc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9fc8.md) _ZN8firebase4auth24ReleaseCredentialClassesEP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5ed60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ed60.md) · 呼出先 1件 [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md)
- 新版 呼出元 1件 [`00c5eff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eff0.md) · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 84.43% / 新版 84.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 14件, `store_destination` 34件

アドレスに依存する影響 `branch_value` 17件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bda004",
      "incomplete_value": true,
      "site": "00bda004",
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
            "const:fb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd9d80",
      "incomplete_value": true,
      "site": "00bd9d80",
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
            "const:d30:8"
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
      "definition_site": "00bda024",
      "incomplete_value": true,
      "site": "00bda024",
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
            "const:fa8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd9da0",
      "incomplete_value": true,
      "site": "00bd9da0",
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
            "const:d28:8"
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
      "definition_site": "00bda050",
      "incomplete_value": true,
      "site": "00bda050",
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
            "const:d90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd9dcc",
      "incomplete_value": true,
      "site": "00bd9dcc",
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
            "const:b10:8"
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
      "00bd9fdc",
      "READ",
      [
        "storage",
        "01127d28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd9fec",
      "READ",
      [
        "storage",
        "01127d30",
        null,
        "undefined1"
      ]
    ],
    [
      "00bda004",
      "WRITE",
      [
        "storage",
        "01127d30",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd9fdc",
      "READ",
      [
        "storage",
        "01127fa8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd9fec",
      "READ",
      [
        "storage",
        "01127fb0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bda004",
      "WRITE",
      [
        "storage",
        "01127fb0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd9d7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd9d44.md#insn-00bd9d7c) · [`00bd9d80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd9d44.md#insn-00bd9d80) · [`00bd9da0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd9/00bd9d44.md#insn-00bd9da0)
- 新版 [`00bda000`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9fc8.md#insn-00bda000) · [`00bda004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9fc8.md#insn-00bda004) · [`00bda024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9fc8.md#insn-00bda024)

~~~diff
- 00bd9d7c ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd9d7c ["INT_ADD", "register:40f0:8", ["const:bd9d7c:8", "const:4:8"]]
- 00bd9d7c ["CALLIND", null, ["register:0:8"]]
+ 00bda000 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bda000 ["INT_ADD", "register:40f0:8", ["const:bda000:8", "const:4:8"]]
+ 00bda000 ["CALLIND", null, ["register:0:8"]]
- 00bd9d7c bytes 00013fd6
+ 00bda000 bytes 00013fd6
- 00bd9d80 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd9d80 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd9d80 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:d30:8"]]
- 00bd9d80 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bda004 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bda004 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bda004 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:fb0:8"]]
+ 00bda004 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd9d80 bytes bfc23439
+ 00bda004 bytes bfc23e39
- 00bd9da0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d28:8"]]
- 00bd9da0 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bd9da0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bda024 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:fa8:8"]]
+ 00bda024 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bda024 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bd9da0 bytes 9f9606f9
+ 00bda024 bytes 9fd607f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-256a312bae95461bd512d23f6a31e7f1"></a>

### [`00bda27c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bda27c.md) → [`00bda500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bda500.md) _ZN8firebase4auth10CredentialD2Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00c5ba90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5ba90.md) [`00c5eea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5eea0.md) · 呼出先 4件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md) [`00c5c120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c120.md) [`00c5c300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c300.md)
- 新版 呼出元 2件 [`00c5bd20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd20.md) [`00c5f130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f130.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md) [`00c5c590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c590.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.43% / 新版 96.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bda528",
      "incomplete_value": false,
      "site": "00bda52c",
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
      "definition_site": "00bda2a4",
      "incomplete_value": false,
      "site": "00bda2a8",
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
      "00bda528",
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
      "00bda528",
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

- 旧版 [`00bda2a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bda27c.md#insn-00bda2a8) · [`00bda294`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bda27c.md#insn-00bda294) · [`00bda2a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bda27c.md#insn-00bda2a4)
- 新版 [`00bda52c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bda500.md#insn-00bda52c) · [`00bda518`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bda500.md#insn-00bda518) · [`00bda528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bda500.md#insn-00bda528)

~~~diff
- 00bda2a8 ["INT_ADD", "register:40f0:8", ["const:bda2a8:8", "const:4:8"]]
- 00bda2a8 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bda52c ["INT_ADD", "register:40f0:8", ["const:bda52c:8", "const:4:8"]]
+ 00bda52c ["CALL", null, ["callee:00c5c330:8"]]
- 00bda2a8 bytes 7e070294
+ 00bda52c bytes 81070294
- 00bda294 ["INT_ADD", "register:40f0:8", ["const:bda294:8", "const:4:8"]]
- 00bda294 ["CALL", null, ["callee:00c5c590:8"]]
+ 00bda518 ["INT_ADD", "register:40f0:8", ["const:bda518:8", "const:4:8"]]
+ 00bda518 ["CALL", null, ["callee:00c5c590:8"]]
- 00bda294 bytes 1b080294
+ 00bda518 bytes 1e080294
- 00bda2a4 ["COPY", "tmp:0:8", ["const:653:8"]]
- 00bda2a4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bda2a4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bda2a4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bda528 ["COPY", "tmp:0:8", ["const:5c8:8"]]
+ 00bda528 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bda528 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bda528 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bda2a4 bytes 004c1991
+ 00bda528 bytes 00201791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9def5f0d85bb7d6fe4703c6a1e0bc1d8"></a>

### [`00bda350`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bda350.md) → [`00bda5d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bda5d4.md) _ZN8firebase4auth10CredentialaSERKS1_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5ee00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ee00.md) · 呼出先 4件 [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md) [`00c5c120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c120.md) [`00c5c150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c150.md) [`00c5c300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c300.md)
- 新版 呼出元 1件 [`00c5f090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f090.md) · 呼出先 4件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md) [`00c5c3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3e0.md) [`00c5c590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c590.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.08% / 新版 98.08%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bda60c",
      "incomplete_value": false,
      "site": "00bda610",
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
      "definition_site": "00bda388",
      "incomplete_value": false,
      "site": "00bda38c",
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
      "00bda60c",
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
      "00bda60c",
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

- 旧版 [`00bda38c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bda350.md#insn-00bda38c) · [`00bda378`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bda350.md#insn-00bda378) · [`00bda388`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bda350.md#insn-00bda388)
- 新版 [`00bda610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bda5d4.md#insn-00bda610) · [`00bda5fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bda5d4.md#insn-00bda5fc) · [`00bda60c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bda5d4.md#insn-00bda60c)

~~~diff
- 00bda38c ["INT_ADD", "register:40f0:8", ["const:bda38c:8", "const:4:8"]]
- 00bda38c ["CALL", null, ["callee:00c5c330:8"]]
+ 00bda610 ["INT_ADD", "register:40f0:8", ["const:bda610:8", "const:4:8"]]
+ 00bda610 ["CALL", null, ["callee:00c5c330:8"]]
- 00bda38c bytes 45070294
+ 00bda610 bytes 48070294
- 00bda378 ["INT_ADD", "register:40f0:8", ["const:bda378:8", "const:4:8"]]
- 00bda378 ["CALL", null, ["callee:00c5c590:8"]]
+ 00bda5fc ["INT_ADD", "register:40f0:8", ["const:bda5fc:8", "const:4:8"]]
+ 00bda5fc ["CALL", null, ["callee:00c5c590:8"]]
- 00bda378 bytes e2070294
+ 00bda5fc bytes e5070294
- 00bda388 ["COPY", "tmp:0:8", ["const:653:8"]]
- 00bda388 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bda388 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bda388 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bda60c ["COPY", "tmp:0:8", ["const:5c8:8"]]
+ 00bda60c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bda60c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bda60c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bda388 bytes 004c1991
+ 00bda60c bytes 00201791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-82be37709507e27697017d6926d97829"></a>

### [`00bda420`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bda420.md) → [`00bda6a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bda6a4.md) _ZNK8firebase4auth10Credential8providerEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 5件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md) [`00c5c120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c120.md) [`00c5c300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c300.md) [`00c5c430`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c430.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md) [`00c5c590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c590.md) [`00c5c6c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c6c0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.97% / 新版 96.97%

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
      "definition_site": "00bda6cc",
      "incomplete_value": false,
      "site": "00bda6d0",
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
      "definition_site": "00bda448",
      "incomplete_value": false,
      "site": "00bda44c",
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
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bda6e8",
      "incomplete_value": true,
      "site": "00bda6f0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:d98:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bda464",
      "incomplete_value": true,
      "site": "00bda46c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b18:8"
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
      "00bda6cc",
      "PARAM",
      [
        "storage",
        "002b2653",
        null,
        "string"
      ]
    ],
    [
      "00bda6e8",
      "READ",
      [
        "storage",
        "01127b18",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bda6cc",
      "PARAM",
      [
        "storage",
        "002b25c8",
        null,
        "string"
      ]
    ],
    [
      "00bda6e8",
      "READ",
      [
        "storage",
        "01127d98",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bda44c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bda420.md#insn-00bda44c) · [`00bda46c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bda420.md#insn-00bda46c) · [`00bda438`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bda420.md#insn-00bda438)
- 新版 [`00bda6d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bda6a4.md#insn-00bda6d0) · [`00bda6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bda6a4.md#insn-00bda6f0) · [`00bda6bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bda6a4.md#insn-00bda6bc)

~~~diff
- 00bda44c ["INT_ADD", "register:40f0:8", ["const:bda44c:8", "const:4:8"]]
- 00bda44c ["CALL", null, ["callee:00c5c330:8"]]
+ 00bda6d0 ["INT_ADD", "register:40f0:8", ["const:bda6d0:8", "const:4:8"]]
+ 00bda6d0 ["CALL", null, ["callee:00c5c330:8"]]
- 00bda44c bytes 15070294
+ 00bda6d0 bytes 18070294
- 00bda46c ["INT_ADD", "register:40f0:8", ["const:bda46c:8", "const:4:8"]]
- 00bda46c ["CALL", null, ["callee:00497ba4:8"]]
+ 00bda6f0 ["INT_ADD", "register:40f0:8", ["const:bda6f0:8", "const:4:8"]]
+ 00bda6f0 ["CALL", null, ["callee:00497ba4:8"]]
- 00bda46c bytes caf5e297
+ 00bda6f0 bytes 2df5e297
- 00bda438 ["INT_ADD", "register:40f0:8", ["const:bda438:8", "const:4:8"]]
- 00bda438 ["CALL", null, ["callee:00c5c590:8"]]
+ 00bda6bc ["INT_ADD", "register:40f0:8", ["const:bda6bc:8", "const:4:8"]]
+ 00bda6bc ["CALL", null, ["callee:00c5c590:8"]]
- 00bda438 bytes b2070294
+ 00bda6bc bytes b5070294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2a6b3363e6dbe277f7b6bf4ea345044e"></a>

### [`00bda4b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bda4b4.md) → [`00bda738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bda738.md) _ZN8firebase4auth17EmailAuthProvider13GetCredentialEPKcS3_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 13件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md) [`00c5bc40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bc40.md) [`00c5bd40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd40.md)
- 新版 呼出元 0件  · 呼出先 13件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c5bed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bed0.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.83% / 新版 95.83%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bda790",
      "incomplete_value": false,
      "site": "00bda794",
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
      "definition_site": "00bda50c",
      "incomplete_value": false,
      "site": "00bda510",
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
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bda7d4",
      "incomplete_value": true,
      "site": "00bda7ec",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:da8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bda550",
      "incomplete_value": true,
      "site": "00bda568",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b28:8"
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
      "definition_site": "00bda7d8",
      "incomplete_value": true,
      "site": "00bda7ec",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:db8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bda554",
      "incomplete_value": true,
      "site": "00bda568",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b38:8"
              ]
            ]
          ]
        ]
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
      "00bda774",
      "READ",
      [
        "storage",
        "01127db8",
        null,
        "undefined1"
      ]
    ],
    [
      "00bda778",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bda680"
      ]
    ],
    [
      "00bda790",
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
      "00bda774",
      "READ",
      [
        "storage",
        "01128038",
        null,
        "undefined1"
      ]
    ],
    [
      "00bda778",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bda904"
      ]
    ],
    [
      "00bda790",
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

- 旧版 [`00bda510`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bda4b4.md#insn-00bda510) · [`00bda568`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bda4b4.md#insn-00bda568) · [`00bda5b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bda4b4.md#insn-00bda5b8)
- 新版 [`00bda794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bda738.md#insn-00bda794) · [`00bda7ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bda738.md#insn-00bda7ec) · [`00bda83c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bda738.md#insn-00bda83c)

~~~diff
- 00bda510 ["INT_ADD", "register:40f0:8", ["const:bda510:8", "const:4:8"]]
- 00bda510 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bda794 ["INT_ADD", "register:40f0:8", ["const:bda794:8", "const:4:8"]]
+ 00bda794 ["CALL", null, ["callee:00c5c330:8"]]
- 00bda510 bytes e4060294
+ 00bda794 bytes e7060294
- 00bda568 ["INT_ADD", "register:40f0:8", ["const:bda568:8", "const:4:8"]]
- 00bda568 ["CALL", null, ["callee:00c5bed0:8"]]
+ 00bda7ec ["INT_ADD", "register:40f0:8", ["const:bda7ec:8", "const:4:8"]]
+ 00bda7ec ["CALL", null, ["callee:00c5bed0:8"]]
- 00bda568 bytes b6050294
+ 00bda7ec bytes b9050294
- 00bda5b8 ["INT_ADD", "register:40f0:8", ["const:bda5b8:8", "const:4:8"]]
- 00bda5b8 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bda83c ["INT_ADD", "register:40f0:8", ["const:bda83c:8", "const:4:8"]]
+ 00bda83c ["CALL", null, ["callee:00c5c330:8"]]
- 00bda5b8 bytes ba060294
+ 00bda83c bytes bd060294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3e45bb9119adf7c6dc939be7e0ba55b9"></a>

### [`00bda7f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bda7f8.md) → [`00bdaa7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdaa7c.md) _ZNK8firebase4auth19PhoneAuthCredential8sms_codeEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 5件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md) [`00c5c120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c120.md) [`00c5c300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c300.md) [`00c5c430`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c430.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md) [`00c5c590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c590.md) [`00c5c6c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c6c0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 94.12% / 新版 94.12%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdaaac",
      "incomplete_value": false,
      "site": "00bdaab0",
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
      "definition_site": "00bda828",
      "incomplete_value": false,
      "site": "00bda82c",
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
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdaac4",
      "incomplete_value": true,
      "site": "00bdaacc",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1128000:8"
              ],
              [
                "leaf",
                "const:28:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bda840",
      "incomplete_value": true,
      "site": "00bda848",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:da8:8"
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
      "00bdaaac",
      "PARAM",
      [
        "storage",
        "002b2653",
        null,
        "string"
      ]
    ],
    [
      "00bdaac4",
      "READ",
      [
        "storage",
        "01127da8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdaaac",
      "PARAM",
      [
        "storage",
        "002b25c8",
        null,
        "string"
      ]
    ],
    [
      "00bdaac4",
      "READ",
      [
        "storage",
        "01128028",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bda82c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bda7f8.md#insn-00bda82c) · [`00bda848`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bda7f8.md#insn-00bda848) · [`00bda818`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bda7f8.md#insn-00bda818)
- 新版 [`00bdaab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdaa7c.md#insn-00bdaab0) · [`00bdaacc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdaa7c.md#insn-00bdaacc) · [`00bdaa9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdaa7c.md#insn-00bdaa9c)

~~~diff
- 00bda82c ["INT_ADD", "register:40f0:8", ["const:bda82c:8", "const:4:8"]]
- 00bda82c ["CALL", null, ["callee:00c5c330:8"]]
+ 00bdaab0 ["INT_ADD", "register:40f0:8", ["const:bdaab0:8", "const:4:8"]]
+ 00bdaab0 ["CALL", null, ["callee:00c5c330:8"]]
- 00bda82c bytes 1d060294
+ 00bdaab0 bytes 20060294
- 00bda848 ["INT_ADD", "register:40f0:8", ["const:bda848:8", "const:4:8"]]
- 00bda848 ["CALL", null, ["callee:00497ba4:8"]]
+ 00bdaacc ["INT_ADD", "register:40f0:8", ["const:bdaacc:8", "const:4:8"]]
+ 00bdaacc ["CALL", null, ["callee:00497ba4:8"]]
- 00bda848 bytes d3f4e297
+ 00bdaacc bytes 36f4e297
- 00bda818 ["INT_ADD", "register:40f0:8", ["const:bda818:8", "const:4:8"]]
- 00bda818 ["CALL", null, ["callee:00c5c590:8"]]
+ 00bdaa9c ["INT_ADD", "register:40f0:8", ["const:bdaa9c:8", "const:4:8"]]
+ 00bdaa9c ["CALL", null, ["callee:00c5c590:8"]]
- 00bda818 bytes ba060294
+ 00bdaa9c bytes bd060294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eca32517c402949e38cd76b3864a1052"></a>

### [`00bda880`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bda880.md) → [`00bdab04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdab04.md) _ZN8firebase4auth26InternalAuthResultProvider13GetCredentialEP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5ee40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ee40.md) · 呼出先 3件 [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md) [`00c5c120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c120.md) [`00c5c300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c300.md)
- 新版 呼出元 1件 [`00c5f0d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f0d0.md) · 呼出先 3件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md) [`00c5c590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c590.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.22% / 新版 97.22%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdab30",
      "incomplete_value": false,
      "site": "00bdab34",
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
      "definition_site": "00bda8ac",
      "incomplete_value": false,
      "site": "00bda8b0",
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
      "00bdab30",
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
      "00bdab30",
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

- 旧版 [`00bda8b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bda880.md#insn-00bda8b0) · [`00bda89c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bda880.md#insn-00bda89c) · [`00bda8ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bda880.md#insn-00bda8ac)
- 新版 [`00bdab34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdab04.md#insn-00bdab34) · [`00bdab20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdab04.md#insn-00bdab20) · [`00bdab30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdab04.md#insn-00bdab30)

~~~diff
- 00bda8b0 ["INT_ADD", "register:40f0:8", ["const:bda8b0:8", "const:4:8"]]
- 00bda8b0 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bdab34 ["INT_ADD", "register:40f0:8", ["const:bdab34:8", "const:4:8"]]
+ 00bdab34 ["CALL", null, ["callee:00c5c330:8"]]
- 00bda8b0 bytes fc050294
+ 00bdab34 bytes ff050294
- 00bda89c ["INT_ADD", "register:40f0:8", ["const:bda89c:8", "const:4:8"]]
- 00bda89c ["CALL", null, ["callee:00c5c590:8"]]
+ 00bdab20 ["INT_ADD", "register:40f0:8", ["const:bdab20:8", "const:4:8"]]
+ 00bdab20 ["CALL", null, ["callee:00c5c590:8"]]
- 00bda89c bytes 99060294
+ 00bdab20 bytes 9c060294
- 00bda8ac ["COPY", "tmp:0:8", ["const:653:8"]]
- 00bda8ac ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bda8ac ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bda8ac ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bdab30 ["COPY", "tmp:0:8", ["const:5c8:8"]]
+ 00bdab30 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bdab30 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bdab30 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bda8ac bytes 004c1991
+ 00bdab30 bytes 00201791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c5408b9e746f8539a2aeb552dd2c3df6"></a>

### [`00bda910`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bda910.md) → [`00bdab94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdab94.md) _ZN8firebase4auth20FacebookAuthProvider13GetCredentialEPKc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c5bc40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bc40.md) [`00c5bd40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd40.md) [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md) [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md) [`00c5c120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c120.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c5bed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bed0.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 93.98% / 新版 93.98%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdabd0",
      "incomplete_value": false,
      "site": "00bdabd4",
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
      "definition_site": "00bda94c",
      "incomplete_value": false,
      "site": "00bda950",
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
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdabfc",
      "incomplete_value": true,
      "site": "00bdac10",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:dc8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bda978",
      "incomplete_value": true,
      "site": "00bda98c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b48:8"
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
      "definition_site": "00bdac00",
      "incomplete_value": true,
      "site": "00bdac10",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:dd8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bda97c",
      "incomplete_value": true,
      "site": "00bda98c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b58:8"
              ]
            ]
          ]
        ]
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
      "00bdabb4",
      "READ",
      [
        "storage",
        "01127db8",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdabd0",
      "PARAM",
      [
        "storage",
        "002b2653",
        null,
        "string"
      ]
    ],
    [
      "00bdabfc",
      "READ",
      [
        "storage",
        "01127b48",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdabb4",
      "READ",
      [
        "storage",
        "01128038",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdabd0",
      "PARAM",
      [
        "storage",
        "002b25c8",
        null,
        "string"
      ]
    ],
    [
      "00bdabfc",
      "READ",
      [
        "storage",
        "01127dc8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bda950`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bda910.md#insn-00bda950) · [`00bda98c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bda910.md#insn-00bda98c) · [`00bda9d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bda910.md#insn-00bda9d4)
- 新版 [`00bdabd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdab94.md#insn-00bdabd4) · [`00bdac10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdab94.md#insn-00bdac10) · [`00bdac58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdab94.md#insn-00bdac58)

~~~diff
- 00bda950 ["INT_ADD", "register:40f0:8", ["const:bda950:8", "const:4:8"]]
- 00bda950 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bdabd4 ["INT_ADD", "register:40f0:8", ["const:bdabd4:8", "const:4:8"]]
+ 00bdabd4 ["CALL", null, ["callee:00c5c330:8"]]
- 00bda950 bytes d4050294
+ 00bdabd4 bytes d7050294
- 00bda98c ["INT_ADD", "register:40f0:8", ["const:bda98c:8", "const:4:8"]]
- 00bda98c ["CALL", null, ["callee:00c5bed0:8"]]
+ 00bdac10 ["INT_ADD", "register:40f0:8", ["const:bdac10:8", "const:4:8"]]
+ 00bdac10 ["CALL", null, ["callee:00c5bed0:8"]]
- 00bda98c bytes ad040294
+ 00bdac10 bytes b0040294
- 00bda9d4 ["INT_ADD", "register:40f0:8", ["const:bda9d4:8", "const:4:8"]]
- 00bda9d4 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bdac58 ["INT_ADD", "register:40f0:8", ["const:bdac58:8", "const:4:8"]]
+ 00bdac58 ["CALL", null, ["callee:00c5c330:8"]]
- 00bda9d4 bytes b3050294
+ 00bdac58 bytes b6050294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2b93915add6fae4bf9e7b931ac7b14b2"></a>

### [`00bdaa5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bdaa5c.md) → [`00bdace0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdace0.md) _ZN8firebase4auth18GitHubAuthProvider13GetCredentialEPKc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c5bc40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bc40.md) [`00c5bd40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd40.md) [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md) [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md) [`00c5c120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c120.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c5bed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bed0.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 91.57% / 新版 91.57%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdad1c",
      "incomplete_value": false,
      "site": "00bdad20",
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
      "definition_site": "00bdaa98",
      "incomplete_value": false,
      "site": "00bdaa9c",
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
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdad48",
      "incomplete_value": true,
      "site": "00bdad5c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:de8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdaac4",
      "incomplete_value": true,
      "site": "00bdaad8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b68:8"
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
      "definition_site": "00bdad4c",
      "incomplete_value": true,
      "site": "00bdad5c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:df8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdaac8",
      "incomplete_value": true,
      "site": "00bdaad8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b78:8"
              ]
            ]
          ]
        ]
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
      "00bdad00",
      "READ",
      [
        "storage",
        "01127db8",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdad04",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bdab68"
      ]
    ],
    [
      "00bdad1c",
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
      "00bdad00",
      "READ",
      [
        "storage",
        "01128038",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdad04",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bdadec"
      ]
    ],
    [
      "00bdad1c",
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

- 旧版 [`00bdaa9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bdaa5c.md#insn-00bdaa9c) · [`00bdaad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bdaa5c.md#insn-00bdaad8) · [`00bdab20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bdaa5c.md#insn-00bdab20)
- 新版 [`00bdad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdace0.md#insn-00bdad20) · [`00bdad5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdace0.md#insn-00bdad5c) · [`00bdada4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdace0.md#insn-00bdada4)

~~~diff
- 00bdaa9c ["INT_ADD", "register:40f0:8", ["const:bdaa9c:8", "const:4:8"]]
- 00bdaa9c ["CALL", null, ["callee:00c5c330:8"]]
+ 00bdad20 ["INT_ADD", "register:40f0:8", ["const:bdad20:8", "const:4:8"]]
+ 00bdad20 ["CALL", null, ["callee:00c5c330:8"]]
- 00bdaa9c bytes 81050294
+ 00bdad20 bytes 84050294
- 00bdaad8 ["INT_ADD", "register:40f0:8", ["const:bdaad8:8", "const:4:8"]]
- 00bdaad8 ["CALL", null, ["callee:00c5bed0:8"]]
+ 00bdad5c ["INT_ADD", "register:40f0:8", ["const:bdad5c:8", "const:4:8"]]
+ 00bdad5c ["CALL", null, ["callee:00c5bed0:8"]]
- 00bdaad8 bytes 5a040294
+ 00bdad5c bytes 5d040294
- 00bdab20 ["INT_ADD", "register:40f0:8", ["const:bdab20:8", "const:4:8"]]
- 00bdab20 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bdada4 ["INT_ADD", "register:40f0:8", ["const:bdada4:8", "const:4:8"]]
+ 00bdada4 ["CALL", null, ["callee:00c5c330:8"]]
- 00bdab20 bytes 60050294
+ 00bdada4 bytes 63050294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1808ee6c5a9989f4b159ecadbd573751"></a>

### [`00bdaba8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bdaba8.md) → [`00bdae2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdae2c.md) _ZN8firebase4auth18GoogleAuthProvider13GetCredentialEPKcS3_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5ba70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5ba70.md) · 呼出先 6件 [`00c5bc40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bc40.md) [`00c5bd40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd40.md) [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md) [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md) [`00c5c120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c120.md)
- 新版 呼出元 1件 [`00c5bd00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd00.md) · 呼出先 6件 [`00c5bed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bed0.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.24% / 新版 95.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdae68",
      "incomplete_value": false,
      "site": "00bdae6c",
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
      "definition_site": "00bdabe4",
      "incomplete_value": false,
      "site": "00bdabe8",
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
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdaecc",
      "incomplete_value": false,
      "site": "00bdaed0",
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
            "const:e8b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdac48",
      "incomplete_value": false,
      "site": "00bdac4c",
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
            "const:f1f:8"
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
      "definition_site": "00bdaef8",
      "incomplete_value": true,
      "site": "00bdaf0c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e08:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdac74",
      "incomplete_value": true,
      "site": "00bdac88",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b88:8"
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
      "00bdae44",
      "READ",
      [
        "storage",
        "01127db8",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdae68",
      "PARAM",
      [
        "storage",
        "002b2653",
        null,
        "string"
      ]
    ],
    [
      "00bdaecc",
      "PARAM",
      [
        "storage",
        "002b7f1f",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bdae44",
      "READ",
      [
        "storage",
        "01128038",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdae68",
      "PARAM",
      [
        "storage",
        "002b25c8",
        null,
        "string"
      ]
    ],
    [
      "00bdaecc",
      "PARAM",
      [
        "storage",
        "002b7e8b",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdabe8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bdaba8.md#insn-00bdabe8) · [`00bdac4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bdaba8.md#insn-00bdac4c) · [`00bdac88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bdaba8.md#insn-00bdac88)
- 新版 [`00bdae6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdae2c.md#insn-00bdae6c) · [`00bdaed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdae2c.md#insn-00bdaed0) · [`00bdaf0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdae2c.md#insn-00bdaf0c)

~~~diff
- 00bdabe8 ["INT_ADD", "register:40f0:8", ["const:bdabe8:8", "const:4:8"]]
- 00bdabe8 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bdae6c ["INT_ADD", "register:40f0:8", ["const:bdae6c:8", "const:4:8"]]
+ 00bdae6c ["CALL", null, ["callee:00c5c330:8"]]
- 00bdabe8 bytes 2e050294
+ 00bdae6c bytes 31050294
- 00bdac4c ["INT_ADD", "register:40f0:8", ["const:bdac4c:8", "const:4:8"]]
- 00bdac4c ["CALL", null, ["callee:00c5bfd0:8"]]
+ 00bdaed0 ["INT_ADD", "register:40f0:8", ["const:bdaed0:8", "const:4:8"]]
+ 00bdaed0 ["CALL", null, ["callee:00c5bfd0:8"]]
- 00bdac4c bytes 3d040294
+ 00bdaed0 bytes 40040294
- 00bdac88 ["INT_ADD", "register:40f0:8", ["const:bdac88:8", "const:4:8"]]
- 00bdac88 ["CALL", null, ["callee:00c5bed0:8"]]
+ 00bdaf0c ["INT_ADD", "register:40f0:8", ["const:bdaf0c:8", "const:4:8"]]
+ 00bdaf0c ["CALL", null, ["callee:00c5bed0:8"]]
- 00bdac88 bytes ee030294
+ 00bdaf0c bytes f1030294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fc7a6a074b06aec73e1a378da571c6f8"></a>

### [`00bdad4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bdad4c.md) → [`00bdafd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdafd0.md) _ZN8firebase4auth21PlayGamesAuthProvider13GetCredentialEPKc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c5bc40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bc40.md) [`00c5bd40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd40.md) [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md) [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md) [`00c5c120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c120.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c5bed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bed0.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 91.57% / 新版 91.57%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdb00c",
      "incomplete_value": false,
      "site": "00bdb010",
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
      "definition_site": "00bdad88",
      "incomplete_value": false,
      "site": "00bdad8c",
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
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdb038",
      "incomplete_value": true,
      "site": "00bdb04c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e28:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdadb4",
      "incomplete_value": true,
      "site": "00bdadc8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ba8:8"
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
      "definition_site": "00bdb03c",
      "incomplete_value": true,
      "site": "00bdb04c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e38:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdadb8",
      "incomplete_value": true,
      "site": "00bdadc8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:bb8:8"
              ]
            ]
          ]
        ]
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
      "00bdaff0",
      "READ",
      [
        "storage",
        "01127db8",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdaff4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bdae58"
      ]
    ],
    [
      "00bdb00c",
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
      "00bdaff0",
      "READ",
      [
        "storage",
        "01128038",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdaff4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bdb0dc"
      ]
    ],
    [
      "00bdb00c",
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

- 旧版 [`00bdad8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bdad4c.md#insn-00bdad8c) · [`00bdadc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bdad4c.md#insn-00bdadc8) · [`00bdae10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bdad4c.md#insn-00bdae10)
- 新版 [`00bdb010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdafd0.md#insn-00bdb010) · [`00bdb04c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdafd0.md#insn-00bdb04c) · [`00bdb094`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdafd0.md#insn-00bdb094)

~~~diff
- 00bdad8c ["INT_ADD", "register:40f0:8", ["const:bdad8c:8", "const:4:8"]]
- 00bdad8c ["CALL", null, ["callee:00c5c330:8"]]
+ 00bdb010 ["INT_ADD", "register:40f0:8", ["const:bdb010:8", "const:4:8"]]
+ 00bdb010 ["CALL", null, ["callee:00c5c330:8"]]
- 00bdad8c bytes c5040294
+ 00bdb010 bytes c8040294
- 00bdadc8 ["INT_ADD", "register:40f0:8", ["const:bdadc8:8", "const:4:8"]]
- 00bdadc8 ["CALL", null, ["callee:00c5bed0:8"]]
+ 00bdb04c ["INT_ADD", "register:40f0:8", ["const:bdb04c:8", "const:4:8"]]
+ 00bdb04c ["CALL", null, ["callee:00c5bed0:8"]]
- 00bdadc8 bytes 9e030294
+ 00bdb04c bytes a1030294
- 00bdae10 ["INT_ADD", "register:40f0:8", ["const:bdae10:8", "const:4:8"]]
- 00bdae10 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bdb094 ["INT_ADD", "register:40f0:8", ["const:bdb094:8", "const:4:8"]]
+ 00bdb094 ["CALL", null, ["callee:00c5c330:8"]]
- 00bdae10 bytes a4040294
+ 00bdb094 bytes a7040294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9bcfec5eb3b1fa1a398bb58852c8ba9f"></a>

### [`00bdae98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bdae98.md) → [`00bdb11c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb11c.md) _ZN8firebase4auth19TwitterAuthProvider13GetCredentialEPKcS3_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c5bc40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bc40.md) [`00c5bd40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd40.md) [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md) [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md) [`00c5c120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c120.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c5bed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bed0.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 94.85% / 新版 94.85%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdb160",
      "incomplete_value": false,
      "site": "00bdb164",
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
      "definition_site": "00bdaedc",
      "incomplete_value": false,
      "site": "00bdaee0",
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
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdb1a4",
      "incomplete_value": true,
      "site": "00bdb1bc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e48:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdaf20",
      "incomplete_value": true,
      "site": "00bdaf38",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:bc8:8"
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
      "definition_site": "00bdb1a8",
      "incomplete_value": true,
      "site": "00bdb1bc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e58:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdaf24",
      "incomplete_value": true,
      "site": "00bdaf38",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:bd8:8"
              ]
            ]
          ]
        ]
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
      "00bdb144",
      "READ",
      [
        "storage",
        "01127db8",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdb160",
      "PARAM",
      [
        "storage",
        "002b2653",
        null,
        "string"
      ]
    ],
    [
      "00bdb1a4",
      "READ",
      [
        "storage",
        "01127bc8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdb144",
      "READ",
      [
        "storage",
        "01128038",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdb160",
      "PARAM",
      [
        "storage",
        "002b25c8",
        null,
        "string"
      ]
    ],
    [
      "00bdb1a4",
      "READ",
      [
        "storage",
        "01127e48",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdaee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bdae98.md#insn-00bdaee0) · [`00bdaf38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bdae98.md#insn-00bdaf38) · [`00bdaf94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bdae98.md#insn-00bdaf94)
- 新版 [`00bdb164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb11c.md#insn-00bdb164) · [`00bdb1bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb11c.md#insn-00bdb1bc) · [`00bdb218`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb11c.md#insn-00bdb218)

~~~diff
- 00bdaee0 ["INT_ADD", "register:40f0:8", ["const:bdaee0:8", "const:4:8"]]
- 00bdaee0 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bdb164 ["INT_ADD", "register:40f0:8", ["const:bdb164:8", "const:4:8"]]
+ 00bdb164 ["CALL", null, ["callee:00c5c330:8"]]
- 00bdaee0 bytes 70040294
+ 00bdb164 bytes 73040294
- 00bdaf38 ["INT_ADD", "register:40f0:8", ["const:bdaf38:8", "const:4:8"]]
- 00bdaf38 ["CALL", null, ["callee:00c5bed0:8"]]
+ 00bdb1bc ["INT_ADD", "register:40f0:8", ["const:bdb1bc:8", "const:4:8"]]
+ 00bdb1bc ["CALL", null, ["callee:00c5bed0:8"]]
- 00bdaf38 bytes 42030294
+ 00bdb1bc bytes 45030294
- 00bdaf94 ["INT_ADD", "register:40f0:8", ["const:bdaf94:8", "const:4:8"]]
- 00bdaf94 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bdb218 ["INT_ADD", "register:40f0:8", ["const:bdb218:8", "const:4:8"]]
+ 00bdb218 ["CALL", null, ["callee:00c5c330:8"]]
- 00bdaf94 bytes 43040294
+ 00bdb218 bytes 46040294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fae2b0391547a0453cd6292f31b3d8be"></a>

### [`00bdb01c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdb01c.md) → [`00bdb2a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb2a0.md) _ZN8firebase4auth13OAuthProvider13GetCredentialEPKcS3_S3_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c5bc40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bc40.md) [`00c5bd40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd40.md) [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md) [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md) [`00c5c120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c120.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c5bed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bed0.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 93.81% / 新版 93.81%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdb2f0",
      "incomplete_value": false,
      "site": "00bdb2f4",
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
      "definition_site": "00bdb06c",
      "incomplete_value": false,
      "site": "00bdb070",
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
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdb34c",
      "incomplete_value": true,
      "site": "00bdb368",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdb0c8",
      "incomplete_value": true,
      "site": "00bdb0e4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:be8:8"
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
      "definition_site": "00bdb350",
      "incomplete_value": true,
      "site": "00bdb368",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e78:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdb0cc",
      "incomplete_value": true,
      "site": "00bdb0e4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:bf8:8"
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
      "00bdb2d4",
      "READ",
      [
        "storage",
        "01127db8",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdb2d8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00bdb19c"
      ]
    ],
    [
      "00bdb2f0",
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
      "00bdb2d4",
      "READ",
      [
        "storage",
        "01128038",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdb2d8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00bdb420"
      ]
    ],
    [
      "00bdb2f0",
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

- 旧版 [`00bdb070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdb01c.md#insn-00bdb070) · [`00bdb0e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdb01c.md#insn-00bdb0e4) · [`00bdb154`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdb01c.md#insn-00bdb154)
- 新版 [`00bdb2f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb2a0.md#insn-00bdb2f4) · [`00bdb368`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb2a0.md#insn-00bdb368) · [`00bdb3d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb2a0.md#insn-00bdb3d8)

~~~diff
- 00bdb070 ["INT_ADD", "register:40f0:8", ["const:bdb070:8", "const:4:8"]]
- 00bdb070 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bdb2f4 ["INT_ADD", "register:40f0:8", ["const:bdb2f4:8", "const:4:8"]]
+ 00bdb2f4 ["CALL", null, ["callee:00c5c330:8"]]
- 00bdb070 bytes 0c040294
+ 00bdb2f4 bytes 0f040294
- 00bdb0e4 ["INT_ADD", "register:40f0:8", ["const:bdb0e4:8", "const:4:8"]]
- 00bdb0e4 ["CALL", null, ["callee:00c5bed0:8"]]
+ 00bdb368 ["INT_ADD", "register:40f0:8", ["const:bdb368:8", "const:4:8"]]
+ 00bdb368 ["CALL", null, ["callee:00c5bed0:8"]]
- 00bdb0e4 bytes d7020294
+ 00bdb368 bytes da020294
- 00bdb154 ["INT_ADD", "register:40f0:8", ["const:bdb154:8", "const:4:8"]]
- 00bdb154 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bdb3d8 ["INT_ADD", "register:40f0:8", ["const:bdb3d8:8", "const:4:8"]]
+ 00bdb3d8 ["CALL", null, ["callee:00c5c330:8"]]
- 00bdb154 bytes d3030294
+ 00bdb3d8 bytes d6030294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8c587e3e8d5ee810c9a6ecb3f72dba1b"></a>

### [`00bdb1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdb1e0.md) → [`00bdb464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb464.md) _ZN8firebase4auth13OAuthProvider13GetCredentialEPKcS3_S3_S3_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 7件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00c5bc40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bc40.md) [`00c5bd40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd40.md) [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md) [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00c5bed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bed0.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.16% / 新版 97.16%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件

アドレスに依存する影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdb4b8",
      "incomplete_value": false,
      "site": "00bdb4bc",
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
      "definition_site": "00bdb234",
      "incomplete_value": false,
      "site": "00bdb238",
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
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdb514",
      "incomplete_value": true,
      "site": "00bdb528",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdb290",
      "incomplete_value": true,
      "site": "00bdb2a4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:be8:8"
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
      "definition_site": "00bdb518",
      "incomplete_value": true,
      "site": "00bdb528",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e88:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdb294",
      "incomplete_value": true,
      "site": "00bdb2a4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:c08:8"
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
      "00bdb498",
      "READ",
      [
        "storage",
        "01127db8",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdb4b8",
      "PARAM",
      [
        "storage",
        "002b2653",
        null,
        "string"
      ]
    ],
    [
      "00bdb514",
      "READ",
      [
        "storage",
        "01127be8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdb498",
      "READ",
      [
        "storage",
        "01128038",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdb4b8",
      "PARAM",
      [
        "storage",
        "002b25c8",
        null,
        "string"
      ]
    ],
    [
      "00bdb514",
      "READ",
      [
        "storage",
        "01127e68",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdb238`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdb1e0.md#insn-00bdb238) · [`00bdb2a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdb1e0.md#insn-00bdb2a4) · [`00bdb2d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdb1e0.md#insn-00bdb2d0)
- 新版 [`00bdb4bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb464.md#insn-00bdb4bc) · [`00bdb528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb464.md#insn-00bdb528) · [`00bdb554`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb464.md#insn-00bdb554)

~~~diff
- 00bdb238 ["INT_ADD", "register:40f0:8", ["const:bdb238:8", "const:4:8"]]
- 00bdb238 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bdb4bc ["INT_ADD", "register:40f0:8", ["const:bdb4bc:8", "const:4:8"]]
+ 00bdb4bc ["CALL", null, ["callee:00c5c330:8"]]
- 00bdb238 bytes 9a030294
+ 00bdb4bc bytes 9d030294
- 00bdb2a4 ["INT_ADD", "register:40f0:8", ["const:bdb2a4:8", "const:4:8"]]
- 00bdb2a4 ["CALL", null, ["callee:00c5bed0:8"]]
+ 00bdb528 ["INT_ADD", "register:40f0:8", ["const:bdb528:8", "const:4:8"]]
+ 00bdb528 ["CALL", null, ["callee:00c5bed0:8"]]
- 00bdb2a4 bytes 67020294
+ 00bdb528 bytes 6a020294
- 00bdb2d0 ["INT_ADD", "register:40f0:8", ["const:bdb2d0:8", "const:4:8"]]
- 00bdb2d0 ["CALL", null, ["callee:00497ba4:8"]]
+ 00bdb554 ["INT_ADD", "register:40f0:8", ["const:bdb554:8", "const:4:8"]]
+ 00bdb554 ["CALL", null, ["callee:00497ba4:8"]]
- 00bdb2d0 bytes 31f2e297
+ 00bdb554 bytes 94f1e297
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bc6b6c71d210db1f12984e8349fdb7bd"></a>

### [`00bdb4a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdb4a0.md) → [`00bdb724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb724.md) _ZN8firebase4auth22GameCenterAuthProvider13GetCredentialEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 10件 [`00bdd4b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bdd4b8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5bb30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bb30.md) [`00c5bea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bea0.md)
- 新版 呼出元 0件  · 呼出先 10件 [`00bdd73c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd73c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdc0.md) [`00c5c130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c130.md)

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
      "definition_site": "00bdb76c",
      "incomplete_value": true,
      "site": "00bdb780",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:d60:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdb4e8",
      "incomplete_value": true,
      "site": "00bdb4fc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ad0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 4
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdb7a8",
      "incomplete_value": true,
      "site": "00bdb7bc",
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
            "const:cd7:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdb524",
      "incomplete_value": true,
      "site": "00bdb538",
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
            "const:d7a:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 4
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdb7cc",
      "incomplete_value": false,
      "site": "00bdb7d0",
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
            "const:917:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdb548",
      "incomplete_value": false,
      "site": "00bdb54c",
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
            "const:a36:8"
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
      "00bdb76c",
      "READ",
      [
        "storage",
        "00c9cad0",
        null,
        "pointer"
      ]
    ],
    [
      "00bdb76c",
      "PARAM",
      [
        "storage",
        "00bdd4b8",
        "_ZN8firebase26ReferenceCountedFutureImpl7DeleteTINS_4auth10CredentialEEEvPv",
        null
      ]
    ],
    [
      "00bdb7a8",
      "PARAM",
      [
        "storage",
        "002b9d7a",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bdb76c",
      "READ",
      [
        "storage",
        "00c9cd60",
        null,
        "pointer"
      ]
    ],
    [
      "00bdb76c",
      "PARAM",
      [
        "storage",
        "00bdd73c",
        "_ZN8firebase26ReferenceCountedFutureImpl7DeleteTINS_4auth10CredentialEEEvPv",
        null
      ]
    ],
    [
      "00bdb7a8",
      "PARAM",
      [
        "storage",
        "002b9cd7",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdb4fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdb4a0.md#insn-00bdb4fc) · [`00bdb538`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdb4a0.md#insn-00bdb538) · [`00bdb54c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdb4a0.md#insn-00bdb54c)
- 新版 [`00bdb780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb724.md#insn-00bdb780) · [`00bdb7bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb724.md#insn-00bdb7bc) · [`00bdb7d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb724.md#insn-00bdb7d0)

~~~diff
- 00bdb4fc ["INT_ADD", "register:40f0:8", ["const:bdb4fc:8", "const:4:8"]]
- 00bdb4fc ["CALL", null, ["callee:00c5c170:8"]]
+ 00bdb780 ["INT_ADD", "register:40f0:8", ["const:bdb780:8", "const:4:8"]]
+ 00bdb780 ["CALL", null, ["callee:00c5c170:8"]]
- 00bdb4fc bytes 79020294
+ 00bdb780 bytes 7c020294
- 00bdb538 ["INT_ADD", "register:40f0:8", ["const:bdb538:8", "const:4:8"]]
- 00bdb538 ["CALL", null, ["callee:00c5f100:8"]]
+ 00bdb7bc ["INT_ADD", "register:40f0:8", ["const:bdb7bc:8", "const:4:8"]]
+ 00bdb7bc ["CALL", null, ["callee:00c5f100:8"]]
- 00bdb538 bytes 4e0e0294
+ 00bdb7bc bytes 510e0294
- 00bdb54c ["INT_ADD", "register:40f0:8", ["const:bdb54c:8", "const:4:8"]]
- 00bdb54c ["CALL", null, ["callee:00c5c330:8"]]
+ 00bdb7d0 ["INT_ADD", "register:40f0:8", ["const:bdb7d0:8", "const:4:8"]]
+ 00bdb7d0 ["CALL", null, ["callee:00c5c330:8"]]
- 00bdb54c bytes d5020294
+ 00bdb7d0 bytes d8020294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-96a4c457c416eca9060814f24fb112f0"></a>

### [`00bdb6e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdb6e8.md) → [`00bdb96c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb96c.md) _ZN8firebase4auth22GameCenterAuthProvider21IsPlayerAuthenticatedEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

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
      "definition_site": "00bdb978",
      "incomplete_value": false,
      "site": "00bdb97c",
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
            "const:917:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdb6f4",
      "incomplete_value": false,
      "site": "00bdb6f8",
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
            "const:a36:8"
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
      "00bdb978",
      "PARAM",
      [
        "storage",
        "002b4a36",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bdb978",
      "PARAM",
      [
        "storage",
        "002b4917",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdb6f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdb6e8.md#insn-00bdb6f8) · [`00bdb6f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdb6e8.md#insn-00bdb6f4)
- 新版 [`00bdb97c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb96c.md#insn-00bdb97c) · [`00bdb978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb96c.md#insn-00bdb978)

~~~diff
- 00bdb6f8 ["INT_ADD", "register:40f0:8", ["const:bdb6f8:8", "const:4:8"]]
- 00bdb6f8 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bdb97c ["INT_ADD", "register:40f0:8", ["const:bdb97c:8", "const:4:8"]]
+ 00bdb97c ["CALL", null, ["callee:00c5c330:8"]]
- 00bdb6f8 bytes 6a020294
+ 00bdb97c bytes 6d020294
- 00bdb6f4 ["COPY", "tmp:0:8", ["const:a36:8"]]
- 00bdb6f4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bdb6f4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bdb6f4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bdb978 ["COPY", "tmp:0:8", ["const:917:8"]]
+ 00bdb978 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bdb978 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bdb978 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bdb6f4 bytes 00d82891
+ 00bdb978 bytes 005c2491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d623a332130f3addf4e0d94c32577c12"></a>

### [`00bdb734`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdb734.md) → [`00bdb9b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb9b8.md) _ZN8firebase4auth17PhoneAuthProvider19ForceResendingTokenD2Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md) [`00c5c120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c120.md) [`00c5c300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c300.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md) [`00c5c590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c590.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.15% / 新版 96.15%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdb9e4",
      "incomplete_value": false,
      "site": "00bdb9e8",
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
      "definition_site": "00bdb760",
      "incomplete_value": false,
      "site": "00bdb764",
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
      "00bdb9e4",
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
      "00bdb9e4",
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

- 旧版 [`00bdb764`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdb734.md#insn-00bdb764) · [`00bdb750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdb734.md#insn-00bdb750) · [`00bdb760`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdb734.md#insn-00bdb760)
- 新版 [`00bdb9e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb9b8.md#insn-00bdb9e8) · [`00bdb9d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb9b8.md#insn-00bdb9d4) · [`00bdb9e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb9b8.md#insn-00bdb9e4)

~~~diff
- 00bdb764 ["INT_ADD", "register:40f0:8", ["const:bdb764:8", "const:4:8"]]
- 00bdb764 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bdb9e8 ["INT_ADD", "register:40f0:8", ["const:bdb9e8:8", "const:4:8"]]
+ 00bdb9e8 ["CALL", null, ["callee:00c5c330:8"]]
- 00bdb764 bytes 4f020294
+ 00bdb9e8 bytes 52020294
- 00bdb750 ["INT_ADD", "register:40f0:8", ["const:bdb750:8", "const:4:8"]]
- 00bdb750 ["CALL", null, ["callee:00c5c590:8"]]
+ 00bdb9d4 ["INT_ADD", "register:40f0:8", ["const:bdb9d4:8", "const:4:8"]]
+ 00bdb9d4 ["CALL", null, ["callee:00c5c590:8"]]
- 00bdb750 bytes ec020294
+ 00bdb9d4 bytes ef020294
- 00bdb760 ["COPY", "tmp:0:8", ["const:653:8"]]
- 00bdb760 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bdb760 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bdb760 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bdb9e4 ["COPY", "tmp:0:8", ["const:5c8:8"]]
+ 00bdb9e4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bdb9e4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bdb9e4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bdb760 bytes 004c1991
+ 00bdb9e4 bytes 00201791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bce33b80ed15df28523a1da6dd1d3426"></a>

### [`00bdb7d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdb7d8.md) → [`00bdba5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdba5c.md) _ZN8firebase4auth23ForceResendingTokenData6SetRefEP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5eee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5eee0.md) · 呼出先 3件 [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md) [`00c5c120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c120.md) [`00c5c300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c300.md)
- 新版 呼出元 1件 [`00c5f170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f170.md) · 呼出先 3件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md) [`00c5c590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c590.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.12% / 新版 95.12%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdba8c",
      "incomplete_value": false,
      "site": "00bdba90",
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
      "definition_site": "00bdb808",
      "incomplete_value": false,
      "site": "00bdb80c",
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
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdbac0",
      "incomplete_value": false,
      "site": "00bdbac4",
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
      "definition_site": "00bdb83c",
      "incomplete_value": false,
      "site": "00bdb840",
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
      "00bdba8c",
      "PARAM",
      [
        "storage",
        "002b2653",
        null,
        "string"
      ]
    ],
    [
      "00bdbac0",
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
      "00bdba8c",
      "PARAM",
      [
        "storage",
        "002b25c8",
        null,
        "string"
      ]
    ],
    [
      "00bdbac0",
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

- 旧版 [`00bdb80c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdb7d8.md#insn-00bdb80c) · [`00bdb840`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdb7d8.md#insn-00bdb840) · [`00bdb7f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdb7d8.md#insn-00bdb7f8)
- 新版 [`00bdba90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdba5c.md#insn-00bdba90) · [`00bdbac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdba5c.md#insn-00bdbac4) · [`00bdba7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdba5c.md#insn-00bdba7c)

~~~diff
- 00bdb80c ["INT_ADD", "register:40f0:8", ["const:bdb80c:8", "const:4:8"]]
- 00bdb80c ["CALL", null, ["callee:00c5c330:8"]]
+ 00bdba90 ["INT_ADD", "register:40f0:8", ["const:bdba90:8", "const:4:8"]]
+ 00bdba90 ["CALL", null, ["callee:00c5c330:8"]]
- 00bdb80c bytes 25020294
+ 00bdba90 bytes 28020294
- 00bdb840 ["INT_ADD", "register:40f0:8", ["const:bdb840:8", "const:4:8"]]
- 00bdb840 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bdbac4 ["INT_ADD", "register:40f0:8", ["const:bdbac4:8", "const:4:8"]]
+ 00bdbac4 ["CALL", null, ["callee:00c5c330:8"]]
- 00bdb840 bytes 18020294
+ 00bdbac4 bytes 1b020294
- 00bdb7f8 ["INT_ADD", "register:40f0:8", ["const:bdb7f8:8", "const:4:8"]]
- 00bdb7f8 ["CALL", null, ["callee:00c5c590:8"]]
+ 00bdba7c ["INT_ADD", "register:40f0:8", ["const:bdba7c:8", "const:4:8"]]
+ 00bdba7c ["CALL", null, ["callee:00c5c590:8"]]
- 00bdb7f8 bytes c2020294
+ 00bdba7c bytes c5020294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-54e885b93ec1047ace1d90fbdfdccbdc"></a>

### [`00bdb8ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdb8ac.md) → [`00bdbb30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbb30.md) _ZNK8firebase4auth17PhoneAuthProvider19ForceResendingTokeneqERKS2_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md) [`00c5c120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c120.md) [`00c5c300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c300.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md) [`00c5c590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c590.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.30% / 新版 96.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdbb58",
      "incomplete_value": false,
      "site": "00bdbb5c",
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
      "definition_site": "00bdb8d4",
      "incomplete_value": false,
      "site": "00bdb8d8",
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
      "00bdbb58",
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
      "00bdbb58",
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

- 旧版 [`00bdb8d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdb8ac.md#insn-00bdb8d8) · [`00bdb8c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdb8ac.md#insn-00bdb8c4) · [`00bdb8d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdb8ac.md#insn-00bdb8d4)
- 新版 [`00bdbb5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbb30.md#insn-00bdbb5c) · [`00bdbb48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbb30.md#insn-00bdbb48) · [`00bdbb58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbb30.md#insn-00bdbb58)

~~~diff
- 00bdb8d8 ["INT_ADD", "register:40f0:8", ["const:bdb8d8:8", "const:4:8"]]
- 00bdb8d8 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bdbb5c ["INT_ADD", "register:40f0:8", ["const:bdbb5c:8", "const:4:8"]]
+ 00bdbb5c ["CALL", null, ["callee:00c5c330:8"]]
- 00bdb8d8 bytes f2010294
+ 00bdbb5c bytes f5010294
- 00bdb8c4 ["INT_ADD", "register:40f0:8", ["const:bdb8c4:8", "const:4:8"]]
- 00bdb8c4 ["CALL", null, ["callee:00c5c590:8"]]
+ 00bdbb48 ["INT_ADD", "register:40f0:8", ["const:bdbb48:8", "const:4:8"]]
+ 00bdbb48 ["CALL", null, ["callee:00c5c590:8"]]
- 00bdb8c4 bytes 8f020294
+ 00bdbb48 bytes 92020294
- 00bdb8d4 ["COPY", "tmp:0:8", ["const:653:8"]]
- 00bdb8d4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bdb8d4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bdb8d4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bdbb58 ["COPY", "tmp:0:8", ["const:5c8:8"]]
+ 00bdbb58 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bdbb58 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bdbb58 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bdb8d4 bytes 004c1991
+ 00bdbb58 bytes 00201791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-746d5f1fe26b057650a8e7d1853acd0c"></a>

### [`00bdb918`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdb918.md) → [`00bdbb9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbb9c.md) _ZNK8firebase4auth17PhoneAuthProvider19ForceResendingTokenneERKS2_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md) [`00c5c120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c120.md) [`00c5c300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c300.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md) [`00c5c590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c590.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.30% / 新版 96.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdbbc4",
      "incomplete_value": false,
      "site": "00bdbbc8",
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
      "definition_site": "00bdb940",
      "incomplete_value": false,
      "site": "00bdb944",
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
      "00bdbbc4",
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
      "00bdbbc4",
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

- 旧版 [`00bdb944`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdb918.md#insn-00bdb944) · [`00bdb930`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdb918.md#insn-00bdb930) · [`00bdb940`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdb918.md#insn-00bdb940)
- 新版 [`00bdbbc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbb9c.md#insn-00bdbbc8) · [`00bdbbb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbb9c.md#insn-00bdbbb4) · [`00bdbbc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbb9c.md#insn-00bdbbc4)

~~~diff
- 00bdb944 ["INT_ADD", "register:40f0:8", ["const:bdb944:8", "const:4:8"]]
- 00bdb944 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bdbbc8 ["INT_ADD", "register:40f0:8", ["const:bdbbc8:8", "const:4:8"]]
+ 00bdbbc8 ["CALL", null, ["callee:00c5c330:8"]]
- 00bdb944 bytes d7010294
+ 00bdbbc8 bytes da010294
- 00bdb930 ["INT_ADD", "register:40f0:8", ["const:bdb930:8", "const:4:8"]]
- 00bdb930 ["CALL", null, ["callee:00c5c590:8"]]
+ 00bdbbb4 ["INT_ADD", "register:40f0:8", ["const:bdbbb4:8", "const:4:8"]]
+ 00bdbbb4 ["CALL", null, ["callee:00c5c590:8"]]
- 00bdb930 bytes 74020294
+ 00bdbbb4 bytes 77020294
- 00bdb940 ["COPY", "tmp:0:8", ["const:653:8"]]
- 00bdb940 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bdb940 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bdb940 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bdbbc4 ["COPY", "tmp:0:8", ["const:5c8:8"]]
+ 00bdbbc4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bdbbc4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bdbbc4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bdb940 bytes 004c1991
+ 00bdbbc4 bytes 00201791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6ff5110e0342ee1c9364999af3381d34"></a>

### [`00bdb98c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdb98c.md) → [`00bdbc10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbc10.md) _ZN8firebase4auth17PhoneAuthProviderD1Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5ea60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ea60.md) · 呼出先 4件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md) [`00c5c120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c120.md) [`00c5c300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c300.md)
- 新版 呼出元 1件 [`00c5ecf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ecf0.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md) [`00c5c590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c590.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.30% / 新版 96.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdbc38",
      "incomplete_value": false,
      "site": "00bdbc3c",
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
      "definition_site": "00bdb9b4",
      "incomplete_value": false,
      "site": "00bdb9b8",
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
      "00bdbc38",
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
      "00bdbc38",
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

- 旧版 [`00bdb9b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdb98c.md#insn-00bdb9b8) · [`00bdb9a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdb98c.md#insn-00bdb9a4) · [`00bdb9b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdb98c.md#insn-00bdb9b4)
- 新版 [`00bdbc3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbc10.md#insn-00bdbc3c) · [`00bdbc28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbc10.md#insn-00bdbc28) · [`00bdbc38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbc10.md#insn-00bdbc38)

~~~diff
- 00bdb9b8 ["INT_ADD", "register:40f0:8", ["const:bdb9b8:8", "const:4:8"]]
- 00bdb9b8 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bdbc3c ["INT_ADD", "register:40f0:8", ["const:bdbc3c:8", "const:4:8"]]
+ 00bdbc3c ["CALL", null, ["callee:00c5c330:8"]]
- 00bdb9b8 bytes ba010294
+ 00bdbc3c bytes bd010294
- 00bdb9a4 ["INT_ADD", "register:40f0:8", ["const:bdb9a4:8", "const:4:8"]]
- 00bdb9a4 ["CALL", null, ["callee:00c5c590:8"]]
+ 00bdbc28 ["INT_ADD", "register:40f0:8", ["const:bdbc28:8", "const:4:8"]]
+ 00bdbc28 ["CALL", null, ["callee:00c5c590:8"]]
- 00bdb9a4 bytes 57020294
+ 00bdbc28 bytes 5a020294
- 00bdb9b4 ["COPY", "tmp:0:8", ["const:653:8"]]
- 00bdb9b4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bdb9b4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bdb9b4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bdbc38 ["COPY", "tmp:0:8", ["const:5c8:8"]]
+ 00bdbc38 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bdbc38 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bdbc38 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bdb9b4 bytes 004c1991
+ 00bdbc38 bytes 00201791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bad7a6d8fa52ed0561633ab1585cc2b3"></a>

### [`00bdb9fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdb9fc.md) → [`00bdbc80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbc80.md) _ZN8firebase4auth17PhoneAuthProvider8ListenerC2Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`00589a54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589a54.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md) [`00c5c120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c120.md) [`00c5c300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c300.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00589a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589a64.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md) [`00c5c590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c590.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 91.89% / 新版 91.89%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bdbc98",
      "incomplete_value": true,
      "site": "00bdbc9c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "00bdba14",
      "incomplete_value": true,
      "site": "00bdba18",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "00bdbcc0",
      "incomplete_value": false,
      "site": "00bdbcc4",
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
      "definition_site": "00bdba3c",
      "incomplete_value": false,
      "site": "00bdba40",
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
    "ordinal": 2,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdbcd8",
      "incomplete_value": true,
      "site": "00bdbce8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ff0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdba54",
      "incomplete_value": true,
      "site": "00bdba64",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:d70:8"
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
      "00bdbc90",
      "READ",
      [
        "storage",
        "00c9cae0",
        null,
        "pointer"
      ]
    ],
    [
      "00bdbc9c",
      "DATA",
      [
        "storage",
        "00c935e0",
        null,
        "undefined1[64]"
      ]
    ],
    [
      "00bdbcc0",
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
      "00bdbc90",
      "READ",
      [
        "storage",
        "00c9cd70",
        null,
        "pointer"
      ]
    ],
    [
      "00bdbc9c",
      "DATA",
      [
        "storage",
        "00c93870",
        null,
        "undefined1[64]"
      ]
    ],
    [
      "00bdbcc0",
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

- 旧版 [`00bdba40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdb9fc.md#insn-00bdba40) · [`00bdba64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdb9fc.md#insn-00bdba64) · [`00bdba0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdb9fc.md#insn-00bdba0c)
- 新版 [`00bdbcc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbc80.md#insn-00bdbcc4) · [`00bdbce8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbc80.md#insn-00bdbce8) · [`00bdbc90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbc80.md#insn-00bdbc90)

~~~diff
- 00bdba40 ["INT_ADD", "register:40f0:8", ["const:bdba40:8", "const:4:8"]]
- 00bdba40 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bdbcc4 ["INT_ADD", "register:40f0:8", ["const:bdbcc4:8", "const:4:8"]]
+ 00bdbcc4 ["CALL", null, ["callee:00c5c330:8"]]
- 00bdba40 bytes 98010294
+ 00bdbcc4 bytes 9b010294
- 00bdba64 ["INT_ADD", "register:40f0:8", ["const:bdba64:8", "const:4:8"]]
- 00bdba64 ["CALL", null, ["callee:00589a64:8"]]
+ 00bdbce8 ["INT_ADD", "register:40f0:8", ["const:bdbce8:8", "const:4:8"]]
+ 00bdbce8 ["CALL", null, ["callee:00589a64:8"]]
- 00bdba64 bytes fcb7e697
+ 00bdbce8 bytes 5fb7e697
- 00bdba0c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:ae0:8"]]
- 00bdba0c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bdbc90 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:d70:8"]]
+ 00bdbc90 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bdba0c bytes 087145f9
+ 00bdbc90 bytes 08b946f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ecc5a94d00b25ff78b0dd4c1ab156088"></a>

### [`00bdba90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdba90.md) → [`00bdbd14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbd14.md) _ZN8firebase4auth17PhoneAuthProvider8ListenerD2Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`0057504c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/0057504c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md) [`00c5c120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c120.md) [`00c5c300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c300.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md) [`00c5c590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c590.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.22% / 新版 97.22%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

アドレスに依存する影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bdbd2c",
      "incomplete_value": true,
      "site": "00bdbd30",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "00bdbaa8",
      "incomplete_value": true,
      "site": "00bdbaac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "00bdbd44",
      "incomplete_value": false,
      "site": "00bdbd48",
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
      "definition_site": "00bdbac0",
      "incomplete_value": false,
      "site": "00bdbac4",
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
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdbd5c",
      "incomplete_value": true,
      "site": "00bdbd68",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1128000:8"
              ],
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
      "definition_site": "00bdbad8",
      "incomplete_value": true,
      "site": "00bdbae4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:d88:8"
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
      "00bdbd24",
      "READ",
      [
        "storage",
        "00c9cae0",
        null,
        "pointer"
      ]
    ],
    [
      "00bdbd30",
      "DATA",
      [
        "storage",
        "00c935e0",
        null,
        "undefined1[64]"
      ]
    ],
    [
      "00bdbd44",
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
      "00bdbd24",
      "READ",
      [
        "storage",
        "00c9cd70",
        null,
        "pointer"
      ]
    ],
    [
      "00bdbd30",
      "DATA",
      [
        "storage",
        "00c93870",
        null,
        "undefined1[64]"
      ]
    ],
    [
      "00bdbd44",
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

- 旧版 [`00bdbac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdba90.md#insn-00bdbac4) · [`00bdbae4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdba90.md#insn-00bdbae4) · [`00bdbaa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdba90.md#insn-00bdbaa0)
- 新版 [`00bdbd48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbd14.md#insn-00bdbd48) · [`00bdbd68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbd14.md#insn-00bdbd68) · [`00bdbd24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbd14.md#insn-00bdbd24)

~~~diff
- 00bdbac4 ["INT_ADD", "register:40f0:8", ["const:bdbac4:8", "const:4:8"]]
- 00bdbac4 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bdbd48 ["INT_ADD", "register:40f0:8", ["const:bdbd48:8", "const:4:8"]]
+ 00bdbd48 ["CALL", null, ["callee:00c5c330:8"]]
- 00bdbac4 bytes 77010294
+ 00bdbd48 bytes 7a010294
- 00bdbae4 ["INT_ADD", "register:40f0:8", ["const:bdbae4:8", "const:4:8"]]
- 00bdbae4 ["CALL", null, ["callee:0057505c:8"]]
+ 00bdbd68 ["INT_ADD", "register:40f0:8", ["const:bdbd68:8", "const:4:8"]]
+ 00bdbd68 ["CALL", null, ["callee:0057505c:8"]]
- 00bdbae4 bytes 5a65e697
+ 00bdbd68 bytes bd64e697
- 00bdbaa0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:ae0:8"]]
- 00bdbaa0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bdbd24 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:d70:8"]]
+ 00bdbd24 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bdbaa0 bytes 087145f9
+ 00bdbd24 bytes 08b946f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a7d49072961b3cf57e915f74c66a6ce4"></a>

### [`00bdbb28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdbb28.md) → [`00bdbdac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbdac.md) _ZN8firebase4auth17PhoneAuthProvider17VerifyPhoneNumberERKNS0_16PhoneAuthOptionsEPNS1_8ListenerE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 11件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00589a54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589a54.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md)
- 新版 呼出元 0件  · 呼出先 11件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00589a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589a64.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.81% / 新版 96.81%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 10件

アドレスに依存する影響 `call_argument_candidate` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdbe18",
      "incomplete_value": true,
      "site": "00bdbe30",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:eb8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdbb94",
      "incomplete_value": true,
      "site": "00bdbbac",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:c38:8"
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
      "definition_site": "00bdbe24",
      "incomplete_value": true,
      "site": "00bdbe30",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ec8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdbba0",
      "incomplete_value": true,
      "site": "00bdbbac",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:c48:8"
              ]
            ]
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
      "definition_site": "00bdbe80",
      "incomplete_value": false,
      "site": "00bdbe88",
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
            "const:1ba:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdbbfc",
      "incomplete_value": false,
      "site": "00bdbc04",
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
            "const:25d:8"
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
      "00bdbe18",
      "READ",
      [
        "storage",
        "01127c38",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdbe24",
      "READ",
      [
        "storage",
        "01127c48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdbe80",
      "PARAM",
      [
        "storage",
        "002bc25d",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bdbe18",
      "READ",
      [
        "storage",
        "01127eb8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdbe24",
      "READ",
      [
        "storage",
        "01127ec8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdbe80",
      "PARAM",
      [
        "storage",
        "002bc1ba",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdbb94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdbb28.md#insn-00bdbb94) · [`00bdbbac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdbb28.md#insn-00bdbbac) · [`00bdbbcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdbb28.md#insn-00bdbbcc)
- 新版 [`00bdbe18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbdac.md#insn-00bdbe18) · [`00bdbe30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbdac.md#insn-00bdbe30) · [`00bdbe50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbdac.md#insn-00bdbe50)

~~~diff
- 00bdbb94 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:c38:8"]]
- 00bdbb94 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bdbe18 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:eb8:8"]]
+ 00bdbe18 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bdbb94 bytes 211d46f9
+ 00bdbe18 bytes 215d47f9
- 00bdbbac ["INT_ADD", "register:40f0:8", ["const:bdbbac:8", "const:4:8"]]
- 00bdbbac ["CALL", null, ["callee:00589a64:8"]]
+ 00bdbe30 ["INT_ADD", "register:40f0:8", ["const:bdbe30:8", "const:4:8"]]
+ 00bdbe30 ["CALL", null, ["callee:00589a64:8"]]
- 00bdbbac bytes aab7e697
+ 00bdbe30 bytes 0db7e697
- 00bdbbcc ["INT_ADD", "register:40f0:8", ["const:bdbbcc:8", "const:4:8"]]
- 00bdbbcc ["CALL", null, ["callee:00c5c8f0:8"]]
+ 00bdbe50 ["INT_ADD", "register:40f0:8", ["const:bdbe50:8", "const:4:8"]]
+ 00bdbe50 ["CALL", null, ["callee:00c5c8f0:8"]]
- 00bdbbcc bytes a5020294
+ 00bdbe50 bytes a8020294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bf7c04055e12411895a0aba4502e289c"></a>

### [`00bdc048`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdc/00bdc048.md) → [`00bdc2cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdc2cc.md) _ZN8firebase4auth17PhoneAuthProvider13GetCredentialEPKcS3_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 8件 [`00c5bc40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bc40.md) [`00c5bd40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd40.md) [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md) [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md) [`00c5c120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c120.md)
- 新版 呼出元 0件  · 呼出先 8件 [`00c5bed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bed0.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.79% / 新版 95.79%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdc344",
      "incomplete_value": true,
      "site": "00bdc35c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f10:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdc0c0",
      "incomplete_value": true,
      "site": "00bdc0d8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:c90:8"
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
      "definition_site": "00bdc348",
      "incomplete_value": true,
      "site": "00bdc35c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f28:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdc0c4",
      "incomplete_value": true,
      "site": "00bdc0d8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ca8:8"
              ]
            ]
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
      "definition_site": "00bdc3b4",
      "incomplete_value": false,
      "site": "00bdc3b8",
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
      "definition_site": "00bdc130",
      "incomplete_value": false,
      "site": "00bdc134",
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
      "00bdc2f4",
      "READ",
      [
        "storage",
        "01127db8",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdc344",
      "READ",
      [
        "storage",
        "01127c90",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdc348",
      "READ",
      [
        "storage",
        "01127ca8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdc2f4",
      "READ",
      [
        "storage",
        "01128038",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdc344",
      "READ",
      [
        "storage",
        "01127f10",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdc348",
      "READ",
      [
        "storage",
        "01127f28",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdc0d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdc/00bdc048.md#insn-00bdc0d8) · [`00bdc134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdc/00bdc048.md#insn-00bdc134) · [`00bdc19c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdc/00bdc048.md#insn-00bdc19c)
- 新版 [`00bdc35c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdc2cc.md#insn-00bdc35c) · [`00bdc3b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdc2cc.md#insn-00bdc3b8) · [`00bdc420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdc2cc.md#insn-00bdc420)

~~~diff
- 00bdc0d8 ["INT_ADD", "register:40f0:8", ["const:bdc0d8:8", "const:4:8"]]
- 00bdc0d8 ["CALL", null, ["callee:00c5bed0:8"]]
+ 00bdc35c ["INT_ADD", "register:40f0:8", ["const:bdc35c:8", "const:4:8"]]
+ 00bdc35c ["CALL", null, ["callee:00c5bed0:8"]]
- 00bdc0d8 bytes dafe0194
+ 00bdc35c bytes ddfe0194
- 00bdc134 ["INT_ADD", "register:40f0:8", ["const:bdc134:8", "const:4:8"]]
- 00bdc134 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bdc3b8 ["INT_ADD", "register:40f0:8", ["const:bdc3b8:8", "const:4:8"]]
+ 00bdc3b8 ["CALL", null, ["callee:00c5c330:8"]]
- 00bdc134 bytes dbff0194
+ 00bdc3b8 bytes deff0194
- 00bdc19c ["INT_ADD", "register:40f0:8", ["const:bdc19c:8", "const:4:8"]]
- 00bdc19c ["CALL", null, ["callee:00c5bfd0:8"]]
+ 00bdc420 ["INT_ADD", "register:40f0:8", ["const:bdc420:8", "const:4:8"]]
+ 00bdc420 ["CALL", null, ["callee:00c5bfd0:8"]]
- 00bdc19c bytes e9fe0194
+ 00bdc420 bytes ecfe0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c457a281532f8082c91e0573061f5544"></a>

### [`00bdc264`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdc/00bdc264.md) → [`00bdc4e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdc4e8.md) _ZN8firebase4auth20JniAuthPhoneListener29nativeOnVerificationCompletedEP7_JNIEnvP8_jobjectlS5_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 7件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md) [`00c5c120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c120.md) [`00c5c300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c300.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md) [`00c5c590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c590.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.28% / 新版 98.28%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdc528",
      "incomplete_value": false,
      "site": "00bdc52c",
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
      "definition_site": "00bdc2a4",
      "incomplete_value": false,
      "site": "00bdc2a8",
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
      "00bdc528",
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
      "00bdc528",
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

- 旧版 [`00bdc2a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdc/00bdc264.md#insn-00bdc2a8) · [`00bdc294`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdc/00bdc264.md#insn-00bdc294) · [`00bdc2a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdc/00bdc264.md#insn-00bdc2a4)
- 新版 [`00bdc52c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdc4e8.md#insn-00bdc52c) · [`00bdc518`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdc4e8.md#insn-00bdc518) · [`00bdc528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdc4e8.md#insn-00bdc528)

~~~diff
- 00bdc2a8 ["INT_ADD", "register:40f0:8", ["const:bdc2a8:8", "const:4:8"]]
- 00bdc2a8 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bdc52c ["INT_ADD", "register:40f0:8", ["const:bdc52c:8", "const:4:8"]]
+ 00bdc52c ["CALL", null, ["callee:00c5c330:8"]]
- 00bdc2a8 bytes 7eff0194
+ 00bdc52c bytes 81ff0194
- 00bdc294 ["INT_ADD", "register:40f0:8", ["const:bdc294:8", "const:4:8"]]
- 00bdc294 ["CALL", null, ["callee:00c5c590:8"]]
+ 00bdc518 ["INT_ADD", "register:40f0:8", ["const:bdc518:8", "const:4:8"]]
+ 00bdc518 ["CALL", null, ["callee:00c5c590:8"]]
- 00bdc294 bytes 1b000294
+ 00bdc518 bytes 1e000294
- 00bdc2a4 ["COPY", "tmp:0:8", ["const:653:8"]]
- 00bdc2a4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bdc2a4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bdc2a4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bdc528 ["COPY", "tmp:0:8", ["const:5c8:8"]]
+ 00bdc528 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bdc528 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bdc528 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bdc2a4 bytes 004c1991
+ 00bdc528 bytes 00201791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-258fc121d3f2c612986a8fb39c79fbf0"></a>

### [`00bdc400`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdc/00bdc400.md) → [`00bdc684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdc684.md) _ZN8firebase4auth20JniAuthPhoneListener16nativeOnCodeSentEP7_JNIEnvP8_jobjectlP8_jstringS5_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 8件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md) [`00c5c120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c120.md)
- 新版 呼出元 0件  · 呼出先 8件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.41% / 新版 98.41%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdc72c",
      "incomplete_value": false,
      "site": "00bdc730",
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
      "definition_site": "00bdc4a8",
      "incomplete_value": false,
      "site": "00bdc4ac",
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
      "00bdc72c",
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
      "00bdc72c",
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

- 旧版 [`00bdc4ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdc/00bdc400.md#insn-00bdc4ac) · [`00bdc438`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdc/00bdc400.md#insn-00bdc438) · [`00bdc44c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdc/00bdc400.md#insn-00bdc44c)
- 新版 [`00bdc730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdc684.md#insn-00bdc730) · [`00bdc6bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdc684.md#insn-00bdc6bc) · [`00bdc6d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdc684.md#insn-00bdc6d0)

~~~diff
- 00bdc4ac ["INT_ADD", "register:40f0:8", ["const:bdc4ac:8", "const:4:8"]]
- 00bdc4ac ["CALL", null, ["callee:00c5c330:8"]]
+ 00bdc730 ["INT_ADD", "register:40f0:8", ["const:bdc730:8", "const:4:8"]]
+ 00bdc730 ["CALL", null, ["callee:00c5c330:8"]]
- 00bdc4ac bytes fdfe0194
+ 00bdc730 bytes 00ff0194
- 00bdc438 ["INT_ADD", "register:40f0:8", ["const:bdc438:8", "const:4:8"]]
- 00bdc438 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bdc6bc ["INT_ADD", "register:40f0:8", ["const:bdc6bc:8", "const:4:8"]]
+ 00bdc6bc ["CALL", null, ["callee:00c591c0:8"]]
- 00bdc438 bytes bef20194
+ 00bdc6bc bytes c1f20194
- 00bdc44c ["INT_ADD", "register:40f0:8", ["const:bdc44c:8", "const:4:8"]]
- 00bdc44c ["CALL", null, ["callee:00c5f170:8"]]
+ 00bdc6d0 ["INT_ADD", "register:40f0:8", ["const:bdc6d0:8", "const:4:8"]]
+ 00bdc6d0 ["CALL", null, ["callee:00c5f170:8"]]
- 00bdc44c bytes a50a0294
+ 00bdc6d0 bytes a80a0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-33ac3bd363129df793de377a0a5a643e"></a>

### [`00bdccc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdc/00bdccc8.md) → [`00bdcf4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdcf4c.md) FUN_00bdcf4c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`00bdc924`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdc/00bdc924.md) [`00bdcf08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdc/00bdcf08.md) [`00bdd1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bdd1e0.md) · 呼出先 9件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00589a54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589a54.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5bc40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bc40.md) [`00c5c050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c050.md)
- 新版 呼出元 3件 [`00bdcba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdcba8.md) [`00bdd18c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd18c.md) [`00bdd464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd464.md) · 呼出先 9件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00589a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589a64.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bed0.md) [`00c5c2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c2e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.61% / 新版 98.61%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdcfa8",
      "incomplete_value": true,
      "site": "00bdcfc0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdcd24",
      "incomplete_value": true,
      "site": "00bdcd3c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:be8:8"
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
      "definition_site": "00bdcfac",
      "incomplete_value": true,
      "site": "00bdcfc0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e80:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdcd28",
      "incomplete_value": true,
      "site": "00bdcd3c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:c00:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdd020",
      "incomplete_value": true,
      "site": "00bdd030",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f58:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdcd9c",
      "incomplete_value": true,
      "site": "00bdcdac",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:cd8:8"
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
      "00bdcfa8",
      "READ",
      [
        "storage",
        "01127be8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdcfac",
      "READ",
      [
        "storage",
        "01127c00",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdd020",
      "READ",
      [
        "storage",
        "01127cd8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdcfa8",
      "READ",
      [
        "storage",
        "01127e68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdcfac",
      "READ",
      [
        "storage",
        "01127e80",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdd020",
      "READ",
      [
        "storage",
        "01127f58",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdcd3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdc/00bdccc8.md#insn-00bdcd3c) · [`00bdcdac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdc/00bdccc8.md#insn-00bdcdac) · [`00bdce3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdc/00bdccc8.md#insn-00bdce3c)
- 新版 [`00bdcfc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdcf4c.md#insn-00bdcfc0) · [`00bdd030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdcf4c.md#insn-00bdd030) · [`00bdd0c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdcf4c.md#insn-00bdd0c0)

~~~diff
- 00bdcd3c ["INT_ADD", "register:40f0:8", ["const:bdcd3c:8", "const:4:8"]]
- 00bdcd3c ["CALL", null, ["callee:00c5bed0:8"]]
+ 00bdcfc0 ["INT_ADD", "register:40f0:8", ["const:bdcfc0:8", "const:4:8"]]
+ 00bdcfc0 ["CALL", null, ["callee:00c5bed0:8"]]
- 00bdcd3c bytes c1fb0194
+ 00bdcfc0 bytes c4fb0194
- 00bdcdac ["INT_ADD", "register:40f0:8", ["const:bdcdac:8", "const:4:8"]]
- 00bdcdac ["CALL", null, ["callee:00497ba4:8"]]
+ 00bdd030 ["INT_ADD", "register:40f0:8", ["const:bdd030:8", "const:4:8"]]
+ 00bdd030 ["CALL", null, ["callee:00497ba4:8"]]
- 00bdcdac bytes 7aebe297
+ 00bdd030 bytes ddeae297
- 00bdce3c ["INT_ADD", "register:40f0:8", ["const:bdce3c:8", "const:4:8"]]
- 00bdce3c ["CALL", null, ["callee:00497ba4:8"]]
+ 00bdd0c0 ["INT_ADD", "register:40f0:8", ["const:bdd0c0:8", "const:4:8"]]
+ 00bdd0c0 ["CALL", null, ["callee:00497ba4:8"]]
- 00bdce3c bytes 56ebe297
+ 00bdd0c0 bytes b9eae297
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-95ec55a5079f5ed941dc7e9020e6eaf6"></a>

### [`00bdd4e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bdd4e4.md) → [`00bdd768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd768.md) _ZN8firebase26ReferenceCountedFutureImpl16CompleteInternalIvZNS0_16CompleteInternalINS_4auth10CredentialEEEvRKNS_12FutureHandleEiPKcEUlPvE_E

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5ee70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ee70.md) · 呼出先 10件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bed0.md) [`00c5bef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bef0.md) [`00c5bf00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bf00.md)
- 新版 呼出元 1件 [`00c5f100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f100.md) · 呼出先 10件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c160.md) [`00c5c180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c180.md) [`00c5c190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c190.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.48% / 新版 98.48%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdd7cc",
      "incomplete_value": false,
      "site": "00bdd7d0",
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
            "const:c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdd548",
      "incomplete_value": false,
      "site": "00bdd54c",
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
            "const:1e0:8"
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
      "00bdd7cc",
      "PARAM",
      [
        "storage",
        "002a71e0",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bdd7cc",
      "PARAM",
      [
        "storage",
        "002a70c8",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdd54c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bdd4e4.md#insn-00bdd54c) · [`00bdd510`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bdd4e4.md#insn-00bdd510) · [`00bdd51c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bdd4e4.md#insn-00bdd51c)
- 新版 [`00bdd7d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd768.md#insn-00bdd7d0) · [`00bdd794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd768.md#insn-00bdd794) · [`00bdd7a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd768.md#insn-00bdd7a0)

~~~diff
- 00bdd54c ["INT_ADD", "register:40f0:8", ["const:bdd54c:8", "const:4:8"]]
- 00bdd54c ["CALL", null, ["callee:00c5c330:8"]]
+ 00bdd7d0 ["INT_ADD", "register:40f0:8", ["const:bdd7d0:8", "const:4:8"]]
+ 00bdd7d0 ["CALL", null, ["callee:00c5c330:8"]]
- 00bdd54c bytes d5fa0194
+ 00bdd7d0 bytes d8fa0194
- 00bdd510 ["INT_ADD", "register:40f0:8", ["const:bdd510:8", "const:4:8"]]
- 00bdd510 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bdd794 ["INT_ADD", "register:40f0:8", ["const:bdd794:8", "const:4:8"]]
+ 00bdd794 ["CALL", null, ["callee:00c5bd30:8"]]
- 00bdd510 bytes 64f90194
+ 00bdd794 bytes 67f90194
- 00bdd51c ["INT_ADD", "register:40f0:8", ["const:bdd51c:8", "const:4:8"]]
- 00bdd51c ["CALL", null, ["callee:00c5c1b0:8"]]
+ 00bdd7a0 ["INT_ADD", "register:40f0:8", ["const:bdd7a0:8", "const:4:8"]]
+ 00bdd7a0 ["CALL", null, ["callee:00c5c1b0:8"]]
- 00bdd51c bytes 81fa0194
+ 00bdd7a0 bytes 84fa0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3515851a7373912085c8ae90539f8907"></a>

### [`00bddce8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bddce8.md) → [`00bddf6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bddf6c.md) _ZN8firebase26ReferenceCountedFutureImpl16CompleteInternalINS_4auth10AuthResultEZNS2_35FederatedAuthProviderFutureCallbackIS3_EEvP7_JNIEnvP8

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5ee60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ee60.md) · 呼出先 10件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bed0.md) [`00c5bef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bef0.md) [`00c5bf00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bf00.md)
- 新版 呼出元 1件 [`00c5f0f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f0f0.md) · 呼出先 10件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c160.md) [`00c5c180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c180.md) [`00c5c190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c190.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.72% / 新版 98.72%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bddfd8",
      "incomplete_value": false,
      "site": "00bddfdc",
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
            "const:c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bddd54",
      "incomplete_value": false,
      "site": "00bddd58",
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
            "const:1e0:8"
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
      "00bddfd8",
      "PARAM",
      [
        "storage",
        "002a71e0",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bddfd8",
      "PARAM",
      [
        "storage",
        "002a70c8",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bddd58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bddce8.md#insn-00bddd58) · [`00bddd1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bddce8.md#insn-00bddd1c) · [`00bddd28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bddce8.md#insn-00bddd28)
- 新版 [`00bddfdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bddf6c.md#insn-00bddfdc) · [`00bddfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bddf6c.md#insn-00bddfa0) · [`00bddfac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bddf6c.md#insn-00bddfac)

~~~diff
- 00bddd58 ["INT_ADD", "register:40f0:8", ["const:bddd58:8", "const:4:8"]]
- 00bddd58 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bddfdc ["INT_ADD", "register:40f0:8", ["const:bddfdc:8", "const:4:8"]]
+ 00bddfdc ["CALL", null, ["callee:00c5c330:8"]]
- 00bddd58 bytes d2f80194
+ 00bddfdc bytes d5f80194
- 00bddd1c ["INT_ADD", "register:40f0:8", ["const:bddd1c:8", "const:4:8"]]
- 00bddd1c ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bddfa0 ["INT_ADD", "register:40f0:8", ["const:bddfa0:8", "const:4:8"]]
+ 00bddfa0 ["CALL", null, ["callee:00c5bd30:8"]]
- 00bddd1c bytes 61f70194
+ 00bddfa0 bytes 64f70194
- 00bddd28 ["INT_ADD", "register:40f0:8", ["const:bddd28:8", "const:4:8"]]
- 00bddd28 ["CALL", null, ["callee:00c5c1b0:8"]]
+ 00bddfac ["INT_ADD", "register:40f0:8", ["const:bddfac:8", "const:4:8"]]
+ 00bddfac ["CALL", null, ["callee:00c5c1b0:8"]]
- 00bddd28 bytes 7ef80194
+ 00bddfac bytes 81f80194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bcf2556036c1ab70e2fc8cb4d25546a9"></a>

### [`00bddea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bddea8.md) → [`00bde12c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde12c.md) _ZN8firebase4auth11tokenresult19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00bde158",
      "incomplete_value": true,
      "site": "00bde158",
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
            "const:40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdded4",
      "incomplete_value": true,
      "site": "00bdded4",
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
            "const:dc0:8"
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
      "definition_site": "00bde140",
      "incomplete_value": true,
      "site": "00bde140",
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
      "definition_site": "00bddebc",
      "incomplete_value": true,
      "site": "00bddebc",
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
      "definition_site": "00bde14c",
      "incomplete_value": false,
      "site": "00bde150",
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
            "const:237:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bddec8",
      "incomplete_value": false,
      "site": "00bddecc",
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
            "const:2da:8"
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
      "00bde13c",
      "READ",
      [
        "storage",
        "01127dc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bde14c",
      "PARAM",
      [
        "storage",
        "002bc2da",
        null,
        "string"
      ]
    ],
    [
      "00bde158",
      "WRITE",
      [
        "storage",
        "01127dc0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bde13c",
      "READ",
      [
        "storage",
        "01128040",
        null,
        "undefined8"
      ]
    ],
    [
      "00bde14c",
      "PARAM",
      [
        "storage",
        "002bc237",
        null,
        "string"
      ]
    ],
    [
      "00bde158",
      "WRITE",
      [
        "storage",
        "01128040",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bddecc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bddea8.md#insn-00bddecc) · [`00bdded4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bddea8.md#insn-00bdded4) · [`00bddeb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bddea8.md#insn-00bddeb4)
- 新版 [`00bde150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde12c.md#insn-00bde150) · [`00bde158`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde12c.md#insn-00bde158) · [`00bde138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde12c.md#insn-00bde138)

~~~diff
- 00bddecc ["INT_ADD", "register:40f0:8", ["const:bddecc:8", "const:4:8"]]
- 00bddecc ["CALL", null, ["callee:00c5c240:8"]]
+ 00bde150 ["INT_ADD", "register:40f0:8", ["const:bde150:8", "const:4:8"]]
+ 00bde150 ["CALL", null, ["callee:00c5c240:8"]]
- 00bddecc bytes 39f80194
+ 00bde150 bytes 3cf80194
- 00bdded4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:dc0:8"]]
- 00bdded4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bde158 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:40:8"]]
+ 00bde158 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bdded4 bytes 60e206f9
+ 00bde158 bytes 602200f9
- 00bddeb4 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bde138 ["COPY", "register:4098:8", ["const:1128000:8"]]
- 00bddeb4 bytes 532a00d0
+ 00bde138 bytes 532a00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e1c0692885e0c8dc6f2b7510012c4b98"></a>

### [`00bddee8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bddee8.md) → [`00bde16c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde16c.md) _ZN8firebase4auth11tokenresult19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00bde198",
      "incomplete_value": true,
      "site": "00bde198",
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
            "const:40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bddf14",
      "incomplete_value": true,
      "site": "00bddf14",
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
            "const:dc0:8"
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
      "definition_site": "00bde180",
      "incomplete_value": true,
      "site": "00bde180",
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
      "definition_site": "00bddefc",
      "incomplete_value": true,
      "site": "00bddefc",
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
      "definition_site": "00bde188",
      "incomplete_value": false,
      "site": "00bde190",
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
            "const:237:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bddf04",
      "incomplete_value": false,
      "site": "00bddf0c",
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
            "const:2da:8"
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
      "00bde17c",
      "READ",
      [
        "storage",
        "01127dc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bde188",
      "PARAM",
      [
        "storage",
        "002bc2da",
        null,
        "string"
      ]
    ],
    [
      "00bde198",
      "WRITE",
      [
        "storage",
        "01127dc0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bde17c",
      "READ",
      [
        "storage",
        "01128040",
        null,
        "undefined8"
      ]
    ],
    [
      "00bde188",
      "PARAM",
      [
        "storage",
        "002bc237",
        null,
        "string"
      ]
    ],
    [
      "00bde198",
      "WRITE",
      [
        "storage",
        "01128040",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bddf0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bddee8.md#insn-00bddf0c) · [`00bddf14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bddee8.md#insn-00bddf14) · [`00bddef4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bddee8.md#insn-00bddef4)
- 新版 [`00bde190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde16c.md#insn-00bde190) · [`00bde198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde16c.md#insn-00bde198) · [`00bde178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde16c.md#insn-00bde178)

~~~diff
- 00bddf0c ["INT_ADD", "register:40f0:8", ["const:bddf0c:8", "const:4:8"]]
- 00bddf0c ["CALL", null, ["callee:00c5c240:8"]]
+ 00bde190 ["INT_ADD", "register:40f0:8", ["const:bde190:8", "const:4:8"]]
+ 00bde190 ["CALL", null, ["callee:00c5c240:8"]]
- 00bddf0c bytes 29f80194
+ 00bde190 bytes 2cf80194
- 00bddf14 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:dc0:8"]]
- 00bddf14 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bde198 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:40:8"]]
+ 00bde198 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bddf14 bytes 60e206f9
+ 00bde198 bytes 602200f9
- 00bddef4 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bde178 ["COPY", "register:4098:8", ["const:1128000:8"]]
- 00bddef4 bytes 532a00d0
+ 00bde178 bytes 532a00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c4a0c90b851da5fdf7175a0fd273b7f0"></a>

### [`00bddf28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bddf28.md) → [`00bde1ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde1ac.md) _ZN8firebase4auth11tokenresult10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bde1dc",
      "incomplete_value": true,
      "site": "00bde1dc",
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
            "const:40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bddf58",
      "incomplete_value": true,
      "site": "00bddf58",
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
            "const:dc0:8"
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
      "definition_site": "00bde1c0",
      "incomplete_value": true,
      "site": "00bde1c0",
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
      "definition_site": "00bddf3c",
      "incomplete_value": true,
      "site": "00bddf3c",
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
      "definition_site": "00bde1cc",
      "incomplete_value": false,
      "site": "00bde1d4",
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
            "const:237:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bddf48",
      "incomplete_value": false,
      "site": "00bddf50",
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
            "const:2da:8"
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
      "00bde1bc",
      "READ",
      [
        "storage",
        "01127dc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bde1cc",
      "PARAM",
      [
        "storage",
        "002bc2da",
        null,
        "string"
      ]
    ],
    [
      "00bde1dc",
      "WRITE",
      [
        "storage",
        "01127dc0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bde1bc",
      "READ",
      [
        "storage",
        "01128040",
        null,
        "undefined8"
      ]
    ],
    [
      "00bde1cc",
      "PARAM",
      [
        "storage",
        "002bc237",
        null,
        "string"
      ]
    ],
    [
      "00bde1dc",
      "WRITE",
      [
        "storage",
        "01128040",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bddf50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bddf28.md#insn-00bddf50) · [`00bddf58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bddf28.md#insn-00bddf58) · [`00bddf34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bddf28.md#insn-00bddf34)
- 新版 [`00bde1d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde1ac.md#insn-00bde1d4) · [`00bde1dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde1ac.md#insn-00bde1dc) · [`00bde1b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde1ac.md#insn-00bde1b8)

~~~diff
- 00bddf50 ["INT_ADD", "register:40f0:8", ["const:bddf50:8", "const:4:8"]]
- 00bddf50 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bde1d4 ["INT_ADD", "register:40f0:8", ["const:bde1d4:8", "const:4:8"]]
+ 00bde1d4 ["CALL", null, ["callee:00c5c240:8"]]
- 00bddf50 bytes 18f80194
+ 00bde1d4 bytes 1bf80194
- 00bddf58 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:dc0:8"]]
- 00bddf58 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bde1dc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:40:8"]]
+ 00bde1dc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bddf58 bytes 60e206f9
+ 00bde1dc bytes 602200f9
- 00bddf34 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bde1b8 ["COPY", "register:4098:8", ["const:1128000:8"]]
- 00bddf34 bytes 532a00d0
+ 00bde1b8 bytes 532a00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-645f7d174d6152bca1cd5fddea3b16f5"></a>

### [`00bddf6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bddf6c.md) → [`00bde1f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde1f0.md) _ZN8firebase4auth11tokenresult10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bde220",
      "incomplete_value": true,
      "site": "00bde220",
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
            "const:40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bddf9c",
      "incomplete_value": true,
      "site": "00bddf9c",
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
            "const:dc0:8"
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
      "definition_site": "00bde204",
      "incomplete_value": true,
      "site": "00bde204",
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
      "definition_site": "00bddf80",
      "incomplete_value": true,
      "site": "00bddf80",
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
      "definition_site": "00bde20c",
      "incomplete_value": false,
      "site": "00bde218",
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
            "const:237:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bddf88",
      "incomplete_value": false,
      "site": "00bddf94",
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
            "const:2da:8"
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
      "00bde200",
      "READ",
      [
        "storage",
        "01127dc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bde20c",
      "PARAM",
      [
        "storage",
        "002bc2da",
        null,
        "string"
      ]
    ],
    [
      "00bde220",
      "WRITE",
      [
        "storage",
        "01127dc0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bde200",
      "READ",
      [
        "storage",
        "01128040",
        null,
        "undefined8"
      ]
    ],
    [
      "00bde20c",
      "PARAM",
      [
        "storage",
        "002bc237",
        null,
        "string"
      ]
    ],
    [
      "00bde220",
      "WRITE",
      [
        "storage",
        "01128040",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bddf94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bddf6c.md#insn-00bddf94) · [`00bddf9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bddf6c.md#insn-00bddf9c) · [`00bddf78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bddf6c.md#insn-00bddf78)
- 新版 [`00bde218`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde1f0.md#insn-00bde218) · [`00bde220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde1f0.md#insn-00bde220) · [`00bde1fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde1f0.md#insn-00bde1fc)

~~~diff
- 00bddf94 ["INT_ADD", "register:40f0:8", ["const:bddf94:8", "const:4:8"]]
- 00bddf94 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bde218 ["INT_ADD", "register:40f0:8", ["const:bde218:8", "const:4:8"]]
+ 00bde218 ["CALL", null, ["callee:00c5c240:8"]]
- 00bddf94 bytes 07f80194
+ 00bde218 bytes 0af80194
- 00bddf9c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:dc0:8"]]
- 00bddf9c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bde220 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:40:8"]]
+ 00bde220 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bddf9c bytes 60e206f9
+ 00bde220 bytes 602200f9
- 00bddf78 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bde1fc ["COPY", "register:4098:8", ["const:1128000:8"]]
- 00bddf78 bytes 532a00d0
+ 00bde1fc bytes 532a00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-47aeabba8959e0b9cfeff5f9a7d433d1"></a>

### [`00bddfbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bddfbc.md) → [`00bde240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde240.md) _ZN8firebase4auth11tokenresult15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bde298",
      "incomplete_value": true,
      "site": "00bde298",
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
            "const:48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde014",
      "incomplete_value": true,
      "site": "00bde014",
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
            "const:dc8:8"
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
      "definition_site": "00bde274",
      "incomplete_value": true,
      "site": "00bde280",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1128000:8"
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
      "definition_site": "00bddff0",
      "incomplete_value": true,
      "site": "00bddffc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:dc0:8"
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
      "00bde254",
      "READ",
      [
        "storage",
        "01127dc8",
        null,
        "undefined1"
      ]
    ],
    [
      "00bde274",
      "READ",
      [
        "storage",
        "01127dc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bde298",
      "WRITE",
      [
        "storage",
        "01127dc8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bde254",
      "READ",
      [
        "storage",
        "01128048",
        null,
        "undefined1"
      ]
    ],
    [
      "00bde274",
      "READ",
      [
        "storage",
        "01128040",
        null,
        "undefined8"
      ]
    ],
    [
      "00bde298",
      "WRITE",
      [
        "storage",
        "01128048",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bddffc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bddfbc.md#insn-00bddffc) · [`00bde014`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bddfbc.md#insn-00bde014) · [`00bddfcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bddfbc.md#insn-00bddfcc)
- 新版 [`00bde280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde240.md#insn-00bde280) · [`00bde298`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde240.md#insn-00bde298) · [`00bde250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde240.md#insn-00bde250)

~~~diff
- 00bddffc ["COPY", "register:0:8", ["register:4040:8"]]
- 00bddffc ["INT_ADD", "register:40f0:8", ["const:bddffc:8", "const:4:8"]]
- 00bddffc ["CALLIND", null, ["register:0:8"]]
+ 00bde280 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bde280 ["INT_ADD", "register:40f0:8", ["const:bde280:8", "const:4:8"]]
+ 00bde280 ["CALLIND", null, ["register:0:8"]]
- 00bddffc bytes 00013fd6
+ 00bde280 bytes 00013fd6
- 00bde014 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bde014 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:dc8:8"]]
- 00bde014 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bde298 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bde298 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:48:8"]]
+ 00bde298 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bde014 bytes a0223739
+ 00bde298 bytes a0220139
- 00bddfcc ["COPY", "register:40a8:8", ["const:1127000:8"]]
+ 00bde250 ["COPY", "register:40a8:8", ["const:1128000:8"]]
- 00bddfcc bytes 552a00d0
+ 00bde250 bytes 552a00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-65d3c7596e7e1596e6fb388b4abfe5ae"></a>

### [`00bde028`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde028.md) → [`00bde2ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde2ac.md) _ZN8firebase4auth11tokenresult12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00bde2e8",
      "incomplete_value": true,
      "site": "00bde2e8",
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
            "const:48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde064",
      "incomplete_value": true,
      "site": "00bde064",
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
            "const:dc8:8"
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
      "definition_site": "00bde308",
      "incomplete_value": true,
      "site": "00bde308",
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
            "const:40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde084",
      "incomplete_value": true,
      "site": "00bde084",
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
            "const:dc0:8"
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
      "definition_site": "00bde2c4",
      "incomplete_value": true,
      "site": "00bde2c4",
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
      "definition_site": "00bde040",
      "incomplete_value": true,
      "site": "00bde040",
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
      "00bde2c0",
      "READ",
      [
        "storage",
        "01127dc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bde2cc",
      "READ",
      [
        "storage",
        "01127dc8",
        null,
        "undefined1"
      ]
    ],
    [
      "00bde2e8",
      "WRITE",
      [
        "storage",
        "01127dc8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bde2c0",
      "READ",
      [
        "storage",
        "01128040",
        null,
        "undefined8"
      ]
    ],
    [
      "00bde2cc",
      "READ",
      [
        "storage",
        "01128048",
        null,
        "undefined1"
      ]
    ],
    [
      "00bde2e8",
      "WRITE",
      [
        "storage",
        "01128048",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde064`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde028.md#insn-00bde064) · [`00bde080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde028.md#insn-00bde080) · [`00bde084`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde028.md#insn-00bde084)
- 新版 [`00bde2e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde2ac.md#insn-00bde2e8) · [`00bde304`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde2ac.md#insn-00bde304) · [`00bde308`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde2ac.md#insn-00bde308)

~~~diff
- 00bde064 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bde064 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bde064 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:dc8:8"]]
- 00bde064 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bde2e8 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bde2e8 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bde2e8 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:48:8"]]
+ 00bde2e8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bde064 bytes bf223739
+ 00bde2e8 bytes bf220139
- 00bde080 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bde080 ["INT_ADD", "register:40f0:8", ["const:bde080:8", "const:4:8"]]
- 00bde080 ["CALLIND", null, ["register:0:8"]]
+ 00bde304 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bde304 ["INT_ADD", "register:40f0:8", ["const:bde304:8", "const:4:8"]]
+ 00bde304 ["CALLIND", null, ["register:0:8"]]
- 00bde080 bytes 00013fd6
+ 00bde304 bytes 00013fd6
- 00bde084 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:dc0:8"]]
- 00bde084 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bde084 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bde308 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:40:8"]]
+ 00bde308 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bde308 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bde084 bytes 9fe206f9
+ 00bde308 bytes 9f2200f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a8eaf2e6d6dcada411e742c3936a6792"></a>

### [`00bde098`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde098.md) → [`00bde31c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde31c.md) _ZN8firebase4auth11tokenresult14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bde35c",
      "incomplete_value": true,
      "site": "00bde35c",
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
            "const:40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde0d8",
      "incomplete_value": true,
      "site": "00bde0d8",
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
            "const:dc0:8"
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
      "definition_site": "00bde338",
      "incomplete_value": true,
      "site": "00bde338",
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
      "definition_site": "00bde0b4",
      "incomplete_value": true,
      "site": "00bde0b4",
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
      "definition_site": "00bde340",
      "incomplete_value": false,
      "site": "00bde354",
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
            "const:237:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde0bc",
      "incomplete_value": false,
      "site": "00bde0d0",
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
            "const:2da:8"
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
      "00bde330",
      "READ",
      [
        "storage",
        "01127dc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bde340",
      "PARAM",
      [
        "storage",
        "002bc2da",
        null,
        "string"
      ]
    ],
    [
      "00bde35c",
      "WRITE",
      [
        "storage",
        "01127dc0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bde330",
      "READ",
      [
        "storage",
        "01128040",
        null,
        "undefined8"
      ]
    ],
    [
      "00bde340",
      "PARAM",
      [
        "storage",
        "002bc237",
        null,
        "string"
      ]
    ],
    [
      "00bde35c",
      "WRITE",
      [
        "storage",
        "01128040",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde0d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde098.md#insn-00bde0d0) · [`00bde0d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde098.md#insn-00bde0d8) · [`00bde0a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde098.md#insn-00bde0a4)
- 新版 [`00bde354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde31c.md#insn-00bde354) · [`00bde35c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde31c.md#insn-00bde35c) · [`00bde328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde31c.md#insn-00bde328)

~~~diff
- 00bde0d0 ["INT_ADD", "register:40f0:8", ["const:bde0d0:8", "const:4:8"]]
- 00bde0d0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bde354 ["INT_ADD", "register:40f0:8", ["const:bde354:8", "const:4:8"]]
+ 00bde354 ["CALL", null, ["callee:00c5c240:8"]]
- 00bde0d0 bytes b8f70194
+ 00bde354 bytes bbf70194
- 00bde0d8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:dc0:8"]]
- 00bde0d8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bde35c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:40:8"]]
+ 00bde35c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bde0d8 bytes 80e206f9
+ 00bde35c bytes 802200f9
- 00bde0a4 ["COPY", "register:40a0:8", ["const:1127000:8"]]
+ 00bde328 ["COPY", "register:40a0:8", ["const:1128000:8"]]
- 00bde0a4 bytes 542a00b0
+ 00bde328 bytes 542a00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-520d2f3bba5f30052340afc2c4d2ac14"></a>

### [`00bde108`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde108.md) → [`00bde38c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde38c.md) _ZN8firebase4auth11tokenresult11GetMethodIdENS1_6MethodE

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
      "definition_site": "00bde3a8",
      "incomplete_value": false,
      "site": "00bde3ac",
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
      "definition_site": "00bde124",
      "incomplete_value": false,
      "site": "00bde128",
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
      "definition_site": "00bde3b8",
      "incomplete_value": true,
      "site": "00bde3c4",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bde134",
      "incomplete_value": true,
      "site": "00bde140",
      "value": [
        "LOAD",
        "8",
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
      "00bde3a8",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bde3b8",
      "DATA",
      [
        "storage",
        "01127dd0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bde3a8",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bde3b8",
      "DATA",
      [
        "storage",
        "01128050",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde128`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde108.md#insn-00bde128) · [`00bde124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde108.md#insn-00bde124) · [`00bde12c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde108.md#insn-00bde12c)
- 新版 [`00bde3ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde38c.md#insn-00bde3ac) · [`00bde3a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde38c.md#insn-00bde3a8) · [`00bde3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde38c.md#insn-00bde3b0)

~~~diff
- 00bde128 ["INT_ADD", "register:40f0:8", ["const:bde128:8", "const:4:8"]]
- 00bde128 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bde3ac ["INT_ADD", "register:40f0:8", ["const:bde3ac:8", "const:4:8"]]
+ 00bde3ac ["CALL", null, ["callee:00c5c330:8"]]
- 00bde128 bytes def70194
+ 00bde3ac bytes e1f70194
- 00bde124 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bde124 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bde124 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bde124 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bde3a8 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bde3a8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bde3a8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bde3a8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bde124 bytes 008c1191
+ 00bde3a8 bytes 00600f91
- 00bde12c ["COPY", "register:4040:8", ["const:1127000:8"]]
+ 00bde3b0 ["COPY", "register:4040:8", ["const:1128000:8"]]
- 00bde12c bytes 482a00b0
+ 00bde3b0 bytes 482a00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9be8d7cc7698722f37291aadd3978772"></a>

### [`00bde144`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde144.md) → [`00bde3c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde3c8.md) _ZN8firebase4auth11tokenresult13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bde408",
      "incomplete_value": true,
      "site": "00bde408",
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
            "const:40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde184",
      "incomplete_value": true,
      "site": "00bde184",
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
            "const:dc0:8"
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
      "definition_site": "00bde3e4",
      "incomplete_value": true,
      "site": "00bde3e4",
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
      "definition_site": "00bde160",
      "incomplete_value": true,
      "site": "00bde160",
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
      "definition_site": "00bde3ec",
      "incomplete_value": false,
      "site": "00bde400",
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
            "const:237:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde168",
      "incomplete_value": false,
      "site": "00bde17c",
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
            "const:2da:8"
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
      "00bde3dc",
      "READ",
      [
        "storage",
        "01127dc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bde3ec",
      "PARAM",
      [
        "storage",
        "002bc2da",
        null,
        "string"
      ]
    ],
    [
      "00bde408",
      "WRITE",
      [
        "storage",
        "01127dc0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bde3dc",
      "READ",
      [
        "storage",
        "01128040",
        null,
        "undefined8"
      ]
    ],
    [
      "00bde3ec",
      "PARAM",
      [
        "storage",
        "002bc237",
        null,
        "string"
      ]
    ],
    [
      "00bde408",
      "WRITE",
      [
        "storage",
        "01128040",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde17c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde144.md#insn-00bde17c) · [`00bde184`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde144.md#insn-00bde184) · [`00bde150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde144.md#insn-00bde150)
- 新版 [`00bde400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde3c8.md#insn-00bde400) · [`00bde408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde3c8.md#insn-00bde408) · [`00bde3d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde3c8.md#insn-00bde3d4)

~~~diff
- 00bde17c ["INT_ADD", "register:40f0:8", ["const:bde17c:8", "const:4:8"]]
- 00bde17c ["CALL", null, ["callee:00c5c240:8"]]
+ 00bde400 ["INT_ADD", "register:40f0:8", ["const:bde400:8", "const:4:8"]]
+ 00bde400 ["CALL", null, ["callee:00c5c240:8"]]
- 00bde17c bytes 8df70194
+ 00bde400 bytes 90f70194
- 00bde184 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:dc0:8"]]
- 00bde184 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bde408 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:40:8"]]
+ 00bde408 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bde184 bytes 80e206f9
+ 00bde408 bytes 802200f9
- 00bde150 ["COPY", "register:40a0:8", ["const:1127000:8"]]
+ 00bde3d4 ["COPY", "register:40a0:8", ["const:1128000:8"]]
- 00bde150 bytes 542a00b0
+ 00bde3d4 bytes 542a00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ddf1e7a21e8886c3380d8ae32a97d94e"></a>

### [`00bde1b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde1b4.md) → [`00bde438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde438.md) _ZN8firebase4auth11tokenresult10GetFieldIdENS1_5FieldE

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
      "definition_site": "00bde454",
      "incomplete_value": false,
      "site": "00bde458",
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
      "definition_site": "00bde1d0",
      "incomplete_value": false,
      "site": "00bde1d4",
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
      "definition_site": "00bde464",
      "incomplete_value": true,
      "site": "00bde470",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bde1e0",
      "incomplete_value": true,
      "site": "00bde1ec",
      "value": [
        "LOAD",
        "8",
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
      "00bde454",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bde464",
      "DATA",
      [
        "storage",
        "01127dd8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bde454",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bde464",
      "DATA",
      [
        "storage",
        "01128058",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde1d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde1b4.md#insn-00bde1d4) · [`00bde1d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde1b4.md#insn-00bde1d0) · [`00bde1d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde1b4.md#insn-00bde1d8)
- 新版 [`00bde458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde438.md#insn-00bde458) · [`00bde454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde438.md#insn-00bde454) · [`00bde45c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde438.md#insn-00bde45c)

~~~diff
- 00bde1d4 ["INT_ADD", "register:40f0:8", ["const:bde1d4:8", "const:4:8"]]
- 00bde1d4 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bde458 ["INT_ADD", "register:40f0:8", ["const:bde458:8", "const:4:8"]]
+ 00bde458 ["CALL", null, ["callee:00c5c330:8"]]
- 00bde1d4 bytes b3f70194
+ 00bde458 bytes b6f70194
- 00bde1d0 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bde1d0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bde1d0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bde1d0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bde454 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bde454 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bde454 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bde454 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bde1d0 bytes 00681891
+ 00bde454 bytes 003c1691
- 00bde1d8 ["COPY", "register:4040:8", ["const:1127000:8"]]
+ 00bde45c ["COPY", "register:4040:8", ["const:1128000:8"]]
- 00bde1d8 bytes 482a00b0
+ 00bde45c bytes 482a00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ffda873799b80163ca8f2911c34773db"></a>

### [`00bde1f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde1f0.md) → [`00bde474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde474.md) _ZN8firebase4auth4user19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS_4util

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
      "definition_site": "00bde4a0",
      "incomplete_value": true,
      "site": "00bde4a0",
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
            "const:60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde21c",
      "incomplete_value": true,
      "site": "00bde21c",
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
            "const:de0:8"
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
      "definition_site": "00bde488",
      "incomplete_value": true,
      "site": "00bde488",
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
      "definition_site": "00bde204",
      "incomplete_value": true,
      "site": "00bde204",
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
      "definition_site": "00bde494",
      "incomplete_value": false,
      "site": "00bde498",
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
            "const:8f8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde210",
      "incomplete_value": false,
      "site": "00bde214",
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
            "const:983:8"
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
      "00bde484",
      "READ",
      [
        "storage",
        "01127de0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bde494",
      "PARAM",
      [
        "storage",
        "002a9983",
        null,
        "string"
      ]
    ],
    [
      "00bde4a0",
      "WRITE",
      [
        "storage",
        "01127de0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bde484",
      "READ",
      [
        "storage",
        "01128060",
        null,
        "undefined8"
      ]
    ],
    [
      "00bde494",
      "PARAM",
      [
        "storage",
        "002a98f8",
        null,
        "string"
      ]
    ],
    [
      "00bde4a0",
      "WRITE",
      [
        "storage",
        "01128060",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde214`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde1f0.md#insn-00bde214) · [`00bde21c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde1f0.md#insn-00bde21c) · [`00bde1fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde1f0.md#insn-00bde1fc)
- 新版 [`00bde498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde474.md#insn-00bde498) · [`00bde4a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde474.md#insn-00bde4a0) · [`00bde480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde474.md#insn-00bde480)

~~~diff
- 00bde214 ["INT_ADD", "register:40f0:8", ["const:bde214:8", "const:4:8"]]
- 00bde214 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bde498 ["INT_ADD", "register:40f0:8", ["const:bde498:8", "const:4:8"]]
+ 00bde498 ["CALL", null, ["callee:00c5c240:8"]]
- 00bde214 bytes 67f70194
+ 00bde498 bytes 6af70194
- 00bde21c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:de0:8"]]
- 00bde21c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bde4a0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:60:8"]]
+ 00bde4a0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bde21c bytes 60f206f9
+ 00bde4a0 bytes 603200f9
- 00bde1fc ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bde480 ["COPY", "register:4098:8", ["const:1128000:8"]]
- 00bde1fc bytes 532a00b0
+ 00bde480 bytes 532a00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e058ac380aff6079e20cc555e9237b3a"></a>

### [`00bde230`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde230.md) → [`00bde4b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde4b4.md) _ZN8firebase4auth4user19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00bde4e0",
      "incomplete_value": true,
      "site": "00bde4e0",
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
            "const:60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde25c",
      "incomplete_value": true,
      "site": "00bde25c",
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
            "const:de0:8"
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
      "definition_site": "00bde4c8",
      "incomplete_value": true,
      "site": "00bde4c8",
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
      "definition_site": "00bde244",
      "incomplete_value": true,
      "site": "00bde244",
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
      "definition_site": "00bde4d0",
      "incomplete_value": false,
      "site": "00bde4d8",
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
            "const:8f8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde24c",
      "incomplete_value": false,
      "site": "00bde254",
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
            "const:983:8"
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
      "00bde4c4",
      "READ",
      [
        "storage",
        "01127de0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bde4d0",
      "PARAM",
      [
        "storage",
        "002a9983",
        null,
        "string"
      ]
    ],
    [
      "00bde4e0",
      "WRITE",
      [
        "storage",
        "01127de0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bde4c4",
      "READ",
      [
        "storage",
        "01128060",
        null,
        "undefined8"
      ]
    ],
    [
      "00bde4d0",
      "PARAM",
      [
        "storage",
        "002a98f8",
        null,
        "string"
      ]
    ],
    [
      "00bde4e0",
      "WRITE",
      [
        "storage",
        "01128060",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde254`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde230.md#insn-00bde254) · [`00bde25c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde230.md#insn-00bde25c) · [`00bde23c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde230.md#insn-00bde23c)
- 新版 [`00bde4d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde4b4.md#insn-00bde4d8) · [`00bde4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde4b4.md#insn-00bde4e0) · [`00bde4c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde4b4.md#insn-00bde4c0)

~~~diff
- 00bde254 ["INT_ADD", "register:40f0:8", ["const:bde254:8", "const:4:8"]]
- 00bde254 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bde4d8 ["INT_ADD", "register:40f0:8", ["const:bde4d8:8", "const:4:8"]]
+ 00bde4d8 ["CALL", null, ["callee:00c5c240:8"]]
- 00bde254 bytes 57f70194
+ 00bde4d8 bytes 5af70194
- 00bde25c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:de0:8"]]
- 00bde25c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bde4e0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:60:8"]]
+ 00bde4e0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bde25c bytes 60f206f9
+ 00bde4e0 bytes 603200f9
- 00bde23c ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bde4c0 ["COPY", "register:4098:8", ["const:1128000:8"]]
- 00bde23c bytes 532a00b0
+ 00bde4c0 bytes 532a00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ddf8b35c7ed816d56e3fe9fec49e07d8"></a>

### [`00bde270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde270.md) → [`00bde4f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde4f4.md) _ZN8firebase4auth4user10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bde524",
      "incomplete_value": true,
      "site": "00bde524",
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
            "const:60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde2a0",
      "incomplete_value": true,
      "site": "00bde2a0",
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
            "const:de0:8"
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
      "definition_site": "00bde508",
      "incomplete_value": true,
      "site": "00bde508",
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
      "definition_site": "00bde284",
      "incomplete_value": true,
      "site": "00bde284",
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
      "definition_site": "00bde514",
      "incomplete_value": false,
      "site": "00bde51c",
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
            "const:8f8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde290",
      "incomplete_value": false,
      "site": "00bde298",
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
            "const:983:8"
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
      "00bde504",
      "READ",
      [
        "storage",
        "01127de0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bde514",
      "PARAM",
      [
        "storage",
        "002a9983",
        null,
        "string"
      ]
    ],
    [
      "00bde524",
      "WRITE",
      [
        "storage",
        "01127de0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bde504",
      "READ",
      [
        "storage",
        "01128060",
        null,
        "undefined8"
      ]
    ],
    [
      "00bde514",
      "PARAM",
      [
        "storage",
        "002a98f8",
        null,
        "string"
      ]
    ],
    [
      "00bde524",
      "WRITE",
      [
        "storage",
        "01128060",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde298`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde270.md#insn-00bde298) · [`00bde2a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde270.md#insn-00bde2a0) · [`00bde27c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde270.md#insn-00bde27c)
- 新版 [`00bde51c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde4f4.md#insn-00bde51c) · [`00bde524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde4f4.md#insn-00bde524) · [`00bde500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde4f4.md#insn-00bde500)

~~~diff
- 00bde298 ["INT_ADD", "register:40f0:8", ["const:bde298:8", "const:4:8"]]
- 00bde298 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bde51c ["INT_ADD", "register:40f0:8", ["const:bde51c:8", "const:4:8"]]
+ 00bde51c ["CALL", null, ["callee:00c5c240:8"]]
- 00bde298 bytes 46f70194
+ 00bde51c bytes 49f70194
- 00bde2a0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:de0:8"]]
- 00bde2a0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bde524 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:60:8"]]
+ 00bde524 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bde2a0 bytes 60f206f9
+ 00bde524 bytes 603200f9
- 00bde27c ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bde500 ["COPY", "register:4098:8", ["const:1128000:8"]]
- 00bde27c bytes 532a00b0
+ 00bde500 bytes 532a00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-91cfeeee62f39183d0b2c81b75d73f58"></a>

### [`00bde2b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde2b4.md) → [`00bde538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde538.md) _ZN8firebase4auth4user10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bde568",
      "incomplete_value": true,
      "site": "00bde568",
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
            "const:60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde2e4",
      "incomplete_value": true,
      "site": "00bde2e4",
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
            "const:de0:8"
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
      "definition_site": "00bde54c",
      "incomplete_value": true,
      "site": "00bde54c",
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
      "definition_site": "00bde2c8",
      "incomplete_value": true,
      "site": "00bde2c8",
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
      "definition_site": "00bde554",
      "incomplete_value": false,
      "site": "00bde560",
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
            "const:8f8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde2d0",
      "incomplete_value": false,
      "site": "00bde2dc",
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
            "const:983:8"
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
      "00bde548",
      "READ",
      [
        "storage",
        "01127de0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bde554",
      "PARAM",
      [
        "storage",
        "002a9983",
        null,
        "string"
      ]
    ],
    [
      "00bde568",
      "WRITE",
      [
        "storage",
        "01127de0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bde548",
      "READ",
      [
        "storage",
        "01128060",
        null,
        "undefined8"
      ]
    ],
    [
      "00bde554",
      "PARAM",
      [
        "storage",
        "002a98f8",
        null,
        "string"
      ]
    ],
    [
      "00bde568",
      "WRITE",
      [
        "storage",
        "01128060",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde2dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde2b4.md#insn-00bde2dc) · [`00bde2e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde2b4.md#insn-00bde2e4) · [`00bde2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde2b4.md#insn-00bde2c0)
- 新版 [`00bde560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde538.md#insn-00bde560) · [`00bde568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde538.md#insn-00bde568) · [`00bde544`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde538.md#insn-00bde544)

~~~diff
- 00bde2dc ["INT_ADD", "register:40f0:8", ["const:bde2dc:8", "const:4:8"]]
- 00bde2dc ["CALL", null, ["callee:00c5c240:8"]]
+ 00bde560 ["INT_ADD", "register:40f0:8", ["const:bde560:8", "const:4:8"]]
+ 00bde560 ["CALL", null, ["callee:00c5c240:8"]]
- 00bde2dc bytes 35f70194
+ 00bde560 bytes 38f70194
- 00bde2e4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:de0:8"]]
- 00bde2e4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bde568 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:60:8"]]
+ 00bde568 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bde2e4 bytes 60f206f9
+ 00bde568 bytes 603200f9
- 00bde2c0 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bde544 ["COPY", "register:4098:8", ["const:1128000:8"]]
- 00bde2c0 bytes 532a00b0
+ 00bde544 bytes 532a00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2afa703100eb4a541d19b1849ab0b2ab"></a>

### [`00bde304`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde304.md) → [`00bde588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde588.md) _ZN8firebase4auth4user15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bde5e0",
      "incomplete_value": true,
      "site": "00bde5e0",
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
            "const:68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde35c",
      "incomplete_value": true,
      "site": "00bde35c",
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
            "const:de8:8"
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
      "definition_site": "00bde5bc",
      "incomplete_value": true,
      "site": "00bde5c8",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1128000:8"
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
      "definition_site": "00bde338",
      "incomplete_value": true,
      "site": "00bde344",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:de0:8"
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
      "00bde59c",
      "READ",
      [
        "storage",
        "01127de8",
        null,
        "undefined1"
      ]
    ],
    [
      "00bde5bc",
      "READ",
      [
        "storage",
        "01127de0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bde5e0",
      "WRITE",
      [
        "storage",
        "01127de8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bde59c",
      "READ",
      [
        "storage",
        "01128068",
        null,
        "undefined1"
      ]
    ],
    [
      "00bde5bc",
      "READ",
      [
        "storage",
        "01128060",
        null,
        "undefined8"
      ]
    ],
    [
      "00bde5e0",
      "WRITE",
      [
        "storage",
        "01128068",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde344`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde304.md#insn-00bde344) · [`00bde35c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde304.md#insn-00bde35c) · [`00bde314`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde304.md#insn-00bde314)
- 新版 [`00bde5c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde588.md#insn-00bde5c8) · [`00bde5e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde588.md#insn-00bde5e0) · [`00bde598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde588.md#insn-00bde598)

~~~diff
- 00bde344 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bde344 ["INT_ADD", "register:40f0:8", ["const:bde344:8", "const:4:8"]]
- 00bde344 ["CALLIND", null, ["register:0:8"]]
+ 00bde5c8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bde5c8 ["INT_ADD", "register:40f0:8", ["const:bde5c8:8", "const:4:8"]]
+ 00bde5c8 ["CALLIND", null, ["register:0:8"]]
- 00bde344 bytes 00013fd6
+ 00bde5c8 bytes 00013fd6
- 00bde35c ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bde35c ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:de8:8"]]
- 00bde35c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bde5e0 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bde5e0 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:68:8"]]
+ 00bde5e0 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bde35c bytes a0a23739
+ 00bde5e0 bytes a0a20139
- 00bde314 ["COPY", "register:40a8:8", ["const:1127000:8"]]
+ 00bde598 ["COPY", "register:40a8:8", ["const:1128000:8"]]
- 00bde314 bytes 552a00b0
+ 00bde598 bytes 552a00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eda3e6ccfbd60d390d0c61ed8097db60"></a>

### [`00bde370`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde370.md) → [`00bde5f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde5f4.md) _ZN8firebase4auth4user12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00bde630",
      "incomplete_value": true,
      "site": "00bde630",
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
            "const:68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde3ac",
      "incomplete_value": true,
      "site": "00bde3ac",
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
            "const:de8:8"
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
      "definition_site": "00bde650",
      "incomplete_value": true,
      "site": "00bde650",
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
            "const:60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde3cc",
      "incomplete_value": true,
      "site": "00bde3cc",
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
            "const:de0:8"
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
      "definition_site": "00bde60c",
      "incomplete_value": true,
      "site": "00bde60c",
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
      "definition_site": "00bde388",
      "incomplete_value": true,
      "site": "00bde388",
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
      "00bde608",
      "READ",
      [
        "storage",
        "01127de0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bde614",
      "READ",
      [
        "storage",
        "01127de8",
        null,
        "undefined1"
      ]
    ],
    [
      "00bde630",
      "WRITE",
      [
        "storage",
        "01127de8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bde608",
      "READ",
      [
        "storage",
        "01128060",
        null,
        "undefined8"
      ]
    ],
    [
      "00bde614",
      "READ",
      [
        "storage",
        "01128068",
        null,
        "undefined1"
      ]
    ],
    [
      "00bde630",
      "WRITE",
      [
        "storage",
        "01128068",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde3ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde370.md#insn-00bde3ac) · [`00bde3c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde370.md#insn-00bde3c8) · [`00bde3cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde370.md#insn-00bde3cc)
- 新版 [`00bde630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde5f4.md#insn-00bde630) · [`00bde64c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde5f4.md#insn-00bde64c) · [`00bde650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde5f4.md#insn-00bde650)

~~~diff
- 00bde3ac ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bde3ac ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bde3ac ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:de8:8"]]
- 00bde3ac ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bde630 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bde630 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bde630 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:68:8"]]
+ 00bde630 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bde3ac bytes bfa23739
+ 00bde630 bytes bfa20139
- 00bde3c8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bde3c8 ["INT_ADD", "register:40f0:8", ["const:bde3c8:8", "const:4:8"]]
- 00bde3c8 ["CALLIND", null, ["register:0:8"]]
+ 00bde64c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bde64c ["INT_ADD", "register:40f0:8", ["const:bde64c:8", "const:4:8"]]
+ 00bde64c ["CALLIND", null, ["register:0:8"]]
- 00bde3c8 bytes 00013fd6
+ 00bde64c bytes 00013fd6
- 00bde3cc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:de0:8"]]
- 00bde3cc ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bde3cc ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bde650 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:60:8"]]
+ 00bde650 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bde650 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bde3cc bytes 9ff206f9
+ 00bde650 bytes 9f3200f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e3b7dac0ff7d021948c5b4ff6e08f184"></a>

### [`00bde3e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde3e0.md) → [`00bde664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde664.md) _ZN8firebase4auth4user14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bde6a4",
      "incomplete_value": true,
      "site": "00bde6a4",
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
            "const:60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde420",
      "incomplete_value": true,
      "site": "00bde420",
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
            "const:de0:8"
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
      "definition_site": "00bde680",
      "incomplete_value": true,
      "site": "00bde680",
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
      "definition_site": "00bde3fc",
      "incomplete_value": true,
      "site": "00bde3fc",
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
      "definition_site": "00bde688",
      "incomplete_value": false,
      "site": "00bde69c",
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
            "const:8f8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde404",
      "incomplete_value": false,
      "site": "00bde418",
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
            "const:983:8"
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
      "00bde678",
      "READ",
      [
        "storage",
        "01127de0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bde688",
      "PARAM",
      [
        "storage",
        "002a9983",
        null,
        "string"
      ]
    ],
    [
      "00bde6a4",
      "WRITE",
      [
        "storage",
        "01127de0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bde678",
      "READ",
      [
        "storage",
        "01128060",
        null,
        "undefined8"
      ]
    ],
    [
      "00bde688",
      "PARAM",
      [
        "storage",
        "002a98f8",
        null,
        "string"
      ]
    ],
    [
      "00bde6a4",
      "WRITE",
      [
        "storage",
        "01128060",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde418`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde3e0.md#insn-00bde418) · [`00bde420`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde3e0.md#insn-00bde420) · [`00bde3ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde3e0.md#insn-00bde3ec)
- 新版 [`00bde69c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde664.md#insn-00bde69c) · [`00bde6a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde664.md#insn-00bde6a4) · [`00bde670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde664.md#insn-00bde670)

~~~diff
- 00bde418 ["INT_ADD", "register:40f0:8", ["const:bde418:8", "const:4:8"]]
- 00bde418 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bde69c ["INT_ADD", "register:40f0:8", ["const:bde69c:8", "const:4:8"]]
+ 00bde69c ["CALL", null, ["callee:00c5c240:8"]]
- 00bde418 bytes e6f60194
+ 00bde69c bytes e9f60194
- 00bde420 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:de0:8"]]
- 00bde420 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bde6a4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:60:8"]]
+ 00bde6a4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bde420 bytes 80f206f9
+ 00bde6a4 bytes 803200f9
- 00bde3ec ["COPY", "register:40a0:8", ["const:1127000:8"]]
+ 00bde670 ["COPY", "register:40a0:8", ["const:1128000:8"]]
- 00bde3ec bytes 542a00b0
+ 00bde670 bytes 542a00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-94acfb02e47595599c124e405fb48dba"></a>

### [`00bde450`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde450.md) → [`00bde6d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde6d4.md) _ZN8firebase4auth4user11GetMethodIdENS1_6MethodE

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
      "definition_site": "00bde6f0",
      "incomplete_value": false,
      "site": "00bde6f4",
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
      "definition_site": "00bde46c",
      "incomplete_value": false,
      "site": "00bde470",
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
      "definition_site": "00bde700",
      "incomplete_value": true,
      "site": "00bde70c",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bde47c",
      "incomplete_value": true,
      "site": "00bde488",
      "value": [
        "LOAD",
        "8",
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
      "00bde6f0",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bde700",
      "DATA",
      [
        "storage",
        "01127df0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bde6f0",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bde700",
      "DATA",
      [
        "storage",
        "01128070",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde470`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde450.md#insn-00bde470) · [`00bde46c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde450.md#insn-00bde46c) · [`00bde474`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde450.md#insn-00bde474)
- 新版 [`00bde6f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde6d4.md#insn-00bde6f4) · [`00bde6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde6d4.md#insn-00bde6f0) · [`00bde6f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde6d4.md#insn-00bde6f8)

~~~diff
- 00bde470 ["INT_ADD", "register:40f0:8", ["const:bde470:8", "const:4:8"]]
- 00bde470 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bde6f4 ["INT_ADD", "register:40f0:8", ["const:bde6f4:8", "const:4:8"]]
+ 00bde6f4 ["CALL", null, ["callee:00c5c330:8"]]
- 00bde470 bytes 0cf70194
+ 00bde6f4 bytes 0ff70194
- 00bde46c ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bde46c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bde46c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bde46c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bde6f0 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bde6f0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bde6f0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bde6f0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bde46c bytes 008c1191
+ 00bde6f0 bytes 00600f91
- 00bde474 ["COPY", "register:4040:8", ["const:1127000:8"]]
+ 00bde6f8 ["COPY", "register:4040:8", ["const:1128000:8"]]
- 00bde474 bytes 482a00b0
+ 00bde6f8 bytes 482a00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0f403e9a05e4d4d06bb6434666626b53"></a>

### [`00bde48c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde48c.md) → [`00bde710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde710.md) _ZN8firebase4auth4user13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bde750",
      "incomplete_value": true,
      "site": "00bde750",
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
            "const:60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde4cc",
      "incomplete_value": true,
      "site": "00bde4cc",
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
            "const:de0:8"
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
      "definition_site": "00bde72c",
      "incomplete_value": true,
      "site": "00bde72c",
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
      "definition_site": "00bde4a8",
      "incomplete_value": true,
      "site": "00bde4a8",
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
      "definition_site": "00bde734",
      "incomplete_value": false,
      "site": "00bde748",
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
            "const:8f8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde4b0",
      "incomplete_value": false,
      "site": "00bde4c4",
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
            "const:983:8"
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
      "00bde724",
      "READ",
      [
        "storage",
        "01127de0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bde734",
      "PARAM",
      [
        "storage",
        "002a9983",
        null,
        "string"
      ]
    ],
    [
      "00bde750",
      "WRITE",
      [
        "storage",
        "01127de0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bde724",
      "READ",
      [
        "storage",
        "01128060",
        null,
        "undefined8"
      ]
    ],
    [
      "00bde734",
      "PARAM",
      [
        "storage",
        "002a98f8",
        null,
        "string"
      ]
    ],
    [
      "00bde750",
      "WRITE",
      [
        "storage",
        "01128060",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde4c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde48c.md#insn-00bde4c4) · [`00bde4cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde48c.md#insn-00bde4cc) · [`00bde498`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde48c.md#insn-00bde498)
- 新版 [`00bde748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde710.md#insn-00bde748) · [`00bde750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde710.md#insn-00bde750) · [`00bde71c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde710.md#insn-00bde71c)

~~~diff
- 00bde4c4 ["INT_ADD", "register:40f0:8", ["const:bde4c4:8", "const:4:8"]]
- 00bde4c4 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bde748 ["INT_ADD", "register:40f0:8", ["const:bde748:8", "const:4:8"]]
+ 00bde748 ["CALL", null, ["callee:00c5c240:8"]]
- 00bde4c4 bytes bbf60194
+ 00bde748 bytes bef60194
- 00bde4cc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:de0:8"]]
- 00bde4cc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bde750 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:60:8"]]
+ 00bde750 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bde4cc bytes 80f206f9
+ 00bde750 bytes 803200f9
- 00bde498 ["COPY", "register:40a0:8", ["const:1127000:8"]]
+ 00bde71c ["COPY", "register:40a0:8", ["const:1128000:8"]]
- 00bde498 bytes 542a00b0
+ 00bde71c bytes 542a00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d9410ce422cb1970e55130c13ea41521"></a>

### [`00bde4fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde4fc.md) → [`00bde780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde780.md) _ZN8firebase4auth4user10GetFieldIdENS1_5FieldE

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
      "definition_site": "00bde79c",
      "incomplete_value": false,
      "site": "00bde7a0",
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
      "definition_site": "00bde518",
      "incomplete_value": false,
      "site": "00bde51c",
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
      "definition_site": "00bde7ac",
      "incomplete_value": true,
      "site": "00bde7b8",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bde528",
      "incomplete_value": true,
      "site": "00bde534",
      "value": [
        "LOAD",
        "8",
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
      "00bde79c",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bde7ac",
      "DATA",
      [
        "storage",
        "01127e68",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bde79c",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bde7ac",
      "DATA",
      [
        "storage",
        "011280e8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde51c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde4fc.md#insn-00bde51c) · [`00bde518`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde4fc.md#insn-00bde518) · [`00bde520`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde4fc.md#insn-00bde520)
- 新版 [`00bde7a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde780.md#insn-00bde7a0) · [`00bde79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde780.md#insn-00bde79c) · [`00bde7a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde780.md#insn-00bde7a4)

~~~diff
- 00bde51c ["INT_ADD", "register:40f0:8", ["const:bde51c:8", "const:4:8"]]
- 00bde51c ["CALL", null, ["callee:00c5c330:8"]]
+ 00bde7a0 ["INT_ADD", "register:40f0:8", ["const:bde7a0:8", "const:4:8"]]
+ 00bde7a0 ["CALL", null, ["callee:00c5c330:8"]]
- 00bde51c bytes e1f60194
+ 00bde7a0 bytes e4f60194
- 00bde518 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bde518 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bde518 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bde518 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bde79c ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bde79c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bde79c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bde79c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bde518 bytes 00681891
+ 00bde79c bytes 003c1691
- 00bde520 ["COPY", "register:4040:8", ["const:1127000:8"]]
+ 00bde7a4 ["COPY", "register:4040:8", ["const:1128000:8"]]
- 00bde520 bytes 482a00b0
+ 00bde7a4 bytes 482a00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-84316cf2565625af9c1db0179074873d"></a>

### [`00bde538`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde538.md) → [`00bde7bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde7bc.md) _ZN8firebase4auth8userinfo19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS_4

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
      "definition_site": "00bde7e8",
      "incomplete_value": true,
      "site": "00bde7e8",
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
            "const:f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde564",
      "incomplete_value": true,
      "site": "00bde564",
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
            "const:e70:8"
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
      "definition_site": "00bde7d0",
      "incomplete_value": true,
      "site": "00bde7d0",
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
      "definition_site": "00bde54c",
      "incomplete_value": true,
      "site": "00bde54c",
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
      "definition_site": "00bde7dc",
      "incomplete_value": false,
      "site": "00bde7e0",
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
            "const:76c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde558",
      "incomplete_value": false,
      "site": "00bde55c",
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
            "const:7f7:8"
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
      "00bde7cc",
      "READ",
      [
        "storage",
        "01127e70",
        null,
        "undefined8"
      ]
    ],
    [
      "00bde7dc",
      "PARAM",
      [
        "storage",
        "002b17f7",
        null,
        "string"
      ]
    ],
    [
      "00bde7e8",
      "WRITE",
      [
        "storage",
        "01127e70",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bde7cc",
      "READ",
      [
        "storage",
        "011280f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bde7dc",
      "PARAM",
      [
        "storage",
        "002b176c",
        null,
        "string"
      ]
    ],
    [
      "00bde7e8",
      "WRITE",
      [
        "storage",
        "011280f0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde55c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde538.md#insn-00bde55c) · [`00bde564`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde538.md#insn-00bde564) · [`00bde544`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde538.md#insn-00bde544)
- 新版 [`00bde7e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde7bc.md#insn-00bde7e0) · [`00bde7e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde7bc.md#insn-00bde7e8) · [`00bde7c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde7bc.md#insn-00bde7c8)

~~~diff
- 00bde55c ["INT_ADD", "register:40f0:8", ["const:bde55c:8", "const:4:8"]]
- 00bde55c ["CALL", null, ["callee:00c5c240:8"]]
+ 00bde7e0 ["INT_ADD", "register:40f0:8", ["const:bde7e0:8", "const:4:8"]]
+ 00bde7e0 ["CALL", null, ["callee:00c5c240:8"]]
- 00bde55c bytes 95f60194
+ 00bde7e0 bytes 98f60194
- 00bde564 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e70:8"]]
- 00bde564 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bde7e8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f0:8"]]
+ 00bde7e8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bde564 bytes 603a07f9
+ 00bde7e8 bytes 607a00f9
- 00bde544 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bde7c8 ["COPY", "register:4098:8", ["const:1128000:8"]]
- 00bde544 bytes 532a00b0
+ 00bde7c8 bytes 532a00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-75b7578fe19ff97facd0fbda0caca347"></a>

### [`00bde578`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde578.md) → [`00bde7fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde7fc.md) _ZN8firebase4auth8userinfo19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00bde828",
      "incomplete_value": true,
      "site": "00bde828",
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
            "const:f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde5a4",
      "incomplete_value": true,
      "site": "00bde5a4",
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
            "const:e70:8"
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
      "definition_site": "00bde810",
      "incomplete_value": true,
      "site": "00bde810",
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
      "definition_site": "00bde58c",
      "incomplete_value": true,
      "site": "00bde58c",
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
      "definition_site": "00bde818",
      "incomplete_value": false,
      "site": "00bde820",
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
            "const:76c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde594",
      "incomplete_value": false,
      "site": "00bde59c",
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
            "const:7f7:8"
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
      "00bde80c",
      "READ",
      [
        "storage",
        "01127e70",
        null,
        "undefined8"
      ]
    ],
    [
      "00bde818",
      "PARAM",
      [
        "storage",
        "002b17f7",
        null,
        "string"
      ]
    ],
    [
      "00bde828",
      "WRITE",
      [
        "storage",
        "01127e70",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bde80c",
      "READ",
      [
        "storage",
        "011280f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bde818",
      "PARAM",
      [
        "storage",
        "002b176c",
        null,
        "string"
      ]
    ],
    [
      "00bde828",
      "WRITE",
      [
        "storage",
        "011280f0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde59c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde578.md#insn-00bde59c) · [`00bde5a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde578.md#insn-00bde5a4) · [`00bde584`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde578.md#insn-00bde584)
- 新版 [`00bde820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde7fc.md#insn-00bde820) · [`00bde828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde7fc.md#insn-00bde828) · [`00bde808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde7fc.md#insn-00bde808)

~~~diff
- 00bde59c ["INT_ADD", "register:40f0:8", ["const:bde59c:8", "const:4:8"]]
- 00bde59c ["CALL", null, ["callee:00c5c240:8"]]
+ 00bde820 ["INT_ADD", "register:40f0:8", ["const:bde820:8", "const:4:8"]]
+ 00bde820 ["CALL", null, ["callee:00c5c240:8"]]
- 00bde59c bytes 85f60194
+ 00bde820 bytes 88f60194
- 00bde5a4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e70:8"]]
- 00bde5a4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bde828 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f0:8"]]
+ 00bde828 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bde5a4 bytes 603a07f9
+ 00bde828 bytes 607a00f9
- 00bde584 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bde808 ["COPY", "register:4098:8", ["const:1128000:8"]]
- 00bde584 bytes 532a00b0
+ 00bde808 bytes 532a00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-392dc343931cd3e0f48475fd06304b6c"></a>

### [`00bde5b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde5b8.md) → [`00bde83c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde83c.md) _ZN8firebase4auth8userinfo10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bde86c",
      "incomplete_value": true,
      "site": "00bde86c",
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
            "const:f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde5e8",
      "incomplete_value": true,
      "site": "00bde5e8",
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
            "const:e70:8"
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
      "definition_site": "00bde850",
      "incomplete_value": true,
      "site": "00bde850",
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
      "definition_site": "00bde5cc",
      "incomplete_value": true,
      "site": "00bde5cc",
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
      "definition_site": "00bde85c",
      "incomplete_value": false,
      "site": "00bde864",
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
            "const:76c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde5d8",
      "incomplete_value": false,
      "site": "00bde5e0",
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
            "const:7f7:8"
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
      "00bde84c",
      "READ",
      [
        "storage",
        "01127e70",
        null,
        "undefined8"
      ]
    ],
    [
      "00bde85c",
      "PARAM",
      [
        "storage",
        "002b17f7",
        null,
        "string"
      ]
    ],
    [
      "00bde86c",
      "WRITE",
      [
        "storage",
        "01127e70",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bde84c",
      "READ",
      [
        "storage",
        "011280f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bde85c",
      "PARAM",
      [
        "storage",
        "002b176c",
        null,
        "string"
      ]
    ],
    [
      "00bde86c",
      "WRITE",
      [
        "storage",
        "011280f0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde5e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde5b8.md#insn-00bde5e0) · [`00bde5e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde5b8.md#insn-00bde5e8) · [`00bde5c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde5b8.md#insn-00bde5c4)
- 新版 [`00bde864`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde83c.md#insn-00bde864) · [`00bde86c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde83c.md#insn-00bde86c) · [`00bde848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde83c.md#insn-00bde848)

~~~diff
- 00bde5e0 ["INT_ADD", "register:40f0:8", ["const:bde5e0:8", "const:4:8"]]
- 00bde5e0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bde864 ["INT_ADD", "register:40f0:8", ["const:bde864:8", "const:4:8"]]
+ 00bde864 ["CALL", null, ["callee:00c5c240:8"]]
- 00bde5e0 bytes 74f60194
+ 00bde864 bytes 77f60194
- 00bde5e8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e70:8"]]
- 00bde5e8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bde86c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f0:8"]]
+ 00bde86c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bde5e8 bytes 603a07f9
+ 00bde86c bytes 607a00f9
- 00bde5c4 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bde848 ["COPY", "register:4098:8", ["const:1128000:8"]]
- 00bde5c4 bytes 532a00b0
+ 00bde848 bytes 532a00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-be9e8558b367d6eb3e54d22775f3e6e3"></a>

### [`00bde5fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde5fc.md) → [`00bde880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde880.md) _ZN8firebase4auth8userinfo10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bde8b0",
      "incomplete_value": true,
      "site": "00bde8b0",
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
            "const:f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde62c",
      "incomplete_value": true,
      "site": "00bde62c",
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
            "const:e70:8"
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
      "definition_site": "00bde894",
      "incomplete_value": true,
      "site": "00bde894",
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
      "definition_site": "00bde610",
      "incomplete_value": true,
      "site": "00bde610",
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
      "definition_site": "00bde89c",
      "incomplete_value": false,
      "site": "00bde8a8",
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
            "const:76c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde618",
      "incomplete_value": false,
      "site": "00bde624",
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
            "const:7f7:8"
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
      "00bde890",
      "READ",
      [
        "storage",
        "01127e70",
        null,
        "undefined8"
      ]
    ],
    [
      "00bde89c",
      "PARAM",
      [
        "storage",
        "002b17f7",
        null,
        "string"
      ]
    ],
    [
      "00bde8b0",
      "WRITE",
      [
        "storage",
        "01127e70",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bde890",
      "READ",
      [
        "storage",
        "011280f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bde89c",
      "PARAM",
      [
        "storage",
        "002b176c",
        null,
        "string"
      ]
    ],
    [
      "00bde8b0",
      "WRITE",
      [
        "storage",
        "011280f0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde624`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde5fc.md#insn-00bde624) · [`00bde62c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde5fc.md#insn-00bde62c) · [`00bde608`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde5fc.md#insn-00bde608)
- 新版 [`00bde8a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde880.md#insn-00bde8a8) · [`00bde8b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde880.md#insn-00bde8b0) · [`00bde88c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde880.md#insn-00bde88c)

~~~diff
- 00bde624 ["INT_ADD", "register:40f0:8", ["const:bde624:8", "const:4:8"]]
- 00bde624 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bde8a8 ["INT_ADD", "register:40f0:8", ["const:bde8a8:8", "const:4:8"]]
+ 00bde8a8 ["CALL", null, ["callee:00c5c240:8"]]
- 00bde624 bytes 63f60194
+ 00bde8a8 bytes 66f60194
- 00bde62c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e70:8"]]
- 00bde62c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bde8b0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f0:8"]]
+ 00bde8b0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bde62c bytes 603a07f9
+ 00bde8b0 bytes 607a00f9
- 00bde608 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bde88c ["COPY", "register:4098:8", ["const:1128000:8"]]
- 00bde608 bytes 532a00b0
+ 00bde88c bytes 532a00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-69a5da023f8687833502bff2eea1803f"></a>

### [`00bde64c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde64c.md) → [`00bde8d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde8d0.md) _ZN8firebase4auth8userinfo15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bde928",
      "incomplete_value": true,
      "site": "00bde928",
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
            "const:f8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde6a4",
      "incomplete_value": true,
      "site": "00bde6a4",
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
            "const:e78:8"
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
      "definition_site": "00bde904",
      "incomplete_value": true,
      "site": "00bde910",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1128000:8"
              ],
              [
                "leaf",
                "const:f0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde680",
      "incomplete_value": true,
      "site": "00bde68c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e70:8"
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
      "00bde8e4",
      "READ",
      [
        "storage",
        "01127e78",
        null,
        "undefined1"
      ]
    ],
    [
      "00bde904",
      "READ",
      [
        "storage",
        "01127e70",
        null,
        "undefined8"
      ]
    ],
    [
      "00bde928",
      "WRITE",
      [
        "storage",
        "01127e78",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bde8e4",
      "READ",
      [
        "storage",
        "011280f8",
        null,
        "undefined1"
      ]
    ],
    [
      "00bde904",
      "READ",
      [
        "storage",
        "011280f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bde928",
      "WRITE",
      [
        "storage",
        "011280f8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde68c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde64c.md#insn-00bde68c) · [`00bde6a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde64c.md#insn-00bde6a4) · [`00bde65c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde64c.md#insn-00bde65c)
- 新版 [`00bde910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde8d0.md#insn-00bde910) · [`00bde928`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde8d0.md#insn-00bde928) · [`00bde8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde8d0.md#insn-00bde8e0)

~~~diff
- 00bde68c ["COPY", "register:0:8", ["register:4040:8"]]
- 00bde68c ["INT_ADD", "register:40f0:8", ["const:bde68c:8", "const:4:8"]]
- 00bde68c ["CALLIND", null, ["register:0:8"]]
+ 00bde910 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bde910 ["INT_ADD", "register:40f0:8", ["const:bde910:8", "const:4:8"]]
+ 00bde910 ["CALLIND", null, ["register:0:8"]]
- 00bde68c bytes 00013fd6
+ 00bde910 bytes 00013fd6
- 00bde6a4 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bde6a4 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:e78:8"]]
- 00bde6a4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bde928 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bde928 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:f8:8"]]
+ 00bde928 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bde6a4 bytes a0e23939
+ 00bde928 bytes a0e20339
- 00bde65c ["COPY", "register:40a8:8", ["const:1127000:8"]]
+ 00bde8e0 ["COPY", "register:40a8:8", ["const:1128000:8"]]
- 00bde65c bytes 552a00b0
+ 00bde8e0 bytes 552a00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a1580a94282e33a751a7adddf2d8e37d"></a>

### [`00bde6b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde6b8.md) → [`00bde93c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde93c.md) _ZN8firebase4auth8userinfo12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00bde978",
      "incomplete_value": true,
      "site": "00bde978",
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
            "const:f8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde6f4",
      "incomplete_value": true,
      "site": "00bde6f4",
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
            "const:e78:8"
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
      "definition_site": "00bde998",
      "incomplete_value": true,
      "site": "00bde998",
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
            "const:f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde714",
      "incomplete_value": true,
      "site": "00bde714",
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
            "const:e70:8"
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
      "definition_site": "00bde954",
      "incomplete_value": true,
      "site": "00bde954",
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
      "definition_site": "00bde6d0",
      "incomplete_value": true,
      "site": "00bde6d0",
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
      "00bde950",
      "READ",
      [
        "storage",
        "01127e70",
        null,
        "undefined8"
      ]
    ],
    [
      "00bde95c",
      "READ",
      [
        "storage",
        "01127e78",
        null,
        "undefined1"
      ]
    ],
    [
      "00bde978",
      "WRITE",
      [
        "storage",
        "01127e78",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bde950",
      "READ",
      [
        "storage",
        "011280f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bde95c",
      "READ",
      [
        "storage",
        "011280f8",
        null,
        "undefined1"
      ]
    ],
    [
      "00bde978",
      "WRITE",
      [
        "storage",
        "011280f8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde6f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde6b8.md#insn-00bde6f4) · [`00bde710`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde6b8.md#insn-00bde710) · [`00bde714`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde6b8.md#insn-00bde714)
- 新版 [`00bde978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde93c.md#insn-00bde978) · [`00bde994`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde93c.md#insn-00bde994) · [`00bde998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde93c.md#insn-00bde998)

~~~diff
- 00bde6f4 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bde6f4 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bde6f4 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:e78:8"]]
- 00bde6f4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bde978 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bde978 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bde978 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:f8:8"]]
+ 00bde978 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bde6f4 bytes bfe23939
+ 00bde978 bytes bfe20339
- 00bde710 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bde710 ["INT_ADD", "register:40f0:8", ["const:bde710:8", "const:4:8"]]
- 00bde710 ["CALLIND", null, ["register:0:8"]]
+ 00bde994 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bde994 ["INT_ADD", "register:40f0:8", ["const:bde994:8", "const:4:8"]]
+ 00bde994 ["CALLIND", null, ["register:0:8"]]
- 00bde710 bytes 00013fd6
+ 00bde994 bytes 00013fd6
- 00bde714 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e70:8"]]
- 00bde714 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bde714 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bde998 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f0:8"]]
+ 00bde998 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bde998 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bde714 bytes 9f3a07f9
+ 00bde998 bytes 9f7a00f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e4b43f063249669e34313319a713d194"></a>

### [`00bde728`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde728.md) → [`00bde9ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde9ac.md) _ZN8firebase4auth8userinfo14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md) [`00c5bfd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfd0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `store_condition` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bde9ec",
      "incomplete_value": true,
      "site": "00bde9ec",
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
            "const:f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde768",
      "incomplete_value": true,
      "site": "00bde768",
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
            "const:e70:8"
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
      "definition_site": "00bde9c8",
      "incomplete_value": true,
      "site": "00bde9c8",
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
      "definition_site": "00bde744",
      "incomplete_value": true,
      "site": "00bde744",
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
        "00bde744"
      ],
      [
        "FALL_THROUGH",
        "00bde9c8"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bde9c8",
      "incomplete_value": true,
      "site": "00bde9ec",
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
      "definition_site": "00bde744",
      "incomplete_value": true,
      "site": "00bde768",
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
      "00bde9c0",
      "READ",
      [
        "storage",
        "01127e70",
        null,
        "undefined8"
      ]
    ],
    [
      "00bde9d0",
      "PARAM",
      [
        "storage",
        "002b17f7",
        null,
        "string"
      ]
    ],
    [
      "00bde9ec",
      "WRITE",
      [
        "storage",
        "01127e70",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bde9c0",
      "READ",
      [
        "storage",
        "011280f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bde9d0",
      "PARAM",
      [
        "storage",
        "002b176c",
        null,
        "string"
      ]
    ],
    [
      "00bde9ec",
      "WRITE",
      [
        "storage",
        "011280f0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde768`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde728.md#insn-00bde768) · [`00bde734`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde728.md#insn-00bde734) · [`00bde73c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde728.md#insn-00bde73c)
- 新版 [`00bde9ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde9ac.md#insn-00bde9ec) · [`00bde9b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde9ac.md#insn-00bde9b8) · [`00bde9c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde9ac.md#insn-00bde9c0)

~~~diff
- 00bde768 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e70:8"]]
- 00bde768 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bde9ec ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f0:8"]]
+ 00bde9ec ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bde768 bytes 803a07f9
+ 00bde9ec bytes 807a00f9
- 00bde734 ["COPY", "register:40a0:8", ["const:1127000:8"]]
+ 00bde9b8 ["COPY", "register:40a0:8", ["const:1128000:8"]]
- 00bde734 bytes 542a00b0
+ 00bde9b8 bytes 542a00d0
- 00bde73c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e70:8"]]
- 00bde73c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bde9c0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f0:8"]]
+ 00bde9c0 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bde73c bytes 813a47f9
+ 00bde9c0 bytes 817a40f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aaf50fbf474f4e9dfbcd3a9bc7eab5db"></a>

### [`00bde798`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde798.md) → [`00bdea1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdea1c.md) _ZN8firebase4auth8userinfo11GetMethodIdENS1_6MethodE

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
      "definition_site": "00bdea38",
      "incomplete_value": false,
      "site": "00bdea3c",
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
      "definition_site": "00bde7b4",
      "incomplete_value": false,
      "site": "00bde7b8",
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
      "definition_site": "00bdea48",
      "incomplete_value": true,
      "site": "00bdea54",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bde7c4",
      "incomplete_value": true,
      "site": "00bde7d0",
      "value": [
        "LOAD",
        "8",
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
      "00bdea38",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bdea48",
      "DATA",
      [
        "storage",
        "01127e80",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdea38",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bdea48",
      "DATA",
      [
        "storage",
        "01128100",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde7b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde798.md#insn-00bde7b8) · [`00bde7b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde798.md#insn-00bde7b4) · [`00bde7bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde798.md#insn-00bde7bc)
- 新版 [`00bdea3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdea1c.md#insn-00bdea3c) · [`00bdea38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdea1c.md#insn-00bdea38) · [`00bdea40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdea1c.md#insn-00bdea40)

~~~diff
- 00bde7b8 ["INT_ADD", "register:40f0:8", ["const:bde7b8:8", "const:4:8"]]
- 00bde7b8 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bdea3c ["INT_ADD", "register:40f0:8", ["const:bdea3c:8", "const:4:8"]]
+ 00bdea3c ["CALL", null, ["callee:00c5c330:8"]]
- 00bde7b8 bytes 3af60194
+ 00bdea3c bytes 3df60194
- 00bde7b4 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bde7b4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bde7b4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bde7b4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bdea38 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bdea38 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bdea38 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bdea38 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bde7b4 bytes 008c1191
+ 00bdea38 bytes 00600f91
- 00bde7bc ["COPY", "register:4040:8", ["const:1127000:8"]]
+ 00bdea40 ["COPY", "register:4040:8", ["const:1128000:8"]]
- 00bde7bc bytes 482a00b0
+ 00bdea40 bytes 482a00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b987ba787fa151789029b275cc17e02e"></a>

### [`00bde7d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde7d4.md) → [`00bdea58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdea58.md) _ZN8firebase4auth8userinfo13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bdea98",
      "incomplete_value": true,
      "site": "00bdea98",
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
            "const:f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde814",
      "incomplete_value": true,
      "site": "00bde814",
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
            "const:e70:8"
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
      "definition_site": "00bdea74",
      "incomplete_value": true,
      "site": "00bdea74",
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
      "definition_site": "00bde7f0",
      "incomplete_value": true,
      "site": "00bde7f0",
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
      "definition_site": "00bdea7c",
      "incomplete_value": false,
      "site": "00bdea90",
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
            "const:76c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde7f8",
      "incomplete_value": false,
      "site": "00bde80c",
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
            "const:7f7:8"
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
      "00bdea6c",
      "READ",
      [
        "storage",
        "01127e70",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdea7c",
      "PARAM",
      [
        "storage",
        "002b17f7",
        null,
        "string"
      ]
    ],
    [
      "00bdea98",
      "WRITE",
      [
        "storage",
        "01127e70",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdea6c",
      "READ",
      [
        "storage",
        "011280f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdea7c",
      "PARAM",
      [
        "storage",
        "002b176c",
        null,
        "string"
      ]
    ],
    [
      "00bdea98",
      "WRITE",
      [
        "storage",
        "011280f0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde80c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde7d4.md#insn-00bde80c) · [`00bde814`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde7d4.md#insn-00bde814) · [`00bde7e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde7d4.md#insn-00bde7e0)
- 新版 [`00bdea90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdea58.md#insn-00bdea90) · [`00bdea98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdea58.md#insn-00bdea98) · [`00bdea64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdea58.md#insn-00bdea64)

~~~diff
- 00bde80c ["INT_ADD", "register:40f0:8", ["const:bde80c:8", "const:4:8"]]
- 00bde80c ["CALL", null, ["callee:00c5c240:8"]]
+ 00bdea90 ["INT_ADD", "register:40f0:8", ["const:bdea90:8", "const:4:8"]]
+ 00bdea90 ["CALL", null, ["callee:00c5c240:8"]]
- 00bde80c bytes e9f50194
+ 00bdea90 bytes ecf50194
- 00bde814 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e70:8"]]
- 00bde814 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bdea98 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f0:8"]]
+ 00bdea98 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bde814 bytes 803a07f9
+ 00bdea98 bytes 807a00f9
- 00bde7e0 ["COPY", "register:40a0:8", ["const:1127000:8"]]
+ 00bdea64 ["COPY", "register:40a0:8", ["const:1128000:8"]]
- 00bde7e0 bytes 542a00b0
+ 00bdea64 bytes 542a00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9fc521dbe910676b04c73a24a53462ec"></a>

### [`00bde844`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde844.md) → [`00bdeac8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdeac8.md) _ZN8firebase4auth8userinfo10GetFieldIdENS1_5FieldE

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
      "definition_site": "00bdeae4",
      "incomplete_value": false,
      "site": "00bdeae8",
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
      "definition_site": "00bde860",
      "incomplete_value": false,
      "site": "00bde864",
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
      "definition_site": "00bdeaf4",
      "incomplete_value": true,
      "site": "00bdeb00",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bde870",
      "incomplete_value": true,
      "site": "00bde87c",
      "value": [
        "LOAD",
        "8",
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
      "00bdeae4",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bdeaf4",
      "DATA",
      [
        "storage",
        "01127eb8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bdeae4",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bdeaf4",
      "DATA",
      [
        "storage",
        "01128138",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde864`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde844.md#insn-00bde864) · [`00bde860`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde844.md#insn-00bde860) · [`00bde868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde844.md#insn-00bde868)
- 新版 [`00bdeae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdeac8.md#insn-00bdeae8) · [`00bdeae4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdeac8.md#insn-00bdeae4) · [`00bdeaec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdeac8.md#insn-00bdeaec)

~~~diff
- 00bde864 ["INT_ADD", "register:40f0:8", ["const:bde864:8", "const:4:8"]]
- 00bde864 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bdeae8 ["INT_ADD", "register:40f0:8", ["const:bdeae8:8", "const:4:8"]]
+ 00bdeae8 ["CALL", null, ["callee:00c5c330:8"]]
- 00bde864 bytes 0ff60194
+ 00bdeae8 bytes 12f60194
- 00bde860 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bde860 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bde860 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bde860 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bdeae4 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bdeae4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bdeae4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bdeae4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bde860 bytes 00681891
+ 00bdeae4 bytes 003c1691
- 00bde868 ["COPY", "register:4040:8", ["const:1127000:8"]]
+ 00bdeaec ["COPY", "register:4040:8", ["const:1128000:8"]]
- 00bde868 bytes 482a00b0
+ 00bdeaec bytes 482a00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aed193a3a6e0ecf572551e1042110b76"></a>

### [`00bde880`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde880.md) → [`00bdeb04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdeb04.md) _ZN8firebase4auth8metadata19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS_4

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
      "definition_site": "00bdeb30",
      "incomplete_value": true,
      "site": "00bdeb30",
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
            "const:140:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde8ac",
      "incomplete_value": true,
      "site": "00bde8ac",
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
            "const:ec0:8"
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
      "definition_site": "00bdeb18",
      "incomplete_value": true,
      "site": "00bdeb18",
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
      "definition_site": "00bde894",
      "incomplete_value": true,
      "site": "00bde894",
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
        "00bde894"
      ],
      [
        "FALL_THROUGH",
        "00bdeb18"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bdeb18",
      "incomplete_value": true,
      "site": "00bdeb30",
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
      "definition_site": "00bde894",
      "incomplete_value": true,
      "site": "00bde8ac",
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
      "00bdeb14",
      "READ",
      [
        "storage",
        "01127ec0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdeb30",
      "WRITE",
      [
        "storage",
        "01127ec0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdeb14",
      "READ",
      [
        "storage",
        "01128140",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdeb30",
      "WRITE",
      [
        "storage",
        "01128140",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde8ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde880.md#insn-00bde8ac) · [`00bde88c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde880.md#insn-00bde88c) · [`00bde890`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde880.md#insn-00bde890)
- 新版 [`00bdeb30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdeb04.md#insn-00bdeb30) · [`00bdeb10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdeb04.md#insn-00bdeb10) · [`00bdeb14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdeb04.md#insn-00bdeb14)

~~~diff
- 00bde8ac ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ec0:8"]]
- 00bde8ac ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bdeb30 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:140:8"]]
+ 00bdeb30 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bde8ac bytes 606207f9
+ 00bdeb30 bytes 60a200f9
- 00bde88c ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bdeb10 ["COPY", "register:4098:8", ["const:1128000:8"]]
- 00bde88c bytes 532a00b0
+ 00bdeb10 bytes 532a00d0
- 00bde890 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ec0:8"]]
- 00bde890 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bdeb14 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:140:8"]]
+ 00bdeb14 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bde890 bytes 686247f9
+ 00bdeb14 bytes 68a240f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-db8ee9c69f60063cb3eb3eecc0b19da0"></a>

### [`00bde8c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde8c0.md) → [`00bdeb44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdeb44.md) _ZN8firebase4auth8metadata19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00bdeb70",
      "incomplete_value": true,
      "site": "00bdeb70",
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
            "const:140:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde8ec",
      "incomplete_value": true,
      "site": "00bde8ec",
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
            "const:ec0:8"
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
      "definition_site": "00bdeb58",
      "incomplete_value": true,
      "site": "00bdeb58",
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
      "definition_site": "00bde8d4",
      "incomplete_value": true,
      "site": "00bde8d4",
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
        "00bde8d4"
      ],
      [
        "FALL_THROUGH",
        "00bdeb58"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bdeb58",
      "incomplete_value": true,
      "site": "00bdeb70",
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
      "definition_site": "00bde8d4",
      "incomplete_value": true,
      "site": "00bde8ec",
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
      "00bdeb54",
      "READ",
      [
        "storage",
        "01127ec0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdeb70",
      "WRITE",
      [
        "storage",
        "01127ec0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdeb54",
      "READ",
      [
        "storage",
        "01128140",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdeb70",
      "WRITE",
      [
        "storage",
        "01128140",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde8ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde8c0.md#insn-00bde8ec) · [`00bde8cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde8c0.md#insn-00bde8cc) · [`00bde8d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde8c0.md#insn-00bde8d0)
- 新版 [`00bdeb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdeb44.md#insn-00bdeb70) · [`00bdeb50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdeb44.md#insn-00bdeb50) · [`00bdeb54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdeb44.md#insn-00bdeb54)

~~~diff
- 00bde8ec ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ec0:8"]]
- 00bde8ec ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bdeb70 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:140:8"]]
+ 00bdeb70 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bde8ec bytes 606207f9
+ 00bdeb70 bytes 60a200f9
- 00bde8cc ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bdeb50 ["COPY", "register:4098:8", ["const:1128000:8"]]
- 00bde8cc bytes 532a00b0
+ 00bdeb50 bytes 532a00d0
- 00bde8d0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ec0:8"]]
- 00bde8d0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bdeb54 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:140:8"]]
+ 00bdeb54 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bde8d0 bytes 686247f9
+ 00bdeb54 bytes 68a240f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aea6c4527ca2953647b2a5f600215bb3"></a>

### [`00bde900`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde900.md) → [`00bdeb84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdeb84.md) _ZN8firebase4auth8metadata10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bdebb4",
      "incomplete_value": true,
      "site": "00bdebb4",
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
            "const:140:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde930",
      "incomplete_value": true,
      "site": "00bde930",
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
            "const:ec0:8"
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
      "definition_site": "00bdeb98",
      "incomplete_value": true,
      "site": "00bdeb98",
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
      "definition_site": "00bde914",
      "incomplete_value": true,
      "site": "00bde914",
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
        "00bde914"
      ],
      [
        "FALL_THROUGH",
        "00bdeb98"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bdeb98",
      "incomplete_value": true,
      "site": "00bdebb4",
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
      "definition_site": "00bde914",
      "incomplete_value": true,
      "site": "00bde930",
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
      "00bdeb94",
      "READ",
      [
        "storage",
        "01127ec0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdebb4",
      "WRITE",
      [
        "storage",
        "01127ec0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdeb94",
      "READ",
      [
        "storage",
        "01128140",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdebb4",
      "WRITE",
      [
        "storage",
        "01128140",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde930`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde900.md#insn-00bde930) · [`00bde90c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde900.md#insn-00bde90c) · [`00bde910`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde900.md#insn-00bde910)
- 新版 [`00bdebb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdeb84.md#insn-00bdebb4) · [`00bdeb90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdeb84.md#insn-00bdeb90) · [`00bdeb94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdeb84.md#insn-00bdeb94)

~~~diff
- 00bde930 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ec0:8"]]
- 00bde930 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bdebb4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:140:8"]]
+ 00bdebb4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bde930 bytes 606207f9
+ 00bdebb4 bytes 60a200f9
- 00bde90c ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bdeb90 ["COPY", "register:4098:8", ["const:1128000:8"]]
- 00bde90c bytes 532a00b0
+ 00bdeb90 bytes 532a00d0
- 00bde910 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ec0:8"]]
- 00bde910 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bdeb94 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:140:8"]]
+ 00bdeb94 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bde910 bytes 686247f9
+ 00bdeb94 bytes 68a240f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-205486cd6fa00726801a2ce84d89d41e"></a>

### [`00bde944`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde944.md) → [`00bdebc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdebc8.md) _ZN8firebase4auth8metadata10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bdebf8",
      "incomplete_value": true,
      "site": "00bdebf8",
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
            "const:140:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde974",
      "incomplete_value": true,
      "site": "00bde974",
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
            "const:ec0:8"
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
      "definition_site": "00bdebdc",
      "incomplete_value": true,
      "site": "00bdebdc",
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
      "definition_site": "00bde958",
      "incomplete_value": true,
      "site": "00bde958",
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
        "00bde958"
      ],
      [
        "FALL_THROUGH",
        "00bdebdc"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bdebdc",
      "incomplete_value": true,
      "site": "00bdebf8",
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
      "definition_site": "00bde958",
      "incomplete_value": true,
      "site": "00bde974",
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
      "00bdebd8",
      "READ",
      [
        "storage",
        "01127ec0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdebf8",
      "WRITE",
      [
        "storage",
        "01127ec0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdebd8",
      "READ",
      [
        "storage",
        "01128140",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdebf8",
      "WRITE",
      [
        "storage",
        "01128140",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde974`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde944.md#insn-00bde974) · [`00bde950`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde944.md#insn-00bde950) · [`00bde954`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde944.md#insn-00bde954)
- 新版 [`00bdebf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdebc8.md#insn-00bdebf8) · [`00bdebd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdebc8.md#insn-00bdebd4) · [`00bdebd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdebc8.md#insn-00bdebd8)

~~~diff
- 00bde974 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ec0:8"]]
- 00bde974 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bdebf8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:140:8"]]
+ 00bdebf8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bde974 bytes 606207f9
+ 00bdebf8 bytes 60a200f9
- 00bde950 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bdebd4 ["COPY", "register:4098:8", ["const:1128000:8"]]
- 00bde950 bytes 532a00b0
+ 00bdebd4 bytes 532a00d0
- 00bde954 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ec0:8"]]
- 00bde954 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bdebd8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:140:8"]]
+ 00bdebd8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bde954 bytes 686247f9
+ 00bdebd8 bytes 68a240f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d35d22bfffc8b1e8ea5b64deca155f53"></a>

### [`00bde994`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde994.md) → [`00bdec18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdec18.md) _ZN8firebase4auth8metadata15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bdec70",
      "incomplete_value": true,
      "site": "00bdec70",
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
            "const:148:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bde9ec",
      "incomplete_value": true,
      "site": "00bde9ec",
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
            "const:ec8:8"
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
      "00bdec2c",
      "READ",
      [
        "storage",
        "01127ec8",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdec4c",
      "READ",
      [
        "storage",
        "01127ec0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdec70",
      "WRITE",
      [
        "storage",
        "01127ec8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bdec2c",
      "READ",
      [
        "storage",
        "01128148",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdec4c",
      "READ",
      [
        "storage",
        "01128140",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdec70",
      "WRITE",
      [
        "storage",
        "01128148",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bde9ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde994.md#insn-00bde9ec) · [`00bde9a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde994.md#insn-00bde9a4) · [`00bde9a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bde994.md#insn-00bde9a8)
- 新版 [`00bdec70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdec18.md#insn-00bdec70) · [`00bdec28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdec18.md#insn-00bdec28) · [`00bdec2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdec18.md#insn-00bdec2c)

~~~diff
- 00bde9ec ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bde9ec ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:ec8:8"]]
- 00bde9ec ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bdec70 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bdec70 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:148:8"]]
+ 00bdec70 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bde9ec bytes a0223b39
+ 00bdec70 bytes a0220539
- 00bde9a4 ["COPY", "register:40a8:8", ["const:1127000:8"]]
+ 00bdec28 ["COPY", "register:40a8:8", ["const:1128000:8"]]
- 00bde9a4 bytes 552a00b0
+ 00bdec28 bytes 552a00d0
- 00bde9a8 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:ec8:8"]]
- 00bde9a8 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00bde9a8 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00bdec2c ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:148:8"]]
+ 00bdec2c ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00bdec2c ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00bde9a8 bytes a8227b39
+ 00bdec2c bytes a8224539
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8de15a91785ecedeeddebf45b26ff9f2"></a>

### [`00bdea00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdea00.md) → [`00bdec84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdec84.md) _ZN8firebase4auth8metadata12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00bdecc0",
      "incomplete_value": true,
      "site": "00bdecc0",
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
            "const:148:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdea3c",
      "incomplete_value": true,
      "site": "00bdea3c",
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
            "const:ec8:8"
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
      "definition_site": "00bdece0",
      "incomplete_value": true,
      "site": "00bdece0",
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
            "const:140:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdea5c",
      "incomplete_value": true,
      "site": "00bdea5c",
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
            "const:ec0:8"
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
      "definition_site": "00bdec9c",
      "incomplete_value": true,
      "site": "00bdec9c",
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
      "definition_site": "00bdea18",
      "incomplete_value": true,
      "site": "00bdea18",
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
      "00bdec98",
      "READ",
      [
        "storage",
        "01127ec0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdeca4",
      "READ",
      [
        "storage",
        "01127ec8",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdecc0",
      "WRITE",
      [
        "storage",
        "01127ec8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bdec98",
      "READ",
      [
        "storage",
        "01128140",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdeca4",
      "READ",
      [
        "storage",
        "01128148",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdecc0",
      "WRITE",
      [
        "storage",
        "01128148",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdea3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdea00.md#insn-00bdea3c) · [`00bdea58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdea00.md#insn-00bdea58) · [`00bdea5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdea00.md#insn-00bdea5c)
- 新版 [`00bdecc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdec84.md#insn-00bdecc0) · [`00bdecdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdec84.md#insn-00bdecdc) · [`00bdece0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdec84.md#insn-00bdece0)

~~~diff
- 00bdea3c ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bdea3c ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bdea3c ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:ec8:8"]]
- 00bdea3c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bdecc0 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bdecc0 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bdecc0 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:148:8"]]
+ 00bdecc0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bdea3c bytes bf223b39
+ 00bdecc0 bytes bf220539
- 00bdea58 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bdea58 ["INT_ADD", "register:40f0:8", ["const:bdea58:8", "const:4:8"]]
- 00bdea58 ["CALLIND", null, ["register:0:8"]]
+ 00bdecdc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bdecdc ["INT_ADD", "register:40f0:8", ["const:bdecdc:8", "const:4:8"]]
+ 00bdecdc ["CALLIND", null, ["register:0:8"]]
- 00bdea58 bytes 00013fd6
+ 00bdecdc bytes 00013fd6
- 00bdea5c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ec0:8"]]
- 00bdea5c ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bdea5c ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bdece0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:140:8"]]
+ 00bdece0 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bdece0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bdea5c bytes 9f6207f9
+ 00bdece0 bytes 9fa200f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0411bf7ad3442d7cd7589092842c8691"></a>

### [`00bdea70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdea70.md) → [`00bdecf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdecf4.md) _ZN8firebase4auth8metadata14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bded34",
      "incomplete_value": true,
      "site": "00bded34",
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
            "const:140:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdeab0",
      "incomplete_value": true,
      "site": "00bdeab0",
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
            "const:ec0:8"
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
      "definition_site": "00bded10",
      "incomplete_value": true,
      "site": "00bded10",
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
      "definition_site": "00bdea8c",
      "incomplete_value": true,
      "site": "00bdea8c",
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
        "00bdea8c"
      ],
      [
        "FALL_THROUGH",
        "00bded10"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bded10",
      "incomplete_value": true,
      "site": "00bded34",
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
      "definition_site": "00bdea8c",
      "incomplete_value": true,
      "site": "00bdeab0",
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
      "00bded08",
      "READ",
      [
        "storage",
        "01127ec0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bded34",
      "WRITE",
      [
        "storage",
        "01127ec0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bded48",
      "PARAM",
      [
        "storage",
        "00c938a8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00bded08",
      "READ",
      [
        "storage",
        "01128140",
        null,
        "undefined8"
      ]
    ],
    [
      "00bded34",
      "WRITE",
      [
        "storage",
        "01128140",
        null,
        "undefined8"
      ]
    ],
    [
      "00bded48",
      "PARAM",
      [
        "storage",
        "00c93b38",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdeab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdea70.md#insn-00bdeab0) · [`00bdea7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdea70.md#insn-00bdea7c) · [`00bdea84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdea70.md#insn-00bdea84)
- 新版 [`00bded34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdecf4.md#insn-00bded34) · [`00bded00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdecf4.md#insn-00bded00) · [`00bded08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdecf4.md#insn-00bded08)

~~~diff
- 00bdeab0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ec0:8"]]
- 00bdeab0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bded34 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:140:8"]]
+ 00bded34 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bdeab0 bytes 806207f9
+ 00bded34 bytes 80a200f9
- 00bdea7c ["COPY", "register:40a0:8", ["const:1127000:8"]]
+ 00bded00 ["COPY", "register:40a0:8", ["const:1128000:8"]]
- 00bdea7c bytes 542a00b0
+ 00bded00 bytes 542a00d0
- 00bdea84 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ec0:8"]]
- 00bdea84 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bded08 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:140:8"]]
+ 00bded08 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bdea84 bytes 816247f9
+ 00bded08 bytes 81a240f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-81e0263301cd097fad330e27b109cf67"></a>

### [`00bdeae0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdeae0.md) → [`00bded64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bded64.md) _ZN8firebase4auth8metadata11GetMethodIdENS1_6MethodE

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
      "definition_site": "00bded80",
      "incomplete_value": false,
      "site": "00bded84",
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
      "definition_site": "00bdeafc",
      "incomplete_value": false,
      "site": "00bdeb00",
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
      "definition_site": "00bded90",
      "incomplete_value": true,
      "site": "00bded9c",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bdeb0c",
      "incomplete_value": true,
      "site": "00bdeb18",
      "value": [
        "LOAD",
        "8",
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
      "00bded80",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bded90",
      "DATA",
      [
        "storage",
        "01127ed0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bded80",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bded90",
      "DATA",
      [
        "storage",
        "01128150",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdeb00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdeae0.md#insn-00bdeb00) · [`00bdeafc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdeae0.md#insn-00bdeafc) · [`00bdeb04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdeae0.md#insn-00bdeb04)
- 新版 [`00bded84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bded64.md#insn-00bded84) · [`00bded80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bded64.md#insn-00bded80) · [`00bded88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bded64.md#insn-00bded88)

~~~diff
- 00bdeb00 ["INT_ADD", "register:40f0:8", ["const:bdeb00:8", "const:4:8"]]
- 00bdeb00 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bded84 ["INT_ADD", "register:40f0:8", ["const:bded84:8", "const:4:8"]]
+ 00bded84 ["CALL", null, ["callee:00c5c330:8"]]
- 00bdeb00 bytes 68f50194
+ 00bded84 bytes 6bf50194
- 00bdeafc ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bdeafc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bdeafc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bdeafc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bded80 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bded80 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bded80 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bded80 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bdeafc bytes 008c1191
+ 00bded80 bytes 00600f91
- 00bdeb04 ["COPY", "register:4040:8", ["const:1127000:8"]]
+ 00bded88 ["COPY", "register:4040:8", ["const:1128000:8"]]
- 00bdeb04 bytes 482a00b0
+ 00bded88 bytes 482a00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-62c7afb0f2fac2a362b2cd7d84e3f22c"></a>

### [`00bdeb1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdeb1c.md) → [`00bdeda0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdeda0.md) _ZN8firebase4auth8metadata13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bf90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bf90.md) [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `store_condition` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bdede0",
      "incomplete_value": true,
      "site": "00bdede0",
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
            "const:140:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdeb5c",
      "incomplete_value": true,
      "site": "00bdeb5c",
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
            "const:ec0:8"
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
      "definition_site": "00bdedbc",
      "incomplete_value": true,
      "site": "00bdedbc",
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
      "definition_site": "00bdeb38",
      "incomplete_value": true,
      "site": "00bdeb38",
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
        "00bdeb38"
      ],
      [
        "FALL_THROUGH",
        "00bdedbc"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bdedbc",
      "incomplete_value": true,
      "site": "00bdede0",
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
      "definition_site": "00bdeb38",
      "incomplete_value": true,
      "site": "00bdeb5c",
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
      "00bdedb4",
      "READ",
      [
        "storage",
        "01127ec0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdede0",
      "WRITE",
      [
        "storage",
        "01127ec0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdedf8",
      "PARAM",
      [
        "storage",
        "01127ee0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bdedb4",
      "READ",
      [
        "storage",
        "01128140",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdede0",
      "WRITE",
      [
        "storage",
        "01128140",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdedf8",
      "PARAM",
      [
        "storage",
        "01128160",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdeb5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdeb1c.md#insn-00bdeb5c) · [`00bdeb28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdeb1c.md#insn-00bdeb28) · [`00bdeb30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdeb1c.md#insn-00bdeb30)
- 新版 [`00bdede0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdeda0.md#insn-00bdede0) · [`00bdedac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdeda0.md#insn-00bdedac) · [`00bdedb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdeda0.md#insn-00bdedb4)

~~~diff
- 00bdeb5c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ec0:8"]]
- 00bdeb5c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bdede0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:140:8"]]
+ 00bdede0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bdeb5c bytes 806207f9
+ 00bdede0 bytes 80a200f9
- 00bdeb28 ["COPY", "register:40a0:8", ["const:1127000:8"]]
+ 00bdedac ["COPY", "register:40a0:8", ["const:1128000:8"]]
- 00bdeb28 bytes 542a00b0
+ 00bdedac bytes 542a00d0
- 00bdeb30 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ec0:8"]]
- 00bdeb30 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bdedb4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:140:8"]]
+ 00bdedb4 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bdeb30 bytes 816247f9
+ 00bdedb4 bytes 81a240f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a865c9f45d4829570e77181c98b0429a"></a>

### [`00bdeb8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdeb8c.md) → [`00bdee10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdee10.md) _ZN8firebase4auth8metadata10GetFieldIdENS1_5FieldE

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
      "definition_site": "00bdee2c",
      "incomplete_value": false,
      "site": "00bdee30",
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
      "definition_site": "00bdeba8",
      "incomplete_value": false,
      "site": "00bdebac",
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
      "definition_site": "00bdee3c",
      "incomplete_value": true,
      "site": "00bdee48",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bdebb8",
      "incomplete_value": true,
      "site": "00bdebc4",
      "value": [
        "LOAD",
        "8",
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
      "00bdee2c",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bdee3c",
      "DATA",
      [
        "storage",
        "01127ee0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bdee2c",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bdee3c",
      "DATA",
      [
        "storage",
        "01128160",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdebac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdeb8c.md#insn-00bdebac) · [`00bdeba8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdeb8c.md#insn-00bdeba8) · [`00bdebb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdeb8c.md#insn-00bdebb0)
- 新版 [`00bdee30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdee10.md#insn-00bdee30) · [`00bdee2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdee10.md#insn-00bdee2c) · [`00bdee34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdee10.md#insn-00bdee34)

~~~diff
- 00bdebac ["INT_ADD", "register:40f0:8", ["const:bdebac:8", "const:4:8"]]
- 00bdebac ["CALL", null, ["callee:00c5c330:8"]]
+ 00bdee30 ["INT_ADD", "register:40f0:8", ["const:bdee30:8", "const:4:8"]]
+ 00bdee30 ["CALL", null, ["callee:00c5c330:8"]]
- 00bdebac bytes 3df50194
+ 00bdee30 bytes 40f50194
- 00bdeba8 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bdeba8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bdeba8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bdeba8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bdee2c ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bdee2c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bdee2c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bdee2c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bdeba8 bytes 00681891
+ 00bdee2c bytes 003c1691
- 00bdebb0 ["COPY", "register:4040:8", ["const:1127000:8"]]
+ 00bdee34 ["COPY", "register:4040:8", ["const:1128000:8"]]
- 00bdebb0 bytes 482a00b0
+ 00bdee34 bytes 482a00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bd3e97de2bf977a9df2fe441907413c7"></a>

### [`00bdebc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdebc8.md) → [`00bdee4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdee4c.md) _ZN8firebase4auth18userprofilebuilder19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorI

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
      "definition_site": "00bdee78",
      "incomplete_value": true,
      "site": "00bdee78",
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
            "const:168:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdebf4",
      "incomplete_value": true,
      "site": "00bdebf4",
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
            "const:ee8:8"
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
      "definition_site": "00bdee60",
      "incomplete_value": true,
      "site": "00bdee60",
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
      "definition_site": "00bdebdc",
      "incomplete_value": true,
      "site": "00bdebdc",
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
      "definition_site": "00bdee6c",
      "incomplete_value": false,
      "site": "00bdee70",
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
            "const:46e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdebe8",
      "incomplete_value": false,
      "site": "00bdebec",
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
            "const:4f9:8"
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
      "00bdee5c",
      "READ",
      [
        "storage",
        "01127ee8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdee6c",
      "PARAM",
      [
        "storage",
        "002ad4f9",
        null,
        "string"
      ]
    ],
    [
      "00bdee78",
      "WRITE",
      [
        "storage",
        "01127ee8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdee5c",
      "READ",
      [
        "storage",
        "01128168",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdee6c",
      "PARAM",
      [
        "storage",
        "002ad46e",
        null,
        "string"
      ]
    ],
    [
      "00bdee78",
      "WRITE",
      [
        "storage",
        "01128168",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdebec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdebc8.md#insn-00bdebec) · [`00bdebf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdebc8.md#insn-00bdebf4) · [`00bdebd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdebc8.md#insn-00bdebd4)
- 新版 [`00bdee70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdee4c.md#insn-00bdee70) · [`00bdee78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdee4c.md#insn-00bdee78) · [`00bdee58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdee4c.md#insn-00bdee58)

~~~diff
- 00bdebec ["INT_ADD", "register:40f0:8", ["const:bdebec:8", "const:4:8"]]
- 00bdebec ["CALL", null, ["callee:00c5c240:8"]]
+ 00bdee70 ["INT_ADD", "register:40f0:8", ["const:bdee70:8", "const:4:8"]]
+ 00bdee70 ["CALL", null, ["callee:00c5c240:8"]]
- 00bdebec bytes f1f40194
+ 00bdee70 bytes f4f40194
- 00bdebf4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ee8:8"]]
- 00bdebf4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bdee78 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:168:8"]]
+ 00bdee78 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bdebf4 bytes 607607f9
+ 00bdee78 bytes 60b600f9
- 00bdebd4 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bdee58 ["COPY", "register:4098:8", ["const:1128000:8"]]
- 00bdebd4 bytes 532a00b0
+ 00bdee58 bytes 532a00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e1f5f2a37b33f0e8ab671655b8a47819"></a>

### [`00bdec08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdec08.md) → [`00bdee8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdee8c.md) _ZN8firebase4auth18userprofilebuilder19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorI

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
      "definition_site": "00bdeeb8",
      "incomplete_value": true,
      "site": "00bdeeb8",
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
            "const:168:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdec34",
      "incomplete_value": true,
      "site": "00bdec34",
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
            "const:ee8:8"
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
      "definition_site": "00bdeea0",
      "incomplete_value": true,
      "site": "00bdeea0",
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
      "definition_site": "00bdec1c",
      "incomplete_value": true,
      "site": "00bdec1c",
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
      "definition_site": "00bdeea8",
      "incomplete_value": false,
      "site": "00bdeeb0",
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
            "const:46e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdec24",
      "incomplete_value": false,
      "site": "00bdec2c",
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
            "const:4f9:8"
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
      "00bdee9c",
      "READ",
      [
        "storage",
        "01127ee8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdeea8",
      "PARAM",
      [
        "storage",
        "002ad4f9",
        null,
        "string"
      ]
    ],
    [
      "00bdeeb8",
      "WRITE",
      [
        "storage",
        "01127ee8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdee9c",
      "READ",
      [
        "storage",
        "01128168",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdeea8",
      "PARAM",
      [
        "storage",
        "002ad46e",
        null,
        "string"
      ]
    ],
    [
      "00bdeeb8",
      "WRITE",
      [
        "storage",
        "01128168",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdec2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdec08.md#insn-00bdec2c) · [`00bdec34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdec08.md#insn-00bdec34) · [`00bdec14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdec08.md#insn-00bdec14)
- 新版 [`00bdeeb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdee8c.md#insn-00bdeeb0) · [`00bdeeb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdee8c.md#insn-00bdeeb8) · [`00bdee98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdee8c.md#insn-00bdee98)

~~~diff
- 00bdec2c ["INT_ADD", "register:40f0:8", ["const:bdec2c:8", "const:4:8"]]
- 00bdec2c ["CALL", null, ["callee:00c5c240:8"]]
+ 00bdeeb0 ["INT_ADD", "register:40f0:8", ["const:bdeeb0:8", "const:4:8"]]
+ 00bdeeb0 ["CALL", null, ["callee:00c5c240:8"]]
- 00bdec2c bytes e1f40194
+ 00bdeeb0 bytes e4f40194
- 00bdec34 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ee8:8"]]
- 00bdec34 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bdeeb8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:168:8"]]
+ 00bdeeb8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bdec34 bytes 607607f9
+ 00bdeeb8 bytes 60b600f9
- 00bdec14 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bdee98 ["COPY", "register:4098:8", ["const:1128000:8"]]
- 00bdec14 bytes 532a00b0
+ 00bdee98 bytes 532a00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-492fa8847ce57564164a55a0b197791c"></a>

### [`00bdec48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdec48.md) → [`00bdeecc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdeecc.md) _ZN8firebase4auth18userprofilebuilder10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bdeefc",
      "incomplete_value": true,
      "site": "00bdeefc",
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
            "const:168:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdec78",
      "incomplete_value": true,
      "site": "00bdec78",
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
            "const:ee8:8"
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
      "definition_site": "00bdeee0",
      "incomplete_value": true,
      "site": "00bdeee0",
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
      "definition_site": "00bdec5c",
      "incomplete_value": true,
      "site": "00bdec5c",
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
      "definition_site": "00bdeeec",
      "incomplete_value": false,
      "site": "00bdeef4",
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
            "const:46e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdec68",
      "incomplete_value": false,
      "site": "00bdec70",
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
            "const:4f9:8"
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
      "00bdeedc",
      "READ",
      [
        "storage",
        "01127ee8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdeeec",
      "PARAM",
      [
        "storage",
        "002ad4f9",
        null,
        "string"
      ]
    ],
    [
      "00bdeefc",
      "WRITE",
      [
        "storage",
        "01127ee8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdeedc",
      "READ",
      [
        "storage",
        "01128168",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdeeec",
      "PARAM",
      [
        "storage",
        "002ad46e",
        null,
        "string"
      ]
    ],
    [
      "00bdeefc",
      "WRITE",
      [
        "storage",
        "01128168",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdec70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdec48.md#insn-00bdec70) · [`00bdec78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdec48.md#insn-00bdec78) · [`00bdec54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdec48.md#insn-00bdec54)
- 新版 [`00bdeef4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdeecc.md#insn-00bdeef4) · [`00bdeefc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdeecc.md#insn-00bdeefc) · [`00bdeed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdeecc.md#insn-00bdeed8)

~~~diff
- 00bdec70 ["INT_ADD", "register:40f0:8", ["const:bdec70:8", "const:4:8"]]
- 00bdec70 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bdeef4 ["INT_ADD", "register:40f0:8", ["const:bdeef4:8", "const:4:8"]]
+ 00bdeef4 ["CALL", null, ["callee:00c5c240:8"]]
- 00bdec70 bytes d0f40194
+ 00bdeef4 bytes d3f40194
- 00bdec78 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ee8:8"]]
- 00bdec78 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bdeefc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:168:8"]]
+ 00bdeefc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bdec78 bytes 607607f9
+ 00bdeefc bytes 60b600f9
- 00bdec54 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bdeed8 ["COPY", "register:4098:8", ["const:1128000:8"]]
- 00bdec54 bytes 532a00b0
+ 00bdeed8 bytes 532a00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

