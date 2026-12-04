# v16.0.3 → v16.0.4 · 最優先の変更候補 (82)

[一覧の目次](README.md)

<a id="compare-c4b94382b78344e704e3ad6af5737580"></a>

### [`00bd6cf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6cf4.md) → [`00bd6f78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6f78.md) _ZN8firebase4auth10googlecred10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd6fa8",
      "incomplete_value": true,
      "site": "00bd6fa8",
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
            "const:e08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd6d24",
      "incomplete_value": true,
      "site": "00bd6d24",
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
            "const:b88:8"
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
      "definition_site": "00bd6f8c",
      "incomplete_value": true,
      "site": "00bd6f8c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd6d08",
      "incomplete_value": true,
      "site": "00bd6d08",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00bd6d08"
      ],
      [
        "FALL_THROUGH",
        "00bd6f8c"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd6f8c",
      "incomplete_value": true,
      "site": "00bd6fa8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd6d08",
      "incomplete_value": true,
      "site": "00bd6d24",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bd6f88",
      "READ",
      [
        "storage",
        "01127b88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6fa8",
      "WRITE",
      [
        "storage",
        "01127b88",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd6f88",
      "READ",
      [
        "storage",
        "01127e08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6fa8",
      "WRITE",
      [
        "storage",
        "01127e08",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6d24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6cf4.md#insn-00bd6d24) · [`00bd6d04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6cf4.md#insn-00bd6d04) · [`00bd6d1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6cf4.md#insn-00bd6d1c)
- 新版 [`00bd6fa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6f78.md#insn-00bd6fa8) · [`00bd6f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6f78.md#insn-00bd6f88) · [`00bd6fa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6f78.md#insn-00bd6fa0)

~~~diff
- 00bd6d24 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b88:8"]]
- 00bd6d24 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd6fa8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e08:8"]]
+ 00bd6fa8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd6d24 bytes 60c605f9
+ 00bd6fa8 bytes 600607f9
- 00bd6d04 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b88:8"]]
- 00bd6d04 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd6f88 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e08:8"]]
+ 00bd6f88 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd6d04 bytes 68c645f9
+ 00bd6f88 bytes 680647f9
- 00bd6d1c ["INT_ADD", "register:40f0:8", ["const:bd6d1c:8", "const:4:8"]]
- 00bd6d1c ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd6fa0 ["INT_ADD", "register:40f0:8", ["const:bd6fa0:8", "const:4:8"]]
+ 00bd6fa0 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd6d1c bytes a5140294
+ 00bd6fa0 bytes a8140294
~~~


<a id="compare-18abb3896ca9ed9017469a4c4c692c86"></a>

### [`00bd6d44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6d44.md) → [`00bd6fc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6fc8.md) _ZN8firebase4auth10googlecred15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bd7020",
      "incomplete_value": true,
      "site": "00bd7020",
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
            "const:e10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd6d9c",
      "incomplete_value": true,
      "site": "00bd6d9c",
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
            "const:b90:8"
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
      "definition_site": "00bd6ffc",
      "incomplete_value": true,
      "site": "00bd7008",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00bd6d78",
      "incomplete_value": true,
      "site": "00bd6d84",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "00bd6fdc",
      "READ",
      [
        "storage",
        "01127b90",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd6ffc",
      "READ",
      [
        "storage",
        "01127b88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7020",
      "WRITE",
      [
        "storage",
        "01127b90",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd6fdc",
      "READ",
      [
        "storage",
        "01127e10",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd6ffc",
      "READ",
      [
        "storage",
        "01127e08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7020",
      "WRITE",
      [
        "storage",
        "01127e10",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6d84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6d44.md#insn-00bd6d84) · [`00bd6d9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6d44.md#insn-00bd6d9c) · [`00bd6d58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6d44.md#insn-00bd6d58)
- 新版 [`00bd7008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6fc8.md#insn-00bd7008) · [`00bd7020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6fc8.md#insn-00bd7020) · [`00bd6fdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6fc8.md#insn-00bd6fdc)

~~~diff
- 00bd6d84 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd6d84 ["INT_ADD", "register:40f0:8", ["const:bd6d84:8", "const:4:8"]]
- 00bd6d84 ["CALLIND", null, ["register:0:8"]]
+ 00bd7008 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd7008 ["INT_ADD", "register:40f0:8", ["const:bd7008:8", "const:4:8"]]
+ 00bd7008 ["CALLIND", null, ["register:0:8"]]
- 00bd6d84 bytes 00013fd6
+ 00bd7008 bytes 00013fd6
- 00bd6d9c ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bd6d9c ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:b90:8"]]
- 00bd6d9c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bd7020 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bd7020 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:e10:8"]]
+ 00bd7020 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bd6d9c bytes a0422e39
+ 00bd7020 bytes a0423839
- 00bd6d58 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:b90:8"]]
- 00bd6d58 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00bd6d58 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00bd6fdc ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:e10:8"]]
+ 00bd6fdc ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00bd6fdc ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00bd6d58 bytes a8426e39
+ 00bd6fdc bytes a8427839
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3a8a04a65862a64546e7132d09572e79"></a>

### [`00bd6db0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6db0.md) → [`00bd7034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7034.md) _ZN8firebase4auth10googlecred12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00bd7070",
      "incomplete_value": true,
      "site": "00bd7070",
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
            "const:e10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd6dec",
      "incomplete_value": true,
      "site": "00bd6dec",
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
            "const:b90:8"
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
      "definition_site": "00bd7090",
      "incomplete_value": true,
      "site": "00bd7090",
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
            "const:e08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd6e0c",
      "incomplete_value": true,
      "site": "00bd6e0c",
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
            "const:b88:8"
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
      "definition_site": "00bd704c",
      "incomplete_value": true,
      "site": "00bd704c",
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
      "definition_site": "00bd6dc8",
      "incomplete_value": true,
      "site": "00bd6dc8",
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
      "00bd7048",
      "READ",
      [
        "storage",
        "01127b88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7054",
      "READ",
      [
        "storage",
        "01127b90",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd7070",
      "WRITE",
      [
        "storage",
        "01127b90",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd7048",
      "READ",
      [
        "storage",
        "01127e08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7054",
      "READ",
      [
        "storage",
        "01127e10",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd7070",
      "WRITE",
      [
        "storage",
        "01127e10",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6dec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6db0.md#insn-00bd6dec) · [`00bd6e08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6db0.md#insn-00bd6e08) · [`00bd6e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6db0.md#insn-00bd6e0c)
- 新版 [`00bd7070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7034.md#insn-00bd7070) · [`00bd708c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7034.md#insn-00bd708c) · [`00bd7090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7034.md#insn-00bd7090)

~~~diff
- 00bd6dec ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd6dec ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd6dec ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:b90:8"]]
- 00bd6dec ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bd7070 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bd7070 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bd7070 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:e10:8"]]
+ 00bd7070 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd6dec bytes bf422e39
+ 00bd7070 bytes bf423839
- 00bd6e08 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd6e08 ["INT_ADD", "register:40f0:8", ["const:bd6e08:8", "const:4:8"]]
- 00bd6e08 ["CALLIND", null, ["register:0:8"]]
+ 00bd708c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd708c ["INT_ADD", "register:40f0:8", ["const:bd708c:8", "const:4:8"]]
+ 00bd708c ["CALLIND", null, ["register:0:8"]]
- 00bd6e08 bytes 00013fd6
+ 00bd708c bytes 00013fd6
- 00bd6e0c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b88:8"]]
- 00bd6e0c ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bd6e0c ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bd7090 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e08:8"]]
+ 00bd7090 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bd7090 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bd6e0c bytes 9fc605f9
+ 00bd7090 bytes 9f0607f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-73d3314b4a388b4406df735c25134e28"></a>

### [`00bd6e20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6e20.md) → [`00bd70a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd70a4.md) _ZN8firebase4auth10googlecred14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md) [`00c5bfd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfd0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)

変更の種類 constant, operands_and_dependencies, store_destination

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd70e4",
      "incomplete_value": true,
      "site": "00bd70e4",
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
            "const:e08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd6e60",
      "incomplete_value": true,
      "site": "00bd6e60",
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
            "const:b88:8"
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
      "00bd70b8",
      "READ",
      [
        "storage",
        "01127b88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd70e4",
      "WRITE",
      [
        "storage",
        "01127b88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd70f8",
      "PARAM",
      [
        "storage",
        "00c93270",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00bd70b8",
      "READ",
      [
        "storage",
        "01127e08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd70e4",
      "WRITE",
      [
        "storage",
        "01127e08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd70f8",
      "PARAM",
      [
        "storage",
        "00c93500",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6e60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6e20.md#insn-00bd6e60) · [`00bd6e34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6e20.md#insn-00bd6e34) · [`00bd6e58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6e20.md#insn-00bd6e58)
- 新版 [`00bd70e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd70a4.md#insn-00bd70e4) · [`00bd70b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd70a4.md#insn-00bd70b8) · [`00bd70dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd70a4.md#insn-00bd70dc)

~~~diff
- 00bd6e60 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b88:8"]]
- 00bd6e60 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd70e4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e08:8"]]
+ 00bd70e4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd6e60 bytes 80c605f9
+ 00bd70e4 bytes 800607f9
- 00bd6e34 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b88:8"]]
- 00bd6e34 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd70b8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e08:8"]]
+ 00bd70b8 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd6e34 bytes 81c645f9
+ 00bd70b8 bytes 810647f9
- 00bd6e58 ["INT_ADD", "register:40f0:8", ["const:bd6e58:8", "const:4:8"]]
- 00bd6e58 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd70dc ["INT_ADD", "register:40f0:8", ["const:bd70dc:8", "const:4:8"]]
+ 00bd70dc ["CALL", null, ["callee:00c5c240:8"]]
- 00bd6e58 bytes 56140294
+ 00bd70dc bytes 59140294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dbf0934ba25badbae1482f7cf9175ea9"></a>

### [`00bd6e90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6e90.md) → [`00bd7114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7114.md) _ZN8firebase4auth10googlecred11GetMethodIdENS1_6MethodE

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
      "definition_site": "00bd7130",
      "incomplete_value": false,
      "site": "00bd7134",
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
      "definition_site": "00bd6eac",
      "incomplete_value": false,
      "site": "00bd6eb0",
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
      "definition_site": "00bd7140",
      "incomplete_value": true,
      "site": "00bd714c",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bd6ebc",
      "incomplete_value": true,
      "site": "00bd6ec8",
      "value": [
        "LOAD",
        "8",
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
      "00bd7130",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bd7140",
      "DATA",
      [
        "storage",
        "01127b98",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd7130",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bd7140",
      "DATA",
      [
        "storage",
        "01127e18",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6eb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6e90.md#insn-00bd6eb0) · [`00bd6eac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6e90.md#insn-00bd6eac) · [`00bd6eb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6e90.md#insn-00bd6eb8)
- 新版 [`00bd7134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7114.md#insn-00bd7134) · [`00bd7130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7114.md#insn-00bd7130) · [`00bd713c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7114.md#insn-00bd713c)

~~~diff
- 00bd6eb0 ["INT_ADD", "register:40f0:8", ["const:bd6eb0:8", "const:4:8"]]
- 00bd6eb0 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd7134 ["INT_ADD", "register:40f0:8", ["const:bd7134:8", "const:4:8"]]
+ 00bd7134 ["CALL", null, ["callee:00c5c330:8"]]
- 00bd6eb0 bytes 7c140294
+ 00bd7134 bytes 7f140294
- 00bd6eac ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bd6eac ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd6eac ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd6eac ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd7130 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bd7130 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd7130 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd7130 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd6eac bytes 008c1191
+ 00bd7130 bytes 00600f91
- 00bd6eb8 ["COPY", "tmp:0:8", ["const:b98:8"]]
- 00bd6eb8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd6eb8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd6eb8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd713c ["COPY", "tmp:0:8", ["const:e18:8"]]
+ 00bd713c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd713c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd713c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd6eb8 bytes 08612e91
+ 00bd713c bytes 08613891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-940a6e8889498bb4491aa6a1bdd32ce9"></a>

### [`00bd6ecc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6ecc.md) → [`00bd7150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7150.md) _ZN8firebase4auth10googlecred13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd7190",
      "incomplete_value": true,
      "site": "00bd7190",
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
            "const:e08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd6f0c",
      "incomplete_value": true,
      "site": "00bd6f0c",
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
            "const:b88:8"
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
      "definition_site": "00bd716c",
      "incomplete_value": true,
      "site": "00bd716c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd6ee8",
      "incomplete_value": true,
      "site": "00bd6ee8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00bd6ee8"
      ],
      [
        "FALL_THROUGH",
        "00bd716c"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd716c",
      "incomplete_value": true,
      "site": "00bd7190",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd6ee8",
      "incomplete_value": true,
      "site": "00bd6f0c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bd7164",
      "READ",
      [
        "storage",
        "01127b88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7190",
      "WRITE",
      [
        "storage",
        "01127b88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd71a8",
      "PARAM",
      [
        "storage",
        "01127ba0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd7164",
      "READ",
      [
        "storage",
        "01127e08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7190",
      "WRITE",
      [
        "storage",
        "01127e08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd71a8",
      "PARAM",
      [
        "storage",
        "01127e20",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6f0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6ecc.md#insn-00bd6f0c) · [`00bd6ee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6ecc.md#insn-00bd6ee0) · [`00bd6f04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6ecc.md#insn-00bd6f04)
- 新版 [`00bd7190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7150.md#insn-00bd7190) · [`00bd7164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7150.md#insn-00bd7164) · [`00bd7188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7150.md#insn-00bd7188)

~~~diff
- 00bd6f0c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b88:8"]]
- 00bd6f0c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd7190 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e08:8"]]
+ 00bd7190 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd6f0c bytes 80c605f9
+ 00bd7190 bytes 800607f9
- 00bd6ee0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b88:8"]]
- 00bd6ee0 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd7164 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e08:8"]]
+ 00bd7164 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd6ee0 bytes 81c645f9
+ 00bd7164 bytes 810647f9
- 00bd6f04 ["INT_ADD", "register:40f0:8", ["const:bd6f04:8", "const:4:8"]]
- 00bd6f04 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd7188 ["INT_ADD", "register:40f0:8", ["const:bd7188:8", "const:4:8"]]
+ 00bd7188 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd6f04 bytes 2b140294
+ 00bd7188 bytes 2e140294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-09d0906a2437e457a5081b60223b6f5c"></a>

### [`00bd6f3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6f3c.md) → [`00bd71c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd71c0.md) _ZN8firebase4auth10googlecred10GetFieldIdENS1_5FieldE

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
      "definition_site": "00bd71dc",
      "incomplete_value": false,
      "site": "00bd71e0",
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
      "definition_site": "00bd6f58",
      "incomplete_value": false,
      "site": "00bd6f5c",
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
      "definition_site": "00bd71ec",
      "incomplete_value": true,
      "site": "00bd71f8",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bd6f68",
      "incomplete_value": true,
      "site": "00bd6f74",
      "value": [
        "LOAD",
        "8",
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
      "00bd71dc",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bd71ec",
      "DATA",
      [
        "storage",
        "01127ba0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd71dc",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bd71ec",
      "DATA",
      [
        "storage",
        "01127e20",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6f5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6f3c.md#insn-00bd6f5c) · [`00bd6f58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6f3c.md#insn-00bd6f58) · [`00bd6f64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6f3c.md#insn-00bd6f64)
- 新版 [`00bd71e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd71c0.md#insn-00bd71e0) · [`00bd71dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd71c0.md#insn-00bd71dc) · [`00bd71e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd71c0.md#insn-00bd71e8)

~~~diff
- 00bd6f5c ["INT_ADD", "register:40f0:8", ["const:bd6f5c:8", "const:4:8"]]
- 00bd6f5c ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd71e0 ["INT_ADD", "register:40f0:8", ["const:bd71e0:8", "const:4:8"]]
+ 00bd71e0 ["CALL", null, ["callee:00c5c330:8"]]
- 00bd6f5c bytes 51140294
+ 00bd71e0 bytes 54140294
- 00bd6f58 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bd6f58 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd6f58 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd6f58 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd71dc ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bd71dc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd71dc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd71dc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd6f58 bytes 00681891
+ 00bd71dc bytes 003c1691
- 00bd6f64 ["COPY", "tmp:0:8", ["const:ba0:8"]]
- 00bd6f64 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd6f64 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd6f64 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd71e8 ["COPY", "tmp:0:8", ["const:e20:8"]]
+ 00bd71e8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd71e8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd71e8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd6f64 bytes 08812e91
+ 00bd71e8 bytes 08813891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-71540065b6398e6cf917508cdeeeff11"></a>

### [`00bd6f78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6f78.md) → [`00bd71fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd71fc.md) _ZN8firebase4auth13playgamescred19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EE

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
      "definition_site": "00bd7228",
      "incomplete_value": true,
      "site": "00bd7228",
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
            "const:e28:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd6fa4",
      "incomplete_value": true,
      "site": "00bd6fa4",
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
            "const:ba8:8"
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
      "definition_site": "00bd7210",
      "incomplete_value": true,
      "site": "00bd7210",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd6f8c",
      "incomplete_value": true,
      "site": "00bd6f8c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd721c",
      "incomplete_value": false,
      "site": "00bd7220",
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
            "const:787:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd6f98",
      "incomplete_value": false,
      "site": "00bd6f9c",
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
            "const:812:8"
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
      "00bd720c",
      "READ",
      [
        "storage",
        "01127ba8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd721c",
      "PARAM",
      [
        "storage",
        "002b3812",
        null,
        "string"
      ]
    ],
    [
      "00bd7228",
      "WRITE",
      [
        "storage",
        "01127ba8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd720c",
      "READ",
      [
        "storage",
        "01127e28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd721c",
      "PARAM",
      [
        "storage",
        "002b3787",
        null,
        "string"
      ]
    ],
    [
      "00bd7228",
      "WRITE",
      [
        "storage",
        "01127e28",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6f9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6f78.md#insn-00bd6f9c) · [`00bd6fa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6f78.md#insn-00bd6fa4) · [`00bd6f88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6f78.md#insn-00bd6f88)
- 新版 [`00bd7220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd71fc.md#insn-00bd7220) · [`00bd7228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd71fc.md#insn-00bd7228) · [`00bd720c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd71fc.md#insn-00bd720c)

~~~diff
- 00bd6f9c ["INT_ADD", "register:40f0:8", ["const:bd6f9c:8", "const:4:8"]]
- 00bd6f9c ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd7220 ["INT_ADD", "register:40f0:8", ["const:bd7220:8", "const:4:8"]]
+ 00bd7220 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd6f9c bytes 05140294
+ 00bd7220 bytes 08140294
- 00bd6fa4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ba8:8"]]
- 00bd6fa4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd7228 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e28:8"]]
+ 00bd7228 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd6fa4 bytes 60d605f9
+ 00bd7228 bytes 601607f9
- 00bd6f88 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ba8:8"]]
- 00bd6f88 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd720c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e28:8"]]
+ 00bd720c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd6f88 bytes 68d645f9
+ 00bd720c bytes 681647f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-98d99e7a0d25895f7982c304c601fe13"></a>

### [`00bd6fb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6fb8.md) → [`00bd723c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd723c.md) _ZN8firebase4auth13playgamescred19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EE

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
      "definition_site": "00bd7268",
      "incomplete_value": true,
      "site": "00bd7268",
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
            "const:e28:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd6fe4",
      "incomplete_value": true,
      "site": "00bd6fe4",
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
            "const:ba8:8"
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
      "definition_site": "00bd7250",
      "incomplete_value": true,
      "site": "00bd7250",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd6fcc",
      "incomplete_value": true,
      "site": "00bd6fcc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd7258",
      "incomplete_value": false,
      "site": "00bd7260",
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
            "const:787:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd6fd4",
      "incomplete_value": false,
      "site": "00bd6fdc",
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
            "const:812:8"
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
      "00bd724c",
      "READ",
      [
        "storage",
        "01127ba8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7258",
      "PARAM",
      [
        "storage",
        "002b3812",
        null,
        "string"
      ]
    ],
    [
      "00bd7268",
      "WRITE",
      [
        "storage",
        "01127ba8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd724c",
      "READ",
      [
        "storage",
        "01127e28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7258",
      "PARAM",
      [
        "storage",
        "002b3787",
        null,
        "string"
      ]
    ],
    [
      "00bd7268",
      "WRITE",
      [
        "storage",
        "01127e28",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6fdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6fb8.md#insn-00bd6fdc) · [`00bd6fe4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6fb8.md#insn-00bd6fe4) · [`00bd6fc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6fb8.md#insn-00bd6fc8)
- 新版 [`00bd7260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd723c.md#insn-00bd7260) · [`00bd7268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd723c.md#insn-00bd7268) · [`00bd724c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd723c.md#insn-00bd724c)

~~~diff
- 00bd6fdc ["INT_ADD", "register:40f0:8", ["const:bd6fdc:8", "const:4:8"]]
- 00bd6fdc ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd7260 ["INT_ADD", "register:40f0:8", ["const:bd7260:8", "const:4:8"]]
+ 00bd7260 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd6fdc bytes f5130294
+ 00bd7260 bytes f8130294
- 00bd6fe4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ba8:8"]]
- 00bd6fe4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd7268 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e28:8"]]
+ 00bd7268 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd6fe4 bytes 60d605f9
+ 00bd7268 bytes 601607f9
- 00bd6fc8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ba8:8"]]
- 00bd6fc8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd724c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e28:8"]]
+ 00bd724c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd6fc8 bytes 68d645f9
+ 00bd724c bytes 681647f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9109a21a206920397e2e867ef374fa52"></a>

### [`00bd6ff8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6ff8.md) → [`00bd727c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd727c.md) _ZN8firebase4auth13playgamescred10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bd72ac",
      "incomplete_value": true,
      "site": "00bd72ac",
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
            "const:e28:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd7028",
      "incomplete_value": true,
      "site": "00bd7028",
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
            "const:ba8:8"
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
      "definition_site": "00bd7290",
      "incomplete_value": true,
      "site": "00bd7290",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd700c",
      "incomplete_value": true,
      "site": "00bd700c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd729c",
      "incomplete_value": false,
      "site": "00bd72a4",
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
            "const:787:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd7018",
      "incomplete_value": false,
      "site": "00bd7020",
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
            "const:812:8"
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
      "00bd728c",
      "READ",
      [
        "storage",
        "01127ba8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd729c",
      "PARAM",
      [
        "storage",
        "002b3812",
        null,
        "string"
      ]
    ],
    [
      "00bd72ac",
      "WRITE",
      [
        "storage",
        "01127ba8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd728c",
      "READ",
      [
        "storage",
        "01127e28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd729c",
      "PARAM",
      [
        "storage",
        "002b3787",
        null,
        "string"
      ]
    ],
    [
      "00bd72ac",
      "WRITE",
      [
        "storage",
        "01127e28",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd7020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6ff8.md#insn-00bd7020) · [`00bd7028`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6ff8.md#insn-00bd7028) · [`00bd7008`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6ff8.md#insn-00bd7008)
- 新版 [`00bd72a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd727c.md#insn-00bd72a4) · [`00bd72ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd727c.md#insn-00bd72ac) · [`00bd728c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd727c.md#insn-00bd728c)

~~~diff
- 00bd7020 ["INT_ADD", "register:40f0:8", ["const:bd7020:8", "const:4:8"]]
- 00bd7020 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd72a4 ["INT_ADD", "register:40f0:8", ["const:bd72a4:8", "const:4:8"]]
+ 00bd72a4 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd7020 bytes e4130294
+ 00bd72a4 bytes e7130294
- 00bd7028 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ba8:8"]]
- 00bd7028 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd72ac ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e28:8"]]
+ 00bd72ac ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd7028 bytes 60d605f9
+ 00bd72ac bytes 601607f9
- 00bd7008 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ba8:8"]]
- 00bd7008 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd728c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e28:8"]]
+ 00bd728c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd7008 bytes 68d645f9
+ 00bd728c bytes 681647f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-324410e99017d0b10e2b209d728e5614"></a>

### [`00bd703c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd703c.md) → [`00bd72c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd72c0.md) _ZN8firebase4auth13playgamescred10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd72f0",
      "incomplete_value": true,
      "site": "00bd72f0",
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
            "const:e28:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd706c",
      "incomplete_value": true,
      "site": "00bd706c",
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
            "const:ba8:8"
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
      "definition_site": "00bd72d4",
      "incomplete_value": true,
      "site": "00bd72d4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd7050",
      "incomplete_value": true,
      "site": "00bd7050",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd72dc",
      "incomplete_value": false,
      "site": "00bd72e8",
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
            "const:787:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd7058",
      "incomplete_value": false,
      "site": "00bd7064",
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
            "const:812:8"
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
      "00bd72d0",
      "READ",
      [
        "storage",
        "01127ba8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd72dc",
      "PARAM",
      [
        "storage",
        "002b3812",
        null,
        "string"
      ]
    ],
    [
      "00bd72f0",
      "WRITE",
      [
        "storage",
        "01127ba8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd72d0",
      "READ",
      [
        "storage",
        "01127e28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd72dc",
      "PARAM",
      [
        "storage",
        "002b3787",
        null,
        "string"
      ]
    ],
    [
      "00bd72f0",
      "WRITE",
      [
        "storage",
        "01127e28",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd7064`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd703c.md#insn-00bd7064) · [`00bd706c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd703c.md#insn-00bd706c) · [`00bd704c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd703c.md#insn-00bd704c)
- 新版 [`00bd72e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd72c0.md#insn-00bd72e8) · [`00bd72f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd72c0.md#insn-00bd72f0) · [`00bd72d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd72c0.md#insn-00bd72d0)

~~~diff
- 00bd7064 ["INT_ADD", "register:40f0:8", ["const:bd7064:8", "const:4:8"]]
- 00bd7064 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd72e8 ["INT_ADD", "register:40f0:8", ["const:bd72e8:8", "const:4:8"]]
+ 00bd72e8 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd7064 bytes d3130294
+ 00bd72e8 bytes d6130294
- 00bd706c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ba8:8"]]
- 00bd706c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd72f0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e28:8"]]
+ 00bd72f0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd706c bytes 60d605f9
+ 00bd72f0 bytes 601607f9
- 00bd704c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ba8:8"]]
- 00bd704c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd72d0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e28:8"]]
+ 00bd72d0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd704c bytes 68d645f9
+ 00bd72d0 bytes 681647f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-be0537acfb2e86c55c3018767106691a"></a>

### [`00bd708c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd708c.md) → [`00bd7310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7310.md) _ZN8firebase4auth13playgamescred15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bd7368",
      "incomplete_value": true,
      "site": "00bd7368",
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
            "const:e30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd70e4",
      "incomplete_value": true,
      "site": "00bd70e4",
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
            "const:bb0:8"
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
      "definition_site": "00bd7344",
      "incomplete_value": true,
      "site": "00bd7350",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00bd70c0",
      "incomplete_value": true,
      "site": "00bd70cc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "00bd7324",
      "READ",
      [
        "storage",
        "01127bb0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd7344",
      "READ",
      [
        "storage",
        "01127ba8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7368",
      "WRITE",
      [
        "storage",
        "01127bb0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd7324",
      "READ",
      [
        "storage",
        "01127e30",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd7344",
      "READ",
      [
        "storage",
        "01127e28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7368",
      "WRITE",
      [
        "storage",
        "01127e30",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd70cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd708c.md#insn-00bd70cc) · [`00bd70e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd708c.md#insn-00bd70e4) · [`00bd70a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd708c.md#insn-00bd70a0)
- 新版 [`00bd7350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7310.md#insn-00bd7350) · [`00bd7368`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7310.md#insn-00bd7368) · [`00bd7324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7310.md#insn-00bd7324)

~~~diff
- 00bd70cc ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd70cc ["INT_ADD", "register:40f0:8", ["const:bd70cc:8", "const:4:8"]]
- 00bd70cc ["CALLIND", null, ["register:0:8"]]
+ 00bd7350 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd7350 ["INT_ADD", "register:40f0:8", ["const:bd7350:8", "const:4:8"]]
+ 00bd7350 ["CALLIND", null, ["register:0:8"]]
- 00bd70cc bytes 00013fd6
+ 00bd7350 bytes 00013fd6
- 00bd70e4 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bd70e4 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:bb0:8"]]
- 00bd70e4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bd7368 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bd7368 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:e30:8"]]
+ 00bd7368 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bd70e4 bytes a0c22e39
+ 00bd7368 bytes a0c23839
- 00bd70a0 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:bb0:8"]]
- 00bd70a0 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00bd70a0 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00bd7324 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:e30:8"]]
+ 00bd7324 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00bd7324 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00bd70a0 bytes a8c26e39
+ 00bd7324 bytes a8c27839
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-23e93408caec643f5619986f96fa093e"></a>

### [`00bd70f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd70f8.md) → [`00bd737c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd737c.md) _ZN8firebase4auth13playgamescred12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00bd73b8",
      "incomplete_value": true,
      "site": "00bd73b8",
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
            "const:e30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd7134",
      "incomplete_value": true,
      "site": "00bd7134",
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
            "const:bb0:8"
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
      "definition_site": "00bd73d8",
      "incomplete_value": true,
      "site": "00bd73d8",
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
            "const:e28:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd7154",
      "incomplete_value": true,
      "site": "00bd7154",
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
            "const:ba8:8"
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
      "definition_site": "00bd7394",
      "incomplete_value": true,
      "site": "00bd7394",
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
      "definition_site": "00bd7110",
      "incomplete_value": true,
      "site": "00bd7110",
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
      "00bd7390",
      "READ",
      [
        "storage",
        "01127ba8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd739c",
      "READ",
      [
        "storage",
        "01127bb0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd73b8",
      "WRITE",
      [
        "storage",
        "01127bb0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd7390",
      "READ",
      [
        "storage",
        "01127e28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd739c",
      "READ",
      [
        "storage",
        "01127e30",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd73b8",
      "WRITE",
      [
        "storage",
        "01127e30",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd7134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd70f8.md#insn-00bd7134) · [`00bd7150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd70f8.md#insn-00bd7150) · [`00bd7154`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd70f8.md#insn-00bd7154)
- 新版 [`00bd73b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd737c.md#insn-00bd73b8) · [`00bd73d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd737c.md#insn-00bd73d4) · [`00bd73d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd737c.md#insn-00bd73d8)

~~~diff
- 00bd7134 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd7134 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd7134 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:bb0:8"]]
- 00bd7134 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bd73b8 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bd73b8 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bd73b8 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:e30:8"]]
+ 00bd73b8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd7134 bytes bfc22e39
+ 00bd73b8 bytes bfc23839
- 00bd7150 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd7150 ["INT_ADD", "register:40f0:8", ["const:bd7150:8", "const:4:8"]]
- 00bd7150 ["CALLIND", null, ["register:0:8"]]
+ 00bd73d4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd73d4 ["INT_ADD", "register:40f0:8", ["const:bd73d4:8", "const:4:8"]]
+ 00bd73d4 ["CALLIND", null, ["register:0:8"]]
- 00bd7150 bytes 00013fd6
+ 00bd73d4 bytes 00013fd6
- 00bd7154 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ba8:8"]]
- 00bd7154 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bd7154 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bd73d8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e28:8"]]
+ 00bd73d8 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bd73d8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bd7154 bytes 9fd605f9
+ 00bd73d8 bytes 9f1607f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9c5a50e3d58009aa43878a8e07707811"></a>

### [`00bd7168`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7168.md) → [`00bd73ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd73ec.md) _ZN8firebase4auth13playgamescred14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd742c",
      "incomplete_value": true,
      "site": "00bd742c",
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
            "const:e28:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd71a8",
      "incomplete_value": true,
      "site": "00bd71a8",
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
            "const:ba8:8"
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
      "definition_site": "00bd7408",
      "incomplete_value": true,
      "site": "00bd7408",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd7184",
      "incomplete_value": true,
      "site": "00bd7184",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd7410",
      "incomplete_value": false,
      "site": "00bd7424",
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
            "const:787:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd718c",
      "incomplete_value": false,
      "site": "00bd71a0",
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
            "const:812:8"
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
      "00bd7400",
      "READ",
      [
        "storage",
        "01127ba8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7410",
      "PARAM",
      [
        "storage",
        "002b3812",
        null,
        "string"
      ]
    ],
    [
      "00bd742c",
      "WRITE",
      [
        "storage",
        "01127ba8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd7400",
      "READ",
      [
        "storage",
        "01127e28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7410",
      "PARAM",
      [
        "storage",
        "002b3787",
        null,
        "string"
      ]
    ],
    [
      "00bd742c",
      "WRITE",
      [
        "storage",
        "01127e28",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd71a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7168.md#insn-00bd71a0) · [`00bd71a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7168.md#insn-00bd71a8) · [`00bd717c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7168.md#insn-00bd717c)
- 新版 [`00bd7424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd73ec.md#insn-00bd7424) · [`00bd742c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd73ec.md#insn-00bd742c) · [`00bd7400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd73ec.md#insn-00bd7400)

~~~diff
- 00bd71a0 ["INT_ADD", "register:40f0:8", ["const:bd71a0:8", "const:4:8"]]
- 00bd71a0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd7424 ["INT_ADD", "register:40f0:8", ["const:bd7424:8", "const:4:8"]]
+ 00bd7424 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd71a0 bytes 84130294
+ 00bd7424 bytes 87130294
- 00bd71a8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ba8:8"]]
- 00bd71a8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd742c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e28:8"]]
+ 00bd742c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd71a8 bytes 80d605f9
+ 00bd742c bytes 801607f9
- 00bd717c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ba8:8"]]
- 00bd717c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd7400 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e28:8"]]
+ 00bd7400 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd717c bytes 81d645f9
+ 00bd7400 bytes 811647f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c56715160f8989f74aa5117d1575bcf4"></a>

### [`00bd71d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd71d8.md) → [`00bd745c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd745c.md) _ZN8firebase4auth13playgamescred11GetMethodIdENS1_6MethodE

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
      "definition_site": "00bd7478",
      "incomplete_value": false,
      "site": "00bd747c",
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
      "definition_site": "00bd71f4",
      "incomplete_value": false,
      "site": "00bd71f8",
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
      "definition_site": "00bd7488",
      "incomplete_value": true,
      "site": "00bd7494",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bd7204",
      "incomplete_value": true,
      "site": "00bd7210",
      "value": [
        "LOAD",
        "8",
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
      "00bd7478",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bd7488",
      "DATA",
      [
        "storage",
        "01127bb8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd7478",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bd7488",
      "DATA",
      [
        "storage",
        "01127e38",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd71f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd71d8.md#insn-00bd71f8) · [`00bd71f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd71d8.md#insn-00bd71f4) · [`00bd7200`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd71d8.md#insn-00bd7200)
- 新版 [`00bd747c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd745c.md#insn-00bd747c) · [`00bd7478`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd745c.md#insn-00bd7478) · [`00bd7484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd745c.md#insn-00bd7484)

~~~diff
- 00bd71f8 ["INT_ADD", "register:40f0:8", ["const:bd71f8:8", "const:4:8"]]
- 00bd71f8 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd747c ["INT_ADD", "register:40f0:8", ["const:bd747c:8", "const:4:8"]]
+ 00bd747c ["CALL", null, ["callee:00c5c330:8"]]
- 00bd71f8 bytes aa130294
+ 00bd747c bytes ad130294
- 00bd71f4 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bd71f4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd71f4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd71f4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd7478 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bd7478 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd7478 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd7478 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd71f4 bytes 008c1191
+ 00bd7478 bytes 00600f91
- 00bd7200 ["COPY", "tmp:0:8", ["const:bb8:8"]]
- 00bd7200 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd7200 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd7200 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd7484 ["COPY", "tmp:0:8", ["const:e38:8"]]
+ 00bd7484 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd7484 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd7484 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd7200 bytes 08e12e91
+ 00bd7484 bytes 08e13891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-09dcf332a9e28a511c375e5fb82e87ae"></a>

### [`00bd7214`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7214.md) → [`00bd7498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7498.md) _ZN8firebase4auth13playgamescred13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd74d8",
      "incomplete_value": true,
      "site": "00bd74d8",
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
            "const:e28:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd7254",
      "incomplete_value": true,
      "site": "00bd7254",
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
            "const:ba8:8"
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
      "definition_site": "00bd74b4",
      "incomplete_value": true,
      "site": "00bd74b4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd7230",
      "incomplete_value": true,
      "site": "00bd7230",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd74bc",
      "incomplete_value": false,
      "site": "00bd74d0",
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
            "const:787:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd7238",
      "incomplete_value": false,
      "site": "00bd724c",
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
            "const:812:8"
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
      "00bd74ac",
      "READ",
      [
        "storage",
        "01127ba8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd74bc",
      "PARAM",
      [
        "storage",
        "002b3812",
        null,
        "string"
      ]
    ],
    [
      "00bd74d8",
      "WRITE",
      [
        "storage",
        "01127ba8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd74ac",
      "READ",
      [
        "storage",
        "01127e28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd74bc",
      "PARAM",
      [
        "storage",
        "002b3787",
        null,
        "string"
      ]
    ],
    [
      "00bd74d8",
      "WRITE",
      [
        "storage",
        "01127e28",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd724c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7214.md#insn-00bd724c) · [`00bd7254`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7214.md#insn-00bd7254) · [`00bd7228`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7214.md#insn-00bd7228)
- 新版 [`00bd74d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7498.md#insn-00bd74d0) · [`00bd74d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7498.md#insn-00bd74d8) · [`00bd74ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7498.md#insn-00bd74ac)

~~~diff
- 00bd724c ["INT_ADD", "register:40f0:8", ["const:bd724c:8", "const:4:8"]]
- 00bd724c ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd74d0 ["INT_ADD", "register:40f0:8", ["const:bd74d0:8", "const:4:8"]]
+ 00bd74d0 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd724c bytes 59130294
+ 00bd74d0 bytes 5c130294
- 00bd7254 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ba8:8"]]
- 00bd7254 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd74d8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e28:8"]]
+ 00bd74d8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd7254 bytes 80d605f9
+ 00bd74d8 bytes 801607f9
- 00bd7228 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ba8:8"]]
- 00bd7228 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd74ac ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e28:8"]]
+ 00bd74ac ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd7228 bytes 81d645f9
+ 00bd74ac bytes 811647f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f17cee154e8274cb1e547b7e5d00a03e"></a>

### [`00bd7284`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7284.md) → [`00bd7508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7508.md) _ZN8firebase4auth13playgamescred10GetFieldIdENS1_5FieldE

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
      "definition_site": "00bd7524",
      "incomplete_value": false,
      "site": "00bd7528",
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
      "definition_site": "00bd72a0",
      "incomplete_value": false,
      "site": "00bd72a4",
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
      "00bd7524",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bd7534",
      "DATA",
      [
        "storage",
        "01127bc0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd7524",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bd7534",
      "DATA",
      [
        "storage",
        "01127e40",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd72a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7284.md#insn-00bd72a4) · [`00bd72a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7284.md#insn-00bd72a0) · [`00bd72ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7284.md#insn-00bd72ac)
- 新版 [`00bd7528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7508.md#insn-00bd7528) · [`00bd7524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7508.md#insn-00bd7524) · [`00bd7530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7508.md#insn-00bd7530)

~~~diff
- 00bd72a4 ["INT_ADD", "register:40f0:8", ["const:bd72a4:8", "const:4:8"]]
- 00bd72a4 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd7528 ["INT_ADD", "register:40f0:8", ["const:bd7528:8", "const:4:8"]]
+ 00bd7528 ["CALL", null, ["callee:00c5c330:8"]]
- 00bd72a4 bytes 7f130294
+ 00bd7528 bytes 82130294
- 00bd72a0 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bd72a0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd72a0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd72a0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd7524 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bd7524 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd7524 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd7524 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd72a0 bytes 00681891
+ 00bd7524 bytes 003c1691
- 00bd72ac ["COPY", "tmp:0:8", ["const:bc0:8"]]
- 00bd72ac ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd72ac ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd72ac ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd7530 ["COPY", "tmp:0:8", ["const:e40:8"]]
+ 00bd7530 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd7530 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd7530 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd72ac bytes 08012f91
+ 00bd7530 bytes 08013991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-273b10e02d3282012760ca03d267b917"></a>

### [`00bd72c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd72c0.md) → [`00bd7544`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7544.md) _ZN8firebase4auth11twittercred19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00bd7570",
      "incomplete_value": true,
      "site": "00bd7570",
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
            "const:e48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd72ec",
      "incomplete_value": true,
      "site": "00bd72ec",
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
            "const:bc8:8"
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
      "definition_site": "00bd7558",
      "incomplete_value": true,
      "site": "00bd7558",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd72d4",
      "incomplete_value": true,
      "site": "00bd72d4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00bd72d4"
      ],
      [
        "FALL_THROUGH",
        "00bd7558"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd7558",
      "incomplete_value": true,
      "site": "00bd7570",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd72d4",
      "incomplete_value": true,
      "site": "00bd72ec",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bd7554",
      "READ",
      [
        "storage",
        "01127bc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7570",
      "WRITE",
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
      "00bd7554",
      "READ",
      [
        "storage",
        "01127e48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7570",
      "WRITE",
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

- 旧版 [`00bd72ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd72c0.md#insn-00bd72ec) · [`00bd72d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd72c0.md#insn-00bd72d0) · [`00bd72e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd72c0.md#insn-00bd72e4)
- 新版 [`00bd7570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7544.md#insn-00bd7570) · [`00bd7554`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7544.md#insn-00bd7554) · [`00bd7568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7544.md#insn-00bd7568)

~~~diff
- 00bd72ec ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:bc8:8"]]
- 00bd72ec ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd7570 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e48:8"]]
+ 00bd7570 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd72ec bytes 60e605f9
+ 00bd7570 bytes 602607f9
- 00bd72d0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:bc8:8"]]
- 00bd72d0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd7554 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e48:8"]]
+ 00bd7554 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd72d0 bytes 68e645f9
+ 00bd7554 bytes 682647f9
- 00bd72e4 ["INT_ADD", "register:40f0:8", ["const:bd72e4:8", "const:4:8"]]
- 00bd72e4 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd7568 ["INT_ADD", "register:40f0:8", ["const:bd7568:8", "const:4:8"]]
+ 00bd7568 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd72e4 bytes 33130294
+ 00bd7568 bytes 36130294
~~~


<a id="compare-347be8508931f7712027bd0204ff65cb"></a>

### [`00bd7300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7300.md) → [`00bd7584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7584.md) _ZN8firebase4auth11twittercred19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00bd75b0",
      "incomplete_value": true,
      "site": "00bd75b0",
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
            "const:e48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd732c",
      "incomplete_value": true,
      "site": "00bd732c",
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
            "const:bc8:8"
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
      "definition_site": "00bd7598",
      "incomplete_value": true,
      "site": "00bd7598",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd7314",
      "incomplete_value": true,
      "site": "00bd7314",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00bd7314"
      ],
      [
        "FALL_THROUGH",
        "00bd7598"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd7598",
      "incomplete_value": true,
      "site": "00bd75b0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd7314",
      "incomplete_value": true,
      "site": "00bd732c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bd7594",
      "READ",
      [
        "storage",
        "01127bc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd75b0",
      "WRITE",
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
      "00bd7594",
      "READ",
      [
        "storage",
        "01127e48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd75b0",
      "WRITE",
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

- 旧版 [`00bd732c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7300.md#insn-00bd732c) · [`00bd7310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7300.md#insn-00bd7310) · [`00bd7324`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7300.md#insn-00bd7324)
- 新版 [`00bd75b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7584.md#insn-00bd75b0) · [`00bd7594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7584.md#insn-00bd7594) · [`00bd75a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7584.md#insn-00bd75a8)

~~~diff
- 00bd732c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:bc8:8"]]
- 00bd732c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd75b0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e48:8"]]
+ 00bd75b0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd732c bytes 60e605f9
+ 00bd75b0 bytes 602607f9
- 00bd7310 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:bc8:8"]]
- 00bd7310 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd7594 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e48:8"]]
+ 00bd7594 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd7310 bytes 68e645f9
+ 00bd7594 bytes 682647f9
- 00bd7324 ["INT_ADD", "register:40f0:8", ["const:bd7324:8", "const:4:8"]]
- 00bd7324 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd75a8 ["INT_ADD", "register:40f0:8", ["const:bd75a8:8", "const:4:8"]]
+ 00bd75a8 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd7324 bytes 23130294
+ 00bd75a8 bytes 26130294
~~~


<a id="compare-03f49775101a0e9a579ea69bf746c66a"></a>

### [`00bd7340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7340.md) → [`00bd75c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd75c4.md) _ZN8firebase4auth11twittercred10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bd75f4",
      "incomplete_value": true,
      "site": "00bd75f4",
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
            "const:e48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd7370",
      "incomplete_value": true,
      "site": "00bd7370",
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
            "const:bc8:8"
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
      "definition_site": "00bd75d8",
      "incomplete_value": true,
      "site": "00bd75d8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd7354",
      "incomplete_value": true,
      "site": "00bd7354",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00bd7354"
      ],
      [
        "FALL_THROUGH",
        "00bd75d8"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd75d8",
      "incomplete_value": true,
      "site": "00bd75f4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd7354",
      "incomplete_value": true,
      "site": "00bd7370",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bd75d4",
      "READ",
      [
        "storage",
        "01127bc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd75f4",
      "WRITE",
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
      "00bd75d4",
      "READ",
      [
        "storage",
        "01127e48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd75f4",
      "WRITE",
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

- 旧版 [`00bd7370`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7340.md#insn-00bd7370) · [`00bd7350`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7340.md#insn-00bd7350) · [`00bd7368`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7340.md#insn-00bd7368)
- 新版 [`00bd75f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd75c4.md#insn-00bd75f4) · [`00bd75d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd75c4.md#insn-00bd75d4) · [`00bd75ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd75c4.md#insn-00bd75ec)

~~~diff
- 00bd7370 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:bc8:8"]]
- 00bd7370 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd75f4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e48:8"]]
+ 00bd75f4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd7370 bytes 60e605f9
+ 00bd75f4 bytes 602607f9
- 00bd7350 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:bc8:8"]]
- 00bd7350 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd75d4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e48:8"]]
+ 00bd75d4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd7350 bytes 68e645f9
+ 00bd75d4 bytes 682647f9
- 00bd7368 ["INT_ADD", "register:40f0:8", ["const:bd7368:8", "const:4:8"]]
- 00bd7368 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd75ec ["INT_ADD", "register:40f0:8", ["const:bd75ec:8", "const:4:8"]]
+ 00bd75ec ["CALL", null, ["callee:00c5c240:8"]]
- 00bd7368 bytes 12130294
+ 00bd75ec bytes 15130294
~~~


<a id="compare-30d38f6db13395b1e99fe4b482c5feab"></a>

### [`00bd7384`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7384.md) → [`00bd7608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7608.md) _ZN8firebase4auth11twittercred10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd7638",
      "incomplete_value": true,
      "site": "00bd7638",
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
            "const:e48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd73b4",
      "incomplete_value": true,
      "site": "00bd73b4",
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
            "const:bc8:8"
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
      "definition_site": "00bd761c",
      "incomplete_value": true,
      "site": "00bd761c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd7398",
      "incomplete_value": true,
      "site": "00bd7398",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00bd7398"
      ],
      [
        "FALL_THROUGH",
        "00bd761c"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd761c",
      "incomplete_value": true,
      "site": "00bd7638",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd7398",
      "incomplete_value": true,
      "site": "00bd73b4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bd7618",
      "READ",
      [
        "storage",
        "01127bc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7638",
      "WRITE",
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
      "00bd7618",
      "READ",
      [
        "storage",
        "01127e48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7638",
      "WRITE",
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

- 旧版 [`00bd73b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7384.md#insn-00bd73b4) · [`00bd7394`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7384.md#insn-00bd7394) · [`00bd73ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7384.md#insn-00bd73ac)
- 新版 [`00bd7638`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7608.md#insn-00bd7638) · [`00bd7618`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7608.md#insn-00bd7618) · [`00bd7630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7608.md#insn-00bd7630)

~~~diff
- 00bd73b4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:bc8:8"]]
- 00bd73b4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd7638 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e48:8"]]
+ 00bd7638 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd73b4 bytes 60e605f9
+ 00bd7638 bytes 602607f9
- 00bd7394 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:bc8:8"]]
- 00bd7394 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd7618 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e48:8"]]
+ 00bd7618 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd7394 bytes 68e645f9
+ 00bd7618 bytes 682647f9
- 00bd73ac ["INT_ADD", "register:40f0:8", ["const:bd73ac:8", "const:4:8"]]
- 00bd73ac ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd7630 ["INT_ADD", "register:40f0:8", ["const:bd7630:8", "const:4:8"]]
+ 00bd7630 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd73ac bytes 01130294
+ 00bd7630 bytes 04130294
~~~


<a id="compare-e2ecb5efeaa8f48041a252188185da0c"></a>

### [`00bd73d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd73d4.md) → [`00bd7658`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7658.md) _ZN8firebase4auth11twittercred15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bd76b0",
      "incomplete_value": true,
      "site": "00bd76b0",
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
            "const:e50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd742c",
      "incomplete_value": true,
      "site": "00bd742c",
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
            "const:bd0:8"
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
      "definition_site": "00bd768c",
      "incomplete_value": true,
      "site": "00bd7698",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00bd7408",
      "incomplete_value": true,
      "site": "00bd7414",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "00bd766c",
      "READ",
      [
        "storage",
        "01127bd0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd768c",
      "READ",
      [
        "storage",
        "01127bc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd76b0",
      "WRITE",
      [
        "storage",
        "01127bd0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd766c",
      "READ",
      [
        "storage",
        "01127e50",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd768c",
      "READ",
      [
        "storage",
        "01127e48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd76b0",
      "WRITE",
      [
        "storage",
        "01127e50",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd7414`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd73d4.md#insn-00bd7414) · [`00bd742c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd73d4.md#insn-00bd742c) · [`00bd73e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd73d4.md#insn-00bd73e8)
- 新版 [`00bd7698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7658.md#insn-00bd7698) · [`00bd76b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7658.md#insn-00bd76b0) · [`00bd766c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7658.md#insn-00bd766c)

~~~diff
- 00bd7414 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd7414 ["INT_ADD", "register:40f0:8", ["const:bd7414:8", "const:4:8"]]
- 00bd7414 ["CALLIND", null, ["register:0:8"]]
+ 00bd7698 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd7698 ["INT_ADD", "register:40f0:8", ["const:bd7698:8", "const:4:8"]]
+ 00bd7698 ["CALLIND", null, ["register:0:8"]]
- 00bd7414 bytes 00013fd6
+ 00bd7698 bytes 00013fd6
- 00bd742c ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bd742c ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:bd0:8"]]
- 00bd742c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bd76b0 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bd76b0 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:e50:8"]]
+ 00bd76b0 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bd742c bytes a0422f39
+ 00bd76b0 bytes a0423939
- 00bd73e8 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:bd0:8"]]
- 00bd73e8 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00bd73e8 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00bd766c ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:e50:8"]]
+ 00bd766c ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00bd766c ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00bd73e8 bytes a8426f39
+ 00bd766c bytes a8427939
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9d65bc0dcc60ed5f86ec0887e6cc411b"></a>

### [`00bd7440`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7440.md) → [`00bd76c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd76c4.md) _ZN8firebase4auth11twittercred12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00bd7700",
      "incomplete_value": true,
      "site": "00bd7700",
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
            "const:e50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd747c",
      "incomplete_value": true,
      "site": "00bd747c",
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
            "const:bd0:8"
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
      "definition_site": "00bd7720",
      "incomplete_value": true,
      "site": "00bd7720",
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
            "const:e48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd749c",
      "incomplete_value": true,
      "site": "00bd749c",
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
            "const:bc8:8"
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
      "definition_site": "00bd76dc",
      "incomplete_value": true,
      "site": "00bd76dc",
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
      "definition_site": "00bd7458",
      "incomplete_value": true,
      "site": "00bd7458",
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
      "00bd76d8",
      "READ",
      [
        "storage",
        "01127bc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd76e4",
      "READ",
      [
        "storage",
        "01127bd0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd7700",
      "WRITE",
      [
        "storage",
        "01127bd0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd76d8",
      "READ",
      [
        "storage",
        "01127e48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd76e4",
      "READ",
      [
        "storage",
        "01127e50",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd7700",
      "WRITE",
      [
        "storage",
        "01127e50",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd747c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7440.md#insn-00bd747c) · [`00bd7498`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7440.md#insn-00bd7498) · [`00bd749c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7440.md#insn-00bd749c)
- 新版 [`00bd7700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd76c4.md#insn-00bd7700) · [`00bd771c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd76c4.md#insn-00bd771c) · [`00bd7720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd76c4.md#insn-00bd7720)

~~~diff
- 00bd747c ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd747c ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd747c ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:bd0:8"]]
- 00bd747c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bd7700 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bd7700 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bd7700 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:e50:8"]]
+ 00bd7700 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd747c bytes bf422f39
+ 00bd7700 bytes bf423939
- 00bd7498 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd7498 ["INT_ADD", "register:40f0:8", ["const:bd7498:8", "const:4:8"]]
- 00bd7498 ["CALLIND", null, ["register:0:8"]]
+ 00bd771c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd771c ["INT_ADD", "register:40f0:8", ["const:bd771c:8", "const:4:8"]]
+ 00bd771c ["CALLIND", null, ["register:0:8"]]
- 00bd7498 bytes 00013fd6
+ 00bd771c bytes 00013fd6
- 00bd749c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:bc8:8"]]
- 00bd749c ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bd749c ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bd7720 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e48:8"]]
+ 00bd7720 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bd7720 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bd749c bytes 9fe605f9
+ 00bd7720 bytes 9f2607f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3a63b89d1ac446102537e8e741c0d0c2"></a>

### [`00bd74b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd74b0.md) → [`00bd7734`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7734.md) _ZN8firebase4auth11twittercred14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd7774",
      "incomplete_value": true,
      "site": "00bd7774",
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
            "const:e48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd74f0",
      "incomplete_value": true,
      "site": "00bd74f0",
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
            "const:bc8:8"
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
      "definition_site": "00bd7750",
      "incomplete_value": true,
      "site": "00bd7750",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd74cc",
      "incomplete_value": true,
      "site": "00bd74cc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00bd74cc"
      ],
      [
        "FALL_THROUGH",
        "00bd7750"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd7750",
      "incomplete_value": true,
      "site": "00bd7774",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd74cc",
      "incomplete_value": true,
      "site": "00bd74f0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bd7748",
      "READ",
      [
        "storage",
        "01127bc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7774",
      "WRITE",
      [
        "storage",
        "01127bc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7788",
      "PARAM",
      [
        "storage",
        "00c932a0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00bd7748",
      "READ",
      [
        "storage",
        "01127e48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7774",
      "WRITE",
      [
        "storage",
        "01127e48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7788",
      "PARAM",
      [
        "storage",
        "00c93530",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd74f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd74b0.md#insn-00bd74f0) · [`00bd74c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd74b0.md#insn-00bd74c4) · [`00bd74e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd74b0.md#insn-00bd74e8)
- 新版 [`00bd7774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7734.md#insn-00bd7774) · [`00bd7748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7734.md#insn-00bd7748) · [`00bd776c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7734.md#insn-00bd776c)

~~~diff
- 00bd74f0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:bc8:8"]]
- 00bd74f0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd7774 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e48:8"]]
+ 00bd7774 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd74f0 bytes 80e605f9
+ 00bd7774 bytes 802607f9
- 00bd74c4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:bc8:8"]]
- 00bd74c4 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd7748 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e48:8"]]
+ 00bd7748 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd74c4 bytes 81e645f9
+ 00bd7748 bytes 812647f9
- 00bd74e8 ["INT_ADD", "register:40f0:8", ["const:bd74e8:8", "const:4:8"]]
- 00bd74e8 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd776c ["INT_ADD", "register:40f0:8", ["const:bd776c:8", "const:4:8"]]
+ 00bd776c ["CALL", null, ["callee:00c5c240:8"]]
- 00bd74e8 bytes b2120294
+ 00bd776c bytes b5120294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-702e92ec9cbac7a02cf1fc89c2afbdd5"></a>

### [`00bd755c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd755c.md) → [`00bd77e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd77e0.md) _ZN8firebase4auth11twittercred13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd7820",
      "incomplete_value": true,
      "site": "00bd7820",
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
            "const:e48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd759c",
      "incomplete_value": true,
      "site": "00bd759c",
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
            "const:bc8:8"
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
      "00bd77f4",
      "READ",
      [
        "storage",
        "01127bc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7820",
      "WRITE",
      [
        "storage",
        "01127bc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7838",
      "PARAM",
      [
        "storage",
        "01127be0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd77f4",
      "READ",
      [
        "storage",
        "01127e48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7820",
      "WRITE",
      [
        "storage",
        "01127e48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7838",
      "PARAM",
      [
        "storage",
        "01127e60",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd759c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd755c.md#insn-00bd759c) · [`00bd7570`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd755c.md#insn-00bd7570) · [`00bd7594`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd755c.md#insn-00bd7594)
- 新版 [`00bd7820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd77e0.md#insn-00bd7820) · [`00bd77f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd77e0.md#insn-00bd77f4) · [`00bd7818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd77e0.md#insn-00bd7818)

~~~diff
- 00bd759c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:bc8:8"]]
- 00bd759c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd7820 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e48:8"]]
+ 00bd7820 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd759c bytes 80e605f9
+ 00bd7820 bytes 802607f9
- 00bd7570 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:bc8:8"]]
- 00bd7570 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd77f4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e48:8"]]
+ 00bd77f4 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd7570 bytes 81e645f9
+ 00bd77f4 bytes 812647f9
- 00bd7594 ["INT_ADD", "register:40f0:8", ["const:bd7594:8", "const:4:8"]]
- 00bd7594 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd7818 ["INT_ADD", "register:40f0:8", ["const:bd7818:8", "const:4:8"]]
+ 00bd7818 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd7594 bytes 87120294
+ 00bd7818 bytes 8a120294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5989d8c10d3cb17daee9b535fb92a4e6"></a>

### [`00bd75cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd75cc.md) → [`00bd7850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7850.md) _ZN8firebase4auth11twittercred10GetFieldIdENS1_5FieldE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 86.67% / 新版 86.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd786c",
      "incomplete_value": true,
      "site": "00bd7870",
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
            "const:58f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd75e8",
      "incomplete_value": true,
      "site": "00bd75ec",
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
      "00bd786c",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bd787c",
      "DATA",
      [
        "storage",
        "01127be0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd786c",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bd787c",
      "DATA",
      [
        "storage",
        "01127e60",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd75ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd75cc.md#insn-00bd75ec) · [`00bd75e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd75cc.md#insn-00bd75e8) · [`00bd75f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd75cc.md#insn-00bd75f4)
- 新版 [`00bd7870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7850.md#insn-00bd7870) · [`00bd786c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7850.md#insn-00bd786c) · [`00bd7878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7850.md#insn-00bd7878)

~~~diff
- 00bd75ec ["INT_ADD", "register:40f0:8", ["const:bd75ec:8", "const:4:8"]]
- 00bd75ec ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd7870 ["INT_ADD", "register:40f0:8", ["const:bd7870:8", "const:4:8"]]
+ 00bd7870 ["CALL", null, ["callee:00c5c330:8"]]
- 00bd75ec bytes ad120294
+ 00bd7870 bytes b0120294
- 00bd75e8 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bd75e8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd75e8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd75e8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd786c ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bd786c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd786c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd786c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd75e8 bytes 00681891
+ 00bd786c bytes 003c1691
- 00bd75f4 ["COPY", "tmp:0:8", ["const:be0:8"]]
- 00bd75f4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd75f4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd75f4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd7878 ["COPY", "tmp:0:8", ["const:e60:8"]]
+ 00bd7878 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd7878 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd7878 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd75f4 bytes 08812f91
+ 00bd7878 bytes 08813991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b11f0e9e1fc43ef5d088cae4fcf329af"></a>

### [`00bd7608`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7608.md) → [`00bd788c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd788c.md) _ZN8firebase4auth13oauthprovider19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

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
      "definition_site": "00bd78b8",
      "incomplete_value": true,
      "site": "00bd78b8",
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
            "const:e68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd7634",
      "incomplete_value": true,
      "site": "00bd7634",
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
            "const:be8:8"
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
      "definition_site": "00bd78a0",
      "incomplete_value": true,
      "site": "00bd78a0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd761c",
      "incomplete_value": true,
      "site": "00bd761c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00bd761c"
      ],
      [
        "FALL_THROUGH",
        "00bd78a0"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd78a0",
      "incomplete_value": true,
      "site": "00bd78b8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd761c",
      "incomplete_value": true,
      "site": "00bd7634",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bd789c",
      "READ",
      [
        "storage",
        "01127be8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd78ac",
      "PARAM",
      [
        "storage",
        "002b9dd2",
        null,
        "string"
      ]
    ],
    [
      "00bd78b8",
      "WRITE",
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
      "00bd789c",
      "READ",
      [
        "storage",
        "01127e68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd78ac",
      "PARAM",
      [
        "storage",
        "002b9d2f",
        null,
        "string"
      ]
    ],
    [
      "00bd78b8",
      "WRITE",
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

- 旧版 [`00bd7634`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7608.md#insn-00bd7634) · [`00bd7618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7608.md#insn-00bd7618) · [`00bd7628`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7608.md#insn-00bd7628)
- 新版 [`00bd78b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd788c.md#insn-00bd78b8) · [`00bd789c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd788c.md#insn-00bd789c) · [`00bd78ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd788c.md#insn-00bd78ac)

~~~diff
- 00bd7634 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:be8:8"]]
- 00bd7634 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd78b8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e68:8"]]
+ 00bd78b8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd7634 bytes 60f605f9
+ 00bd78b8 bytes 603607f9
- 00bd7618 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:be8:8"]]
- 00bd7618 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd789c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e68:8"]]
+ 00bd789c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd7618 bytes 68f645f9
+ 00bd789c bytes 683647f9
- 00bd7628 ["COPY", "tmp:0:8", ["const:dd2:8"]]
- 00bd7628 ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
- 00bd7628 ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
- 00bd7628 ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
+ 00bd78ac ["COPY", "tmp:0:8", ["const:d2f:8"]]
+ 00bd78ac ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
+ 00bd78ac ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
+ 00bd78ac ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
- 00bd7628 bytes 63483791
+ 00bd78ac bytes 63bc3491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1a0243a3859217e4370f2f2b48ec100d"></a>

### [`00bd7648`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7648.md) → [`00bd78cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd78cc.md) _ZN8firebase4auth13oauthprovider19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 constant, operands_and_dependencies, store_destination

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd78f8",
      "incomplete_value": true,
      "site": "00bd78f8",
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
            "const:e68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd7674",
      "incomplete_value": true,
      "site": "00bd7674",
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
            "const:be8:8"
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
      "00bd78dc",
      "READ",
      [
        "storage",
        "01127be8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd78e8",
      "PARAM",
      [
        "storage",
        "002b9dd2",
        null,
        "string"
      ]
    ],
    [
      "00bd78f8",
      "WRITE",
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
      "00bd78dc",
      "READ",
      [
        "storage",
        "01127e68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd78e8",
      "PARAM",
      [
        "storage",
        "002b9d2f",
        null,
        "string"
      ]
    ],
    [
      "00bd78f8",
      "WRITE",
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

- 旧版 [`00bd7674`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7648.md#insn-00bd7674) · [`00bd7658`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7648.md#insn-00bd7658) · [`00bd7664`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7648.md#insn-00bd7664)
- 新版 [`00bd78f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd78cc.md#insn-00bd78f8) · [`00bd78dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd78cc.md#insn-00bd78dc) · [`00bd78e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd78cc.md#insn-00bd78e8)

~~~diff
- 00bd7674 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:be8:8"]]
- 00bd7674 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd78f8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e68:8"]]
+ 00bd78f8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd7674 bytes 60f605f9
+ 00bd78f8 bytes 603607f9
- 00bd7658 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:be8:8"]]
- 00bd7658 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd78dc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e68:8"]]
+ 00bd78dc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd7658 bytes 68f645f9
+ 00bd78dc bytes 683647f9
- 00bd7664 ["COPY", "tmp:0:8", ["const:dd2:8"]]
- 00bd7664 ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
- 00bd7664 ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
- 00bd7664 ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
+ 00bd78e8 ["COPY", "tmp:0:8", ["const:d2f:8"]]
+ 00bd78e8 ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
+ 00bd78e8 ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
+ 00bd78e8 ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
- 00bd7664 bytes 63483791
+ 00bd78e8 bytes 63bc3491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3bbb76350c9eac5b9666cf932333052d"></a>

### [`00bd7688`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7688.md) → [`00bd790c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd790c.md) _ZN8firebase4auth13oauthprovider10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 constant, operands_and_dependencies, store_destination

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd793c",
      "incomplete_value": true,
      "site": "00bd793c",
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
            "const:e68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd76b8",
      "incomplete_value": true,
      "site": "00bd76b8",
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
            "const:be8:8"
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
      "00bd791c",
      "READ",
      [
        "storage",
        "01127be8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd792c",
      "PARAM",
      [
        "storage",
        "002b9dd2",
        null,
        "string"
      ]
    ],
    [
      "00bd793c",
      "WRITE",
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
      "00bd791c",
      "READ",
      [
        "storage",
        "01127e68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd792c",
      "PARAM",
      [
        "storage",
        "002b9d2f",
        null,
        "string"
      ]
    ],
    [
      "00bd793c",
      "WRITE",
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

- 旧版 [`00bd76b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7688.md#insn-00bd76b8) · [`00bd7698`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7688.md#insn-00bd7698) · [`00bd76a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7688.md#insn-00bd76a8)
- 新版 [`00bd793c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd790c.md#insn-00bd793c) · [`00bd791c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd790c.md#insn-00bd791c) · [`00bd792c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd790c.md#insn-00bd792c)

~~~diff
- 00bd76b8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:be8:8"]]
- 00bd76b8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd793c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e68:8"]]
+ 00bd793c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd76b8 bytes 60f605f9
+ 00bd793c bytes 603607f9
- 00bd7698 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:be8:8"]]
- 00bd7698 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd791c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e68:8"]]
+ 00bd791c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd7698 bytes 68f645f9
+ 00bd791c bytes 683647f9
- 00bd76a8 ["COPY", "tmp:0:8", ["const:dd2:8"]]
- 00bd76a8 ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
- 00bd76a8 ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
- 00bd76a8 ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
+ 00bd792c ["COPY", "tmp:0:8", ["const:d2f:8"]]
+ 00bd792c ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
+ 00bd792c ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
+ 00bd792c ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
- 00bd76a8 bytes 63483791
+ 00bd792c bytes 63bc3491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-83b81c23b7e093ce7408cd457cf13625"></a>

### [`00bd76cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd76cc.md) → [`00bd7950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7950.md) _ZN8firebase4auth13oauthprovider10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd7980",
      "incomplete_value": true,
      "site": "00bd7980",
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
            "const:e68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd76fc",
      "incomplete_value": true,
      "site": "00bd76fc",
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
            "const:be8:8"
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
      "definition_site": "00bd7964",
      "incomplete_value": true,
      "site": "00bd7964",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd76e0",
      "incomplete_value": true,
      "site": "00bd76e0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd796c",
      "incomplete_value": false,
      "site": "00bd7978",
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
            "const:d2f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd76e8",
      "incomplete_value": false,
      "site": "00bd76f4",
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
            "const:dd2:8"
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
      "00bd7960",
      "READ",
      [
        "storage",
        "01127be8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd796c",
      "PARAM",
      [
        "storage",
        "002b9dd2",
        null,
        "string"
      ]
    ],
    [
      "00bd7980",
      "WRITE",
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
      "00bd7960",
      "READ",
      [
        "storage",
        "01127e68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd796c",
      "PARAM",
      [
        "storage",
        "002b9d2f",
        null,
        "string"
      ]
    ],
    [
      "00bd7980",
      "WRITE",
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

- 旧版 [`00bd76f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd76cc.md#insn-00bd76f4) · [`00bd76fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd76cc.md#insn-00bd76fc) · [`00bd76dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd76cc.md#insn-00bd76dc)
- 新版 [`00bd7978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7950.md#insn-00bd7978) · [`00bd7980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7950.md#insn-00bd7980) · [`00bd7960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7950.md#insn-00bd7960)

~~~diff
- 00bd76f4 ["INT_ADD", "register:40f0:8", ["const:bd76f4:8", "const:4:8"]]
- 00bd76f4 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd7978 ["INT_ADD", "register:40f0:8", ["const:bd7978:8", "const:4:8"]]
+ 00bd7978 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd76f4 bytes 2f120294
+ 00bd7978 bytes 32120294
- 00bd76fc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:be8:8"]]
- 00bd76fc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd7980 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e68:8"]]
+ 00bd7980 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd76fc bytes 60f605f9
+ 00bd7980 bytes 603607f9
- 00bd76dc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:be8:8"]]
- 00bd76dc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd7960 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e68:8"]]
+ 00bd7960 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd76dc bytes 68f645f9
+ 00bd7960 bytes 683647f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c183535706670f28a3411be0f5878d60"></a>

### [`00bd771c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd771c.md) → [`00bd79a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd79a0.md) _ZN8firebase4auth13oauthprovider15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)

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
      "definition_site": "00bd79f8",
      "incomplete_value": true,
      "site": "00bd79f8",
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
            "const:e70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd7774",
      "incomplete_value": true,
      "site": "00bd7774",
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
            "const:bf0:8"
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
      "00bd79b4",
      "READ",
      [
        "storage",
        "01127bf0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd79d4",
      "READ",
      [
        "storage",
        "01127be8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd79f8",
      "WRITE",
      [
        "storage",
        "01127bf0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd79b4",
      "READ",
      [
        "storage",
        "01127e70",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd79d4",
      "READ",
      [
        "storage",
        "01127e68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd79f8",
      "WRITE",
      [
        "storage",
        "01127e70",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd7774`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd771c.md#insn-00bd7774) · [`00bd7730`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd771c.md#insn-00bd7730) · [`00bd7750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd771c.md#insn-00bd7750)
- 新版 [`00bd79f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd79a0.md#insn-00bd79f8) · [`00bd79b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd79a0.md#insn-00bd79b4) · [`00bd79d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd79a0.md#insn-00bd79d4)

~~~diff
- 00bd7774 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bd7774 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:bf0:8"]]
- 00bd7774 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bd79f8 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bd79f8 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:e70:8"]]
+ 00bd79f8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bd7774 bytes a0c22f39
+ 00bd79f8 bytes a0c23939
- 00bd7730 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:bf0:8"]]
- 00bd7730 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00bd7730 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00bd79b4 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:e70:8"]]
+ 00bd79b4 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00bd79b4 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00bd7730 bytes a8c26f39
+ 00bd79b4 bytes a8c27939
- 00bd7750 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:be8:8"]]
- 00bd7750 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd79d4 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:e68:8"]]
+ 00bd79d4 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd7750 bytes 21f545f9
+ 00bd79d4 bytes 213547f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c7615e2f2389d46418c21665c141004c"></a>

### [`00bd7788`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7788.md) → [`00bd7a0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7a0c.md) _ZN8firebase4auth13oauthprovider12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 82.14% / 新版 82.14%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `store_destination` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd7a48",
      "incomplete_value": true,
      "site": "00bd7a48",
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
            "const:e70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd77c4",
      "incomplete_value": true,
      "site": "00bd77c4",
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
            "const:bf0:8"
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
      "definition_site": "00bd7a68",
      "incomplete_value": true,
      "site": "00bd7a68",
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
            "const:e68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd77e4",
      "incomplete_value": true,
      "site": "00bd77e4",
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
            "const:be8:8"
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
      "definition_site": "00bd7a24",
      "incomplete_value": true,
      "site": "00bd7a24",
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
      "definition_site": "00bd77a0",
      "incomplete_value": true,
      "site": "00bd77a0",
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
      "00bd7a20",
      "READ",
      [
        "storage",
        "01127be8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7a2c",
      "READ",
      [
        "storage",
        "01127bf0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd7a48",
      "WRITE",
      [
        "storage",
        "01127bf0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd7a20",
      "READ",
      [
        "storage",
        "01127e68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7a2c",
      "READ",
      [
        "storage",
        "01127e70",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd7a48",
      "WRITE",
      [
        "storage",
        "01127e70",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd77c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7788.md#insn-00bd77c4) · [`00bd77e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7788.md#insn-00bd77e4) · [`00bd779c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7788.md#insn-00bd779c)
- 新版 [`00bd7a48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7a0c.md#insn-00bd7a48) · [`00bd7a68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7a0c.md#insn-00bd7a68) · [`00bd7a20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7a0c.md#insn-00bd7a20)

~~~diff
- 00bd77c4 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd77c4 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd77c4 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:bf0:8"]]
- 00bd77c4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bd7a48 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bd7a48 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bd7a48 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:e70:8"]]
+ 00bd7a48 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd77c4 bytes bfc22f39
+ 00bd7a48 bytes bfc23939
- 00bd77e4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:be8:8"]]
- 00bd77e4 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bd77e4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bd7a68 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e68:8"]]
+ 00bd7a68 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bd7a68 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bd77e4 bytes 9ff605f9
+ 00bd7a68 bytes 9f3607f9
- 00bd779c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:be8:8"]]
- 00bd779c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd7a20 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e68:8"]]
+ 00bd7a20 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd779c bytes 81f645f9
+ 00bd7a20 bytes 813647f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fea3f0e8680a1b6da9faddda5c9c9bd4"></a>

### [`00bd77f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd77f8.md) → [`00bd7a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7a7c.md) _ZN8firebase4auth13oauthprovider14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md) [`00c5bfd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfd0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)

変更の種類 constant, operands_and_dependencies, store_destination

命令の説明率　旧版 78.57% / 新版 78.57%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd7abc",
      "incomplete_value": true,
      "site": "00bd7abc",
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
            "const:e68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd7838",
      "incomplete_value": true,
      "site": "00bd7838",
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
            "const:be8:8"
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
      "00bd7a90",
      "READ",
      [
        "storage",
        "01127be8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7aa0",
      "PARAM",
      [
        "storage",
        "002b9dd2",
        null,
        "string"
      ]
    ],
    [
      "00bd7abc",
      "WRITE",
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
      "00bd7a90",
      "READ",
      [
        "storage",
        "01127e68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7aa0",
      "PARAM",
      [
        "storage",
        "002b9d2f",
        null,
        "string"
      ]
    ],
    [
      "00bd7abc",
      "WRITE",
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

- 旧版 [`00bd7838`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd77f8.md#insn-00bd7838) · [`00bd780c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd77f8.md#insn-00bd780c) · [`00bd781c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd77f8.md#insn-00bd781c)
- 新版 [`00bd7abc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7a7c.md#insn-00bd7abc) · [`00bd7a90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7a7c.md#insn-00bd7a90) · [`00bd7aa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7a7c.md#insn-00bd7aa0)

~~~diff
- 00bd7838 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:be8:8"]]
- 00bd7838 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd7abc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e68:8"]]
+ 00bd7abc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd7838 bytes 80f605f9
+ 00bd7abc bytes 803607f9
- 00bd780c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:be8:8"]]
- 00bd780c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd7a90 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e68:8"]]
+ 00bd7a90 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd780c bytes 81f645f9
+ 00bd7a90 bytes 813647f9
- 00bd781c ["COPY", "tmp:0:8", ["const:dd2:8"]]
- 00bd781c ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
- 00bd781c ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
- 00bd781c ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
+ 00bd7aa0 ["COPY", "tmp:0:8", ["const:d2f:8"]]
+ 00bd7aa0 ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
+ 00bd7aa0 ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
+ 00bd7aa0 ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
- 00bd781c bytes 63483791
+ 00bd7aa0 bytes 63bc3491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cfee11b0f0aa45902a177761e7abd76a"></a>

### [`00bd7868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7868.md) → [`00bd7aec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7aec.md) _ZN8firebase4auth13oauthprovider11GetMethodIdENS1_6MethodE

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
      "definition_site": "00bd7b08",
      "incomplete_value": false,
      "site": "00bd7b0c",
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
      "definition_site": "00bd7884",
      "incomplete_value": false,
      "site": "00bd7888",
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
      "00bd7b08",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bd7b18",
      "DATA",
      [
        "storage",
        "01127bf8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd7b08",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bd7b18",
      "DATA",
      [
        "storage",
        "01127e78",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd7888`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7868.md#insn-00bd7888) · [`00bd7884`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7868.md#insn-00bd7884) · [`00bd7890`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7868.md#insn-00bd7890)
- 新版 [`00bd7b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7aec.md#insn-00bd7b0c) · [`00bd7b08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7aec.md#insn-00bd7b08) · [`00bd7b14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7aec.md#insn-00bd7b14)

~~~diff
- 00bd7888 ["INT_ADD", "register:40f0:8", ["const:bd7888:8", "const:4:8"]]
- 00bd7888 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd7b0c ["INT_ADD", "register:40f0:8", ["const:bd7b0c:8", "const:4:8"]]
+ 00bd7b0c ["CALL", null, ["callee:00c5c330:8"]]
- 00bd7888 bytes 06120294
+ 00bd7b0c bytes 09120294
- 00bd7884 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bd7884 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd7884 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd7884 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd7b08 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bd7b08 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd7b08 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd7b08 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd7884 bytes 008c1191
+ 00bd7b08 bytes 00600f91
- 00bd7890 ["COPY", "tmp:0:8", ["const:bf8:8"]]
- 00bd7890 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd7890 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd7890 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd7b14 ["COPY", "tmp:0:8", ["const:e78:8"]]
+ 00bd7b14 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd7b14 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd7b14 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd7890 bytes 08e12f91
+ 00bd7b14 bytes 08e13991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-654801977f09cc62bcc9e9552e94d9a4"></a>

### [`00bd78a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd78a4.md) → [`00bd7b28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7b28.md) _ZN8firebase4auth13oauthprovider13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd7b68",
      "incomplete_value": true,
      "site": "00bd7b68",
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
            "const:e68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd78e4",
      "incomplete_value": true,
      "site": "00bd78e4",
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
            "const:be8:8"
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
      "definition_site": "00bd7b44",
      "incomplete_value": true,
      "site": "00bd7b44",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd78c0",
      "incomplete_value": true,
      "site": "00bd78c0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd7b4c",
      "incomplete_value": false,
      "site": "00bd7b60",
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
            "const:d2f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd78c8",
      "incomplete_value": false,
      "site": "00bd78dc",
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
            "const:dd2:8"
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
      "00bd7b3c",
      "READ",
      [
        "storage",
        "01127be8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7b4c",
      "PARAM",
      [
        "storage",
        "002b9dd2",
        null,
        "string"
      ]
    ],
    [
      "00bd7b68",
      "WRITE",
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
      "00bd7b3c",
      "READ",
      [
        "storage",
        "01127e68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7b4c",
      "PARAM",
      [
        "storage",
        "002b9d2f",
        null,
        "string"
      ]
    ],
    [
      "00bd7b68",
      "WRITE",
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

- 旧版 [`00bd78dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd78a4.md#insn-00bd78dc) · [`00bd78e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd78a4.md#insn-00bd78e4) · [`00bd78b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd78a4.md#insn-00bd78b8)
- 新版 [`00bd7b60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7b28.md#insn-00bd7b60) · [`00bd7b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7b28.md#insn-00bd7b68) · [`00bd7b3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7b28.md#insn-00bd7b3c)

~~~diff
- 00bd78dc ["INT_ADD", "register:40f0:8", ["const:bd78dc:8", "const:4:8"]]
- 00bd78dc ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd7b60 ["INT_ADD", "register:40f0:8", ["const:bd7b60:8", "const:4:8"]]
+ 00bd7b60 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd78dc bytes b5110294
+ 00bd7b60 bytes b8110294
- 00bd78e4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:be8:8"]]
- 00bd78e4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd7b68 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e68:8"]]
+ 00bd7b68 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd78e4 bytes 80f605f9
+ 00bd7b68 bytes 803607f9
- 00bd78b8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:be8:8"]]
- 00bd78b8 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd7b3c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e68:8"]]
+ 00bd7b3c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd78b8 bytes 81f645f9
+ 00bd7b3c bytes 813647f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-af4c232bcce8dec7e54bdcd0c13e22ea"></a>

### [`00bd7914`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7914.md) → [`00bd7b98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7b98.md) _ZN8firebase4auth13oauthprovider10GetFieldIdENS1_5FieldE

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
      "definition_site": "00bd7bb4",
      "incomplete_value": false,
      "site": "00bd7bb8",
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
      "definition_site": "00bd7930",
      "incomplete_value": false,
      "site": "00bd7934",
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
      "definition_site": "00bd7bc4",
      "incomplete_value": true,
      "site": "00bd7bd0",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bd7940",
      "incomplete_value": true,
      "site": "00bd794c",
      "value": [
        "LOAD",
        "8",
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
      "00bd7bb4",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bd7bc4",
      "DATA",
      [
        "storage",
        "01127c10",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd7bb4",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bd7bc4",
      "DATA",
      [
        "storage",
        "01127e90",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd7934`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7914.md#insn-00bd7934) · [`00bd7930`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7914.md#insn-00bd7930) · [`00bd793c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7914.md#insn-00bd793c)
- 新版 [`00bd7bb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7b98.md#insn-00bd7bb8) · [`00bd7bb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7b98.md#insn-00bd7bb4) · [`00bd7bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7b98.md#insn-00bd7bc0)

~~~diff
- 00bd7934 ["INT_ADD", "register:40f0:8", ["const:bd7934:8", "const:4:8"]]
- 00bd7934 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd7bb8 ["INT_ADD", "register:40f0:8", ["const:bd7bb8:8", "const:4:8"]]
+ 00bd7bb8 ["CALL", null, ["callee:00c5c330:8"]]
- 00bd7934 bytes db110294
+ 00bd7bb8 bytes de110294
- 00bd7930 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bd7930 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd7930 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd7930 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd7bb4 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bd7bb4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd7bb4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd7bb4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd7930 bytes 00681891
+ 00bd7bb4 bytes 003c1691
- 00bd793c ["COPY", "tmp:0:8", ["const:c10:8"]]
- 00bd793c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd793c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd793c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd7bc0 ["COPY", "tmp:0:8", ["const:e90:8"]]
+ 00bd7bc0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd7bc0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd7bc0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd793c bytes 08413091
+ 00bd7bc0 bytes 08413a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2e6b6909645b87ccd25ebe0a6426af9d"></a>

### [`00bd7950`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7950.md) → [`00bd7bd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7bd4.md) _ZN8firebase4auth8timeunit19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS_4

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
      "definition_site": "00bd7c00",
      "incomplete_value": true,
      "site": "00bd7c00",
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
            "const:e98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd797c",
      "incomplete_value": true,
      "site": "00bd797c",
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
            "const:c18:8"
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
      "definition_site": "00bd7be8",
      "incomplete_value": true,
      "site": "00bd7be8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd7964",
      "incomplete_value": true,
      "site": "00bd7964",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd7bf4",
      "incomplete_value": false,
      "site": "00bd7bf8",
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
            "const:7ba:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd7970",
      "incomplete_value": false,
      "site": "00bd7974",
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
            "const:845:8"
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
      "00bd7be4",
      "READ",
      [
        "storage",
        "01127c18",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7bf4",
      "PARAM",
      [
        "storage",
        "002b3845",
        null,
        "string"
      ]
    ],
    [
      "00bd7c00",
      "WRITE",
      [
        "storage",
        "01127c18",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd7be4",
      "READ",
      [
        "storage",
        "01127e98",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7bf4",
      "PARAM",
      [
        "storage",
        "002b37ba",
        null,
        "string"
      ]
    ],
    [
      "00bd7c00",
      "WRITE",
      [
        "storage",
        "01127e98",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd7974`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7950.md#insn-00bd7974) · [`00bd797c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7950.md#insn-00bd797c) · [`00bd7960`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7950.md#insn-00bd7960)
- 新版 [`00bd7bf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7bd4.md#insn-00bd7bf8) · [`00bd7c00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7bd4.md#insn-00bd7c00) · [`00bd7be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7bd4.md#insn-00bd7be4)

~~~diff
- 00bd7974 ["INT_ADD", "register:40f0:8", ["const:bd7974:8", "const:4:8"]]
- 00bd7974 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd7bf8 ["INT_ADD", "register:40f0:8", ["const:bd7bf8:8", "const:4:8"]]
+ 00bd7bf8 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd7974 bytes 8f110294
+ 00bd7bf8 bytes 92110294
- 00bd797c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c18:8"]]
- 00bd797c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd7c00 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e98:8"]]
+ 00bd7c00 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd797c bytes 600e06f9
+ 00bd7c00 bytes 604e07f9
- 00bd7960 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c18:8"]]
- 00bd7960 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd7be4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e98:8"]]
+ 00bd7be4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd7960 bytes 680e46f9
+ 00bd7be4 bytes 684e47f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d1ca7019f92f59957d363754942c973f"></a>

### [`00bd7990`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7990.md) → [`00bd7c14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7c14.md) _ZN8firebase4auth8timeunit19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 87.50% / 新版 87.50%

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
      "definition_site": "00bd7c40",
      "incomplete_value": true,
      "site": "00bd7c40",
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
            "const:e98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd79bc",
      "incomplete_value": true,
      "site": "00bd79bc",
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
            "const:c18:8"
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
      "definition_site": "00bd7c28",
      "incomplete_value": true,
      "site": "00bd7c28",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd79a4",
      "incomplete_value": true,
      "site": "00bd79a4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00bd79a4"
      ],
      [
        "FALL_THROUGH",
        "00bd7c28"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd7c28",
      "incomplete_value": true,
      "site": "00bd7c40",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd79a4",
      "incomplete_value": true,
      "site": "00bd79bc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bd7c24",
      "READ",
      [
        "storage",
        "01127c18",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7c30",
      "PARAM",
      [
        "storage",
        "002b3845",
        null,
        "string"
      ]
    ],
    [
      "00bd7c40",
      "WRITE",
      [
        "storage",
        "01127c18",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd7c24",
      "READ",
      [
        "storage",
        "01127e98",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7c30",
      "PARAM",
      [
        "storage",
        "002b37ba",
        null,
        "string"
      ]
    ],
    [
      "00bd7c40",
      "WRITE",
      [
        "storage",
        "01127e98",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd79bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7990.md#insn-00bd79bc) · [`00bd79a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7990.md#insn-00bd79a0) · [`00bd79ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7990.md#insn-00bd79ac)
- 新版 [`00bd7c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7c14.md#insn-00bd7c40) · [`00bd7c24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7c14.md#insn-00bd7c24) · [`00bd7c30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7c14.md#insn-00bd7c30)

~~~diff
- 00bd79bc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c18:8"]]
- 00bd79bc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd7c40 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e98:8"]]
+ 00bd7c40 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd79bc bytes 600e06f9
+ 00bd7c40 bytes 604e07f9
- 00bd79a0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c18:8"]]
- 00bd79a0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd7c24 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e98:8"]]
+ 00bd7c24 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd79a0 bytes 680e46f9
+ 00bd7c24 bytes 684e47f9
- 00bd79ac ["COPY", "tmp:0:8", ["const:845:8"]]
- 00bd79ac ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
- 00bd79ac ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
- 00bd79ac ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
+ 00bd7c30 ["COPY", "tmp:0:8", ["const:7ba:8"]]
+ 00bd7c30 ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
+ 00bd7c30 ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
+ 00bd7c30 ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
- 00bd79ac bytes 63142191
+ 00bd7c30 bytes 63e81e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d9913ccf7b2007da82d8385b9860f993"></a>

### [`00bd79d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd79d0.md) → [`00bd7c54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7c54.md) _ZN8firebase4auth8timeunit10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bd7c84",
      "incomplete_value": true,
      "site": "00bd7c84",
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
            "const:e98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd7a00",
      "incomplete_value": true,
      "site": "00bd7a00",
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
            "const:c18:8"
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
      "definition_site": "00bd7c68",
      "incomplete_value": true,
      "site": "00bd7c68",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd79e4",
      "incomplete_value": true,
      "site": "00bd79e4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd7c74",
      "incomplete_value": false,
      "site": "00bd7c7c",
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
            "const:7ba:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd79f0",
      "incomplete_value": false,
      "site": "00bd79f8",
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
            "const:845:8"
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
      "00bd7c64",
      "READ",
      [
        "storage",
        "01127c18",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7c74",
      "PARAM",
      [
        "storage",
        "002b3845",
        null,
        "string"
      ]
    ],
    [
      "00bd7c84",
      "WRITE",
      [
        "storage",
        "01127c18",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd7c64",
      "READ",
      [
        "storage",
        "01127e98",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7c74",
      "PARAM",
      [
        "storage",
        "002b37ba",
        null,
        "string"
      ]
    ],
    [
      "00bd7c84",
      "WRITE",
      [
        "storage",
        "01127e98",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd79f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd79d0.md#insn-00bd79f8) · [`00bd7a00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd79d0.md#insn-00bd7a00) · [`00bd79e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd79d0.md#insn-00bd79e0)
- 新版 [`00bd7c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7c54.md#insn-00bd7c7c) · [`00bd7c84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7c54.md#insn-00bd7c84) · [`00bd7c64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7c54.md#insn-00bd7c64)

~~~diff
- 00bd79f8 ["INT_ADD", "register:40f0:8", ["const:bd79f8:8", "const:4:8"]]
- 00bd79f8 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd7c7c ["INT_ADD", "register:40f0:8", ["const:bd7c7c:8", "const:4:8"]]
+ 00bd7c7c ["CALL", null, ["callee:00c5c240:8"]]
- 00bd79f8 bytes 6e110294
+ 00bd7c7c bytes 71110294
- 00bd7a00 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c18:8"]]
- 00bd7a00 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd7c84 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e98:8"]]
+ 00bd7c84 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd7a00 bytes 600e06f9
+ 00bd7c84 bytes 604e07f9
- 00bd79e0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c18:8"]]
- 00bd79e0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd7c64 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e98:8"]]
+ 00bd7c64 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd79e0 bytes 680e46f9
+ 00bd7c64 bytes 684e47f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2aea5b2b1d750621736c229ccd6830d7"></a>

### [`00bd7a14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7a14.md) → [`00bd7c98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7c98.md) _ZN8firebase4auth8timeunit10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 constant, operands_and_dependencies, store_destination

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd7cc8",
      "incomplete_value": true,
      "site": "00bd7cc8",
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
            "const:e98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd7a44",
      "incomplete_value": true,
      "site": "00bd7a44",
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
            "const:c18:8"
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
      "00bd7ca8",
      "READ",
      [
        "storage",
        "01127c18",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7cb4",
      "PARAM",
      [
        "storage",
        "002b3845",
        null,
        "string"
      ]
    ],
    [
      "00bd7cc8",
      "WRITE",
      [
        "storage",
        "01127c18",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd7ca8",
      "READ",
      [
        "storage",
        "01127e98",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7cb4",
      "PARAM",
      [
        "storage",
        "002b37ba",
        null,
        "string"
      ]
    ],
    [
      "00bd7cc8",
      "WRITE",
      [
        "storage",
        "01127e98",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd7a44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7a14.md#insn-00bd7a44) · [`00bd7a24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7a14.md#insn-00bd7a24) · [`00bd7a30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7a14.md#insn-00bd7a30)
- 新版 [`00bd7cc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7c98.md#insn-00bd7cc8) · [`00bd7ca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7c98.md#insn-00bd7ca8) · [`00bd7cb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7c98.md#insn-00bd7cb4)

~~~diff
- 00bd7a44 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c18:8"]]
- 00bd7a44 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd7cc8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e98:8"]]
+ 00bd7cc8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd7a44 bytes 600e06f9
+ 00bd7cc8 bytes 604e07f9
- 00bd7a24 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c18:8"]]
- 00bd7a24 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd7ca8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e98:8"]]
+ 00bd7ca8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd7a24 bytes 680e46f9
+ 00bd7ca8 bytes 684e47f9
- 00bd7a30 ["COPY", "tmp:0:8", ["const:845:8"]]
- 00bd7a30 ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
- 00bd7a30 ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
- 00bd7a30 ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
+ 00bd7cb4 ["COPY", "tmp:0:8", ["const:7ba:8"]]
+ 00bd7cb4 ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
+ 00bd7cb4 ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
+ 00bd7cb4 ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
- 00bd7a30 bytes 63142191
+ 00bd7cb4 bytes 63e81e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a87bf36db0a639fd3f5ed9a639ed37ef"></a>

### [`00bd7a64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7a64.md) → [`00bd7ce8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7ce8.md) _ZN8firebase4auth8timeunit15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bd7d40",
      "incomplete_value": true,
      "site": "00bd7d40",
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
            "const:ea0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd7abc",
      "incomplete_value": true,
      "site": "00bd7abc",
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
            "const:c20:8"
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
      "definition_site": "00bd7d1c",
      "incomplete_value": true,
      "site": "00bd7d28",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e98:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd7a98",
      "incomplete_value": true,
      "site": "00bd7aa4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:c18:8"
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
      "00bd7cfc",
      "READ",
      [
        "storage",
        "01127c20",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd7d1c",
      "READ",
      [
        "storage",
        "01127c18",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7d40",
      "WRITE",
      [
        "storage",
        "01127c20",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd7cfc",
      "READ",
      [
        "storage",
        "01127ea0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd7d1c",
      "READ",
      [
        "storage",
        "01127e98",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7d40",
      "WRITE",
      [
        "storage",
        "01127ea0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd7aa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7a64.md#insn-00bd7aa4) · [`00bd7abc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7a64.md#insn-00bd7abc) · [`00bd7a78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7a64.md#insn-00bd7a78)
- 新版 [`00bd7d28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7ce8.md#insn-00bd7d28) · [`00bd7d40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7ce8.md#insn-00bd7d40) · [`00bd7cfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7ce8.md#insn-00bd7cfc)

~~~diff
- 00bd7aa4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd7aa4 ["INT_ADD", "register:40f0:8", ["const:bd7aa4:8", "const:4:8"]]
- 00bd7aa4 ["CALLIND", null, ["register:0:8"]]
+ 00bd7d28 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd7d28 ["INT_ADD", "register:40f0:8", ["const:bd7d28:8", "const:4:8"]]
+ 00bd7d28 ["CALLIND", null, ["register:0:8"]]
- 00bd7aa4 bytes 00013fd6
+ 00bd7d28 bytes 00013fd6
- 00bd7abc ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bd7abc ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:c20:8"]]
- 00bd7abc ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bd7d40 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bd7d40 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:ea0:8"]]
+ 00bd7d40 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bd7abc bytes a0823039
+ 00bd7d40 bytes a0823a39
- 00bd7a78 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:c20:8"]]
- 00bd7a78 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00bd7a78 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00bd7cfc ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:ea0:8"]]
+ 00bd7cfc ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00bd7cfc ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00bd7a78 bytes a8827039
+ 00bd7cfc bytes a8827a39
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9dfcb132bdd4e958e1bd14fe41b72d40"></a>

### [`00bd7ad0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7ad0.md) → [`00bd7d54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7d54.md) _ZN8firebase4auth8timeunit12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00bd7d90",
      "incomplete_value": true,
      "site": "00bd7d90",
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
            "const:ea0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd7b0c",
      "incomplete_value": true,
      "site": "00bd7b0c",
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
            "const:c20:8"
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
      "definition_site": "00bd7db0",
      "incomplete_value": true,
      "site": "00bd7db0",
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
            "const:e98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd7b2c",
      "incomplete_value": true,
      "site": "00bd7b2c",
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
            "const:c18:8"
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
      "definition_site": "00bd7d6c",
      "incomplete_value": true,
      "site": "00bd7d6c",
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
      "definition_site": "00bd7ae8",
      "incomplete_value": true,
      "site": "00bd7ae8",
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
      "00bd7d68",
      "READ",
      [
        "storage",
        "01127c18",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7d74",
      "READ",
      [
        "storage",
        "01127c20",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd7d90",
      "WRITE",
      [
        "storage",
        "01127c20",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd7d68",
      "READ",
      [
        "storage",
        "01127e98",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7d74",
      "READ",
      [
        "storage",
        "01127ea0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd7d90",
      "WRITE",
      [
        "storage",
        "01127ea0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd7b0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7ad0.md#insn-00bd7b0c) · [`00bd7b28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7ad0.md#insn-00bd7b28) · [`00bd7b2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7ad0.md#insn-00bd7b2c)
- 新版 [`00bd7d90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7d54.md#insn-00bd7d90) · [`00bd7dac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7d54.md#insn-00bd7dac) · [`00bd7db0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7d54.md#insn-00bd7db0)

~~~diff
- 00bd7b0c ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd7b0c ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd7b0c ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:c20:8"]]
- 00bd7b0c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bd7d90 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bd7d90 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bd7d90 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:ea0:8"]]
+ 00bd7d90 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd7b0c bytes bf823039
+ 00bd7d90 bytes bf823a39
- 00bd7b28 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd7b28 ["INT_ADD", "register:40f0:8", ["const:bd7b28:8", "const:4:8"]]
- 00bd7b28 ["CALLIND", null, ["register:0:8"]]
+ 00bd7dac ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd7dac ["INT_ADD", "register:40f0:8", ["const:bd7dac:8", "const:4:8"]]
+ 00bd7dac ["CALLIND", null, ["register:0:8"]]
- 00bd7b28 bytes 00013fd6
+ 00bd7dac bytes 00013fd6
- 00bd7b2c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c18:8"]]
- 00bd7b2c ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bd7b2c ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bd7db0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e98:8"]]
+ 00bd7db0 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bd7db0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bd7b2c bytes 9f0e06f9
+ 00bd7db0 bytes 9f4e07f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3c07115d06550f0cf5eceab1f08c6903"></a>

### [`00bd7b40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7b40.md) → [`00bd7dc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7dc4.md) _ZN8firebase4auth8timeunit14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd7e04",
      "incomplete_value": true,
      "site": "00bd7e04",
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
            "const:e98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd7b80",
      "incomplete_value": true,
      "site": "00bd7b80",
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
            "const:c18:8"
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
      "definition_site": "00bd7de0",
      "incomplete_value": true,
      "site": "00bd7de0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd7b5c",
      "incomplete_value": true,
      "site": "00bd7b5c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd7de8",
      "incomplete_value": false,
      "site": "00bd7dfc",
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
            "const:7ba:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd7b64",
      "incomplete_value": false,
      "site": "00bd7b78",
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
            "const:845:8"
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
      "00bd7dd8",
      "READ",
      [
        "storage",
        "01127c18",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7de8",
      "PARAM",
      [
        "storage",
        "002b3845",
        null,
        "string"
      ]
    ],
    [
      "00bd7e04",
      "WRITE",
      [
        "storage",
        "01127c18",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd7dd8",
      "READ",
      [
        "storage",
        "01127e98",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7de8",
      "PARAM",
      [
        "storage",
        "002b37ba",
        null,
        "string"
      ]
    ],
    [
      "00bd7e04",
      "WRITE",
      [
        "storage",
        "01127e98",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd7b78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7b40.md#insn-00bd7b78) · [`00bd7b80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7b40.md#insn-00bd7b80) · [`00bd7b54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7b40.md#insn-00bd7b54)
- 新版 [`00bd7dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7dc4.md#insn-00bd7dfc) · [`00bd7e04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7dc4.md#insn-00bd7e04) · [`00bd7dd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7dc4.md#insn-00bd7dd8)

~~~diff
- 00bd7b78 ["INT_ADD", "register:40f0:8", ["const:bd7b78:8", "const:4:8"]]
- 00bd7b78 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd7dfc ["INT_ADD", "register:40f0:8", ["const:bd7dfc:8", "const:4:8"]]
+ 00bd7dfc ["CALL", null, ["callee:00c5c240:8"]]
- 00bd7b78 bytes 0e110294
+ 00bd7dfc bytes 11110294
- 00bd7b80 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c18:8"]]
- 00bd7b80 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd7e04 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e98:8"]]
+ 00bd7e04 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd7b80 bytes 800e06f9
+ 00bd7e04 bytes 804e07f9
- 00bd7b54 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c18:8"]]
- 00bd7b54 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd7dd8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e98:8"]]
+ 00bd7dd8 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd7b54 bytes 810e46f9
+ 00bd7dd8 bytes 814e47f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f626c544cd23755cd9e80e3f61d8bb8b"></a>

### [`00bd7bb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7bb0.md) → [`00bd7e34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7e34.md) _ZN8firebase4auth8timeunit11GetMethodIdENS1_6MethodE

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
      "definition_site": "00bd7e50",
      "incomplete_value": false,
      "site": "00bd7e54",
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
      "definition_site": "00bd7bcc",
      "incomplete_value": false,
      "site": "00bd7bd0",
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
      "definition_site": "00bd7e60",
      "incomplete_value": true,
      "site": "00bd7e6c",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bd7bdc",
      "incomplete_value": true,
      "site": "00bd7be8",
      "value": [
        "LOAD",
        "8",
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
      "00bd7e50",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bd7e60",
      "DATA",
      [
        "storage",
        "01127c28",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd7e50",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bd7e60",
      "DATA",
      [
        "storage",
        "01127ea8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd7bd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7bb0.md#insn-00bd7bd0) · [`00bd7bcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7bb0.md#insn-00bd7bcc) · [`00bd7bd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7bb0.md#insn-00bd7bd8)
- 新版 [`00bd7e54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7e34.md#insn-00bd7e54) · [`00bd7e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7e34.md#insn-00bd7e50) · [`00bd7e5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7e34.md#insn-00bd7e5c)

~~~diff
- 00bd7bd0 ["INT_ADD", "register:40f0:8", ["const:bd7bd0:8", "const:4:8"]]
- 00bd7bd0 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd7e54 ["INT_ADD", "register:40f0:8", ["const:bd7e54:8", "const:4:8"]]
+ 00bd7e54 ["CALL", null, ["callee:00c5c330:8"]]
- 00bd7bd0 bytes 34110294
+ 00bd7e54 bytes 37110294
- 00bd7bcc ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bd7bcc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd7bcc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd7bcc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd7e50 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bd7e50 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd7e50 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd7e50 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd7bcc bytes 008c1191
+ 00bd7e50 bytes 00600f91
- 00bd7bd8 ["COPY", "tmp:0:8", ["const:c28:8"]]
- 00bd7bd8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd7bd8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd7bd8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd7e5c ["COPY", "tmp:0:8", ["const:ea8:8"]]
+ 00bd7e5c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd7e5c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd7e5c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd7bd8 bytes 08a13091
+ 00bd7e5c bytes 08a13a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a4b104117a9c3b0ee2adb4cbd44c3837"></a>

### [`00bd7bec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7bec.md) → [`00bd7e70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7e70.md) _ZN8firebase4auth8timeunit13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bf90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bf90.md) [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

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
      "definition_site": "00bd7eb0",
      "incomplete_value": true,
      "site": "00bd7eb0",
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
            "const:e98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd7c2c",
      "incomplete_value": true,
      "site": "00bd7c2c",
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
            "const:c18:8"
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
      "definition_site": "00bd7e8c",
      "incomplete_value": true,
      "site": "00bd7e8c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd7c08",
      "incomplete_value": true,
      "site": "00bd7c08",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd7e94",
      "incomplete_value": false,
      "site": "00bd7ea8",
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
            "const:7ba:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd7c10",
      "incomplete_value": false,
      "site": "00bd7c24",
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
            "const:845:8"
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
      "00bd7e84",
      "READ",
      [
        "storage",
        "01127c18",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7e94",
      "PARAM",
      [
        "storage",
        "002b3845",
        null,
        "string"
      ]
    ],
    [
      "00bd7eb0",
      "WRITE",
      [
        "storage",
        "01127c18",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd7e84",
      "READ",
      [
        "storage",
        "01127e98",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7e94",
      "PARAM",
      [
        "storage",
        "002b37ba",
        null,
        "string"
      ]
    ],
    [
      "00bd7eb0",
      "WRITE",
      [
        "storage",
        "01127e98",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd7c24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7bec.md#insn-00bd7c24) · [`00bd7c2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7bec.md#insn-00bd7c2c) · [`00bd7c00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7bec.md#insn-00bd7c00)
- 新版 [`00bd7ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7e70.md#insn-00bd7ea8) · [`00bd7eb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7e70.md#insn-00bd7eb0) · [`00bd7e84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7e70.md#insn-00bd7e84)

~~~diff
- 00bd7c24 ["INT_ADD", "register:40f0:8", ["const:bd7c24:8", "const:4:8"]]
- 00bd7c24 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd7ea8 ["INT_ADD", "register:40f0:8", ["const:bd7ea8:8", "const:4:8"]]
+ 00bd7ea8 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd7c24 bytes e3100294
+ 00bd7ea8 bytes e6100294
- 00bd7c2c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c18:8"]]
- 00bd7c2c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd7eb0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e98:8"]]
+ 00bd7eb0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd7c2c bytes 800e06f9
+ 00bd7eb0 bytes 804e07f9
- 00bd7c00 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c18:8"]]
- 00bd7c00 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd7e84 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e98:8"]]
+ 00bd7e84 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd7c00 bytes 810e46f9
+ 00bd7e84 bytes 814e47f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5c79086d697753700ac0a3694d941699"></a>

### [`00bd7c5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7c5c.md) → [`00bd7ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7ee0.md) _ZN8firebase4auth8timeunit10GetFieldIdENS1_5FieldE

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
      "definition_site": "00bd7efc",
      "incomplete_value": false,
      "site": "00bd7f00",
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
      "definition_site": "00bd7c78",
      "incomplete_value": false,
      "site": "00bd7c7c",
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
      "definition_site": "00bd7f0c",
      "incomplete_value": true,
      "site": "00bd7f18",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bd7c88",
      "incomplete_value": true,
      "site": "00bd7c94",
      "value": [
        "LOAD",
        "8",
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
      "00bd7efc",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bd7f0c",
      "DATA",
      [
        "storage",
        "01127c30",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd7efc",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bd7f0c",
      "DATA",
      [
        "storage",
        "01127eb0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd7c7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7c5c.md#insn-00bd7c7c) · [`00bd7c78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7c5c.md#insn-00bd7c78) · [`00bd7c84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7c5c.md#insn-00bd7c84)
- 新版 [`00bd7f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7ee0.md#insn-00bd7f00) · [`00bd7efc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7ee0.md#insn-00bd7efc) · [`00bd7f08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7ee0.md#insn-00bd7f08)

~~~diff
- 00bd7c7c ["INT_ADD", "register:40f0:8", ["const:bd7c7c:8", "const:4:8"]]
- 00bd7c7c ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd7f00 ["INT_ADD", "register:40f0:8", ["const:bd7f00:8", "const:4:8"]]
+ 00bd7f00 ["CALL", null, ["callee:00c5c330:8"]]
- 00bd7c7c bytes 09110294
+ 00bd7f00 bytes 0c110294
- 00bd7c78 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bd7c78 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd7c78 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd7c78 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd7efc ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bd7efc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd7efc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd7efc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd7c78 bytes 00681891
+ 00bd7efc bytes 003c1691
- 00bd7c84 ["COPY", "tmp:0:8", ["const:c30:8"]]
- 00bd7c84 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd7c84 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd7c84 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd7f08 ["COPY", "tmp:0:8", ["const:eb0:8"]]
+ 00bd7f08 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd7f08 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd7f08 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd7c84 bytes 08c13091
+ 00bd7f08 bytes 08c13a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2fc9b9162f38e20734ffd6de6adebd07"></a>

### [`00bd7c98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7c98.md) → [`00bd7f1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7f1c.md) _ZN8firebase4auth26phone_auth_options_builder19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9al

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
      "definition_site": "00bd7f48",
      "incomplete_value": true,
      "site": "00bd7f48",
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
            "const:eb8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd7cc4",
      "incomplete_value": true,
      "site": "00bd7cc4",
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
            "const:c38:8"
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
      "definition_site": "00bd7f30",
      "incomplete_value": true,
      "site": "00bd7f30",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd7cac",
      "incomplete_value": true,
      "site": "00bd7cac",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00bd7cac"
      ],
      [
        "FALL_THROUGH",
        "00bd7f30"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd7f30",
      "incomplete_value": true,
      "site": "00bd7f48",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd7cac",
      "incomplete_value": true,
      "site": "00bd7cc4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bd7f2c",
      "READ",
      [
        "storage",
        "01127c38",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7f48",
      "WRITE",
      [
        "storage",
        "01127c38",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd7f2c",
      "READ",
      [
        "storage",
        "01127eb8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7f48",
      "WRITE",
      [
        "storage",
        "01127eb8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd7cc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7c98.md#insn-00bd7cc4) · [`00bd7ca8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7c98.md#insn-00bd7ca8) · [`00bd7cbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7c98.md#insn-00bd7cbc)
- 新版 [`00bd7f48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7f1c.md#insn-00bd7f48) · [`00bd7f2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7f1c.md#insn-00bd7f2c) · [`00bd7f40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7f1c.md#insn-00bd7f40)

~~~diff
- 00bd7cc4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c38:8"]]
- 00bd7cc4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd7f48 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:eb8:8"]]
+ 00bd7f48 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd7cc4 bytes 601e06f9
+ 00bd7f48 bytes 605e07f9
- 00bd7ca8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c38:8"]]
- 00bd7ca8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd7f2c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:eb8:8"]]
+ 00bd7f2c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd7ca8 bytes 681e46f9
+ 00bd7f2c bytes 685e47f9
- 00bd7cbc ["INT_ADD", "register:40f0:8", ["const:bd7cbc:8", "const:4:8"]]
- 00bd7cbc ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd7f40 ["INT_ADD", "register:40f0:8", ["const:bd7f40:8", "const:4:8"]]
+ 00bd7f40 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd7cbc bytes bd100294
+ 00bd7f40 bytes c0100294
~~~


<a id="compare-0128fc5f1fed532bb3b3750698110647"></a>

### [`00bd7cd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7cd8.md) → [`00bd7f5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7f5c.md) _ZN8firebase4auth26phone_auth_options_builder19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9al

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
      "definition_site": "00bd7f88",
      "incomplete_value": true,
      "site": "00bd7f88",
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
            "const:eb8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd7d04",
      "incomplete_value": true,
      "site": "00bd7d04",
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
            "const:c38:8"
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
      "definition_site": "00bd7f70",
      "incomplete_value": true,
      "site": "00bd7f70",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd7cec",
      "incomplete_value": true,
      "site": "00bd7cec",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00bd7cec"
      ],
      [
        "FALL_THROUGH",
        "00bd7f70"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd7f70",
      "incomplete_value": true,
      "site": "00bd7f88",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd7cec",
      "incomplete_value": true,
      "site": "00bd7d04",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bd7f6c",
      "READ",
      [
        "storage",
        "01127c38",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7f88",
      "WRITE",
      [
        "storage",
        "01127c38",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd7f6c",
      "READ",
      [
        "storage",
        "01127eb8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7f88",
      "WRITE",
      [
        "storage",
        "01127eb8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd7d04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7cd8.md#insn-00bd7d04) · [`00bd7ce8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7cd8.md#insn-00bd7ce8) · [`00bd7cfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7cd8.md#insn-00bd7cfc)
- 新版 [`00bd7f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7f5c.md#insn-00bd7f88) · [`00bd7f6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7f5c.md#insn-00bd7f6c) · [`00bd7f80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7f5c.md#insn-00bd7f80)

~~~diff
- 00bd7d04 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c38:8"]]
- 00bd7d04 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd7f88 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:eb8:8"]]
+ 00bd7f88 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd7d04 bytes 601e06f9
+ 00bd7f88 bytes 605e07f9
- 00bd7ce8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c38:8"]]
- 00bd7ce8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd7f6c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:eb8:8"]]
+ 00bd7f6c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd7ce8 bytes 681e46f9
+ 00bd7f6c bytes 685e47f9
- 00bd7cfc ["INT_ADD", "register:40f0:8", ["const:bd7cfc:8", "const:4:8"]]
- 00bd7cfc ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd7f80 ["INT_ADD", "register:40f0:8", ["const:bd7f80:8", "const:4:8"]]
+ 00bd7f80 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd7cfc bytes ad100294
+ 00bd7f80 bytes b0100294
~~~


<a id="compare-1745c820467f1ee74aca248f329133b1"></a>

### [`00bd7d18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7d18.md) → [`00bd7f9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7f9c.md) _ZN8firebase4auth26phone_auth_options_builder10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bd7fcc",
      "incomplete_value": true,
      "site": "00bd7fcc",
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
            "const:eb8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd7d48",
      "incomplete_value": true,
      "site": "00bd7d48",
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
            "const:c38:8"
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
      "definition_site": "00bd7fb0",
      "incomplete_value": true,
      "site": "00bd7fb0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd7d2c",
      "incomplete_value": true,
      "site": "00bd7d2c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00bd7d2c"
      ],
      [
        "FALL_THROUGH",
        "00bd7fb0"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd7fb0",
      "incomplete_value": true,
      "site": "00bd7fcc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd7d2c",
      "incomplete_value": true,
      "site": "00bd7d48",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bd7fac",
      "READ",
      [
        "storage",
        "01127c38",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7fcc",
      "WRITE",
      [
        "storage",
        "01127c38",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd7fac",
      "READ",
      [
        "storage",
        "01127eb8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd7fcc",
      "WRITE",
      [
        "storage",
        "01127eb8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd7d48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7d18.md#insn-00bd7d48) · [`00bd7d28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7d18.md#insn-00bd7d28) · [`00bd7d40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7d18.md#insn-00bd7d40)
- 新版 [`00bd7fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7f9c.md#insn-00bd7fcc) · [`00bd7fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7f9c.md#insn-00bd7fac) · [`00bd7fc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7f9c.md#insn-00bd7fc4)

~~~diff
- 00bd7d48 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c38:8"]]
- 00bd7d48 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd7fcc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:eb8:8"]]
+ 00bd7fcc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd7d48 bytes 601e06f9
+ 00bd7fcc bytes 605e07f9
- 00bd7d28 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c38:8"]]
- 00bd7d28 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd7fac ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:eb8:8"]]
+ 00bd7fac ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd7d28 bytes 681e46f9
+ 00bd7fac bytes 685e47f9
- 00bd7d40 ["INT_ADD", "register:40f0:8", ["const:bd7d40:8", "const:4:8"]]
- 00bd7d40 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd7fc4 ["INT_ADD", "register:40f0:8", ["const:bd7fc4:8", "const:4:8"]]
+ 00bd7fc4 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd7d40 bytes 9c100294
+ 00bd7fc4 bytes 9f100294
~~~


<a id="compare-78687326b61215d1b36350e01ec528fa"></a>

### [`00bd7d5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7d5c.md) → [`00bd7fe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7fe0.md) _ZN8firebase4auth26phone_auth_options_builder10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd8010",
      "incomplete_value": true,
      "site": "00bd8010",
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
            "const:eb8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd7d8c",
      "incomplete_value": true,
      "site": "00bd7d8c",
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
            "const:c38:8"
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
      "definition_site": "00bd7ff4",
      "incomplete_value": true,
      "site": "00bd7ff4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd7d70",
      "incomplete_value": true,
      "site": "00bd7d70",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00bd7d70"
      ],
      [
        "FALL_THROUGH",
        "00bd7ff4"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd7ff4",
      "incomplete_value": true,
      "site": "00bd8010",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd7d70",
      "incomplete_value": true,
      "site": "00bd7d8c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bd7ff0",
      "READ",
      [
        "storage",
        "01127c38",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8010",
      "WRITE",
      [
        "storage",
        "01127c38",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd7ff0",
      "READ",
      [
        "storage",
        "01127eb8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8010",
      "WRITE",
      [
        "storage",
        "01127eb8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd7d8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7d5c.md#insn-00bd7d8c) · [`00bd7d6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7d5c.md#insn-00bd7d6c) · [`00bd7d84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7d5c.md#insn-00bd7d84)
- 新版 [`00bd8010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7fe0.md#insn-00bd8010) · [`00bd7ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7fe0.md#insn-00bd7ff0) · [`00bd8008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd7/00bd7fe0.md#insn-00bd8008)

~~~diff
- 00bd7d8c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c38:8"]]
- 00bd7d8c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd8010 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:eb8:8"]]
+ 00bd8010 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd7d8c bytes 601e06f9
+ 00bd8010 bytes 605e07f9
- 00bd7d6c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c38:8"]]
- 00bd7d6c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd7ff0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:eb8:8"]]
+ 00bd7ff0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd7d6c bytes 681e46f9
+ 00bd7ff0 bytes 685e47f9
- 00bd7d84 ["INT_ADD", "register:40f0:8", ["const:bd7d84:8", "const:4:8"]]
- 00bd7d84 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd8008 ["INT_ADD", "register:40f0:8", ["const:bd8008:8", "const:4:8"]]
+ 00bd8008 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd7d84 bytes 8b100294
+ 00bd8008 bytes 8e100294
~~~


<a id="compare-7a298a2f0ee45e9ab78604f11ac8b447"></a>

### [`00bd7dac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7dac.md) → [`00bd8030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8030.md) _ZN8firebase4auth26phone_auth_options_builder15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bd8088",
      "incomplete_value": true,
      "site": "00bd8088",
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
            "const:ec0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd7e04",
      "incomplete_value": true,
      "site": "00bd7e04",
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
            "const:c40:8"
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
      "definition_site": "00bd8064",
      "incomplete_value": true,
      "site": "00bd8070",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00bd7de0",
      "incomplete_value": true,
      "site": "00bd7dec",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "00bd8044",
      "READ",
      [
        "storage",
        "01127c40",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd8064",
      "READ",
      [
        "storage",
        "01127c38",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8088",
      "WRITE",
      [
        "storage",
        "01127c40",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd8044",
      "READ",
      [
        "storage",
        "01127ec0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd8064",
      "READ",
      [
        "storage",
        "01127eb8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8088",
      "WRITE",
      [
        "storage",
        "01127ec0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd7dec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7dac.md#insn-00bd7dec) · [`00bd7e04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7dac.md#insn-00bd7e04) · [`00bd7dc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7dac.md#insn-00bd7dc0)
- 新版 [`00bd8070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8030.md#insn-00bd8070) · [`00bd8088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8030.md#insn-00bd8088) · [`00bd8044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8030.md#insn-00bd8044)

~~~diff
- 00bd7dec ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd7dec ["INT_ADD", "register:40f0:8", ["const:bd7dec:8", "const:4:8"]]
- 00bd7dec ["CALLIND", null, ["register:0:8"]]
+ 00bd8070 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd8070 ["INT_ADD", "register:40f0:8", ["const:bd8070:8", "const:4:8"]]
+ 00bd8070 ["CALLIND", null, ["register:0:8"]]
- 00bd7dec bytes 00013fd6
+ 00bd8070 bytes 00013fd6
- 00bd7e04 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bd7e04 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:c40:8"]]
- 00bd7e04 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bd8088 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bd8088 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:ec0:8"]]
+ 00bd8088 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bd7e04 bytes a0023139
+ 00bd8088 bytes a0023b39
- 00bd7dc0 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:c40:8"]]
- 00bd7dc0 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00bd7dc0 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00bd8044 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:ec0:8"]]
+ 00bd8044 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00bd8044 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00bd7dc0 bytes a8027139
+ 00bd8044 bytes a8027b39
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ab195d9f34aafa6edb586c1c14bffc27"></a>

### [`00bd7e18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7e18.md) → [`00bd809c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd809c.md) _ZN8firebase4auth26phone_auth_options_builder12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00bd80d8",
      "incomplete_value": true,
      "site": "00bd80d8",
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
            "const:ec0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd7e54",
      "incomplete_value": true,
      "site": "00bd7e54",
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
            "const:c40:8"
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
      "definition_site": "00bd80f8",
      "incomplete_value": true,
      "site": "00bd80f8",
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
            "const:eb8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd7e74",
      "incomplete_value": true,
      "site": "00bd7e74",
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
            "const:c38:8"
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
      "definition_site": "00bd80b4",
      "incomplete_value": true,
      "site": "00bd80b4",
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
      "definition_site": "00bd7e30",
      "incomplete_value": true,
      "site": "00bd7e30",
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
      "00bd80b0",
      "READ",
      [
        "storage",
        "01127c38",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd80bc",
      "READ",
      [
        "storage",
        "01127c40",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd80d8",
      "WRITE",
      [
        "storage",
        "01127c40",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd80b0",
      "READ",
      [
        "storage",
        "01127eb8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd80bc",
      "READ",
      [
        "storage",
        "01127ec0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd80d8",
      "WRITE",
      [
        "storage",
        "01127ec0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd7e54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7e18.md#insn-00bd7e54) · [`00bd7e70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7e18.md#insn-00bd7e70) · [`00bd7e74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7e18.md#insn-00bd7e74)
- 新版 [`00bd80d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd809c.md#insn-00bd80d8) · [`00bd80f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd809c.md#insn-00bd80f4) · [`00bd80f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd809c.md#insn-00bd80f8)

~~~diff
- 00bd7e54 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd7e54 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd7e54 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:c40:8"]]
- 00bd7e54 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bd80d8 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bd80d8 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bd80d8 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:ec0:8"]]
+ 00bd80d8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd7e54 bytes bf023139
+ 00bd80d8 bytes bf023b39
- 00bd7e70 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd7e70 ["INT_ADD", "register:40f0:8", ["const:bd7e70:8", "const:4:8"]]
- 00bd7e70 ["CALLIND", null, ["register:0:8"]]
+ 00bd80f4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd80f4 ["INT_ADD", "register:40f0:8", ["const:bd80f4:8", "const:4:8"]]
+ 00bd80f4 ["CALLIND", null, ["register:0:8"]]
- 00bd7e70 bytes 00013fd6
+ 00bd80f4 bytes 00013fd6
- 00bd7e74 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c38:8"]]
- 00bd7e74 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bd7e74 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bd80f8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:eb8:8"]]
+ 00bd80f8 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bd80f8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bd7e74 bytes 9f1e06f9
+ 00bd80f8 bytes 9f5e07f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1e0995ef1372260d7fe52a92b4c09024"></a>

### [`00bd7e88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7e88.md) → [`00bd810c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd810c.md) _ZN8firebase4auth26phone_auth_options_builder14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd814c",
      "incomplete_value": true,
      "site": "00bd814c",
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
            "const:eb8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd7ec8",
      "incomplete_value": true,
      "site": "00bd7ec8",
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
            "const:c38:8"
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
      "definition_site": "00bd8128",
      "incomplete_value": true,
      "site": "00bd8128",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd7ea4",
      "incomplete_value": true,
      "site": "00bd7ea4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00bd7ea4"
      ],
      [
        "FALL_THROUGH",
        "00bd8128"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd8128",
      "incomplete_value": true,
      "site": "00bd814c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd7ea4",
      "incomplete_value": true,
      "site": "00bd7ec8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bd8120",
      "READ",
      [
        "storage",
        "01127c38",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd814c",
      "WRITE",
      [
        "storage",
        "01127c38",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8160",
      "PARAM",
      [
        "storage",
        "00c93330",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00bd8120",
      "READ",
      [
        "storage",
        "01127eb8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd814c",
      "WRITE",
      [
        "storage",
        "01127eb8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8160",
      "PARAM",
      [
        "storage",
        "00c935c0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd7ec8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7e88.md#insn-00bd7ec8) · [`00bd7e9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7e88.md#insn-00bd7e9c) · [`00bd7ec0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7e88.md#insn-00bd7ec0)
- 新版 [`00bd814c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd810c.md#insn-00bd814c) · [`00bd8120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd810c.md#insn-00bd8120) · [`00bd8144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd810c.md#insn-00bd8144)

~~~diff
- 00bd7ec8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c38:8"]]
- 00bd7ec8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd814c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:eb8:8"]]
+ 00bd814c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd7ec8 bytes 801e06f9
+ 00bd814c bytes 805e07f9
- 00bd7e9c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c38:8"]]
- 00bd7e9c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd8120 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:eb8:8"]]
+ 00bd8120 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd7e9c bytes 811e46f9
+ 00bd8120 bytes 815e47f9
- 00bd7ec0 ["INT_ADD", "register:40f0:8", ["const:bd7ec0:8", "const:4:8"]]
- 00bd7ec0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd8144 ["INT_ADD", "register:40f0:8", ["const:bd8144:8", "const:4:8"]]
+ 00bd8144 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd7ec0 bytes 3c100294
+ 00bd8144 bytes 3f100294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dd91d340e7d6be15ed0364cba2205811"></a>

### [`00bd7ef8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7ef8.md) → [`00bd817c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd817c.md) _ZN8firebase4auth26phone_auth_options_builder11GetMethodIdENS1_6MethodE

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
      "definition_site": "00bd8198",
      "incomplete_value": false,
      "site": "00bd819c",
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
      "definition_site": "00bd7f14",
      "incomplete_value": false,
      "site": "00bd7f18",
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
      "definition_site": "00bd81a8",
      "incomplete_value": true,
      "site": "00bd81b4",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bd7f24",
      "incomplete_value": true,
      "site": "00bd7f30",
      "value": [
        "LOAD",
        "8",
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
      "00bd8198",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bd81a8",
      "DATA",
      [
        "storage",
        "01127c48",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd8198",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bd81a8",
      "DATA",
      [
        "storage",
        "01127ec8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd7f18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7ef8.md#insn-00bd7f18) · [`00bd7f14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7ef8.md#insn-00bd7f14) · [`00bd7f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7ef8.md#insn-00bd7f20)
- 新版 [`00bd819c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd817c.md#insn-00bd819c) · [`00bd8198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd817c.md#insn-00bd8198) · [`00bd81a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd817c.md#insn-00bd81a4)

~~~diff
- 00bd7f18 ["INT_ADD", "register:40f0:8", ["const:bd7f18:8", "const:4:8"]]
- 00bd7f18 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd819c ["INT_ADD", "register:40f0:8", ["const:bd819c:8", "const:4:8"]]
+ 00bd819c ["CALL", null, ["callee:00c5c330:8"]]
- 00bd7f18 bytes 62100294
+ 00bd819c bytes 65100294
- 00bd7f14 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bd7f14 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd7f14 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd7f14 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd8198 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bd8198 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd8198 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd8198 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd7f14 bytes 008c1191
+ 00bd8198 bytes 00600f91
- 00bd7f20 ["COPY", "tmp:0:8", ["const:c48:8"]]
- 00bd7f20 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd7f20 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd7f20 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd81a4 ["COPY", "tmp:0:8", ["const:ec8:8"]]
+ 00bd81a4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd81a4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd81a4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd7f20 bytes 08213191
+ 00bd81a4 bytes 08213b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e0c9aa8aeafb8f61af3ed525415619d8"></a>

### [`00bd7f34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7f34.md) → [`00bd81b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd81b8.md) _ZN8firebase4auth26phone_auth_options_builder13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd81f8",
      "incomplete_value": true,
      "site": "00bd81f8",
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
            "const:eb8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd7f74",
      "incomplete_value": true,
      "site": "00bd7f74",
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
            "const:c38:8"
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
      "definition_site": "00bd81d4",
      "incomplete_value": true,
      "site": "00bd81d4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd7f50",
      "incomplete_value": true,
      "site": "00bd7f50",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00bd7f50"
      ],
      [
        "FALL_THROUGH",
        "00bd81d4"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd81d4",
      "incomplete_value": true,
      "site": "00bd81f8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd7f50",
      "incomplete_value": true,
      "site": "00bd7f74",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bd81cc",
      "READ",
      [
        "storage",
        "01127c38",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd81f8",
      "WRITE",
      [
        "storage",
        "01127c38",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8210",
      "PARAM",
      [
        "storage",
        "01127c88",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd81cc",
      "READ",
      [
        "storage",
        "01127eb8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd81f8",
      "WRITE",
      [
        "storage",
        "01127eb8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8210",
      "PARAM",
      [
        "storage",
        "01127f08",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd7f74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7f34.md#insn-00bd7f74) · [`00bd7f48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7f34.md#insn-00bd7f48) · [`00bd7f6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7f34.md#insn-00bd7f6c)
- 新版 [`00bd81f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd81b8.md#insn-00bd81f8) · [`00bd81cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd81b8.md#insn-00bd81cc) · [`00bd81f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd81b8.md#insn-00bd81f0)

~~~diff
- 00bd7f74 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c38:8"]]
- 00bd7f74 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd81f8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:eb8:8"]]
+ 00bd81f8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd7f74 bytes 801e06f9
+ 00bd81f8 bytes 805e07f9
- 00bd7f48 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c38:8"]]
- 00bd7f48 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd81cc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:eb8:8"]]
+ 00bd81cc ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd7f48 bytes 811e46f9
+ 00bd81cc bytes 815e47f9
- 00bd7f6c ["INT_ADD", "register:40f0:8", ["const:bd7f6c:8", "const:4:8"]]
- 00bd7f6c ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd81f0 ["INT_ADD", "register:40f0:8", ["const:bd81f0:8", "const:4:8"]]
+ 00bd81f0 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd7f6c bytes 11100294
+ 00bd81f0 bytes 14100294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-26585694cdde917127964b33e50daf75"></a>

### [`00bd7fa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7fa4.md) → [`00bd8228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8228.md) _ZN8firebase4auth26phone_auth_options_builder10GetFieldIdENS1_5FieldE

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
      "definition_site": "00bd8244",
      "incomplete_value": false,
      "site": "00bd8248",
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
      "definition_site": "00bd7fc0",
      "incomplete_value": false,
      "site": "00bd7fc4",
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
      "definition_site": "00bd8254",
      "incomplete_value": true,
      "site": "00bd8260",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bd7fd0",
      "incomplete_value": true,
      "site": "00bd7fdc",
      "value": [
        "LOAD",
        "8",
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
      "00bd8244",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bd8254",
      "DATA",
      [
        "storage",
        "01127c88",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd8244",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bd8254",
      "DATA",
      [
        "storage",
        "01127f08",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd7fc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7fa4.md#insn-00bd7fc4) · [`00bd7fc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7fa4.md#insn-00bd7fc0) · [`00bd7fcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7fa4.md#insn-00bd7fcc)
- 新版 [`00bd8248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8228.md#insn-00bd8248) · [`00bd8244`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8228.md#insn-00bd8244) · [`00bd8250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8228.md#insn-00bd8250)

~~~diff
- 00bd7fc4 ["INT_ADD", "register:40f0:8", ["const:bd7fc4:8", "const:4:8"]]
- 00bd7fc4 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd8248 ["INT_ADD", "register:40f0:8", ["const:bd8248:8", "const:4:8"]]
+ 00bd8248 ["CALL", null, ["callee:00c5c330:8"]]
- 00bd7fc4 bytes 37100294
+ 00bd8248 bytes 3a100294
- 00bd7fc0 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bd7fc0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd7fc0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd7fc0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd8244 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bd8244 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd8244 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd8244 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd7fc0 bytes 00681891
+ 00bd8244 bytes 003c1691
- 00bd7fcc ["COPY", "tmp:0:8", ["const:c88:8"]]
- 00bd7fcc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd7fcc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd7fcc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd8250 ["COPY", "tmp:0:8", ["const:f08:8"]]
+ 00bd8250 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd8250 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd8250 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd7fcc bytes 08213291
+ 00bd8250 bytes 08213c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b87ea12418cb716c26a01e6f9dc9bcb3"></a>

### [`00bd7fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7fe0.md) → [`00bd8264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8264.md) _ZN8firebase4auth17phoneauthprovider19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS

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
      "definition_site": "00bd8290",
      "incomplete_value": true,
      "site": "00bd8290",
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
            "const:f10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd800c",
      "incomplete_value": true,
      "site": "00bd800c",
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
            "const:c90:8"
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
      "definition_site": "00bd8278",
      "incomplete_value": true,
      "site": "00bd8278",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd7ff4",
      "incomplete_value": true,
      "site": "00bd7ff4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00bd7ff4"
      ],
      [
        "FALL_THROUGH",
        "00bd8278"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd8278",
      "incomplete_value": true,
      "site": "00bd8290",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd7ff4",
      "incomplete_value": true,
      "site": "00bd800c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bd8274",
      "READ",
      [
        "storage",
        "01127c90",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8290",
      "WRITE",
      [
        "storage",
        "01127c90",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd8274",
      "READ",
      [
        "storage",
        "01127f10",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8290",
      "WRITE",
      [
        "storage",
        "01127f10",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd800c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7fe0.md#insn-00bd800c) · [`00bd7ff0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7fe0.md#insn-00bd7ff0) · [`00bd8004`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd7/00bd7fe0.md#insn-00bd8004)
- 新版 [`00bd8290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8264.md#insn-00bd8290) · [`00bd8274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8264.md#insn-00bd8274) · [`00bd8288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8264.md#insn-00bd8288)

~~~diff
- 00bd800c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c90:8"]]
- 00bd800c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd8290 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f10:8"]]
+ 00bd8290 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd800c bytes 604a06f9
+ 00bd8290 bytes 608a07f9
- 00bd7ff0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c90:8"]]
- 00bd7ff0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd8274 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f10:8"]]
+ 00bd8274 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd7ff0 bytes 684a46f9
+ 00bd8274 bytes 688a47f9
- 00bd8004 ["INT_ADD", "register:40f0:8", ["const:bd8004:8", "const:4:8"]]
- 00bd8004 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd8288 ["INT_ADD", "register:40f0:8", ["const:bd8288:8", "const:4:8"]]
+ 00bd8288 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd8004 bytes eb0f0294
+ 00bd8288 bytes ee0f0294
~~~


<a id="compare-2471cc5ca73b043024c996ca14620d0e"></a>

### [`00bd8020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8020.md) → [`00bd82a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd82a4.md) _ZN8firebase4auth17phoneauthprovider19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS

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
      "definition_site": "00bd82d0",
      "incomplete_value": true,
      "site": "00bd82d0",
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
            "const:f10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd804c",
      "incomplete_value": true,
      "site": "00bd804c",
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
            "const:c90:8"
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
      "definition_site": "00bd82b8",
      "incomplete_value": true,
      "site": "00bd82b8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd8034",
      "incomplete_value": true,
      "site": "00bd8034",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00bd8034"
      ],
      [
        "FALL_THROUGH",
        "00bd82b8"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd82b8",
      "incomplete_value": true,
      "site": "00bd82d0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd8034",
      "incomplete_value": true,
      "site": "00bd804c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bd82b4",
      "READ",
      [
        "storage",
        "01127c90",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd82d0",
      "WRITE",
      [
        "storage",
        "01127c90",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd82b4",
      "READ",
      [
        "storage",
        "01127f10",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd82d0",
      "WRITE",
      [
        "storage",
        "01127f10",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd804c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8020.md#insn-00bd804c) · [`00bd8030`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8020.md#insn-00bd8030) · [`00bd8044`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8020.md#insn-00bd8044)
- 新版 [`00bd82d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd82a4.md#insn-00bd82d0) · [`00bd82b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd82a4.md#insn-00bd82b4) · [`00bd82c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd82a4.md#insn-00bd82c8)

~~~diff
- 00bd804c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c90:8"]]
- 00bd804c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd82d0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f10:8"]]
+ 00bd82d0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd804c bytes 604a06f9
+ 00bd82d0 bytes 608a07f9
- 00bd8030 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c90:8"]]
- 00bd8030 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd82b4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f10:8"]]
+ 00bd82b4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd8030 bytes 684a46f9
+ 00bd82b4 bytes 688a47f9
- 00bd8044 ["INT_ADD", "register:40f0:8", ["const:bd8044:8", "const:4:8"]]
- 00bd8044 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd82c8 ["INT_ADD", "register:40f0:8", ["const:bd82c8:8", "const:4:8"]]
+ 00bd82c8 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd8044 bytes db0f0294
+ 00bd82c8 bytes de0f0294
~~~


<a id="compare-1a355b4610e5f8fde18dd5f820c278bd"></a>

### [`00bd8060`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8060.md) → [`00bd82e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd82e4.md) _ZN8firebase4auth17phoneauthprovider10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bd8314",
      "incomplete_value": true,
      "site": "00bd8314",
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
            "const:f10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8090",
      "incomplete_value": true,
      "site": "00bd8090",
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
            "const:c90:8"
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
      "definition_site": "00bd82f8",
      "incomplete_value": true,
      "site": "00bd82f8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd8074",
      "incomplete_value": true,
      "site": "00bd8074",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00bd8074"
      ],
      [
        "FALL_THROUGH",
        "00bd82f8"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd82f8",
      "incomplete_value": true,
      "site": "00bd8314",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd8074",
      "incomplete_value": true,
      "site": "00bd8090",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bd82f4",
      "READ",
      [
        "storage",
        "01127c90",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8314",
      "WRITE",
      [
        "storage",
        "01127c90",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd82f4",
      "READ",
      [
        "storage",
        "01127f10",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8314",
      "WRITE",
      [
        "storage",
        "01127f10",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd8090`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8060.md#insn-00bd8090) · [`00bd8070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8060.md#insn-00bd8070) · [`00bd8088`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8060.md#insn-00bd8088)
- 新版 [`00bd8314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd82e4.md#insn-00bd8314) · [`00bd82f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd82e4.md#insn-00bd82f4) · [`00bd830c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd82e4.md#insn-00bd830c)

~~~diff
- 00bd8090 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c90:8"]]
- 00bd8090 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd8314 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f10:8"]]
+ 00bd8314 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd8090 bytes 604a06f9
+ 00bd8314 bytes 608a07f9
- 00bd8070 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c90:8"]]
- 00bd8070 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd82f4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f10:8"]]
+ 00bd82f4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd8070 bytes 684a46f9
+ 00bd82f4 bytes 688a47f9
- 00bd8088 ["INT_ADD", "register:40f0:8", ["const:bd8088:8", "const:4:8"]]
- 00bd8088 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd830c ["INT_ADD", "register:40f0:8", ["const:bd830c:8", "const:4:8"]]
+ 00bd830c ["CALL", null, ["callee:00c5c240:8"]]
- 00bd8088 bytes ca0f0294
+ 00bd830c bytes cd0f0294
~~~


<a id="compare-7005e299dfe9674b06ee14ea8c101048"></a>

### [`00bd80a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd80a4.md) → [`00bd8328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8328.md) _ZN8firebase4auth17phoneauthprovider10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd8358",
      "incomplete_value": true,
      "site": "00bd8358",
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
            "const:f10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd80d4",
      "incomplete_value": true,
      "site": "00bd80d4",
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
            "const:c90:8"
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
      "definition_site": "00bd833c",
      "incomplete_value": true,
      "site": "00bd833c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd80b8",
      "incomplete_value": true,
      "site": "00bd80b8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00bd80b8"
      ],
      [
        "FALL_THROUGH",
        "00bd833c"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd833c",
      "incomplete_value": true,
      "site": "00bd8358",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd80b8",
      "incomplete_value": true,
      "site": "00bd80d4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bd8338",
      "READ",
      [
        "storage",
        "01127c90",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8358",
      "WRITE",
      [
        "storage",
        "01127c90",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd8338",
      "READ",
      [
        "storage",
        "01127f10",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8358",
      "WRITE",
      [
        "storage",
        "01127f10",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd80d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd80a4.md#insn-00bd80d4) · [`00bd80b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd80a4.md#insn-00bd80b4) · [`00bd80cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd80a4.md#insn-00bd80cc)
- 新版 [`00bd8358`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8328.md#insn-00bd8358) · [`00bd8338`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8328.md#insn-00bd8338) · [`00bd8350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8328.md#insn-00bd8350)

~~~diff
- 00bd80d4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c90:8"]]
- 00bd80d4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd8358 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f10:8"]]
+ 00bd8358 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd80d4 bytes 604a06f9
+ 00bd8358 bytes 608a07f9
- 00bd80b4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c90:8"]]
- 00bd80b4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd8338 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f10:8"]]
+ 00bd8338 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd80b4 bytes 684a46f9
+ 00bd8338 bytes 688a47f9
- 00bd80cc ["INT_ADD", "register:40f0:8", ["const:bd80cc:8", "const:4:8"]]
- 00bd80cc ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd8350 ["INT_ADD", "register:40f0:8", ["const:bd8350:8", "const:4:8"]]
+ 00bd8350 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd80cc bytes b90f0294
+ 00bd8350 bytes bc0f0294
~~~


<a id="compare-034396361a51fea84174b49624a85686"></a>

### [`00bd80f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd80f4.md) → [`00bd8378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8378.md) _ZN8firebase4auth17phoneauthprovider15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bd83d0",
      "incomplete_value": true,
      "site": "00bd83d0",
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
            "const:f18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd814c",
      "incomplete_value": true,
      "site": "00bd814c",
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
            "const:c98:8"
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
      "definition_site": "00bd83ac",
      "incomplete_value": true,
      "site": "00bd83b8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00bd8128",
      "incomplete_value": true,
      "site": "00bd8134",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "00bd838c",
      "READ",
      [
        "storage",
        "01127c98",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd83ac",
      "READ",
      [
        "storage",
        "01127c90",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd83d0",
      "WRITE",
      [
        "storage",
        "01127c98",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd838c",
      "READ",
      [
        "storage",
        "01127f18",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd83ac",
      "READ",
      [
        "storage",
        "01127f10",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd83d0",
      "WRITE",
      [
        "storage",
        "01127f18",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd8134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd80f4.md#insn-00bd8134) · [`00bd814c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd80f4.md#insn-00bd814c) · [`00bd8108`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd80f4.md#insn-00bd8108)
- 新版 [`00bd83b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8378.md#insn-00bd83b8) · [`00bd83d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8378.md#insn-00bd83d0) · [`00bd838c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8378.md#insn-00bd838c)

~~~diff
- 00bd8134 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd8134 ["INT_ADD", "register:40f0:8", ["const:bd8134:8", "const:4:8"]]
- 00bd8134 ["CALLIND", null, ["register:0:8"]]
+ 00bd83b8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd83b8 ["INT_ADD", "register:40f0:8", ["const:bd83b8:8", "const:4:8"]]
+ 00bd83b8 ["CALLIND", null, ["register:0:8"]]
- 00bd8134 bytes 00013fd6
+ 00bd83b8 bytes 00013fd6
- 00bd814c ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bd814c ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:c98:8"]]
- 00bd814c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bd83d0 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bd83d0 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:f18:8"]]
+ 00bd83d0 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bd814c bytes a0623239
+ 00bd83d0 bytes a0623c39
- 00bd8108 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:c98:8"]]
- 00bd8108 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00bd8108 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00bd838c ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:f18:8"]]
+ 00bd838c ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00bd838c ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00bd8108 bytes a8627239
+ 00bd838c bytes a8627c39
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f69abda5ddefe7213283d501169b1a2e"></a>

### [`00bd8160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8160.md) → [`00bd83e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd83e4.md) _ZN8firebase4auth17phoneauthprovider12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00bd8420",
      "incomplete_value": true,
      "site": "00bd8420",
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
            "const:f18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd819c",
      "incomplete_value": true,
      "site": "00bd819c",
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
            "const:c98:8"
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
      "definition_site": "00bd8440",
      "incomplete_value": true,
      "site": "00bd8440",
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
            "const:f10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd81bc",
      "incomplete_value": true,
      "site": "00bd81bc",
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
            "const:c90:8"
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
      "definition_site": "00bd83fc",
      "incomplete_value": true,
      "site": "00bd83fc",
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
      "definition_site": "00bd8178",
      "incomplete_value": true,
      "site": "00bd8178",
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
      "00bd83f8",
      "READ",
      [
        "storage",
        "01127c90",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8404",
      "READ",
      [
        "storage",
        "01127c98",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd8420",
      "WRITE",
      [
        "storage",
        "01127c98",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd83f8",
      "READ",
      [
        "storage",
        "01127f10",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8404",
      "READ",
      [
        "storage",
        "01127f18",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd8420",
      "WRITE",
      [
        "storage",
        "01127f18",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd819c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8160.md#insn-00bd819c) · [`00bd81b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8160.md#insn-00bd81b8) · [`00bd81bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8160.md#insn-00bd81bc)
- 新版 [`00bd8420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd83e4.md#insn-00bd8420) · [`00bd843c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd83e4.md#insn-00bd843c) · [`00bd8440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd83e4.md#insn-00bd8440)

~~~diff
- 00bd819c ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd819c ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd819c ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:c98:8"]]
- 00bd819c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bd8420 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bd8420 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bd8420 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:f18:8"]]
+ 00bd8420 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd819c bytes bf623239
+ 00bd8420 bytes bf623c39
- 00bd81b8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd81b8 ["INT_ADD", "register:40f0:8", ["const:bd81b8:8", "const:4:8"]]
- 00bd81b8 ["CALLIND", null, ["register:0:8"]]
+ 00bd843c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd843c ["INT_ADD", "register:40f0:8", ["const:bd843c:8", "const:4:8"]]
+ 00bd843c ["CALLIND", null, ["register:0:8"]]
- 00bd81b8 bytes 00013fd6
+ 00bd843c bytes 00013fd6
- 00bd81bc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c90:8"]]
- 00bd81bc ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bd81bc ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bd8440 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f10:8"]]
+ 00bd8440 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bd8440 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bd81bc bytes 9f4a06f9
+ 00bd8440 bytes 9f8a07f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8a17f2480c642280567a63f2e2d4a5bf"></a>

### [`00bd81d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd81d0.md) → [`00bd8454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8454.md) _ZN8firebase4auth17phoneauthprovider14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd8494",
      "incomplete_value": true,
      "site": "00bd8494",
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
            "const:f10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8210",
      "incomplete_value": true,
      "site": "00bd8210",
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
            "const:c90:8"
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
      "definition_site": "00bd8470",
      "incomplete_value": true,
      "site": "00bd8470",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd81ec",
      "incomplete_value": true,
      "site": "00bd81ec",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00bd81ec"
      ],
      [
        "FALL_THROUGH",
        "00bd8470"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd8470",
      "incomplete_value": true,
      "site": "00bd8494",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd81ec",
      "incomplete_value": true,
      "site": "00bd8210",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bd8468",
      "READ",
      [
        "storage",
        "01127c90",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8494",
      "WRITE",
      [
        "storage",
        "01127c90",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd84a8",
      "PARAM",
      [
        "storage",
        "00c933f0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00bd8468",
      "READ",
      [
        "storage",
        "01127f10",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8494",
      "WRITE",
      [
        "storage",
        "01127f10",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd84a8",
      "PARAM",
      [
        "storage",
        "00c93680",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd8210`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd81d0.md#insn-00bd8210) · [`00bd81e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd81d0.md#insn-00bd81e4) · [`00bd8208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd81d0.md#insn-00bd8208)
- 新版 [`00bd8494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8454.md#insn-00bd8494) · [`00bd8468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8454.md#insn-00bd8468) · [`00bd848c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8454.md#insn-00bd848c)

~~~diff
- 00bd8210 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c90:8"]]
- 00bd8210 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd8494 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f10:8"]]
+ 00bd8494 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd8210 bytes 804a06f9
+ 00bd8494 bytes 808a07f9
- 00bd81e4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c90:8"]]
- 00bd81e4 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd8468 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f10:8"]]
+ 00bd8468 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd81e4 bytes 814a46f9
+ 00bd8468 bytes 818a47f9
- 00bd8208 ["INT_ADD", "register:40f0:8", ["const:bd8208:8", "const:4:8"]]
- 00bd8208 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd848c ["INT_ADD", "register:40f0:8", ["const:bd848c:8", "const:4:8"]]
+ 00bd848c ["CALL", null, ["callee:00c5c240:8"]]
- 00bd8208 bytes 6a0f0294
+ 00bd848c bytes 6d0f0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0aea976fe1e0c6321ea5d183d2c0e624"></a>

### [`00bd8240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8240.md) → [`00bd84c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd84c4.md) _ZN8firebase4auth17phoneauthprovider11GetMethodIdENS1_6MethodE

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
      "definition_site": "00bd84e0",
      "incomplete_value": false,
      "site": "00bd84e4",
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
      "definition_site": "00bd825c",
      "incomplete_value": false,
      "site": "00bd8260",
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
      "definition_site": "00bd84f0",
      "incomplete_value": true,
      "site": "00bd84fc",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bd826c",
      "incomplete_value": true,
      "site": "00bd8278",
      "value": [
        "LOAD",
        "8",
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
      "00bd84e0",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bd84f0",
      "DATA",
      [
        "storage",
        "01127ca0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd84e0",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bd84f0",
      "DATA",
      [
        "storage",
        "01127f20",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd8260`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8240.md#insn-00bd8260) · [`00bd825c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8240.md#insn-00bd825c) · [`00bd8268`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8240.md#insn-00bd8268)
- 新版 [`00bd84e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd84c4.md#insn-00bd84e4) · [`00bd84e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd84c4.md#insn-00bd84e0) · [`00bd84ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd84c4.md#insn-00bd84ec)

~~~diff
- 00bd8260 ["INT_ADD", "register:40f0:8", ["const:bd8260:8", "const:4:8"]]
- 00bd8260 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd84e4 ["INT_ADD", "register:40f0:8", ["const:bd84e4:8", "const:4:8"]]
+ 00bd84e4 ["CALL", null, ["callee:00c5c330:8"]]
- 00bd8260 bytes 900f0294
+ 00bd84e4 bytes 930f0294
- 00bd825c ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bd825c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd825c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd825c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd84e0 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bd84e0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd84e0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd84e0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd825c bytes 008c1191
+ 00bd84e0 bytes 00600f91
- 00bd8268 ["COPY", "tmp:0:8", ["const:ca0:8"]]
- 00bd8268 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd8268 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd8268 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd84ec ["COPY", "tmp:0:8", ["const:f20:8"]]
+ 00bd84ec ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd84ec ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd84ec ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd8268 bytes 08813291
+ 00bd84ec bytes 08813c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-55bce8789d1ae0f51d743e6c04d9848f"></a>

### [`00bd827c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd827c.md) → [`00bd8500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8500.md) _ZN8firebase4auth17phoneauthprovider13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd8540",
      "incomplete_value": true,
      "site": "00bd8540",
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
            "const:f10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd82bc",
      "incomplete_value": true,
      "site": "00bd82bc",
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
            "const:c90:8"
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
      "definition_site": "00bd851c",
      "incomplete_value": true,
      "site": "00bd851c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd8298",
      "incomplete_value": true,
      "site": "00bd8298",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00bd8298"
      ],
      [
        "FALL_THROUGH",
        "00bd851c"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd851c",
      "incomplete_value": true,
      "site": "00bd8540",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd8298",
      "incomplete_value": true,
      "site": "00bd82bc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bd8514",
      "READ",
      [
        "storage",
        "01127c90",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8540",
      "WRITE",
      [
        "storage",
        "01127c90",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8558",
      "PARAM",
      [
        "storage",
        "01127cb8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd8514",
      "READ",
      [
        "storage",
        "01127f10",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8540",
      "WRITE",
      [
        "storage",
        "01127f10",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8558",
      "PARAM",
      [
        "storage",
        "01127f38",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd82bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd827c.md#insn-00bd82bc) · [`00bd8290`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd827c.md#insn-00bd8290) · [`00bd82b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd827c.md#insn-00bd82b4)
- 新版 [`00bd8540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8500.md#insn-00bd8540) · [`00bd8514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8500.md#insn-00bd8514) · [`00bd8538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8500.md#insn-00bd8538)

~~~diff
- 00bd82bc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c90:8"]]
- 00bd82bc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd8540 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f10:8"]]
+ 00bd8540 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd82bc bytes 804a06f9
+ 00bd8540 bytes 808a07f9
- 00bd8290 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c90:8"]]
- 00bd8290 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd8514 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f10:8"]]
+ 00bd8514 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd8290 bytes 814a46f9
+ 00bd8514 bytes 818a47f9
- 00bd82b4 ["INT_ADD", "register:40f0:8", ["const:bd82b4:8", "const:4:8"]]
- 00bd82b4 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd8538 ["INT_ADD", "register:40f0:8", ["const:bd8538:8", "const:4:8"]]
+ 00bd8538 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd82b4 bytes 3f0f0294
+ 00bd8538 bytes 420f0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f3c08a6e5cbaa141e4d781ecf2692ec1"></a>

### [`00bd82ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd82ec.md) → [`00bd8570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8570.md) _ZN8firebase4auth17phoneauthprovider10GetFieldIdENS1_5FieldE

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
      "definition_site": "00bd858c",
      "incomplete_value": false,
      "site": "00bd8590",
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
      "definition_site": "00bd8308",
      "incomplete_value": false,
      "site": "00bd830c",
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
      "definition_site": "00bd859c",
      "incomplete_value": true,
      "site": "00bd85a8",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bd8318",
      "incomplete_value": true,
      "site": "00bd8324",
      "value": [
        "LOAD",
        "8",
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
      "00bd858c",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bd859c",
      "DATA",
      [
        "storage",
        "01127cb8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd858c",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bd859c",
      "DATA",
      [
        "storage",
        "01127f38",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd830c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd82ec.md#insn-00bd830c) · [`00bd8308`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd82ec.md#insn-00bd8308) · [`00bd8314`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd82ec.md#insn-00bd8314)
- 新版 [`00bd8590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8570.md#insn-00bd8590) · [`00bd858c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8570.md#insn-00bd858c) · [`00bd8598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8570.md#insn-00bd8598)

~~~diff
- 00bd830c ["INT_ADD", "register:40f0:8", ["const:bd830c:8", "const:4:8"]]
- 00bd830c ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd8590 ["INT_ADD", "register:40f0:8", ["const:bd8590:8", "const:4:8"]]
+ 00bd8590 ["CALL", null, ["callee:00c5c330:8"]]
- 00bd830c bytes 650f0294
+ 00bd8590 bytes 680f0294
- 00bd8308 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bd8308 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd8308 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd8308 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd858c ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bd858c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd858c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd858c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd8308 bytes 00681891
+ 00bd858c bytes 003c1691
- 00bd8314 ["COPY", "tmp:0:8", ["const:cb8:8"]]
- 00bd8314 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd8314 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd8314 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd8598 ["COPY", "tmp:0:8", ["const:f38:8"]]
+ 00bd8598 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd8598 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd8598 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd8314 bytes 08e13291
+ 00bd8598 bytes 08e13c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d300de4e8464f5d825e3184ad4155778"></a>

### [`00bd8328`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8328.md) → [`00bd85ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd85ac.md) _ZN8firebase4auth21oauthprovider_builder19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocat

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
      "definition_site": "00bd85d8",
      "incomplete_value": true,
      "site": "00bd85d8",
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
            "const:f40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8354",
      "incomplete_value": true,
      "site": "00bd8354",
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
            "const:cc0:8"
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
      "definition_site": "00bd85c0",
      "incomplete_value": true,
      "site": "00bd85c0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd833c",
      "incomplete_value": true,
      "site": "00bd833c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00bd833c"
      ],
      [
        "FALL_THROUGH",
        "00bd85c0"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd85c0",
      "incomplete_value": true,
      "site": "00bd85d8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd833c",
      "incomplete_value": true,
      "site": "00bd8354",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bd85bc",
      "READ",
      [
        "storage",
        "01127cc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd85d8",
      "WRITE",
      [
        "storage",
        "01127cc0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd85bc",
      "READ",
      [
        "storage",
        "01127f40",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd85d8",
      "WRITE",
      [
        "storage",
        "01127f40",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd8354`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8328.md#insn-00bd8354) · [`00bd8338`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8328.md#insn-00bd8338) · [`00bd834c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8328.md#insn-00bd834c)
- 新版 [`00bd85d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd85ac.md#insn-00bd85d8) · [`00bd85bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd85ac.md#insn-00bd85bc) · [`00bd85d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd85ac.md#insn-00bd85d0)

~~~diff
- 00bd8354 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:cc0:8"]]
- 00bd8354 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd85d8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f40:8"]]
+ 00bd85d8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd8354 bytes 606206f9
+ 00bd85d8 bytes 60a207f9
- 00bd8338 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:cc0:8"]]
- 00bd8338 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd85bc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f40:8"]]
+ 00bd85bc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd8338 bytes 686246f9
+ 00bd85bc bytes 68a247f9
- 00bd834c ["INT_ADD", "register:40f0:8", ["const:bd834c:8", "const:4:8"]]
- 00bd834c ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd85d0 ["INT_ADD", "register:40f0:8", ["const:bd85d0:8", "const:4:8"]]
+ 00bd85d0 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd834c bytes 190f0294
+ 00bd85d0 bytes 1c0f0294
~~~


<a id="compare-cc4c05a7c0a8901890cf08662546aa10"></a>

### [`00bd8368`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8368.md) → [`00bd85ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd85ec.md) _ZN8firebase4auth21oauthprovider_builder19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocat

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
      "definition_site": "00bd8618",
      "incomplete_value": true,
      "site": "00bd8618",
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
            "const:f40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8394",
      "incomplete_value": true,
      "site": "00bd8394",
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
            "const:cc0:8"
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
      "definition_site": "00bd8600",
      "incomplete_value": true,
      "site": "00bd8600",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd837c",
      "incomplete_value": true,
      "site": "00bd837c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00bd837c"
      ],
      [
        "FALL_THROUGH",
        "00bd8600"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd8600",
      "incomplete_value": true,
      "site": "00bd8618",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd837c",
      "incomplete_value": true,
      "site": "00bd8394",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bd85fc",
      "READ",
      [
        "storage",
        "01127cc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8618",
      "WRITE",
      [
        "storage",
        "01127cc0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd85fc",
      "READ",
      [
        "storage",
        "01127f40",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8618",
      "WRITE",
      [
        "storage",
        "01127f40",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd8394`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8368.md#insn-00bd8394) · [`00bd8378`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8368.md#insn-00bd8378) · [`00bd838c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8368.md#insn-00bd838c)
- 新版 [`00bd8618`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd85ec.md#insn-00bd8618) · [`00bd85fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd85ec.md#insn-00bd85fc) · [`00bd8610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd85ec.md#insn-00bd8610)

~~~diff
- 00bd8394 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:cc0:8"]]
- 00bd8394 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd8618 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f40:8"]]
+ 00bd8618 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd8394 bytes 606206f9
+ 00bd8618 bytes 60a207f9
- 00bd8378 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:cc0:8"]]
- 00bd8378 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd85fc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f40:8"]]
+ 00bd85fc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd8378 bytes 686246f9
+ 00bd85fc bytes 68a247f9
- 00bd838c ["INT_ADD", "register:40f0:8", ["const:bd838c:8", "const:4:8"]]
- 00bd838c ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd8610 ["INT_ADD", "register:40f0:8", ["const:bd8610:8", "const:4:8"]]
+ 00bd8610 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd838c bytes 090f0294
+ 00bd8610 bytes 0c0f0294
~~~


<a id="compare-9111de531a15c5b403fd34b8aaecae0c"></a>

### [`00bd83a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd83a8.md) → [`00bd862c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd862c.md) _ZN8firebase4auth21oauthprovider_builder10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bd865c",
      "incomplete_value": true,
      "site": "00bd865c",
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
            "const:f40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd83d8",
      "incomplete_value": true,
      "site": "00bd83d8",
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
            "const:cc0:8"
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
      "definition_site": "00bd8640",
      "incomplete_value": true,
      "site": "00bd8640",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd83bc",
      "incomplete_value": true,
      "site": "00bd83bc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00bd83bc"
      ],
      [
        "FALL_THROUGH",
        "00bd8640"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd8640",
      "incomplete_value": true,
      "site": "00bd865c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd83bc",
      "incomplete_value": true,
      "site": "00bd83d8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bd863c",
      "READ",
      [
        "storage",
        "01127cc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd865c",
      "WRITE",
      [
        "storage",
        "01127cc0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd863c",
      "READ",
      [
        "storage",
        "01127f40",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd865c",
      "WRITE",
      [
        "storage",
        "01127f40",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd83d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd83a8.md#insn-00bd83d8) · [`00bd83b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd83a8.md#insn-00bd83b8) · [`00bd83d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd83a8.md#insn-00bd83d0)
- 新版 [`00bd865c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd862c.md#insn-00bd865c) · [`00bd863c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd862c.md#insn-00bd863c) · [`00bd8654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd862c.md#insn-00bd8654)

~~~diff
- 00bd83d8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:cc0:8"]]
- 00bd83d8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd865c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f40:8"]]
+ 00bd865c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd83d8 bytes 606206f9
+ 00bd865c bytes 60a207f9
- 00bd83b8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:cc0:8"]]
- 00bd83b8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd863c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f40:8"]]
+ 00bd863c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd83b8 bytes 686246f9
+ 00bd863c bytes 68a247f9
- 00bd83d0 ["INT_ADD", "register:40f0:8", ["const:bd83d0:8", "const:4:8"]]
- 00bd83d0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd8654 ["INT_ADD", "register:40f0:8", ["const:bd8654:8", "const:4:8"]]
+ 00bd8654 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd83d0 bytes f80e0294
+ 00bd8654 bytes fb0e0294
~~~


<a id="compare-f5afa2997dc3f6cecfc2eecefccba4fa"></a>

### [`00bd83ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd83ec.md) → [`00bd8670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8670.md) _ZN8firebase4auth21oauthprovider_builder10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd86a0",
      "incomplete_value": true,
      "site": "00bd86a0",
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
            "const:f40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd841c",
      "incomplete_value": true,
      "site": "00bd841c",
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
            "const:cc0:8"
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
      "definition_site": "00bd8684",
      "incomplete_value": true,
      "site": "00bd8684",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd8400",
      "incomplete_value": true,
      "site": "00bd8400",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00bd8400"
      ],
      [
        "FALL_THROUGH",
        "00bd8684"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd8684",
      "incomplete_value": true,
      "site": "00bd86a0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd8400",
      "incomplete_value": true,
      "site": "00bd841c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bd8680",
      "READ",
      [
        "storage",
        "01127cc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd86a0",
      "WRITE",
      [
        "storage",
        "01127cc0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd8680",
      "READ",
      [
        "storage",
        "01127f40",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd86a0",
      "WRITE",
      [
        "storage",
        "01127f40",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd841c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd83ec.md#insn-00bd841c) · [`00bd83fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd83ec.md#insn-00bd83fc) · [`00bd8414`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd83ec.md#insn-00bd8414)
- 新版 [`00bd86a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8670.md#insn-00bd86a0) · [`00bd8680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8670.md#insn-00bd8680) · [`00bd8698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8670.md#insn-00bd8698)

~~~diff
- 00bd841c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:cc0:8"]]
- 00bd841c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd86a0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f40:8"]]
+ 00bd86a0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd841c bytes 606206f9
+ 00bd86a0 bytes 60a207f9
- 00bd83fc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:cc0:8"]]
- 00bd83fc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd8680 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f40:8"]]
+ 00bd8680 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd83fc bytes 686246f9
+ 00bd8680 bytes 68a247f9
- 00bd8414 ["INT_ADD", "register:40f0:8", ["const:bd8414:8", "const:4:8"]]
- 00bd8414 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd8698 ["INT_ADD", "register:40f0:8", ["const:bd8698:8", "const:4:8"]]
+ 00bd8698 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd8414 bytes e70e0294
+ 00bd8698 bytes ea0e0294
~~~


<a id="compare-e214df70ff256b74370436b8653252f3"></a>

### [`00bd843c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd843c.md) → [`00bd86c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd86c0.md) _ZN8firebase4auth21oauthprovider_builder15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bd8718",
      "incomplete_value": true,
      "site": "00bd8718",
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
            "const:f48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8494",
      "incomplete_value": true,
      "site": "00bd8494",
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
            "const:cc8:8"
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
      "definition_site": "00bd86f4",
      "incomplete_value": true,
      "site": "00bd8700",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f40:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8470",
      "incomplete_value": true,
      "site": "00bd847c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:cc0:8"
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
      "00bd86d4",
      "READ",
      [
        "storage",
        "01127cc8",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd86f4",
      "READ",
      [
        "storage",
        "01127cc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8718",
      "WRITE",
      [
        "storage",
        "01127cc8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd86d4",
      "READ",
      [
        "storage",
        "01127f48",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd86f4",
      "READ",
      [
        "storage",
        "01127f40",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8718",
      "WRITE",
      [
        "storage",
        "01127f48",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd847c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd843c.md#insn-00bd847c) · [`00bd8494`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd843c.md#insn-00bd8494) · [`00bd8450`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd843c.md#insn-00bd8450)
- 新版 [`00bd8700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd86c0.md#insn-00bd8700) · [`00bd8718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd86c0.md#insn-00bd8718) · [`00bd86d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd86c0.md#insn-00bd86d4)

~~~diff
- 00bd847c ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd847c ["INT_ADD", "register:40f0:8", ["const:bd847c:8", "const:4:8"]]
- 00bd847c ["CALLIND", null, ["register:0:8"]]
+ 00bd8700 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd8700 ["INT_ADD", "register:40f0:8", ["const:bd8700:8", "const:4:8"]]
+ 00bd8700 ["CALLIND", null, ["register:0:8"]]
- 00bd847c bytes 00013fd6
+ 00bd8700 bytes 00013fd6
- 00bd8494 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bd8494 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:cc8:8"]]
- 00bd8494 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bd8718 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bd8718 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:f48:8"]]
+ 00bd8718 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bd8494 bytes a0223339
+ 00bd8718 bytes a0223d39
- 00bd8450 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:cc8:8"]]
- 00bd8450 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00bd8450 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00bd86d4 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:f48:8"]]
+ 00bd86d4 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00bd86d4 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00bd8450 bytes a8227339
+ 00bd86d4 bytes a8227d39
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eef36785454b355af59998fa8f6654f9"></a>

### [`00bd84a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd84a8.md) → [`00bd872c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd872c.md) _ZN8firebase4auth21oauthprovider_builder12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00bd8768",
      "incomplete_value": true,
      "site": "00bd8768",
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
            "const:f48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd84e4",
      "incomplete_value": true,
      "site": "00bd84e4",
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
            "const:cc8:8"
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
      "definition_site": "00bd8788",
      "incomplete_value": true,
      "site": "00bd8788",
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
            "const:f40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8504",
      "incomplete_value": true,
      "site": "00bd8504",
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
            "const:cc0:8"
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
      "definition_site": "00bd8744",
      "incomplete_value": true,
      "site": "00bd8744",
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
      "definition_site": "00bd84c0",
      "incomplete_value": true,
      "site": "00bd84c0",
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
      "00bd8740",
      "READ",
      [
        "storage",
        "01127cc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd874c",
      "READ",
      [
        "storage",
        "01127cc8",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd8768",
      "WRITE",
      [
        "storage",
        "01127cc8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd8740",
      "READ",
      [
        "storage",
        "01127f40",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd874c",
      "READ",
      [
        "storage",
        "01127f48",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd8768",
      "WRITE",
      [
        "storage",
        "01127f48",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd84e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd84a8.md#insn-00bd84e4) · [`00bd8500`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd84a8.md#insn-00bd8500) · [`00bd8504`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd84a8.md#insn-00bd8504)
- 新版 [`00bd8768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd872c.md#insn-00bd8768) · [`00bd8784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd872c.md#insn-00bd8784) · [`00bd8788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd872c.md#insn-00bd8788)

~~~diff
- 00bd84e4 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd84e4 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd84e4 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:cc8:8"]]
- 00bd84e4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bd8768 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bd8768 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bd8768 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:f48:8"]]
+ 00bd8768 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd84e4 bytes bf223339
+ 00bd8768 bytes bf223d39
- 00bd8500 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd8500 ["INT_ADD", "register:40f0:8", ["const:bd8500:8", "const:4:8"]]
- 00bd8500 ["CALLIND", null, ["register:0:8"]]
+ 00bd8784 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd8784 ["INT_ADD", "register:40f0:8", ["const:bd8784:8", "const:4:8"]]
+ 00bd8784 ["CALLIND", null, ["register:0:8"]]
- 00bd8500 bytes 00013fd6
+ 00bd8784 bytes 00013fd6
- 00bd8504 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:cc0:8"]]
- 00bd8504 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bd8504 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bd8788 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f40:8"]]
+ 00bd8788 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bd8788 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bd8504 bytes 9f6206f9
+ 00bd8788 bytes 9fa207f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1f024fa2fd367ea415a6e22a5f84b9ce"></a>

### [`00bd8518`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8518.md) → [`00bd879c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd879c.md) _ZN8firebase4auth21oauthprovider_builder14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd87dc",
      "incomplete_value": true,
      "site": "00bd87dc",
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
            "const:f40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8558",
      "incomplete_value": true,
      "site": "00bd8558",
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
            "const:cc0:8"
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
      "definition_site": "00bd87b8",
      "incomplete_value": true,
      "site": "00bd87b8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd8534",
      "incomplete_value": true,
      "site": "00bd8534",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00bd8534"
      ],
      [
        "FALL_THROUGH",
        "00bd87b8"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd87b8",
      "incomplete_value": true,
      "site": "00bd87dc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd8534",
      "incomplete_value": true,
      "site": "00bd8558",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bd87b0",
      "READ",
      [
        "storage",
        "01127cc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd87dc",
      "WRITE",
      [
        "storage",
        "01127cc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd87f0",
      "PARAM",
      [
        "storage",
        "00c93438",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00bd87b0",
      "READ",
      [
        "storage",
        "01127f40",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd87dc",
      "WRITE",
      [
        "storage",
        "01127f40",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd87f0",
      "PARAM",
      [
        "storage",
        "00c936c8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd8558`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8518.md#insn-00bd8558) · [`00bd852c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8518.md#insn-00bd852c) · [`00bd8550`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8518.md#insn-00bd8550)
- 新版 [`00bd87dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd879c.md#insn-00bd87dc) · [`00bd87b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd879c.md#insn-00bd87b0) · [`00bd87d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd879c.md#insn-00bd87d4)

~~~diff
- 00bd8558 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:cc0:8"]]
- 00bd8558 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd87dc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f40:8"]]
+ 00bd87dc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd8558 bytes 806206f9
+ 00bd87dc bytes 80a207f9
- 00bd852c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:cc0:8"]]
- 00bd852c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd87b0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f40:8"]]
+ 00bd87b0 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd852c bytes 816246f9
+ 00bd87b0 bytes 81a247f9
- 00bd8550 ["INT_ADD", "register:40f0:8", ["const:bd8550:8", "const:4:8"]]
- 00bd8550 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd87d4 ["INT_ADD", "register:40f0:8", ["const:bd87d4:8", "const:4:8"]]
+ 00bd87d4 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd8550 bytes 980e0294
+ 00bd87d4 bytes 9b0e0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ba2c0f3c0ca8775b79716fe3f2967e1d"></a>

### [`00bd8588`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8588.md) → [`00bd880c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd880c.md) _ZN8firebase4auth21oauthprovider_builder11GetMethodIdENS1_6MethodE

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
      "definition_site": "00bd8828",
      "incomplete_value": false,
      "site": "00bd882c",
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
      "definition_site": "00bd85a4",
      "incomplete_value": false,
      "site": "00bd85a8",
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
      "definition_site": "00bd8838",
      "incomplete_value": true,
      "site": "00bd8844",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bd85b4",
      "incomplete_value": true,
      "site": "00bd85c0",
      "value": [
        "LOAD",
        "8",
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
      "00bd8828",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bd8838",
      "DATA",
      [
        "storage",
        "01127cd0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd8828",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bd8838",
      "DATA",
      [
        "storage",
        "01127f50",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd85a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8588.md#insn-00bd85a8) · [`00bd85a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8588.md#insn-00bd85a4) · [`00bd85b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8588.md#insn-00bd85b0)
- 新版 [`00bd882c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd880c.md#insn-00bd882c) · [`00bd8828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd880c.md#insn-00bd8828) · [`00bd8834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd880c.md#insn-00bd8834)

~~~diff
- 00bd85a8 ["INT_ADD", "register:40f0:8", ["const:bd85a8:8", "const:4:8"]]
- 00bd85a8 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd882c ["INT_ADD", "register:40f0:8", ["const:bd882c:8", "const:4:8"]]
+ 00bd882c ["CALL", null, ["callee:00c5c330:8"]]
- 00bd85a8 bytes be0e0294
+ 00bd882c bytes c10e0294
- 00bd85a4 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bd85a4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd85a4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd85a4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd8828 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bd8828 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd8828 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd8828 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd85a4 bytes 008c1191
+ 00bd8828 bytes 00600f91
- 00bd85b0 ["COPY", "tmp:0:8", ["const:cd0:8"]]
- 00bd85b0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd85b0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd85b0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd8834 ["COPY", "tmp:0:8", ["const:f50:8"]]
+ 00bd8834 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd8834 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd8834 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd85b0 bytes 08413391
+ 00bd8834 bytes 08413d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b93a2e64c8eff97a999292d176cdf98e"></a>

### [`00bd85c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd85c4.md) → [`00bd8848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8848.md) _ZN8firebase4auth21oauthprovider_builder13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd8888",
      "incomplete_value": true,
      "site": "00bd8888",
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
            "const:f40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8604",
      "incomplete_value": true,
      "site": "00bd8604",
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
            "const:cc0:8"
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
      "definition_site": "00bd8864",
      "incomplete_value": true,
      "site": "00bd8864",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd85e0",
      "incomplete_value": true,
      "site": "00bd85e0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00bd85e0"
      ],
      [
        "FALL_THROUGH",
        "00bd8864"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd8864",
      "incomplete_value": true,
      "site": "00bd8888",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd85e0",
      "incomplete_value": true,
      "site": "00bd8604",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bd885c",
      "READ",
      [
        "storage",
        "01127cc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8888",
      "WRITE",
      [
        "storage",
        "01127cc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd88a0",
      "PARAM",
      [
        "storage",
        "01127ce8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd885c",
      "READ",
      [
        "storage",
        "01127f40",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8888",
      "WRITE",
      [
        "storage",
        "01127f40",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd88a0",
      "PARAM",
      [
        "storage",
        "01127f68",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd8604`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd85c4.md#insn-00bd8604) · [`00bd85d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd85c4.md#insn-00bd85d8) · [`00bd85fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd85c4.md#insn-00bd85fc)
- 新版 [`00bd8888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8848.md#insn-00bd8888) · [`00bd885c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8848.md#insn-00bd885c) · [`00bd8880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8848.md#insn-00bd8880)

~~~diff
- 00bd8604 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:cc0:8"]]
- 00bd8604 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd8888 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f40:8"]]
+ 00bd8888 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd8604 bytes 806206f9
+ 00bd8888 bytes 80a207f9
- 00bd85d8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:cc0:8"]]
- 00bd85d8 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd885c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f40:8"]]
+ 00bd885c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd85d8 bytes 816246f9
+ 00bd885c bytes 81a247f9
- 00bd85fc ["INT_ADD", "register:40f0:8", ["const:bd85fc:8", "const:4:8"]]
- 00bd85fc ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd8880 ["INT_ADD", "register:40f0:8", ["const:bd8880:8", "const:4:8"]]
+ 00bd8880 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd85fc bytes 6d0e0294
+ 00bd8880 bytes 700e0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e2ca26bc0bc6fe7b43245fdcca75834e"></a>

### [`00bd8634`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8634.md) → [`00bd88b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd88b8.md) _ZN8firebase4auth21oauthprovider_builder10GetFieldIdENS1_5FieldE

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
      "definition_site": "00bd88d4",
      "incomplete_value": false,
      "site": "00bd88d8",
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
      "definition_site": "00bd8650",
      "incomplete_value": false,
      "site": "00bd8654",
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
      "definition_site": "00bd88e4",
      "incomplete_value": true,
      "site": "00bd88f0",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bd8660",
      "incomplete_value": true,
      "site": "00bd866c",
      "value": [
        "LOAD",
        "8",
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
      "00bd88d4",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bd88e4",
      "DATA",
      [
        "storage",
        "01127ce8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd88d4",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bd88e4",
      "DATA",
      [
        "storage",
        "01127f68",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd8654`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8634.md#insn-00bd8654) · [`00bd8650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8634.md#insn-00bd8650) · [`00bd865c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8634.md#insn-00bd865c)
- 新版 [`00bd88d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd88b8.md#insn-00bd88d8) · [`00bd88d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd88b8.md#insn-00bd88d4) · [`00bd88e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd88b8.md#insn-00bd88e0)

~~~diff
- 00bd8654 ["INT_ADD", "register:40f0:8", ["const:bd8654:8", "const:4:8"]]
- 00bd8654 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd88d8 ["INT_ADD", "register:40f0:8", ["const:bd88d8:8", "const:4:8"]]
+ 00bd88d8 ["CALL", null, ["callee:00c5c330:8"]]
- 00bd8654 bytes 930e0294
+ 00bd88d8 bytes 960e0294
- 00bd8650 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bd8650 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd8650 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd8650 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd88d4 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bd88d4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd88d4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd88d4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd8650 bytes 00681891
+ 00bd88d4 bytes 003c1691
- 00bd865c ["COPY", "tmp:0:8", ["const:ce8:8"]]
- 00bd865c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd865c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd865c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd88e0 ["COPY", "tmp:0:8", ["const:f68:8"]]
+ 00bd88e0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd88e0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd88e0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd865c bytes 08a13391
+ 00bd88e0 bytes 08a13d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8a7fb59376798e475ed1a60dfcbeac81"></a>

### [`00bd8670`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8670.md) → [`00bd88f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd88f4.md) _ZN8firebase4auth31oauthprovider_credentialbuilder19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS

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
      "definition_site": "00bd8920",
      "incomplete_value": true,
      "site": "00bd8920",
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
            "const:f70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd869c",
      "incomplete_value": true,
      "site": "00bd869c",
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
            "const:cf0:8"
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
      "definition_site": "00bd8908",
      "incomplete_value": true,
      "site": "00bd8908",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd8684",
      "incomplete_value": true,
      "site": "00bd8684",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd8914",
      "incomplete_value": false,
      "site": "00bd8918",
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
            "const:1fa:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8690",
      "incomplete_value": false,
      "site": "00bd8694",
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
            "const:29d:8"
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
      "00bd8904",
      "READ",
      [
        "storage",
        "01127cf0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8914",
      "PARAM",
      [
        "storage",
        "002bc29d",
        null,
        "string"
      ]
    ],
    [
      "00bd8920",
      "WRITE",
      [
        "storage",
        "01127cf0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd8904",
      "READ",
      [
        "storage",
        "01127f70",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8914",
      "PARAM",
      [
        "storage",
        "002bc1fa",
        null,
        "string"
      ]
    ],
    [
      "00bd8920",
      "WRITE",
      [
        "storage",
        "01127f70",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd8694`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8670.md#insn-00bd8694) · [`00bd869c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8670.md#insn-00bd869c) · [`00bd8680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8670.md#insn-00bd8680)
- 新版 [`00bd8918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd88f4.md#insn-00bd8918) · [`00bd8920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd88f4.md#insn-00bd8920) · [`00bd8904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd88f4.md#insn-00bd8904)

~~~diff
- 00bd8694 ["INT_ADD", "register:40f0:8", ["const:bd8694:8", "const:4:8"]]
- 00bd8694 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd8918 ["INT_ADD", "register:40f0:8", ["const:bd8918:8", "const:4:8"]]
+ 00bd8918 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd8694 bytes 470e0294
+ 00bd8918 bytes 4a0e0294
- 00bd869c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:cf0:8"]]
- 00bd869c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd8920 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f70:8"]]
+ 00bd8920 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd869c bytes 607a06f9
+ 00bd8920 bytes 60ba07f9
- 00bd8680 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:cf0:8"]]
- 00bd8680 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd8904 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f70:8"]]
+ 00bd8904 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd8680 bytes 687a46f9
+ 00bd8904 bytes 68ba47f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-02633d68c6e25de1b7465a2cb4b7e923"></a>

### [`00bd86b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd86b0.md) → [`00bd8934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8934.md) _ZN8firebase4auth31oauthprovider_credentialbuilder19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS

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
      "definition_site": "00bd8960",
      "incomplete_value": true,
      "site": "00bd8960",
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
            "const:f70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd86dc",
      "incomplete_value": true,
      "site": "00bd86dc",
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
            "const:cf0:8"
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
      "definition_site": "00bd8948",
      "incomplete_value": true,
      "site": "00bd8948",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd86c4",
      "incomplete_value": true,
      "site": "00bd86c4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd8950",
      "incomplete_value": false,
      "site": "00bd8958",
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
            "const:1fa:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd86cc",
      "incomplete_value": false,
      "site": "00bd86d4",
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
            "const:29d:8"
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
      "00bd8944",
      "READ",
      [
        "storage",
        "01127cf0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8950",
      "PARAM",
      [
        "storage",
        "002bc29d",
        null,
        "string"
      ]
    ],
    [
      "00bd8960",
      "WRITE",
      [
        "storage",
        "01127cf0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd8944",
      "READ",
      [
        "storage",
        "01127f70",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8950",
      "PARAM",
      [
        "storage",
        "002bc1fa",
        null,
        "string"
      ]
    ],
    [
      "00bd8960",
      "WRITE",
      [
        "storage",
        "01127f70",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd86d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd86b0.md#insn-00bd86d4) · [`00bd86dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd86b0.md#insn-00bd86dc) · [`00bd86c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd86b0.md#insn-00bd86c0)
- 新版 [`00bd8958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8934.md#insn-00bd8958) · [`00bd8960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8934.md#insn-00bd8960) · [`00bd8944`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8934.md#insn-00bd8944)

~~~diff
- 00bd86d4 ["INT_ADD", "register:40f0:8", ["const:bd86d4:8", "const:4:8"]]
- 00bd86d4 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd8958 ["INT_ADD", "register:40f0:8", ["const:bd8958:8", "const:4:8"]]
+ 00bd8958 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd86d4 bytes 370e0294
+ 00bd8958 bytes 3a0e0294
- 00bd86dc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:cf0:8"]]
- 00bd86dc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd8960 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f70:8"]]
+ 00bd8960 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd86dc bytes 607a06f9
+ 00bd8960 bytes 60ba07f9
- 00bd86c0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:cf0:8"]]
- 00bd86c0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd8944 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f70:8"]]
+ 00bd8944 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd86c0 bytes 687a46f9
+ 00bd8944 bytes 68ba47f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-98c1c438acee7fbe7e6f472c55ee8cb6"></a>

### [`00bd86f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd86f0.md) → [`00bd8974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8974.md) _ZN8firebase4auth31oauthprovider_credentialbuilder10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bd89a4",
      "incomplete_value": true,
      "site": "00bd89a4",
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
            "const:f70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8720",
      "incomplete_value": true,
      "site": "00bd8720",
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
            "const:cf0:8"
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
      "definition_site": "00bd8988",
      "incomplete_value": true,
      "site": "00bd8988",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd8704",
      "incomplete_value": true,
      "site": "00bd8704",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd8994",
      "incomplete_value": false,
      "site": "00bd899c",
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
            "const:1fa:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8710",
      "incomplete_value": false,
      "site": "00bd8718",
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
            "const:29d:8"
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
      "00bd8984",
      "READ",
      [
        "storage",
        "01127cf0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8994",
      "PARAM",
      [
        "storage",
        "002bc29d",
        null,
        "string"
      ]
    ],
    [
      "00bd89a4",
      "WRITE",
      [
        "storage",
        "01127cf0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd8984",
      "READ",
      [
        "storage",
        "01127f70",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8994",
      "PARAM",
      [
        "storage",
        "002bc1fa",
        null,
        "string"
      ]
    ],
    [
      "00bd89a4",
      "WRITE",
      [
        "storage",
        "01127f70",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd8718`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd86f0.md#insn-00bd8718) · [`00bd8720`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd86f0.md#insn-00bd8720) · [`00bd8700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd86f0.md#insn-00bd8700)
- 新版 [`00bd899c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8974.md#insn-00bd899c) · [`00bd89a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8974.md#insn-00bd89a4) · [`00bd8984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8974.md#insn-00bd8984)

~~~diff
- 00bd8718 ["INT_ADD", "register:40f0:8", ["const:bd8718:8", "const:4:8"]]
- 00bd8718 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd899c ["INT_ADD", "register:40f0:8", ["const:bd899c:8", "const:4:8"]]
+ 00bd899c ["CALL", null, ["callee:00c5c240:8"]]
- 00bd8718 bytes 260e0294
+ 00bd899c bytes 290e0294
- 00bd8720 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:cf0:8"]]
- 00bd8720 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd89a4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f70:8"]]
+ 00bd89a4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd8720 bytes 607a06f9
+ 00bd89a4 bytes 60ba07f9
- 00bd8700 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:cf0:8"]]
- 00bd8700 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd8984 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f70:8"]]
+ 00bd8984 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd8700 bytes 687a46f9
+ 00bd8984 bytes 68ba47f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-885475e4375e6f922307e36c39e1554b"></a>

### [`00bd8734`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8734.md) → [`00bd89b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd89b8.md) _ZN8firebase4auth31oauthprovider_credentialbuilder10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd89e8",
      "incomplete_value": true,
      "site": "00bd89e8",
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
            "const:f70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8764",
      "incomplete_value": true,
      "site": "00bd8764",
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
            "const:cf0:8"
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
      "definition_site": "00bd89cc",
      "incomplete_value": true,
      "site": "00bd89cc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd8748",
      "incomplete_value": true,
      "site": "00bd8748",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd89d4",
      "incomplete_value": false,
      "site": "00bd89e0",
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
            "const:1fa:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8750",
      "incomplete_value": false,
      "site": "00bd875c",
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
            "const:29d:8"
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
      "00bd89c8",
      "READ",
      [
        "storage",
        "01127cf0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd89d4",
      "PARAM",
      [
        "storage",
        "002bc29d",
        null,
        "string"
      ]
    ],
    [
      "00bd89e8",
      "WRITE",
      [
        "storage",
        "01127cf0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd89c8",
      "READ",
      [
        "storage",
        "01127f70",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd89d4",
      "PARAM",
      [
        "storage",
        "002bc1fa",
        null,
        "string"
      ]
    ],
    [
      "00bd89e8",
      "WRITE",
      [
        "storage",
        "01127f70",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd875c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8734.md#insn-00bd875c) · [`00bd8764`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8734.md#insn-00bd8764) · [`00bd8744`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8734.md#insn-00bd8744)
- 新版 [`00bd89e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd89b8.md#insn-00bd89e0) · [`00bd89e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd89b8.md#insn-00bd89e8) · [`00bd89c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd89b8.md#insn-00bd89c8)

~~~diff
- 00bd875c ["INT_ADD", "register:40f0:8", ["const:bd875c:8", "const:4:8"]]
- 00bd875c ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd89e0 ["INT_ADD", "register:40f0:8", ["const:bd89e0:8", "const:4:8"]]
+ 00bd89e0 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd875c bytes 150e0294
+ 00bd89e0 bytes 180e0294
- 00bd8764 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:cf0:8"]]
- 00bd8764 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd89e8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f70:8"]]
+ 00bd89e8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd8764 bytes 607a06f9
+ 00bd89e8 bytes 60ba07f9
- 00bd8744 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:cf0:8"]]
- 00bd8744 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd89c8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f70:8"]]
+ 00bd89c8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd8744 bytes 687a46f9
+ 00bd89c8 bytes 68ba47f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c1212364824f8c26c5c15c36735f7390"></a>

### [`00bd8784`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8784.md) → [`00bd8a08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8a08.md) _ZN8firebase4auth31oauthprovider_credentialbuilder15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bd8a60",
      "incomplete_value": true,
      "site": "00bd8a60",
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
            "const:f78:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd87dc",
      "incomplete_value": true,
      "site": "00bd87dc",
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
            "const:cf8:8"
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
      "definition_site": "00bd8a3c",
      "incomplete_value": true,
      "site": "00bd8a48",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f70:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd87b8",
      "incomplete_value": true,
      "site": "00bd87c4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:cf0:8"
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
      "00bd8a1c",
      "READ",
      [
        "storage",
        "01127cf8",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd8a3c",
      "READ",
      [
        "storage",
        "01127cf0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8a60",
      "WRITE",
      [
        "storage",
        "01127cf8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd8a1c",
      "READ",
      [
        "storage",
        "01127f78",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd8a3c",
      "READ",
      [
        "storage",
        "01127f70",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8a60",
      "WRITE",
      [
        "storage",
        "01127f78",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd87c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8784.md#insn-00bd87c4) · [`00bd87dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8784.md#insn-00bd87dc) · [`00bd8798`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8784.md#insn-00bd8798)
- 新版 [`00bd8a48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8a08.md#insn-00bd8a48) · [`00bd8a60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8a08.md#insn-00bd8a60) · [`00bd8a1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8a08.md#insn-00bd8a1c)

~~~diff
- 00bd87c4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd87c4 ["INT_ADD", "register:40f0:8", ["const:bd87c4:8", "const:4:8"]]
- 00bd87c4 ["CALLIND", null, ["register:0:8"]]
+ 00bd8a48 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd8a48 ["INT_ADD", "register:40f0:8", ["const:bd8a48:8", "const:4:8"]]
+ 00bd8a48 ["CALLIND", null, ["register:0:8"]]
- 00bd87c4 bytes 00013fd6
+ 00bd8a48 bytes 00013fd6
- 00bd87dc ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bd87dc ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:cf8:8"]]
- 00bd87dc ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bd8a60 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bd8a60 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:f78:8"]]
+ 00bd8a60 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bd87dc bytes a0e23339
+ 00bd8a60 bytes a0e23d39
- 00bd8798 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:cf8:8"]]
- 00bd8798 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00bd8798 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00bd8a1c ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:f78:8"]]
+ 00bd8a1c ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00bd8a1c ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00bd8798 bytes a8e27339
+ 00bd8a1c bytes a8e27d39
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b7307cdcc0ff8842742137acdabb2218"></a>

### [`00bd87f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd87f0.md) → [`00bd8a74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8a74.md) _ZN8firebase4auth31oauthprovider_credentialbuilder12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00bd8ab0",
      "incomplete_value": true,
      "site": "00bd8ab0",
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
            "const:f78:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd882c",
      "incomplete_value": true,
      "site": "00bd882c",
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
            "const:cf8:8"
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
      "definition_site": "00bd8ad0",
      "incomplete_value": true,
      "site": "00bd8ad0",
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
            "const:f70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd884c",
      "incomplete_value": true,
      "site": "00bd884c",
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
            "const:cf0:8"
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
      "definition_site": "00bd8a8c",
      "incomplete_value": true,
      "site": "00bd8a8c",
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
      "definition_site": "00bd8808",
      "incomplete_value": true,
      "site": "00bd8808",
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
      "00bd8a88",
      "READ",
      [
        "storage",
        "01127cf0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8a94",
      "READ",
      [
        "storage",
        "01127cf8",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd8ab0",
      "WRITE",
      [
        "storage",
        "01127cf8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd8a88",
      "READ",
      [
        "storage",
        "01127f70",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8a94",
      "READ",
      [
        "storage",
        "01127f78",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd8ab0",
      "WRITE",
      [
        "storage",
        "01127f78",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd882c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd87f0.md#insn-00bd882c) · [`00bd8848`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd87f0.md#insn-00bd8848) · [`00bd884c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd87f0.md#insn-00bd884c)
- 新版 [`00bd8ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8a74.md#insn-00bd8ab0) · [`00bd8acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8a74.md#insn-00bd8acc) · [`00bd8ad0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8a74.md#insn-00bd8ad0)

~~~diff
- 00bd882c ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd882c ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd882c ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:cf8:8"]]
- 00bd882c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bd8ab0 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bd8ab0 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bd8ab0 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:f78:8"]]
+ 00bd8ab0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd882c bytes bfe23339
+ 00bd8ab0 bytes bfe23d39
- 00bd8848 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd8848 ["INT_ADD", "register:40f0:8", ["const:bd8848:8", "const:4:8"]]
- 00bd8848 ["CALLIND", null, ["register:0:8"]]
+ 00bd8acc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd8acc ["INT_ADD", "register:40f0:8", ["const:bd8acc:8", "const:4:8"]]
+ 00bd8acc ["CALLIND", null, ["register:0:8"]]
- 00bd8848 bytes 00013fd6
+ 00bd8acc bytes 00013fd6
- 00bd884c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:cf0:8"]]
- 00bd884c ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bd884c ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bd8ad0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f70:8"]]
+ 00bd8ad0 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bd8ad0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bd884c bytes 9f7a06f9
+ 00bd8ad0 bytes 9fba07f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-85364f5b5d0064e36d9f037b4c99dc68"></a>

### [`00bd8860`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8860.md) → [`00bd8ae4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8ae4.md) _ZN8firebase4auth31oauthprovider_credentialbuilder14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md) [`00c5bfd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfd0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 78.57% / 新版 78.57%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd8b24",
      "incomplete_value": true,
      "site": "00bd8b24",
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
            "const:f70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd88a0",
      "incomplete_value": true,
      "site": "00bd88a0",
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
            "const:cf0:8"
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
      "definition_site": "00bd8b08",
      "incomplete_value": false,
      "site": "00bd8b1c",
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
            "const:1fa:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8884",
      "incomplete_value": false,
      "site": "00bd8898",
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
            "const:29d:8"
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
      "00bd8af8",
      "READ",
      [
        "storage",
        "01127cf0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8b08",
      "PARAM",
      [
        "storage",
        "002bc29d",
        null,
        "string"
      ]
    ],
    [
      "00bd8b24",
      "WRITE",
      [
        "storage",
        "01127cf0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd8af8",
      "READ",
      [
        "storage",
        "01127f70",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8b08",
      "PARAM",
      [
        "storage",
        "002bc1fa",
        null,
        "string"
      ]
    ],
    [
      "00bd8b24",
      "WRITE",
      [
        "storage",
        "01127f70",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd8898`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8860.md#insn-00bd8898) · [`00bd88a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8860.md#insn-00bd88a0) · [`00bd8874`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8860.md#insn-00bd8874)
- 新版 [`00bd8b1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8ae4.md#insn-00bd8b1c) · [`00bd8b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8ae4.md#insn-00bd8b24) · [`00bd8af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8ae4.md#insn-00bd8af8)

~~~diff
- 00bd8898 ["INT_ADD", "register:40f0:8", ["const:bd8898:8", "const:4:8"]]
- 00bd8898 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd8b1c ["INT_ADD", "register:40f0:8", ["const:bd8b1c:8", "const:4:8"]]
+ 00bd8b1c ["CALL", null, ["callee:00c5c240:8"]]
- 00bd8898 bytes c60d0294
+ 00bd8b1c bytes c90d0294
- 00bd88a0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:cf0:8"]]
- 00bd88a0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd8b24 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f70:8"]]
+ 00bd8b24 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd88a0 bytes 807a06f9
+ 00bd8b24 bytes 80ba07f9
- 00bd8874 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:cf0:8"]]
- 00bd8874 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd8af8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f70:8"]]
+ 00bd8af8 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd8874 bytes 817a46f9
+ 00bd8af8 bytes 81ba47f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1433003732ee98cce5226aa71c622a0a"></a>

### [`00bd88d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd88d0.md) → [`00bd8b54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8b54.md) _ZN8firebase4auth31oauthprovider_credentialbuilder11GetMethodIdENS1_6MethodE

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
      "definition_site": "00bd8b70",
      "incomplete_value": false,
      "site": "00bd8b74",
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
      "definition_site": "00bd88ec",
      "incomplete_value": false,
      "site": "00bd88f0",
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
      "definition_site": "00bd8b80",
      "incomplete_value": true,
      "site": "00bd8b8c",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bd88fc",
      "incomplete_value": true,
      "site": "00bd8908",
      "value": [
        "LOAD",
        "8",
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
      "00bd8b70",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bd8b80",
      "DATA",
      [
        "storage",
        "01127d00",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd8b70",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bd8b80",
      "DATA",
      [
        "storage",
        "01127f80",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd88f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd88d0.md#insn-00bd88f0) · [`00bd88ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd88d0.md#insn-00bd88ec) · [`00bd88f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd88d0.md#insn-00bd88f8)
- 新版 [`00bd8b74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8b54.md#insn-00bd8b74) · [`00bd8b70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8b54.md#insn-00bd8b70) · [`00bd8b7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8b54.md#insn-00bd8b7c)

~~~diff
- 00bd88f0 ["INT_ADD", "register:40f0:8", ["const:bd88f0:8", "const:4:8"]]
- 00bd88f0 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd8b74 ["INT_ADD", "register:40f0:8", ["const:bd8b74:8", "const:4:8"]]
+ 00bd8b74 ["CALL", null, ["callee:00c5c330:8"]]
- 00bd88f0 bytes ec0d0294
+ 00bd8b74 bytes ef0d0294
- 00bd88ec ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bd88ec ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd88ec ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd88ec ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd8b70 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bd8b70 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd8b70 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd8b70 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd88ec bytes 008c1191
+ 00bd8b70 bytes 00600f91
- 00bd88f8 ["COPY", "tmp:0:8", ["const:d00:8"]]
- 00bd88f8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd88f8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd88f8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd8b7c ["COPY", "tmp:0:8", ["const:f80:8"]]
+ 00bd8b7c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd8b7c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd8b7c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd88f8 bytes 08013491
+ 00bd8b7c bytes 08013e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ca423396e6285dd76aa4f3fd7e8f37d5"></a>

### [`00bd890c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd890c.md) → [`00bd8b90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8b90.md) _ZN8firebase4auth31oauthprovider_credentialbuilder13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bf90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bf90.md) [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 82.14% / 新版 82.14%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd8bd0",
      "incomplete_value": true,
      "site": "00bd8bd0",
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
            "const:f70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd894c",
      "incomplete_value": true,
      "site": "00bd894c",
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
            "const:cf0:8"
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
      "definition_site": "00bd8bb4",
      "incomplete_value": false,
      "site": "00bd8bc8",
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
            "const:1fa:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8930",
      "incomplete_value": false,
      "site": "00bd8944",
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
            "const:29d:8"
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
      "00bd8ba4",
      "READ",
      [
        "storage",
        "01127cf0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8bb4",
      "PARAM",
      [
        "storage",
        "002bc29d",
        null,
        "string"
      ]
    ],
    [
      "00bd8bd0",
      "WRITE",
      [
        "storage",
        "01127cf0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd8ba4",
      "READ",
      [
        "storage",
        "01127f70",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8bb4",
      "PARAM",
      [
        "storage",
        "002bc1fa",
        null,
        "string"
      ]
    ],
    [
      "00bd8bd0",
      "WRITE",
      [
        "storage",
        "01127f70",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd8944`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd890c.md#insn-00bd8944) · [`00bd894c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd890c.md#insn-00bd894c) · [`00bd8920`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd890c.md#insn-00bd8920)
- 新版 [`00bd8bc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8b90.md#insn-00bd8bc8) · [`00bd8bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8b90.md#insn-00bd8bd0) · [`00bd8ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8b90.md#insn-00bd8ba4)

~~~diff
- 00bd8944 ["INT_ADD", "register:40f0:8", ["const:bd8944:8", "const:4:8"]]
- 00bd8944 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd8bc8 ["INT_ADD", "register:40f0:8", ["const:bd8bc8:8", "const:4:8"]]
+ 00bd8bc8 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd8944 bytes 9b0d0294
+ 00bd8bc8 bytes 9e0d0294
- 00bd894c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:cf0:8"]]
- 00bd894c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd8bd0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f70:8"]]
+ 00bd8bd0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd894c bytes 807a06f9
+ 00bd8bd0 bytes 80ba07f9
- 00bd8920 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:cf0:8"]]
- 00bd8920 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd8ba4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f70:8"]]
+ 00bd8ba4 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd8920 bytes 817a46f9
+ 00bd8ba4 bytes 81ba47f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-09ed75eccf4b66d24e6035758f114c05"></a>

### [`00bd897c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd897c.md) → [`00bd8c00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8c00.md) _ZN8firebase4auth31oauthprovider_credentialbuilder10GetFieldIdENS1_5FieldE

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
      "definition_site": "00bd8c1c",
      "incomplete_value": false,
      "site": "00bd8c20",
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
      "definition_site": "00bd8998",
      "incomplete_value": false,
      "site": "00bd899c",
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
      "definition_site": "00bd8c2c",
      "incomplete_value": true,
      "site": "00bd8c38",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bd89a8",
      "incomplete_value": true,
      "site": "00bd89b4",
      "value": [
        "LOAD",
        "8",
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
      "00bd8c1c",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bd8c2c",
      "DATA",
      [
        "storage",
        "01127d20",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd8c1c",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bd8c2c",
      "DATA",
      [
        "storage",
        "01127fa0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd899c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd897c.md#insn-00bd899c) · [`00bd8998`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd897c.md#insn-00bd8998) · [`00bd89a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd897c.md#insn-00bd89a4)
- 新版 [`00bd8c20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8c00.md#insn-00bd8c20) · [`00bd8c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8c00.md#insn-00bd8c1c) · [`00bd8c28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8c00.md#insn-00bd8c28)

~~~diff
- 00bd899c ["INT_ADD", "register:40f0:8", ["const:bd899c:8", "const:4:8"]]
- 00bd899c ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd8c20 ["INT_ADD", "register:40f0:8", ["const:bd8c20:8", "const:4:8"]]
+ 00bd8c20 ["CALL", null, ["callee:00c5c330:8"]]
- 00bd899c bytes c10d0294
+ 00bd8c20 bytes c40d0294
- 00bd8998 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bd8998 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd8998 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd8998 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd8c1c ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bd8c1c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd8c1c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd8c1c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd8998 bytes 00681891
+ 00bd8c1c bytes 003c1691
- 00bd89a4 ["COPY", "tmp:0:8", ["const:d20:8"]]
- 00bd89a4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd89a4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd89a4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd8c28 ["COPY", "tmp:0:8", ["const:fa0:8"]]
+ 00bd8c28 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd8c28 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd8c28 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd89a4 bytes 08813491
+ 00bd8c28 bytes 08813e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-98b7eab8cc74b2008572fee55397fbe5"></a>

### [`00bd89b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd89b8.md) → [`00bd8c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8c3c.md) _ZN8firebase4auth8auth_idp19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS_4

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
      "definition_site": "00bd8c68",
      "incomplete_value": true,
      "site": "00bd8c68",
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
            "const:fa8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd89e4",
      "incomplete_value": true,
      "site": "00bd89e4",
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
            "const:d28:8"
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
      "definition_site": "00bd8c50",
      "incomplete_value": true,
      "site": "00bd8c50",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd89cc",
      "incomplete_value": true,
      "site": "00bd89cc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd8c5c",
      "incomplete_value": true,
      "site": "00bd8c60",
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
            "const:222:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd89d8",
      "incomplete_value": true,
      "site": "00bd89dc",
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
            "const:2ad:8"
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
      "00bd8c4c",
      "READ",
      [
        "storage",
        "01127d28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8c5c",
      "PARAM",
      [
        "storage",
        "002ac2ad",
        null,
        "string"
      ]
    ],
    [
      "00bd8c68",
      "WRITE",
      [
        "storage",
        "01127d28",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd8c4c",
      "READ",
      [
        "storage",
        "01127fa8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8c5c",
      "PARAM",
      [
        "storage",
        "002ac222",
        null,
        "string"
      ]
    ],
    [
      "00bd8c68",
      "WRITE",
      [
        "storage",
        "01127fa8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd89dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd89b8.md#insn-00bd89dc) · [`00bd89e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd89b8.md#insn-00bd89e4) · [`00bd89c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd89b8.md#insn-00bd89c8)
- 新版 [`00bd8c60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8c3c.md#insn-00bd8c60) · [`00bd8c68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8c3c.md#insn-00bd8c68) · [`00bd8c4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8c3c.md#insn-00bd8c4c)

~~~diff
- 00bd89dc ["INT_ADD", "register:40f0:8", ["const:bd89dc:8", "const:4:8"]]
- 00bd89dc ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd8c60 ["INT_ADD", "register:40f0:8", ["const:bd8c60:8", "const:4:8"]]
+ 00bd8c60 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd89dc bytes 750d0294
+ 00bd8c60 bytes 780d0294
- 00bd89e4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d28:8"]]
- 00bd89e4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd8c68 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fa8:8"]]
+ 00bd8c68 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd89e4 bytes 609606f9
+ 00bd8c68 bytes 60d607f9
- 00bd89c8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d28:8"]]
- 00bd89c8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd8c4c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fa8:8"]]
+ 00bd8c4c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd89c8 bytes 689646f9
+ 00bd8c4c bytes 68d647f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3037f0fc54fb93b6ccd2ff655debeafb"></a>

### [`00bd89f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd89f8.md) → [`00bd8c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8c7c.md) _ZN8firebase4auth8auth_idp19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00bd8ca8",
      "incomplete_value": true,
      "site": "00bd8ca8",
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
            "const:fa8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8a24",
      "incomplete_value": true,
      "site": "00bd8a24",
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
            "const:d28:8"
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
      "definition_site": "00bd8c90",
      "incomplete_value": true,
      "site": "00bd8c90",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd8a0c",
      "incomplete_value": true,
      "site": "00bd8a0c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd8c98",
      "incomplete_value": false,
      "site": "00bd8ca0",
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
            "const:222:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8a14",
      "incomplete_value": false,
      "site": "00bd8a1c",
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
            "const:2ad:8"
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
      "00bd8c8c",
      "READ",
      [
        "storage",
        "01127d28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8c98",
      "PARAM",
      [
        "storage",
        "002ac2ad",
        null,
        "string"
      ]
    ],
    [
      "00bd8ca8",
      "WRITE",
      [
        "storage",
        "01127d28",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd8c8c",
      "READ",
      [
        "storage",
        "01127fa8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8c98",
      "PARAM",
      [
        "storage",
        "002ac222",
        null,
        "string"
      ]
    ],
    [
      "00bd8ca8",
      "WRITE",
      [
        "storage",
        "01127fa8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd8a1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd89f8.md#insn-00bd8a1c) · [`00bd8a24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd89f8.md#insn-00bd8a24) · [`00bd8a08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd89f8.md#insn-00bd8a08)
- 新版 [`00bd8ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8c7c.md#insn-00bd8ca0) · [`00bd8ca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8c7c.md#insn-00bd8ca8) · [`00bd8c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8c7c.md#insn-00bd8c8c)

~~~diff
- 00bd8a1c ["INT_ADD", "register:40f0:8", ["const:bd8a1c:8", "const:4:8"]]
- 00bd8a1c ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd8ca0 ["INT_ADD", "register:40f0:8", ["const:bd8ca0:8", "const:4:8"]]
+ 00bd8ca0 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd8a1c bytes 650d0294
+ 00bd8ca0 bytes 680d0294
- 00bd8a24 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d28:8"]]
- 00bd8a24 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd8ca8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fa8:8"]]
+ 00bd8ca8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd8a24 bytes 609606f9
+ 00bd8ca8 bytes 60d607f9
- 00bd8a08 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d28:8"]]
- 00bd8a08 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd8c8c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fa8:8"]]
+ 00bd8c8c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd8a08 bytes 689646f9
+ 00bd8c8c bytes 68d647f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-52c17afa212f6c25c5e16570da001c23"></a>

### [`00bd8a38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8a38.md) → [`00bd8cbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8cbc.md) _ZN8firebase4auth8auth_idp10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bd8cec",
      "incomplete_value": true,
      "site": "00bd8cec",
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
            "const:fa8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8a68",
      "incomplete_value": true,
      "site": "00bd8a68",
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
            "const:d28:8"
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
      "definition_site": "00bd8cd0",
      "incomplete_value": true,
      "site": "00bd8cd0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd8a4c",
      "incomplete_value": true,
      "site": "00bd8a4c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd8cdc",
      "incomplete_value": false,
      "site": "00bd8ce4",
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
            "const:222:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8a58",
      "incomplete_value": false,
      "site": "00bd8a60",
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
            "const:2ad:8"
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
      "00bd8ccc",
      "READ",
      [
        "storage",
        "01127d28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8cdc",
      "PARAM",
      [
        "storage",
        "002ac2ad",
        null,
        "string"
      ]
    ],
    [
      "00bd8cec",
      "WRITE",
      [
        "storage",
        "01127d28",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd8ccc",
      "READ",
      [
        "storage",
        "01127fa8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8cdc",
      "PARAM",
      [
        "storage",
        "002ac222",
        null,
        "string"
      ]
    ],
    [
      "00bd8cec",
      "WRITE",
      [
        "storage",
        "01127fa8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd8a60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8a38.md#insn-00bd8a60) · [`00bd8a68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8a38.md#insn-00bd8a68) · [`00bd8a48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8a38.md#insn-00bd8a48)
- 新版 [`00bd8ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8cbc.md#insn-00bd8ce4) · [`00bd8cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8cbc.md#insn-00bd8cec) · [`00bd8ccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8cbc.md#insn-00bd8ccc)

~~~diff
- 00bd8a60 ["INT_ADD", "register:40f0:8", ["const:bd8a60:8", "const:4:8"]]
- 00bd8a60 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd8ce4 ["INT_ADD", "register:40f0:8", ["const:bd8ce4:8", "const:4:8"]]
+ 00bd8ce4 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd8a60 bytes 540d0294
+ 00bd8ce4 bytes 570d0294
- 00bd8a68 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d28:8"]]
- 00bd8a68 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd8cec ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fa8:8"]]
+ 00bd8cec ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd8a68 bytes 609606f9
+ 00bd8cec bytes 60d607f9
- 00bd8a48 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d28:8"]]
- 00bd8a48 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd8ccc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fa8:8"]]
+ 00bd8ccc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd8a48 bytes 689646f9
+ 00bd8ccc bytes 68d647f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-531c8632c2da59bee9a68d765c5f3c1b"></a>

### [`00bd8a7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8a7c.md) → [`00bd8d00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8d00.md) _ZN8firebase4auth8auth_idp10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd8d30",
      "incomplete_value": true,
      "site": "00bd8d30",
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
            "const:fa8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8aac",
      "incomplete_value": true,
      "site": "00bd8aac",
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
            "const:d28:8"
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
      "definition_site": "00bd8d14",
      "incomplete_value": true,
      "site": "00bd8d14",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd8a90",
      "incomplete_value": true,
      "site": "00bd8a90",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd8d1c",
      "incomplete_value": false,
      "site": "00bd8d28",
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
            "const:222:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8a98",
      "incomplete_value": false,
      "site": "00bd8aa4",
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
            "const:2ad:8"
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
      "00bd8d10",
      "READ",
      [
        "storage",
        "01127d28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8d1c",
      "PARAM",
      [
        "storage",
        "002ac2ad",
        null,
        "string"
      ]
    ],
    [
      "00bd8d30",
      "WRITE",
      [
        "storage",
        "01127d28",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd8d10",
      "READ",
      [
        "storage",
        "01127fa8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8d1c",
      "PARAM",
      [
        "storage",
        "002ac222",
        null,
        "string"
      ]
    ],
    [
      "00bd8d30",
      "WRITE",
      [
        "storage",
        "01127fa8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd8aa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8a7c.md#insn-00bd8aa4) · [`00bd8aac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8a7c.md#insn-00bd8aac) · [`00bd8a8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8a7c.md#insn-00bd8a8c)
- 新版 [`00bd8d28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8d00.md#insn-00bd8d28) · [`00bd8d30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8d00.md#insn-00bd8d30) · [`00bd8d10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8d00.md#insn-00bd8d10)

~~~diff
- 00bd8aa4 ["INT_ADD", "register:40f0:8", ["const:bd8aa4:8", "const:4:8"]]
- 00bd8aa4 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd8d28 ["INT_ADD", "register:40f0:8", ["const:bd8d28:8", "const:4:8"]]
+ 00bd8d28 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd8aa4 bytes 430d0294
+ 00bd8d28 bytes 460d0294
- 00bd8aac ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d28:8"]]
- 00bd8aac ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd8d30 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fa8:8"]]
+ 00bd8d30 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd8aac bytes 609606f9
+ 00bd8d30 bytes 60d607f9
- 00bd8a8c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d28:8"]]
- 00bd8a8c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd8d10 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fa8:8"]]
+ 00bd8d10 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd8a8c bytes 689646f9
+ 00bd8d10 bytes 68d647f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-56cf2cb2a0602e68ce12a4ad56185f40"></a>

### [`00bd8acc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8acc.md) → [`00bd8d50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8d50.md) _ZN8firebase4auth8auth_idp15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bd8da8",
      "incomplete_value": true,
      "site": "00bd8da8",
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
      "definition_site": "00bd8b24",
      "incomplete_value": true,
      "site": "00bd8b24",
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd8d84",
      "incomplete_value": true,
      "site": "00bd8d90",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:fa8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8b00",
      "incomplete_value": true,
      "site": "00bd8b0c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:d28:8"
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
      "00bd8d64",
      "READ",
      [
        "storage",
        "01127d30",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd8d84",
      "READ",
      [
        "storage",
        "01127d28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8da8",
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
      "00bd8d64",
      "READ",
      [
        "storage",
        "01127fb0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd8d84",
      "READ",
      [
        "storage",
        "01127fa8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8da8",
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

- 旧版 [`00bd8b0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8acc.md#insn-00bd8b0c) · [`00bd8b24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8acc.md#insn-00bd8b24) · [`00bd8ae0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8acc.md#insn-00bd8ae0)
- 新版 [`00bd8d90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8d50.md#insn-00bd8d90) · [`00bd8da8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8d50.md#insn-00bd8da8) · [`00bd8d64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8d50.md#insn-00bd8d64)

~~~diff
- 00bd8b0c ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd8b0c ["INT_ADD", "register:40f0:8", ["const:bd8b0c:8", "const:4:8"]]
- 00bd8b0c ["CALLIND", null, ["register:0:8"]]
+ 00bd8d90 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd8d90 ["INT_ADD", "register:40f0:8", ["const:bd8d90:8", "const:4:8"]]
+ 00bd8d90 ["CALLIND", null, ["register:0:8"]]
- 00bd8b0c bytes 00013fd6
+ 00bd8d90 bytes 00013fd6
- 00bd8b24 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bd8b24 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:d30:8"]]
- 00bd8b24 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bd8da8 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bd8da8 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:fb0:8"]]
+ 00bd8da8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bd8b24 bytes a0c23439
+ 00bd8da8 bytes a0c23e39
- 00bd8ae0 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:d30:8"]]
- 00bd8ae0 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00bd8ae0 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00bd8d64 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:fb0:8"]]
+ 00bd8d64 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00bd8d64 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00bd8ae0 bytes a8c27439
+ 00bd8d64 bytes a8c27e39
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fc2f26508b4550a39c9a2b64e2fc1c81"></a>

### [`00bd8b38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8b38.md) → [`00bd8dbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8dbc.md) _ZN8firebase4auth8auth_idp12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00bd8df8",
      "incomplete_value": true,
      "site": "00bd8df8",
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
      "definition_site": "00bd8b74",
      "incomplete_value": true,
      "site": "00bd8b74",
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
      "definition_site": "00bd8e18",
      "incomplete_value": true,
      "site": "00bd8e18",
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
      "definition_site": "00bd8b94",
      "incomplete_value": true,
      "site": "00bd8b94",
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
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd8dd4",
      "incomplete_value": true,
      "site": "00bd8dd4",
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
      "definition_site": "00bd8b50",
      "incomplete_value": true,
      "site": "00bd8b50",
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
      "00bd8dd0",
      "READ",
      [
        "storage",
        "01127d28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8ddc",
      "READ",
      [
        "storage",
        "01127d30",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd8df8",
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
      "00bd8dd0",
      "READ",
      [
        "storage",
        "01127fa8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8ddc",
      "READ",
      [
        "storage",
        "01127fb0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd8df8",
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

- 旧版 [`00bd8b74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8b38.md#insn-00bd8b74) · [`00bd8b90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8b38.md#insn-00bd8b90) · [`00bd8b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8b38.md#insn-00bd8b94)
- 新版 [`00bd8df8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8dbc.md#insn-00bd8df8) · [`00bd8e14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8dbc.md#insn-00bd8e14) · [`00bd8e18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8dbc.md#insn-00bd8e18)

~~~diff
- 00bd8b74 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd8b74 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd8b74 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:d30:8"]]
- 00bd8b74 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bd8df8 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bd8df8 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bd8df8 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:fb0:8"]]
+ 00bd8df8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd8b74 bytes bfc23439
+ 00bd8df8 bytes bfc23e39
- 00bd8b90 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd8b90 ["INT_ADD", "register:40f0:8", ["const:bd8b90:8", "const:4:8"]]
- 00bd8b90 ["CALLIND", null, ["register:0:8"]]
+ 00bd8e14 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd8e14 ["INT_ADD", "register:40f0:8", ["const:bd8e14:8", "const:4:8"]]
+ 00bd8e14 ["CALLIND", null, ["register:0:8"]]
- 00bd8b90 bytes 00013fd6
+ 00bd8e14 bytes 00013fd6
- 00bd8b94 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d28:8"]]
- 00bd8b94 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bd8b94 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bd8e18 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:fa8:8"]]
+ 00bd8e18 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bd8e18 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bd8b94 bytes 9f9606f9
+ 00bd8e18 bytes 9fd607f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-644f2ff1b3b219c427406fb1a9934b87"></a>

### [`00bd8ba8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8ba8.md) → [`00bd8e2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8e2c.md) _ZN8firebase4auth8auth_idp14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd8e6c",
      "incomplete_value": true,
      "site": "00bd8e6c",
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
      "definition_site": "00bd8be8",
      "incomplete_value": true,
      "site": "00bd8be8",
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
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd8e48",
      "incomplete_value": true,
      "site": "00bd8e48",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd8bc4",
      "incomplete_value": true,
      "site": "00bd8bc4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd8e50",
      "incomplete_value": false,
      "site": "00bd8e64",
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
            "const:222:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8bcc",
      "incomplete_value": false,
      "site": "00bd8be0",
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
            "const:2ad:8"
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
      "00bd8e40",
      "READ",
      [
        "storage",
        "01127d28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8e50",
      "PARAM",
      [
        "storage",
        "002ac2ad",
        null,
        "string"
      ]
    ],
    [
      "00bd8e6c",
      "WRITE",
      [
        "storage",
        "01127d28",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd8e40",
      "READ",
      [
        "storage",
        "01127fa8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8e50",
      "PARAM",
      [
        "storage",
        "002ac222",
        null,
        "string"
      ]
    ],
    [
      "00bd8e6c",
      "WRITE",
      [
        "storage",
        "01127fa8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd8be0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8ba8.md#insn-00bd8be0) · [`00bd8be8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8ba8.md#insn-00bd8be8) · [`00bd8bbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8ba8.md#insn-00bd8bbc)
- 新版 [`00bd8e64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8e2c.md#insn-00bd8e64) · [`00bd8e6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8e2c.md#insn-00bd8e6c) · [`00bd8e40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8e2c.md#insn-00bd8e40)

~~~diff
- 00bd8be0 ["INT_ADD", "register:40f0:8", ["const:bd8be0:8", "const:4:8"]]
- 00bd8be0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd8e64 ["INT_ADD", "register:40f0:8", ["const:bd8e64:8", "const:4:8"]]
+ 00bd8e64 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd8be0 bytes f40c0294
+ 00bd8e64 bytes f70c0294
- 00bd8be8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d28:8"]]
- 00bd8be8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd8e6c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:fa8:8"]]
+ 00bd8e6c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd8be8 bytes 809606f9
+ 00bd8e6c bytes 80d607f9
- 00bd8bbc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d28:8"]]
- 00bd8bbc ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd8e40 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:fa8:8"]]
+ 00bd8e40 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd8bbc bytes 819646f9
+ 00bd8e40 bytes 81d647f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4284682410700861acdd35979399d5cd"></a>

### [`00bd8c18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8c18.md) → [`00bd8e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8e9c.md) _ZN8firebase4auth8auth_idp11GetMethodIdENS1_6MethodE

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
      "definition_site": "00bd8eb8",
      "incomplete_value": false,
      "site": "00bd8ebc",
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
      "definition_site": "00bd8c34",
      "incomplete_value": false,
      "site": "00bd8c38",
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
      "definition_site": "00bd8ec8",
      "incomplete_value": true,
      "site": "00bd8ed4",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bd8c44",
      "incomplete_value": true,
      "site": "00bd8c50",
      "value": [
        "LOAD",
        "8",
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
      "00bd8eb8",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bd8ec8",
      "DATA",
      [
        "storage",
        "01127d38",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd8eb8",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bd8ec8",
      "DATA",
      [
        "storage",
        "01127fb8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd8c38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8c18.md#insn-00bd8c38) · [`00bd8c34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8c18.md#insn-00bd8c34) · [`00bd8c40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8c18.md#insn-00bd8c40)
- 新版 [`00bd8ebc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8e9c.md#insn-00bd8ebc) · [`00bd8eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8e9c.md#insn-00bd8eb8) · [`00bd8ec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8e9c.md#insn-00bd8ec4)

~~~diff
- 00bd8c38 ["INT_ADD", "register:40f0:8", ["const:bd8c38:8", "const:4:8"]]
- 00bd8c38 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd8ebc ["INT_ADD", "register:40f0:8", ["const:bd8ebc:8", "const:4:8"]]
+ 00bd8ebc ["CALL", null, ["callee:00c5c330:8"]]
- 00bd8c38 bytes 1a0d0294
+ 00bd8ebc bytes 1d0d0294
- 00bd8c34 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bd8c34 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd8c34 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd8c34 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd8eb8 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bd8eb8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd8eb8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd8eb8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd8c34 bytes 008c1191
+ 00bd8eb8 bytes 00600f91
- 00bd8c40 ["COPY", "tmp:0:8", ["const:d38:8"]]
- 00bd8c40 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd8c40 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd8c40 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd8ec4 ["COPY", "tmp:0:8", ["const:fb8:8"]]
+ 00bd8ec4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd8ec4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd8ec4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd8c40 bytes 08e13491
+ 00bd8ec4 bytes 08e13e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d2cb5a7c28cc8301a53ebc4f50babe13"></a>

### [`00bd8c54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8c54.md) → [`00bd8ed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8ed8.md) _ZN8firebase4auth8auth_idp13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd8f18",
      "incomplete_value": true,
      "site": "00bd8f18",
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
      "definition_site": "00bd8c94",
      "incomplete_value": true,
      "site": "00bd8c94",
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
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd8ef4",
      "incomplete_value": true,
      "site": "00bd8ef4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd8c70",
      "incomplete_value": true,
      "site": "00bd8c70",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd8efc",
      "incomplete_value": false,
      "site": "00bd8f10",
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
            "const:222:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8c78",
      "incomplete_value": false,
      "site": "00bd8c8c",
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
            "const:2ad:8"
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
      "00bd8eec",
      "READ",
      [
        "storage",
        "01127d28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8efc",
      "PARAM",
      [
        "storage",
        "002ac2ad",
        null,
        "string"
      ]
    ],
    [
      "00bd8f18",
      "WRITE",
      [
        "storage",
        "01127d28",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd8eec",
      "READ",
      [
        "storage",
        "01127fa8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8efc",
      "PARAM",
      [
        "storage",
        "002ac222",
        null,
        "string"
      ]
    ],
    [
      "00bd8f18",
      "WRITE",
      [
        "storage",
        "01127fa8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd8c8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8c54.md#insn-00bd8c8c) · [`00bd8c94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8c54.md#insn-00bd8c94) · [`00bd8c68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8c54.md#insn-00bd8c68)
- 新版 [`00bd8f10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8ed8.md#insn-00bd8f10) · [`00bd8f18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8ed8.md#insn-00bd8f18) · [`00bd8eec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8ed8.md#insn-00bd8eec)

~~~diff
- 00bd8c8c ["INT_ADD", "register:40f0:8", ["const:bd8c8c:8", "const:4:8"]]
- 00bd8c8c ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd8f10 ["INT_ADD", "register:40f0:8", ["const:bd8f10:8", "const:4:8"]]
+ 00bd8f10 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd8c8c bytes c90c0294
+ 00bd8f10 bytes cc0c0294
- 00bd8c94 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d28:8"]]
- 00bd8c94 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd8f18 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:fa8:8"]]
+ 00bd8f18 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd8c94 bytes 809606f9
+ 00bd8f18 bytes 80d607f9
- 00bd8c68 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d28:8"]]
- 00bd8c68 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd8eec ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:fa8:8"]]
+ 00bd8eec ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd8c68 bytes 819646f9
+ 00bd8eec bytes 81d647f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-da7bd631a3f3ee4b4c6793837f06c0fd"></a>

### [`00bd8cc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8cc4.md) → [`00bd8f48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8f48.md) _ZN8firebase4auth8auth_idp10GetFieldIdENS1_5FieldE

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
      "definition_site": "00bd8f64",
      "incomplete_value": false,
      "site": "00bd8f68",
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
      "definition_site": "00bd8ce0",
      "incomplete_value": false,
      "site": "00bd8ce4",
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
      "definition_site": "00bd8f74",
      "incomplete_value": true,
      "site": "00bd8f80",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bd8cf0",
      "incomplete_value": true,
      "site": "00bd8cfc",
      "value": [
        "LOAD",
        "8",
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
      "00bd8f64",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bd8f74",
      "DATA",
      [
        "storage",
        "01127d40",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd8f64",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bd8f74",
      "DATA",
      [
        "storage",
        "01127fc0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd8ce4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8cc4.md#insn-00bd8ce4) · [`00bd8ce0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8cc4.md#insn-00bd8ce0) · [`00bd8cec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8cc4.md#insn-00bd8cec)
- 新版 [`00bd8f68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8f48.md#insn-00bd8f68) · [`00bd8f64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8f48.md#insn-00bd8f64) · [`00bd8f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8f48.md#insn-00bd8f70)

~~~diff
- 00bd8ce4 ["INT_ADD", "register:40f0:8", ["const:bd8ce4:8", "const:4:8"]]
- 00bd8ce4 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd8f68 ["INT_ADD", "register:40f0:8", ["const:bd8f68:8", "const:4:8"]]
+ 00bd8f68 ["CALL", null, ["callee:00c5c330:8"]]
- 00bd8ce4 bytes ef0c0294
+ 00bd8f68 bytes f20c0294
- 00bd8ce0 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bd8ce0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd8ce0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd8ce0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd8f64 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bd8f64 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd8f64 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd8f64 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd8ce0 bytes 00681891
+ 00bd8f64 bytes 003c1691
- 00bd8cec ["COPY", "tmp:0:8", ["const:d40:8"]]
- 00bd8cec ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd8cec ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd8cec ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd8f70 ["COPY", "tmp:0:8", ["const:fc0:8"]]
+ 00bd8f70 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd8f70 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd8f70 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd8cec bytes 08013591
+ 00bd8f70 bytes 08013f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9d1ee6d47de9594baab27ee33a828897"></a>

### [`00bd8d00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8d00.md) → [`00bd8f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8f84.md) _ZN8firebase4auth8user_idp19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS_4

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
      "definition_site": "00bd8fb0",
      "incomplete_value": true,
      "site": "00bd8fb0",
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
            "const:fc8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8d2c",
      "incomplete_value": true,
      "site": "00bd8d2c",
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
            "const:d48:8"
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
      "definition_site": "00bd8f98",
      "incomplete_value": true,
      "site": "00bd8f98",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd8d14",
      "incomplete_value": true,
      "site": "00bd8d14",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd8fa4",
      "incomplete_value": false,
      "site": "00bd8fa8",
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
      "definition_site": "00bd8d20",
      "incomplete_value": false,
      "site": "00bd8d24",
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
      "00bd8f94",
      "READ",
      [
        "storage",
        "01127d48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8fa4",
      "PARAM",
      [
        "storage",
        "002a9983",
        null,
        "string"
      ]
    ],
    [
      "00bd8fb0",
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
      "00bd8f94",
      "READ",
      [
        "storage",
        "01127fc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8fa4",
      "PARAM",
      [
        "storage",
        "002a98f8",
        null,
        "string"
      ]
    ],
    [
      "00bd8fb0",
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

- 旧版 [`00bd8d24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8d00.md#insn-00bd8d24) · [`00bd8d2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8d00.md#insn-00bd8d2c) · [`00bd8d10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8d00.md#insn-00bd8d10)
- 新版 [`00bd8fa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8f84.md#insn-00bd8fa8) · [`00bd8fb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8f84.md#insn-00bd8fb0) · [`00bd8f94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8f84.md#insn-00bd8f94)

~~~diff
- 00bd8d24 ["INT_ADD", "register:40f0:8", ["const:bd8d24:8", "const:4:8"]]
- 00bd8d24 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd8fa8 ["INT_ADD", "register:40f0:8", ["const:bd8fa8:8", "const:4:8"]]
+ 00bd8fa8 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd8d24 bytes a30c0294
+ 00bd8fa8 bytes a60c0294
- 00bd8d2c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d48:8"]]
- 00bd8d2c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd8fb0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fc8:8"]]
+ 00bd8fb0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd8d2c bytes 60a606f9
+ 00bd8fb0 bytes 60e607f9
- 00bd8d10 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d48:8"]]
- 00bd8d10 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd8f94 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fc8:8"]]
+ 00bd8f94 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd8d10 bytes 68a646f9
+ 00bd8f94 bytes 68e647f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6415dbc8f57cfd4fad7f5c3b7fe7e91d"></a>

### [`00bd8d40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8d40.md) → [`00bd8fc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8fc4.md) _ZN8firebase4auth8user_idp19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00bd8ff0",
      "incomplete_value": true,
      "site": "00bd8ff0",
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
            "const:fc8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8d6c",
      "incomplete_value": true,
      "site": "00bd8d6c",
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
            "const:d48:8"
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
      "definition_site": "00bd8fd8",
      "incomplete_value": true,
      "site": "00bd8fd8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd8d54",
      "incomplete_value": true,
      "site": "00bd8d54",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd8fe0",
      "incomplete_value": false,
      "site": "00bd8fe8",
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
      "definition_site": "00bd8d5c",
      "incomplete_value": false,
      "site": "00bd8d64",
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
      "00bd8fd4",
      "READ",
      [
        "storage",
        "01127d48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8fe0",
      "PARAM",
      [
        "storage",
        "002a9983",
        null,
        "string"
      ]
    ],
    [
      "00bd8ff0",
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
      "00bd8fd4",
      "READ",
      [
        "storage",
        "01127fc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd8fe0",
      "PARAM",
      [
        "storage",
        "002a98f8",
        null,
        "string"
      ]
    ],
    [
      "00bd8ff0",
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

- 旧版 [`00bd8d64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8d40.md#insn-00bd8d64) · [`00bd8d6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8d40.md#insn-00bd8d6c) · [`00bd8d50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8d40.md#insn-00bd8d50)
- 新版 [`00bd8fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8fc4.md#insn-00bd8fe8) · [`00bd8ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8fc4.md#insn-00bd8ff0) · [`00bd8fd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd8/00bd8fc4.md#insn-00bd8fd4)

~~~diff
- 00bd8d64 ["INT_ADD", "register:40f0:8", ["const:bd8d64:8", "const:4:8"]]
- 00bd8d64 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd8fe8 ["INT_ADD", "register:40f0:8", ["const:bd8fe8:8", "const:4:8"]]
+ 00bd8fe8 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd8d64 bytes 930c0294
+ 00bd8fe8 bytes 960c0294
- 00bd8d6c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d48:8"]]
- 00bd8d6c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd8ff0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fc8:8"]]
+ 00bd8ff0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd8d6c bytes 60a606f9
+ 00bd8ff0 bytes 60e607f9
- 00bd8d50 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d48:8"]]
- 00bd8d50 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd8fd4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fc8:8"]]
+ 00bd8fd4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd8d50 bytes 68a646f9
+ 00bd8fd4 bytes 68e647f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-100c5029b7dbbc8c7ceaa4af678ff71e"></a>

### [`00bd8d80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8d80.md) → [`00bd9004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9004.md) _ZN8firebase4auth8user_idp10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bd9034",
      "incomplete_value": true,
      "site": "00bd9034",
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
            "const:fc8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8db0",
      "incomplete_value": true,
      "site": "00bd8db0",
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
            "const:d48:8"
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
      "definition_site": "00bd9018",
      "incomplete_value": true,
      "site": "00bd9018",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd8d94",
      "incomplete_value": true,
      "site": "00bd8d94",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd9024",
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
            "const:8f8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8da0",
      "incomplete_value": false,
      "site": "00bd8da8",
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
      "00bd9014",
      "READ",
      [
        "storage",
        "01127d48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd9024",
      "PARAM",
      [
        "storage",
        "002a9983",
        null,
        "string"
      ]
    ],
    [
      "00bd9034",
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
      "00bd9014",
      "READ",
      [
        "storage",
        "01127fc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd9024",
      "PARAM",
      [
        "storage",
        "002a98f8",
        null,
        "string"
      ]
    ],
    [
      "00bd9034",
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

- 旧版 [`00bd8da8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8d80.md#insn-00bd8da8) · [`00bd8db0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8d80.md#insn-00bd8db0) · [`00bd8d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8d80.md#insn-00bd8d90)
- 新版 [`00bd902c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9004.md#insn-00bd902c) · [`00bd9034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9004.md#insn-00bd9034) · [`00bd9014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9004.md#insn-00bd9014)

~~~diff
- 00bd8da8 ["INT_ADD", "register:40f0:8", ["const:bd8da8:8", "const:4:8"]]
- 00bd8da8 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd902c ["INT_ADD", "register:40f0:8", ["const:bd902c:8", "const:4:8"]]
+ 00bd902c ["CALL", null, ["callee:00c5c240:8"]]
- 00bd8da8 bytes 820c0294
+ 00bd902c bytes 850c0294
- 00bd8db0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d48:8"]]
- 00bd8db0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd9034 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fc8:8"]]
+ 00bd9034 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd8db0 bytes 60a606f9
+ 00bd9034 bytes 60e607f9
- 00bd8d90 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d48:8"]]
- 00bd8d90 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd9014 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fc8:8"]]
+ 00bd9014 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd8d90 bytes 68a646f9
+ 00bd9014 bytes 68e647f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-23075ad0ab478b72819b60166cd13b13"></a>

### [`00bd8dc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8dc4.md) → [`00bd9048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9048.md) _ZN8firebase4auth8user_idp10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd9078",
      "incomplete_value": true,
      "site": "00bd9078",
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
            "const:fc8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd8df4",
      "incomplete_value": true,
      "site": "00bd8df4",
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
            "const:d48:8"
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
    "old": {
      "definition_site": "00bd8dd8",
      "incomplete_value": true,
      "site": "00bd8dd8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bd9064",
      "incomplete_value": false,
      "site": "00bd9070",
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
      "definition_site": "00bd8de0",
      "incomplete_value": false,
      "site": "00bd8dec",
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
      "00bd9058",
      "READ",
      [
        "storage",
        "01127d48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd9064",
      "PARAM",
      [
        "storage",
        "002a9983",
        null,
        "string"
      ]
    ],
    [
      "00bd9078",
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
      "00bd9058",
      "READ",
      [
        "storage",
        "01127fc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd9064",
      "PARAM",
      [
        "storage",
        "002a98f8",
        null,
        "string"
      ]
    ],
    [
      "00bd9078",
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

- 旧版 [`00bd8dec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8dc4.md#insn-00bd8dec) · [`00bd8df4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8dc4.md#insn-00bd8df4) · [`00bd8dd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd8/00bd8dc4.md#insn-00bd8dd4)
- 新版 [`00bd9070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9048.md#insn-00bd9070) · [`00bd9078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9048.md#insn-00bd9078) · [`00bd9058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd9/00bd9048.md#insn-00bd9058)

~~~diff
- 00bd8dec ["INT_ADD", "register:40f0:8", ["const:bd8dec:8", "const:4:8"]]
- 00bd8dec ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd9070 ["INT_ADD", "register:40f0:8", ["const:bd9070:8", "const:4:8"]]
+ 00bd9070 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd8dec bytes 710c0294
+ 00bd9070 bytes 740c0294
- 00bd8df4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d48:8"]]
- 00bd8df4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd9078 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fc8:8"]]
+ 00bd9078 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd8df4 bytes 60a606f9
+ 00bd9078 bytes 60e607f9
- 00bd8dd4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d48:8"]]
- 00bd8dd4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd9058 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fc8:8"]]
+ 00bd9058 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd8dd4 bytes 68a646f9
+ 00bd9058 bytes 68e647f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

