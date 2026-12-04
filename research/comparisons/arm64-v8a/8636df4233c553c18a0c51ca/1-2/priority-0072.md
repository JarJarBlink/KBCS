# v16.0.3 → v16.0.4 · 最優先の変更候補 (72)

[一覧の目次](README.md)

<a id="compare-8c542010d56596f7b6cffbcfe1e6fde2"></a>

### [`00b488e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b488e8.md) → [`00b48b6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48b6c.md) _ZN8firebase4util10array_list10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00b48b9c",
      "incomplete_value": true,
      "site": "00b48b9c",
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
            "const:b70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48918",
      "incomplete_value": true,
      "site": "00b48918",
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
            "const:8f0:8"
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
      "definition_site": "00b48b80",
      "incomplete_value": true,
      "site": "00b48b80",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b488fc",
      "incomplete_value": true,
      "site": "00b488fc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b48b88",
      "incomplete_value": false,
      "site": "00b48b94",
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
            "const:f8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48904",
      "incomplete_value": false,
      "site": "00b48910",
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
            "const:210:8"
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
      "00b48b7c",
      "READ",
      [
        "storage",
        "011268f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b48b88",
      "PARAM",
      [
        "storage",
        "002a7210",
        null,
        "string"
      ]
    ],
    [
      "00b48b9c",
      "WRITE",
      [
        "storage",
        "011268f0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b48b7c",
      "READ",
      [
        "storage",
        "01126b70",
        null,
        "undefined8"
      ]
    ],
    [
      "00b48b88",
      "PARAM",
      [
        "storage",
        "002a70f8",
        null,
        "string"
      ]
    ],
    [
      "00b48b9c",
      "WRITE",
      [
        "storage",
        "01126b70",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48910`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b488e8.md#insn-00b48910) · [`00b48918`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b488e8.md#insn-00b48918) · [`00b488f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b488e8.md#insn-00b488f8)
- 新版 [`00b48b94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48b6c.md#insn-00b48b94) · [`00b48b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48b6c.md#insn-00b48b9c) · [`00b48b7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48b6c.md#insn-00b48b7c)

~~~diff
- 00b48910 ["INT_ADD", "register:40f0:8", ["const:b48910:8", "const:4:8"]]
- 00b48910 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b48b94 ["INT_ADD", "register:40f0:8", ["const:b48b94:8", "const:4:8"]]
+ 00b48b94 ["CALL", null, ["callee:00c5c240:8"]]
- 00b48910 bytes a84d0494
+ 00b48b94 bytes ab4d0494
- 00b48918 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8f0:8"]]
- 00b48918 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b48b9c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b70:8"]]
+ 00b48b9c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b48918 bytes 607a04f9
+ 00b48b9c bytes 60ba05f9
- 00b488f8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8f0:8"]]
- 00b488f8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b48b7c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b70:8"]]
+ 00b48b7c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b488f8 bytes 687a44f9
+ 00b48b7c bytes 68ba45f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-03d87101b504697d6799e0bbeed847db"></a>

### [`00b48938`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48938.md) → [`00b48bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48bbc.md) _ZN8firebase4util10array_list15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 94.87% / 新版 94.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b48c44",
      "incomplete_value": true,
      "site": "00b48c44",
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
            "const:b78:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b489c0",
      "incomplete_value": true,
      "site": "00b489c0",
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
            "const:8f8:8"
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
      "definition_site": "00b48bf0",
      "incomplete_value": true,
      "site": "00b48bfc",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1126000:8"
              ],
              [
                "leaf",
                "const:b70:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4896c",
      "incomplete_value": true,
      "site": "00b48978",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1126000:8"
              ],
              [
                "leaf",
                "const:8f0:8"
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
      "00b48bd0",
      "READ",
      [
        "storage",
        "011268f8",
        null,
        "undefined1"
      ]
    ],
    [
      "00b48bf0",
      "READ",
      [
        "storage",
        "011268f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b48c44",
      "WRITE",
      [
        "storage",
        "011268f8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b48bd0",
      "READ",
      [
        "storage",
        "01126b78",
        null,
        "undefined1"
      ]
    ],
    [
      "00b48bf0",
      "READ",
      [
        "storage",
        "01126b70",
        null,
        "undefined8"
      ]
    ],
    [
      "00b48c44",
      "WRITE",
      [
        "storage",
        "01126b78",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48978`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48938.md#insn-00b48978) · [`00b489c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48938.md#insn-00b489c0) · [`00b4894c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48938.md#insn-00b4894c)
- 新版 [`00b48bfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48bbc.md#insn-00b48bfc) · [`00b48c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48bbc.md#insn-00b48c44) · [`00b48bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48bbc.md#insn-00b48bd0)

~~~diff
- 00b48978 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b48978 ["INT_ADD", "register:40f0:8", ["const:b48978:8", "const:4:8"]]
- 00b48978 ["CALLIND", null, ["register:0:8"]]
+ 00b48bfc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b48bfc ["INT_ADD", "register:40f0:8", ["const:b48bfc:8", "const:4:8"]]
+ 00b48bfc ["CALLIND", null, ["register:0:8"]]
- 00b48978 bytes 00013fd6
+ 00b48bfc bytes 00013fd6
- 00b489c0 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b489c0 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:8f8:8"]]
- 00b489c0 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b48c44 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b48c44 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:b78:8"]]
+ 00b48c44 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b489c0 bytes a0e22339
+ 00b48c44 bytes a0e22d39
- 00b4894c ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:8f8:8"]]
- 00b4894c ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00b4894c ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00b48bd0 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:b78:8"]]
+ 00b48bd0 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00b48bd0 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00b4894c bytes a8e26339
+ 00b48bd0 bytes a8e26d39
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ce1cf6b75d62592389f633baf07faff5"></a>

### [`00b489d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b489d4.md) → [`00b48c58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48c58.md) _ZN8firebase4util10array_list12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 92.50% / 新版 92.50%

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
      "definition_site": "00b48c94",
      "incomplete_value": true,
      "site": "00b48c94",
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
            "const:b78:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48a10",
      "incomplete_value": true,
      "site": "00b48a10",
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
            "const:8f8:8"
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
      "definition_site": "00b48ce4",
      "incomplete_value": true,
      "site": "00b48ce4",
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
            "const:b70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48a60",
      "incomplete_value": true,
      "site": "00b48a60",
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
            "const:8f0:8"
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
      "definition_site": "00b48c70",
      "incomplete_value": true,
      "site": "00b48c70",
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
      "definition_site": "00b489ec",
      "incomplete_value": true,
      "site": "00b489ec",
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
      "00b48c6c",
      "READ",
      [
        "storage",
        "011268f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b48c78",
      "READ",
      [
        "storage",
        "011268f8",
        null,
        "undefined1"
      ]
    ],
    [
      "00b48c94",
      "WRITE",
      [
        "storage",
        "011268f8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b48c6c",
      "READ",
      [
        "storage",
        "01126b70",
        null,
        "undefined8"
      ]
    ],
    [
      "00b48c78",
      "READ",
      [
        "storage",
        "01126b78",
        null,
        "undefined1"
      ]
    ],
    [
      "00b48c94",
      "WRITE",
      [
        "storage",
        "01126b78",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48a10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b489d4.md#insn-00b48a10) · [`00b48a5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b489d4.md#insn-00b48a5c) · [`00b48a60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b489d4.md#insn-00b48a60)
- 新版 [`00b48c94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48c58.md#insn-00b48c94) · [`00b48ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48c58.md#insn-00b48ce0) · [`00b48ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48c58.md#insn-00b48ce4)

~~~diff
- 00b48a10 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b48a10 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b48a10 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:8f8:8"]]
- 00b48a10 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b48c94 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b48c94 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b48c94 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:b78:8"]]
+ 00b48c94 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b48a10 bytes bfe22339
+ 00b48c94 bytes bfe22d39
- 00b48a5c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b48a5c ["INT_ADD", "register:40f0:8", ["const:b48a5c:8", "const:4:8"]]
- 00b48a5c ["CALLIND", null, ["register:0:8"]]
+ 00b48ce0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b48ce0 ["INT_ADD", "register:40f0:8", ["const:b48ce0:8", "const:4:8"]]
+ 00b48ce0 ["CALLIND", null, ["register:0:8"]]
- 00b48a5c bytes 00013fd6
+ 00b48ce0 bytes 00013fd6
- 00b48a60 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:8f0:8"]]
- 00b48a60 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b48a60 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b48ce4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b70:8"]]
+ 00b48ce4 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b48ce4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b48a60 bytes 9f7a04f9
+ 00b48ce4 bytes 9fba05f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-00c896485818eca1e50866077726fb05"></a>

### [`00b48a74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48a74.md) → [`00b48cf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48cf8.md) _ZN8firebase4util10array_list14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b48d38",
      "incomplete_value": true,
      "site": "00b48d38",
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
            "const:b70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48ab4",
      "incomplete_value": true,
      "site": "00b48ab4",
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
            "const:8f0:8"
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
      "definition_site": "00b48d14",
      "incomplete_value": true,
      "site": "00b48d14",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48a90",
      "incomplete_value": true,
      "site": "00b48a90",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b48d1c",
      "incomplete_value": false,
      "site": "00b48d30",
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
            "const:f8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48a98",
      "incomplete_value": false,
      "site": "00b48aac",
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
            "const:210:8"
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
      "00b48d0c",
      "READ",
      [
        "storage",
        "011268f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b48d1c",
      "PARAM",
      [
        "storage",
        "002a7210",
        null,
        "string"
      ]
    ],
    [
      "00b48d38",
      "WRITE",
      [
        "storage",
        "011268f0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b48d0c",
      "READ",
      [
        "storage",
        "01126b70",
        null,
        "undefined8"
      ]
    ],
    [
      "00b48d1c",
      "PARAM",
      [
        "storage",
        "002a70f8",
        null,
        "string"
      ]
    ],
    [
      "00b48d38",
      "WRITE",
      [
        "storage",
        "01126b70",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48aac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48a74.md#insn-00b48aac) · [`00b48ab4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48a74.md#insn-00b48ab4) · [`00b48a88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48a74.md#insn-00b48a88)
- 新版 [`00b48d30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48cf8.md#insn-00b48d30) · [`00b48d38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48cf8.md#insn-00b48d38) · [`00b48d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48cf8.md#insn-00b48d0c)

~~~diff
- 00b48aac ["INT_ADD", "register:40f0:8", ["const:b48aac:8", "const:4:8"]]
- 00b48aac ["CALL", null, ["callee:00c5c240:8"]]
+ 00b48d30 ["INT_ADD", "register:40f0:8", ["const:b48d30:8", "const:4:8"]]
+ 00b48d30 ["CALL", null, ["callee:00c5c240:8"]]
- 00b48aac bytes 414d0494
+ 00b48d30 bytes 444d0494
- 00b48ab4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:8f0:8"]]
- 00b48ab4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b48d38 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b70:8"]]
+ 00b48d38 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b48ab4 bytes 807a04f9
+ 00b48d38 bytes 80ba05f9
- 00b48a88 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:8f0:8"]]
- 00b48a88 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b48d0c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b70:8"]]
+ 00b48d0c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b48a88 bytes 817a44f9
+ 00b48d0c bytes 81ba45f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a5ec22b94aa187633cd9988765356761"></a>

### [`00b48ae4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48ae4.md) → [`00b48d68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48d68.md) _ZN8firebase4util10array_list11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5bf50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bf50.md) · 呼出先 1件 [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 1件 [`00c5c1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c1e0.md) · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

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
      "definition_site": "00b48d84",
      "incomplete_value": false,
      "site": "00b48d88",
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
      "definition_site": "00b48b00",
      "incomplete_value": false,
      "site": "00b48b04",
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
      "definition_site": "00b48d94",
      "incomplete_value": true,
      "site": "00b48da0",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b48b10",
      "incomplete_value": true,
      "site": "00b48b1c",
      "value": [
        "LOAD",
        "8",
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
      "00b48d84",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00b48d94",
      "DATA",
      [
        "storage",
        "01126900",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b48d84",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b48d94",
      "DATA",
      [
        "storage",
        "01126b80",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48b04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48ae4.md#insn-00b48b04) · [`00b48b00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48ae4.md#insn-00b48b00) · [`00b48b0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48ae4.md#insn-00b48b0c)
- 新版 [`00b48d88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48d68.md#insn-00b48d88) · [`00b48d84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48d68.md#insn-00b48d84) · [`00b48d90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48d68.md#insn-00b48d90)

~~~diff
- 00b48b04 ["INT_ADD", "register:40f0:8", ["const:b48b04:8", "const:4:8"]]
- 00b48b04 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b48d88 ["INT_ADD", "register:40f0:8", ["const:b48d88:8", "const:4:8"]]
+ 00b48d88 ["CALL", null, ["callee:00c5c330:8"]]
- 00b48b04 bytes 674d0494
+ 00b48d88 bytes 6a4d0494
- 00b48b00 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00b48b00 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b48b00 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b48b00 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b48d84 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00b48d84 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b48d84 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b48d84 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b48b00 bytes 008c1191
+ 00b48d84 bytes 00600f91
- 00b48b0c ["COPY", "tmp:0:8", ["const:900:8"]]
- 00b48b0c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b48b0c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b48b0c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b48d90 ["COPY", "tmp:0:8", ["const:b80:8"]]
+ 00b48d90 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b48d90 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b48d90 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b48b0c bytes 08012491
+ 00b48d90 bytes 08012e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0c9f246223b237edba2161b32e16c797"></a>

### [`00b48b20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48b20.md) → [`00b48da4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48da4.md) _ZN8firebase4util10array_list13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b48de4",
      "incomplete_value": true,
      "site": "00b48de4",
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
            "const:b70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48b60",
      "incomplete_value": true,
      "site": "00b48b60",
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
            "const:8f0:8"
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
      "definition_site": "00b48dc0",
      "incomplete_value": true,
      "site": "00b48dc0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48b3c",
      "incomplete_value": true,
      "site": "00b48b3c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b48dc8",
      "incomplete_value": false,
      "site": "00b48ddc",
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
            "const:f8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48b44",
      "incomplete_value": false,
      "site": "00b48b58",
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
            "const:210:8"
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
      "00b48db8",
      "READ",
      [
        "storage",
        "011268f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b48dc8",
      "PARAM",
      [
        "storage",
        "002a7210",
        null,
        "string"
      ]
    ],
    [
      "00b48de4",
      "WRITE",
      [
        "storage",
        "011268f0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b48db8",
      "READ",
      [
        "storage",
        "01126b70",
        null,
        "undefined8"
      ]
    ],
    [
      "00b48dc8",
      "PARAM",
      [
        "storage",
        "002a70f8",
        null,
        "string"
      ]
    ],
    [
      "00b48de4",
      "WRITE",
      [
        "storage",
        "01126b70",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48b58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48b20.md#insn-00b48b58) · [`00b48b60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48b20.md#insn-00b48b60) · [`00b48b34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48b20.md#insn-00b48b34)
- 新版 [`00b48ddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48da4.md#insn-00b48ddc) · [`00b48de4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48da4.md#insn-00b48de4) · [`00b48db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48da4.md#insn-00b48db8)

~~~diff
- 00b48b58 ["INT_ADD", "register:40f0:8", ["const:b48b58:8", "const:4:8"]]
- 00b48b58 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b48ddc ["INT_ADD", "register:40f0:8", ["const:b48ddc:8", "const:4:8"]]
+ 00b48ddc ["CALL", null, ["callee:00c5c240:8"]]
- 00b48b58 bytes 164d0494
+ 00b48ddc bytes 194d0494
- 00b48b60 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:8f0:8"]]
- 00b48b60 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b48de4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b70:8"]]
+ 00b48de4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b48b60 bytes 807a04f9
+ 00b48de4 bytes 80ba05f9
- 00b48b34 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:8f0:8"]]
- 00b48b34 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b48db8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b70:8"]]
+ 00b48db8 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b48b34 bytes 817a44f9
+ 00b48db8 bytes 81ba45f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0c653f9dc93b3d31b9c77b3a3f0755b5"></a>

### [`00b48bcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48bcc.md) → [`00b48e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48e50.md) _ZN8firebase4util21asset_file_descriptor19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocat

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
      "definition_site": "00b48e7c",
      "incomplete_value": true,
      "site": "00b48e7c",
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
            "const:ba0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48bf8",
      "incomplete_value": true,
      "site": "00b48bf8",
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
            "const:920:8"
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
      "definition_site": "00b48e64",
      "incomplete_value": true,
      "site": "00b48e64",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48be0",
      "incomplete_value": true,
      "site": "00b48be0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00b48be0"
      ],
      [
        "FALL_THROUGH",
        "00b48e64"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00b48e64",
      "incomplete_value": true,
      "site": "00b48e7c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48be0",
      "incomplete_value": true,
      "site": "00b48bf8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b48e60",
      "READ",
      [
        "storage",
        "01126920",
        null,
        "undefined8"
      ]
    ],
    [
      "00b48e7c",
      "WRITE",
      [
        "storage",
        "01126920",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b48e60",
      "READ",
      [
        "storage",
        "01126ba0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b48e7c",
      "WRITE",
      [
        "storage",
        "01126ba0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48bf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48bcc.md#insn-00b48bf8) · [`00b48bdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48bcc.md#insn-00b48bdc) · [`00b48bf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48bcc.md#insn-00b48bf0)
- 新版 [`00b48e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48e50.md#insn-00b48e7c) · [`00b48e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48e50.md#insn-00b48e60) · [`00b48e74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48e50.md#insn-00b48e74)

~~~diff
- 00b48bf8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:920:8"]]
- 00b48bf8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b48e7c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ba0:8"]]
+ 00b48e7c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b48bf8 bytes 609204f9
+ 00b48e7c bytes 60d205f9
- 00b48bdc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:920:8"]]
- 00b48bdc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b48e60 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ba0:8"]]
+ 00b48e60 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b48bdc bytes 689244f9
+ 00b48e60 bytes 68d245f9
- 00b48bf0 ["INT_ADD", "register:40f0:8", ["const:b48bf0:8", "const:4:8"]]
- 00b48bf0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b48e74 ["INT_ADD", "register:40f0:8", ["const:b48e74:8", "const:4:8"]]
+ 00b48e74 ["CALL", null, ["callee:00c5c240:8"]]
- 00b48bf0 bytes f04c0494
+ 00b48e74 bytes f34c0494
~~~


<a id="compare-1bd30348994ff6b28f7c161389b6b795"></a>

### [`00b48c0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48c0c.md) → [`00b48e90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48e90.md) _ZN8firebase4util21asset_file_descriptor19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocat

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
      "definition_site": "00b48ebc",
      "incomplete_value": true,
      "site": "00b48ebc",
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
            "const:ba0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48c38",
      "incomplete_value": true,
      "site": "00b48c38",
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
            "const:920:8"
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
      "definition_site": "00b48ea4",
      "incomplete_value": true,
      "site": "00b48ea4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48c20",
      "incomplete_value": true,
      "site": "00b48c20",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00b48c20"
      ],
      [
        "FALL_THROUGH",
        "00b48ea4"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00b48ea4",
      "incomplete_value": true,
      "site": "00b48ebc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48c20",
      "incomplete_value": true,
      "site": "00b48c38",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b48ea0",
      "READ",
      [
        "storage",
        "01126920",
        null,
        "undefined8"
      ]
    ],
    [
      "00b48ebc",
      "WRITE",
      [
        "storage",
        "01126920",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b48ea0",
      "READ",
      [
        "storage",
        "01126ba0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b48ebc",
      "WRITE",
      [
        "storage",
        "01126ba0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48c38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48c0c.md#insn-00b48c38) · [`00b48c1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48c0c.md#insn-00b48c1c) · [`00b48c30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48c0c.md#insn-00b48c30)
- 新版 [`00b48ebc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48e90.md#insn-00b48ebc) · [`00b48ea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48e90.md#insn-00b48ea0) · [`00b48eb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48e90.md#insn-00b48eb4)

~~~diff
- 00b48c38 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:920:8"]]
- 00b48c38 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b48ebc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ba0:8"]]
+ 00b48ebc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b48c38 bytes 609204f9
+ 00b48ebc bytes 60d205f9
- 00b48c1c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:920:8"]]
- 00b48c1c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b48ea0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ba0:8"]]
+ 00b48ea0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b48c1c bytes 689244f9
+ 00b48ea0 bytes 68d245f9
- 00b48c30 ["INT_ADD", "register:40f0:8", ["const:b48c30:8", "const:4:8"]]
- 00b48c30 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b48eb4 ["INT_ADD", "register:40f0:8", ["const:b48eb4:8", "const:4:8"]]
+ 00b48eb4 ["CALL", null, ["callee:00c5c240:8"]]
- 00b48c30 bytes e04c0494
+ 00b48eb4 bytes e34c0494
~~~


<a id="compare-75b2a90d4579e342f15f8f926dac3162"></a>

### [`00b48c4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48c4c.md) → [`00b48ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48ed0.md) _ZN8firebase4util21asset_file_descriptor10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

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
      "definition_site": "00b48f00",
      "incomplete_value": true,
      "site": "00b48f00",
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
            "const:ba0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48c7c",
      "incomplete_value": true,
      "site": "00b48c7c",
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
            "const:920:8"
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
      "definition_site": "00b48ee4",
      "incomplete_value": true,
      "site": "00b48ee4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48c60",
      "incomplete_value": true,
      "site": "00b48c60",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00b48c60"
      ],
      [
        "FALL_THROUGH",
        "00b48ee4"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00b48ee4",
      "incomplete_value": true,
      "site": "00b48f00",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48c60",
      "incomplete_value": true,
      "site": "00b48c7c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b48ee0",
      "READ",
      [
        "storage",
        "01126920",
        null,
        "undefined8"
      ]
    ],
    [
      "00b48f00",
      "WRITE",
      [
        "storage",
        "01126920",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b48ee0",
      "READ",
      [
        "storage",
        "01126ba0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b48f00",
      "WRITE",
      [
        "storage",
        "01126ba0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48c7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48c4c.md#insn-00b48c7c) · [`00b48c5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48c4c.md#insn-00b48c5c) · [`00b48c74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48c4c.md#insn-00b48c74)
- 新版 [`00b48f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48ed0.md#insn-00b48f00) · [`00b48ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48ed0.md#insn-00b48ee0) · [`00b48ef8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48ed0.md#insn-00b48ef8)

~~~diff
- 00b48c7c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:920:8"]]
- 00b48c7c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b48f00 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ba0:8"]]
+ 00b48f00 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b48c7c bytes 609204f9
+ 00b48f00 bytes 60d205f9
- 00b48c5c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:920:8"]]
- 00b48c5c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b48ee0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ba0:8"]]
+ 00b48ee0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b48c5c bytes 689244f9
+ 00b48ee0 bytes 68d245f9
- 00b48c74 ["INT_ADD", "register:40f0:8", ["const:b48c74:8", "const:4:8"]]
- 00b48c74 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b48ef8 ["INT_ADD", "register:40f0:8", ["const:b48ef8:8", "const:4:8"]]
+ 00b48ef8 ["CALL", null, ["callee:00c5c240:8"]]
- 00b48c74 bytes cf4c0494
+ 00b48ef8 bytes d24c0494
~~~


<a id="compare-a6b542922813354955e1b8d7f86ba79e"></a>

### [`00b48c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48c90.md) → [`00b48f14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48f14.md) _ZN8firebase4util21asset_file_descriptor10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_condition_or_target, branch_value, cfg_edge_inventory, constant, control_flow, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 94.12% / 新版 94.12%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_store_alignment` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b48cc0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b48f44"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b48f28",
      "incomplete_value": true,
      "site": "00b48f28",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48ca4",
      "incomplete_value": true,
      "site": "00b48ca4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b48f24",
      "READ",
      [
        "storage",
        "01126920",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b48cc0",
      "WRITE",
      [
        "storage",
        "01126920",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b48f24",
      "READ",
      [
        "storage",
        "01126ba0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b48f44",
      "WRITE",
      [
        "storage",
        "01126ba0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48ca4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48c90.md#insn-00b48ca4) · [`00b48cc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48c90.md#insn-00b48cc0)
- 新版 [`00b48f28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48f14.md#insn-00b48f28) · [`00b48f44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48f14.md#insn-00b48f44)

~~~diff
- 00b48ca4 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b48ca4 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00b48f28 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b48f28 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b48ca4 bytes 080100b5
+ 00b48f28 bytes 080100b5
- 00b48cc0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:920:8"]]
- 00b48cc0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b48cc0 bytes 609204f9
+ 00b48f44 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ba0:8"]]
+ 00b48f44 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b48f44 bytes 60d205f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-018ec9eefcf2ffa1cf86dde86d1829fa"></a>

### [`00b48ce0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48ce0.md) → [`00b48f64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48f64.md) _ZN8firebase4util21asset_file_descriptor15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_call_alignment

命令の説明率　旧版 87.18% / 新版 87.18%

CFGの説明率　旧版 50.00% / 新版 57.14%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b48fec",
      "incomplete_value": true,
      "site": "00b48fec",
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
            "const:ba8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48d68",
      "incomplete_value": true,
      "site": "00b48d68",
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
            "const:928:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b48d20"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "00b48fa4"
    },
    "old": null
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b48f78",
      "READ",
      [
        "storage",
        "01126928",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:00b48d14",
      "READ",
      [
        "storage",
        "01126920",
        null,
        "undefined8"
      ]
    ],
    [
      "00b48fec",
      "WRITE",
      [
        "storage",
        "01126928",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b48f78",
      "READ",
      [
        "storage",
        "01126ba8",
        null,
        "undefined1"
      ]
    ],
    [
      "00b48f98",
      "READ",
      [
        "storage",
        "01126ba0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b48fec",
      "WRITE",
      [
        "storage",
        "01126ba8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48d20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48ce0.md#insn-00b48d20) · [`00b48d68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48ce0.md#insn-00b48d68)
- 新版 [`00b48fec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48f64.md#insn-00b48fec) · [`00b48fa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48f64.md#insn-00b48fa4)

~~~diff
- 00b48d20 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b48d20 ["INT_ADD", "register:40f0:8", ["const:b48d20:8", "const:4:8"]]
- 00b48d20 ["CALLIND", null, ["register:0:8"]]
- 00b48d20 bytes 00013fd6
- 00b48d68 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b48d68 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:928:8"]]
- 00b48d68 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b48fec ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b48fec ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:ba8:8"]]
+ 00b48fec ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b48d68 bytes a0a22439
+ 00b48fec bytes a0a22e39
+ 00b48fa4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b48fa4 ["INT_ADD", "register:40f0:8", ["const:b48fa4:8", "const:4:8"]]
+ 00b48fa4 ["CALLIND", null, ["register:0:8"]]
+ 00b48fa4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-35af96671d29ae21294b57ee74d9c0fd"></a>

### [`00b48d7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48d7c.md) → [`00b49000`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49000.md) _ZN8firebase4util21asset_file_descriptor12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, call, call_count, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 77.50% / 新版 77.50%

CFGの説明率　旧版 30.00% / 新版 30.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4903c",
      "incomplete_value": true,
      "site": "00b4903c",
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
            "const:ba8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48db8",
      "incomplete_value": true,
      "site": "00b48db8",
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
            "const:928:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b48e08"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4908c"
    },
    "old": null
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b49014",
      "READ",
      [
        "storage",
        "01126920",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b48d94",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b49090"
      ]
    ],
    [
      "00b49020",
      "READ",
      [
        "storage",
        "01126928",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b49014",
      "READ",
      [
        "storage",
        "01126ba0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b49018",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b49090"
      ]
    ],
    [
      "00b49020",
      "READ",
      [
        "storage",
        "01126ba8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48d94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48d7c.md#insn-00b48d94) · [`00b48db8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48d7c.md#insn-00b48db8) · [`00b48df0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48d7c.md#insn-00b48df0)
- 新版 [`00b4903c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49000.md#insn-00b4903c)

~~~diff
- 00b48d94 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b48d94 ["CBRANCH", null, ["local:b7:8", "tmp:0:1"]]
- 00b48d94 bytes c10300b4
- 00b48db8 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b48db8 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b48db8 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:928:8"]]
- 00b48db8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b4903c ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b4903c ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b4903c ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:ba8:8"]]
+ 00b4903c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b48db8 bytes bfa22439
+ 00b4903c bytes bfa22e39
- 00b48df0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b48df0 ["INT_ADD", "register:40f0:8", ["const:b48df0:8", "const:4:8"]]
- 00b48df0 ["CALLIND", null, ["register:0:8"]]
- 00b48df0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2a6aefde0fdf24e75114f43cd66523a3"></a>

### [`00b48e1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48e1c.md) → [`00b490a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b490a0.md) _ZN8firebase4util21asset_file_descriptor14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b490e0",
      "incomplete_value": true,
      "site": "00b490e0",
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
            "const:ba0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48e5c",
      "incomplete_value": true,
      "site": "00b48e5c",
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
            "const:920:8"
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
      "definition_site": "00b490bc",
      "incomplete_value": true,
      "site": "00b490bc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48e38",
      "incomplete_value": true,
      "site": "00b48e38",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00b48e38"
      ],
      [
        "FALL_THROUGH",
        "00b490bc"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00b490bc",
      "incomplete_value": true,
      "site": "00b490e0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48e38",
      "incomplete_value": true,
      "site": "00b48e5c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b490b4",
      "READ",
      [
        "storage",
        "01126920",
        null,
        "undefined8"
      ]
    ],
    [
      "00b490e0",
      "WRITE",
      [
        "storage",
        "01126920",
        null,
        "undefined8"
      ]
    ],
    [
      "00b490f4",
      "PARAM",
      [
        "storage",
        "00c90b58",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b490b4",
      "READ",
      [
        "storage",
        "01126ba0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b490e0",
      "WRITE",
      [
        "storage",
        "01126ba0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b490f4",
      "PARAM",
      [
        "storage",
        "00c90de8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48e5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48e1c.md#insn-00b48e5c) · [`00b48e30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48e1c.md#insn-00b48e30) · [`00b48e54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48e1c.md#insn-00b48e54)
- 新版 [`00b490e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b490a0.md#insn-00b490e0) · [`00b490b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b490a0.md#insn-00b490b4) · [`00b490d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b490a0.md#insn-00b490d8)

~~~diff
- 00b48e5c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:920:8"]]
- 00b48e5c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b490e0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ba0:8"]]
+ 00b490e0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b48e5c bytes 809204f9
+ 00b490e0 bytes 80d205f9
- 00b48e30 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:920:8"]]
- 00b48e30 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b490b4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ba0:8"]]
+ 00b490b4 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b48e30 bytes 819244f9
+ 00b490b4 bytes 81d245f9
- 00b48e54 ["INT_ADD", "register:40f0:8", ["const:b48e54:8", "const:4:8"]]
- 00b48e54 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b490d8 ["INT_ADD", "register:40f0:8", ["const:b490d8:8", "const:4:8"]]
+ 00b490d8 ["CALL", null, ["callee:00c5c240:8"]]
- 00b48e54 bytes 574c0494
+ 00b490d8 bytes 5a4c0494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-973001f79ee282874e4d2a00483e22d8"></a>

### [`00b48e8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48e8c.md) → [`00b49110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49110.md) _ZN8firebase4util21asset_file_descriptor11GetMethodIdENS1_6MethodE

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
      "definition_site": "00b4912c",
      "incomplete_value": false,
      "site": "00b49130",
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
      "definition_site": "00b48ea8",
      "incomplete_value": false,
      "site": "00b48eac",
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
      "definition_site": "00b4913c",
      "incomplete_value": true,
      "site": "00b49148",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b48eb8",
      "incomplete_value": true,
      "site": "00b48ec4",
      "value": [
        "LOAD",
        "8",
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
      "00b4912c",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00b4913c",
      "DATA",
      [
        "storage",
        "01126930",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4912c",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b4913c",
      "DATA",
      [
        "storage",
        "01126bb0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48eac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48e8c.md#insn-00b48eac) · [`00b48ea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48e8c.md#insn-00b48ea8) · [`00b48eb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48e8c.md#insn-00b48eb4)
- 新版 [`00b49130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49110.md#insn-00b49130) · [`00b4912c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49110.md#insn-00b4912c) · [`00b49138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49110.md#insn-00b49138)

~~~diff
- 00b48eac ["INT_ADD", "register:40f0:8", ["const:b48eac:8", "const:4:8"]]
- 00b48eac ["CALL", null, ["callee:00c5c330:8"]]
+ 00b49130 ["INT_ADD", "register:40f0:8", ["const:b49130:8", "const:4:8"]]
+ 00b49130 ["CALL", null, ["callee:00c5c330:8"]]
- 00b48eac bytes 7d4c0494
+ 00b49130 bytes 804c0494
- 00b48ea8 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00b48ea8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b48ea8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b48ea8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4912c ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00b4912c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4912c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4912c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b48ea8 bytes 008c1191
+ 00b4912c bytes 00600f91
- 00b48eb4 ["COPY", "tmp:0:8", ["const:930:8"]]
- 00b48eb4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b48eb4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b48eb4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b49138 ["COPY", "tmp:0:8", ["const:bb0:8"]]
+ 00b49138 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b49138 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b49138 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b48eb4 bytes 08c12491
+ 00b49138 bytes 08c12e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dfd69e4d7f203b8fc27a0ab86149c916"></a>

### [`00b48ec8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48ec8.md) → [`00b4914c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b4914c.md) _ZN8firebase4util21asset_file_descriptor13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4918c",
      "incomplete_value": true,
      "site": "00b4918c",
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
            "const:ba0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48f08",
      "incomplete_value": true,
      "site": "00b48f08",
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
            "const:920:8"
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
      "definition_site": "00b49168",
      "incomplete_value": true,
      "site": "00b49168",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48ee4",
      "incomplete_value": true,
      "site": "00b48ee4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00b48ee4"
      ],
      [
        "FALL_THROUGH",
        "00b49168"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00b49168",
      "incomplete_value": true,
      "site": "00b4918c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48ee4",
      "incomplete_value": true,
      "site": "00b48f08",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b49160",
      "READ",
      [
        "storage",
        "01126920",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4918c",
      "WRITE",
      [
        "storage",
        "01126920",
        null,
        "undefined8"
      ]
    ],
    [
      "00b491a4",
      "PARAM",
      [
        "storage",
        "01126938",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b49160",
      "READ",
      [
        "storage",
        "01126ba0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4918c",
      "WRITE",
      [
        "storage",
        "01126ba0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b491a4",
      "PARAM",
      [
        "storage",
        "01126bb8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48f08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48ec8.md#insn-00b48f08) · [`00b48edc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48ec8.md#insn-00b48edc) · [`00b48f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48ec8.md#insn-00b48f00)
- 新版 [`00b4918c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b4914c.md#insn-00b4918c) · [`00b49160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b4914c.md#insn-00b49160) · [`00b49184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b4914c.md#insn-00b49184)

~~~diff
- 00b48f08 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:920:8"]]
- 00b48f08 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4918c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ba0:8"]]
+ 00b4918c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b48f08 bytes 809204f9
+ 00b4918c bytes 80d205f9
- 00b48edc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:920:8"]]
- 00b48edc ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b49160 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ba0:8"]]
+ 00b49160 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b48edc bytes 819244f9
+ 00b49160 bytes 81d245f9
- 00b48f00 ["INT_ADD", "register:40f0:8", ["const:b48f00:8", "const:4:8"]]
- 00b48f00 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b49184 ["INT_ADD", "register:40f0:8", ["const:b49184:8", "const:4:8"]]
+ 00b49184 ["CALL", null, ["callee:00c5c240:8"]]
- 00b48f00 bytes 2c4c0494
+ 00b49184 bytes 2f4c0494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-42b7819ccc1fb3caab32b7deb73895bb"></a>

### [`00b48f74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48f74.md) → [`00b491f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b491f8.md) _ZN8firebase4util13boolean_class19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EE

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
      "definition_site": "00b49224",
      "incomplete_value": true,
      "site": "00b49224",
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
            "const:bc0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48fa0",
      "incomplete_value": true,
      "site": "00b48fa0",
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
            "const:940:8"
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
      "definition_site": "00b4920c",
      "incomplete_value": true,
      "site": "00b4920c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48f88",
      "incomplete_value": true,
      "site": "00b48f88",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b49218",
      "incomplete_value": false,
      "site": "00b4921c",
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
            "const:46d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48f94",
      "incomplete_value": false,
      "site": "00b48f98",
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
            "const:4f8:8"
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
      "00b49208",
      "READ",
      [
        "storage",
        "01126940",
        null,
        "undefined8"
      ]
    ],
    [
      "00b49218",
      "PARAM",
      [
        "storage",
        "002a84f8",
        null,
        "string"
      ]
    ],
    [
      "00b49224",
      "WRITE",
      [
        "storage",
        "01126940",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b49208",
      "READ",
      [
        "storage",
        "01126bc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b49218",
      "PARAM",
      [
        "storage",
        "002a846d",
        null,
        "string"
      ]
    ],
    [
      "00b49224",
      "WRITE",
      [
        "storage",
        "01126bc0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48f98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48f74.md#insn-00b48f98) · [`00b48fa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48f74.md#insn-00b48fa0) · [`00b48f84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48f74.md#insn-00b48f84)
- 新版 [`00b4921c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b491f8.md#insn-00b4921c) · [`00b49224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b491f8.md#insn-00b49224) · [`00b49208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b491f8.md#insn-00b49208)

~~~diff
- 00b48f98 ["INT_ADD", "register:40f0:8", ["const:b48f98:8", "const:4:8"]]
- 00b48f98 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4921c ["INT_ADD", "register:40f0:8", ["const:b4921c:8", "const:4:8"]]
+ 00b4921c ["CALL", null, ["callee:00c5c240:8"]]
- 00b48f98 bytes 064c0494
+ 00b4921c bytes 094c0494
- 00b48fa0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:940:8"]]
- 00b48fa0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b49224 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:bc0:8"]]
+ 00b49224 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b48fa0 bytes 60a204f9
+ 00b49224 bytes 60e205f9
- 00b48f84 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:940:8"]]
- 00b48f84 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b49208 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:bc0:8"]]
+ 00b49208 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b48f84 bytes 68a244f9
+ 00b49208 bytes 68e245f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e39315eb0e7f30bdb102f8b7bf04064f"></a>

### [`00b48fb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48fb4.md) → [`00b49238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49238.md) _ZN8firebase4util13boolean_class19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EE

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
      "definition_site": "00b49264",
      "incomplete_value": true,
      "site": "00b49264",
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
            "const:bc0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48fe0",
      "incomplete_value": true,
      "site": "00b48fe0",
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
            "const:940:8"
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
      "definition_site": "00b4924c",
      "incomplete_value": true,
      "site": "00b4924c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48fc8",
      "incomplete_value": true,
      "site": "00b48fc8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b49254",
      "incomplete_value": false,
      "site": "00b4925c",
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
            "const:46d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48fd0",
      "incomplete_value": false,
      "site": "00b48fd8",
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
            "const:4f8:8"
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
      "00b49248",
      "READ",
      [
        "storage",
        "01126940",
        null,
        "undefined8"
      ]
    ],
    [
      "00b49254",
      "PARAM",
      [
        "storage",
        "002a84f8",
        null,
        "string"
      ]
    ],
    [
      "00b49264",
      "WRITE",
      [
        "storage",
        "01126940",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b49248",
      "READ",
      [
        "storage",
        "01126bc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b49254",
      "PARAM",
      [
        "storage",
        "002a846d",
        null,
        "string"
      ]
    ],
    [
      "00b49264",
      "WRITE",
      [
        "storage",
        "01126bc0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48fd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48fb4.md#insn-00b48fd8) · [`00b48fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48fb4.md#insn-00b48fe0) · [`00b48fc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48fb4.md#insn-00b48fc4)
- 新版 [`00b4925c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49238.md#insn-00b4925c) · [`00b49264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49238.md#insn-00b49264) · [`00b49248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49238.md#insn-00b49248)

~~~diff
- 00b48fd8 ["INT_ADD", "register:40f0:8", ["const:b48fd8:8", "const:4:8"]]
- 00b48fd8 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4925c ["INT_ADD", "register:40f0:8", ["const:b4925c:8", "const:4:8"]]
+ 00b4925c ["CALL", null, ["callee:00c5c240:8"]]
- 00b48fd8 bytes f64b0494
+ 00b4925c bytes f94b0494
- 00b48fe0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:940:8"]]
- 00b48fe0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b49264 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:bc0:8"]]
+ 00b49264 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b48fe0 bytes 60a204f9
+ 00b49264 bytes 60e205f9
- 00b48fc4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:940:8"]]
- 00b48fc4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b49248 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:bc0:8"]]
+ 00b49248 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b48fc4 bytes 68a244f9
+ 00b49248 bytes 68e245f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9f0d8b0338bbeee966133e6b4625b4d7"></a>

### [`00b48ff4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48ff4.md) → [`00b49278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49278.md) _ZN8firebase4util13boolean_class10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 47.06% / 新版 47.06%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b49024"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b492a8"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4928c",
      "incomplete_value": true,
      "site": "00b4928c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49008",
      "incomplete_value": true,
      "site": "00b49008",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b49288",
      "READ",
      [
        "storage",
        "01126940",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4928c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b49028"
      ]
    ],
    [
      "unmatched:00b49014",
      "PARAM",
      [
        "storage",
        "002a84f8",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b49288",
      "READ",
      [
        "storage",
        "01126bc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4928c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b492ac"
      ]
    ],
    [
      "00b49298",
      "PARAM",
      [
        "storage",
        "002a846d",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4901c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48ff4.md#insn-00b4901c) · [`00b49024`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48ff4.md#insn-00b49024) · [`00b49034`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48ff4.md#insn-00b49034)

~~~diff
- 00b4901c ["INT_ADD", "register:40f0:8", ["const:b4901c:8", "const:4:8"]]
- 00b4901c ["CALL", null, ["callee:00c5c240:8"]]
- 00b4901c bytes e54b0494
- 00b49024 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:940:8"]]
- 00b49024 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b49024 bytes 60a204f9
- 00b49034 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b49034 ["RETURN", null, ["register:0:8"]]
- 00b49034 bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5505e53b849d0c63311fd18e02d1961f"></a>

### [`00b49038`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49038.md) → [`00b492bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b492bc.md) _ZN8firebase4util13boolean_class10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00b492ec",
      "incomplete_value": true,
      "site": "00b492ec",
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
            "const:bc0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49068",
      "incomplete_value": true,
      "site": "00b49068",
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
            "const:940:8"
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
      "definition_site": "00b492d0",
      "incomplete_value": true,
      "site": "00b492d0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4904c",
      "incomplete_value": true,
      "site": "00b4904c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b492d8",
      "incomplete_value": false,
      "site": "00b492e4",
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
            "const:46d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49054",
      "incomplete_value": false,
      "site": "00b49060",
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
            "const:4f8:8"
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
      "00b492cc",
      "READ",
      [
        "storage",
        "01126940",
        null,
        "undefined8"
      ]
    ],
    [
      "00b492d8",
      "PARAM",
      [
        "storage",
        "002a84f8",
        null,
        "string"
      ]
    ],
    [
      "00b492ec",
      "WRITE",
      [
        "storage",
        "01126940",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b492cc",
      "READ",
      [
        "storage",
        "01126bc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b492d8",
      "PARAM",
      [
        "storage",
        "002a846d",
        null,
        "string"
      ]
    ],
    [
      "00b492ec",
      "WRITE",
      [
        "storage",
        "01126bc0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b49060`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49038.md#insn-00b49060) · [`00b49068`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49038.md#insn-00b49068) · [`00b49048`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49038.md#insn-00b49048)
- 新版 [`00b492e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b492bc.md#insn-00b492e4) · [`00b492ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b492bc.md#insn-00b492ec) · [`00b492cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b492bc.md#insn-00b492cc)

~~~diff
- 00b49060 ["INT_ADD", "register:40f0:8", ["const:b49060:8", "const:4:8"]]
- 00b49060 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b492e4 ["INT_ADD", "register:40f0:8", ["const:b492e4:8", "const:4:8"]]
+ 00b492e4 ["CALL", null, ["callee:00c5c240:8"]]
- 00b49060 bytes d44b0494
+ 00b492e4 bytes d74b0494
- 00b49068 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:940:8"]]
- 00b49068 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b492ec ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:bc0:8"]]
+ 00b492ec ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b49068 bytes 60a204f9
+ 00b492ec bytes 60e205f9
- 00b49048 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:940:8"]]
- 00b49048 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b492cc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:bc0:8"]]
+ 00b492cc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b49048 bytes 68a244f9
+ 00b492cc bytes 68e245f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c2b48ce0a33f17da09c59e944cce82d0"></a>

### [`00b49088`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49088.md) → [`00b4930c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b4930c.md) _ZN8firebase4util13boolean_class15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 94.87% / 新版 94.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b49394",
      "incomplete_value": true,
      "site": "00b49394",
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
            "const:bc8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49110",
      "incomplete_value": true,
      "site": "00b49110",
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
            "const:948:8"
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
      "definition_site": "00b49340",
      "incomplete_value": true,
      "site": "00b4934c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1126000:8"
              ],
              [
                "leaf",
                "const:bc0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b490bc",
      "incomplete_value": true,
      "site": "00b490c8",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1126000:8"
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
      "00b49320",
      "READ",
      [
        "storage",
        "01126948",
        null,
        "undefined1"
      ]
    ],
    [
      "00b49340",
      "READ",
      [
        "storage",
        "01126940",
        null,
        "undefined8"
      ]
    ],
    [
      "00b49394",
      "WRITE",
      [
        "storage",
        "01126948",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b49320",
      "READ",
      [
        "storage",
        "01126bc8",
        null,
        "undefined1"
      ]
    ],
    [
      "00b49340",
      "READ",
      [
        "storage",
        "01126bc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b49394",
      "WRITE",
      [
        "storage",
        "01126bc8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b490c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49088.md#insn-00b490c8) · [`00b49110`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49088.md#insn-00b49110) · [`00b4909c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49088.md#insn-00b4909c)
- 新版 [`00b4934c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b4930c.md#insn-00b4934c) · [`00b49394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b4930c.md#insn-00b49394) · [`00b49320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b4930c.md#insn-00b49320)

~~~diff
- 00b490c8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b490c8 ["INT_ADD", "register:40f0:8", ["const:b490c8:8", "const:4:8"]]
- 00b490c8 ["CALLIND", null, ["register:0:8"]]
+ 00b4934c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4934c ["INT_ADD", "register:40f0:8", ["const:b4934c:8", "const:4:8"]]
+ 00b4934c ["CALLIND", null, ["register:0:8"]]
- 00b490c8 bytes 00013fd6
+ 00b4934c bytes 00013fd6
- 00b49110 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b49110 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:948:8"]]
- 00b49110 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b49394 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b49394 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:bc8:8"]]
+ 00b49394 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b49110 bytes a0222539
+ 00b49394 bytes a0222f39
- 00b4909c ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:948:8"]]
- 00b4909c ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00b4909c ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00b49320 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:bc8:8"]]
+ 00b49320 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00b49320 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00b4909c bytes a8226539
+ 00b49320 bytes a8226f39
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-420d7c1792adf70d3940960d5eb1df74"></a>

### [`00b49124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49124.md) → [`00b493a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b493a8.md) _ZN8firebase4util13boolean_class12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 92.50% / 新版 92.50%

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
      "definition_site": "00b493e4",
      "incomplete_value": true,
      "site": "00b493e4",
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
            "const:bc8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49160",
      "incomplete_value": true,
      "site": "00b49160",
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
            "const:948:8"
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
      "definition_site": "00b49434",
      "incomplete_value": true,
      "site": "00b49434",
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
            "const:bc0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b491b0",
      "incomplete_value": true,
      "site": "00b491b0",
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
            "const:940:8"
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
      "definition_site": "00b493c0",
      "incomplete_value": true,
      "site": "00b493c0",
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
      "definition_site": "00b4913c",
      "incomplete_value": true,
      "site": "00b4913c",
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
      "00b493bc",
      "READ",
      [
        "storage",
        "01126940",
        null,
        "undefined8"
      ]
    ],
    [
      "00b493c8",
      "READ",
      [
        "storage",
        "01126948",
        null,
        "undefined1"
      ]
    ],
    [
      "00b493e4",
      "WRITE",
      [
        "storage",
        "01126948",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b493bc",
      "READ",
      [
        "storage",
        "01126bc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b493c8",
      "READ",
      [
        "storage",
        "01126bc8",
        null,
        "undefined1"
      ]
    ],
    [
      "00b493e4",
      "WRITE",
      [
        "storage",
        "01126bc8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b49160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49124.md#insn-00b49160) · [`00b491ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49124.md#insn-00b491ac) · [`00b491b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49124.md#insn-00b491b0)
- 新版 [`00b493e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b493a8.md#insn-00b493e4) · [`00b49430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b493a8.md#insn-00b49430) · [`00b49434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b493a8.md#insn-00b49434)

~~~diff
- 00b49160 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b49160 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b49160 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:948:8"]]
- 00b49160 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b493e4 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b493e4 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b493e4 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:bc8:8"]]
+ 00b493e4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b49160 bytes bf222539
+ 00b493e4 bytes bf222f39
- 00b491ac ["COPY", "register:0:8", ["register:4040:8"]]
- 00b491ac ["INT_ADD", "register:40f0:8", ["const:b491ac:8", "const:4:8"]]
- 00b491ac ["CALLIND", null, ["register:0:8"]]
+ 00b49430 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b49430 ["INT_ADD", "register:40f0:8", ["const:b49430:8", "const:4:8"]]
+ 00b49430 ["CALLIND", null, ["register:0:8"]]
- 00b491ac bytes 00013fd6
+ 00b49430 bytes 00013fd6
- 00b491b0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:940:8"]]
- 00b491b0 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b491b0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b49434 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:bc0:8"]]
+ 00b49434 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b49434 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b491b0 bytes 9fa204f9
+ 00b49434 bytes 9fe205f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d367e9cb4f2a6f4a5d08951ce37627c7"></a>

### [`00b491c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b491c4.md) → [`00b49448`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49448.md) _ZN8firebase4util13boolean_class14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b49488",
      "incomplete_value": true,
      "site": "00b49488",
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
            "const:bc0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49204",
      "incomplete_value": true,
      "site": "00b49204",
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
            "const:940:8"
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
      "definition_site": "00b49464",
      "incomplete_value": true,
      "site": "00b49464",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b491e0",
      "incomplete_value": true,
      "site": "00b491e0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4946c",
      "incomplete_value": false,
      "site": "00b49480",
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
            "const:46d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b491e8",
      "incomplete_value": false,
      "site": "00b491fc",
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
            "const:4f8:8"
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
      "00b4945c",
      "READ",
      [
        "storage",
        "01126940",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4946c",
      "PARAM",
      [
        "storage",
        "002a84f8",
        null,
        "string"
      ]
    ],
    [
      "00b49488",
      "WRITE",
      [
        "storage",
        "01126940",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4945c",
      "READ",
      [
        "storage",
        "01126bc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4946c",
      "PARAM",
      [
        "storage",
        "002a846d",
        null,
        "string"
      ]
    ],
    [
      "00b49488",
      "WRITE",
      [
        "storage",
        "01126bc0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b491fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b491c4.md#insn-00b491fc) · [`00b49204`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b491c4.md#insn-00b49204) · [`00b491d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b491c4.md#insn-00b491d8)
- 新版 [`00b49480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49448.md#insn-00b49480) · [`00b49488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49448.md#insn-00b49488) · [`00b4945c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49448.md#insn-00b4945c)

~~~diff
- 00b491fc ["INT_ADD", "register:40f0:8", ["const:b491fc:8", "const:4:8"]]
- 00b491fc ["CALL", null, ["callee:00c5c240:8"]]
+ 00b49480 ["INT_ADD", "register:40f0:8", ["const:b49480:8", "const:4:8"]]
+ 00b49480 ["CALL", null, ["callee:00c5c240:8"]]
- 00b491fc bytes 6d4b0494
+ 00b49480 bytes 704b0494
- 00b49204 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:940:8"]]
- 00b49204 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b49488 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:bc0:8"]]
+ 00b49488 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b49204 bytes 80a204f9
+ 00b49488 bytes 80e205f9
- 00b491d8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:940:8"]]
- 00b491d8 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4945c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:bc0:8"]]
+ 00b4945c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b491d8 bytes 81a244f9
+ 00b4945c bytes 81e245f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-09d0b53d089c9c0d32177a5f32339fc8"></a>

### [`00b49234`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49234.md) → [`00b494b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b494b8.md) _ZN8firebase4util13boolean_class11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5c360`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c360.md) · 呼出先 1件 [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 1件 [`00c5c5f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c5f0.md) · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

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
      "definition_site": "00b494d4",
      "incomplete_value": false,
      "site": "00b494d8",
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
      "definition_site": "00b49250",
      "incomplete_value": false,
      "site": "00b49254",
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
      "definition_site": "00b494e4",
      "incomplete_value": true,
      "site": "00b494f0",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b49260",
      "incomplete_value": true,
      "site": "00b4926c",
      "value": [
        "LOAD",
        "8",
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
      "00b494d4",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00b494e4",
      "DATA",
      [
        "storage",
        "01126950",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b494d4",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b494e4",
      "DATA",
      [
        "storage",
        "01126bd0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b49254`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49234.md#insn-00b49254) · [`00b49250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49234.md#insn-00b49250) · [`00b4925c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49234.md#insn-00b4925c)
- 新版 [`00b494d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b494b8.md#insn-00b494d8) · [`00b494d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b494b8.md#insn-00b494d4) · [`00b494e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b494b8.md#insn-00b494e0)

~~~diff
- 00b49254 ["INT_ADD", "register:40f0:8", ["const:b49254:8", "const:4:8"]]
- 00b49254 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b494d8 ["INT_ADD", "register:40f0:8", ["const:b494d8:8", "const:4:8"]]
+ 00b494d8 ["CALL", null, ["callee:00c5c330:8"]]
- 00b49254 bytes 934b0494
+ 00b494d8 bytes 964b0494
- 00b49250 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00b49250 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b49250 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b49250 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b494d4 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00b494d4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b494d4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b494d4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b49250 bytes 008c1191
+ 00b494d4 bytes 00600f91
- 00b4925c ["COPY", "tmp:0:8", ["const:950:8"]]
- 00b4925c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b4925c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b4925c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b494e0 ["COPY", "tmp:0:8", ["const:bd0:8"]]
+ 00b494e0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b494e0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b494e0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b4925c bytes 08412591
+ 00b494e0 bytes 08412f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ad445bc56b2b3263addf75d38262ac64"></a>

### [`00b49270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49270.md) → [`00b494f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b494f4.md) _ZN8firebase4util13boolean_class13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b49534",
      "incomplete_value": true,
      "site": "00b49534",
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
            "const:bc0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b492b0",
      "incomplete_value": true,
      "site": "00b492b0",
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
            "const:940:8"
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
      "definition_site": "00b49510",
      "incomplete_value": true,
      "site": "00b49510",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4928c",
      "incomplete_value": true,
      "site": "00b4928c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b49518",
      "incomplete_value": false,
      "site": "00b4952c",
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
            "const:46d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49294",
      "incomplete_value": false,
      "site": "00b492a8",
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
            "const:4f8:8"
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
      "00b49508",
      "READ",
      [
        "storage",
        "01126940",
        null,
        "undefined8"
      ]
    ],
    [
      "00b49518",
      "PARAM",
      [
        "storage",
        "002a84f8",
        null,
        "string"
      ]
    ],
    [
      "00b49534",
      "WRITE",
      [
        "storage",
        "01126940",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b49508",
      "READ",
      [
        "storage",
        "01126bc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b49518",
      "PARAM",
      [
        "storage",
        "002a846d",
        null,
        "string"
      ]
    ],
    [
      "00b49534",
      "WRITE",
      [
        "storage",
        "01126bc0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b492a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49270.md#insn-00b492a8) · [`00b492b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49270.md#insn-00b492b0) · [`00b49284`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49270.md#insn-00b49284)
- 新版 [`00b4952c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b494f4.md#insn-00b4952c) · [`00b49534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b494f4.md#insn-00b49534) · [`00b49508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b494f4.md#insn-00b49508)

~~~diff
- 00b492a8 ["INT_ADD", "register:40f0:8", ["const:b492a8:8", "const:4:8"]]
- 00b492a8 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4952c ["INT_ADD", "register:40f0:8", ["const:b4952c:8", "const:4:8"]]
+ 00b4952c ["CALL", null, ["callee:00c5c240:8"]]
- 00b492a8 bytes 424b0494
+ 00b4952c bytes 454b0494
- 00b492b0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:940:8"]]
- 00b492b0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b49534 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:bc0:8"]]
+ 00b49534 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b492b0 bytes 80a204f9
+ 00b49534 bytes 80e205f9
- 00b49284 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:940:8"]]
- 00b49284 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b49508 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:bc0:8"]]
+ 00b49508 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b49284 bytes 81a244f9
+ 00b49508 bytes 81e245f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-347c498fe46f105c93ab7ceeece448c2"></a>

### [`00b492e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b492e0.md) → [`00b49564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49564.md) _ZN8firebase4util13boolean_class10GetFieldIdENS1_5FieldE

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
      "definition_site": "00b49580",
      "incomplete_value": false,
      "site": "00b49584",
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
      "definition_site": "00b492fc",
      "incomplete_value": false,
      "site": "00b49300",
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
      "definition_site": "00b49590",
      "incomplete_value": true,
      "site": "00b4959c",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b4930c",
      "incomplete_value": true,
      "site": "00b49318",
      "value": [
        "LOAD",
        "8",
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
      "00b49580",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00b49590",
      "DATA",
      [
        "storage",
        "01126960",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b49580",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b49590",
      "DATA",
      [
        "storage",
        "01126be0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b49300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b492e0.md#insn-00b49300) · [`00b492fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b492e0.md#insn-00b492fc) · [`00b49308`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b492e0.md#insn-00b49308)
- 新版 [`00b49584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49564.md#insn-00b49584) · [`00b49580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49564.md#insn-00b49580) · [`00b4958c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49564.md#insn-00b4958c)

~~~diff
- 00b49300 ["INT_ADD", "register:40f0:8", ["const:b49300:8", "const:4:8"]]
- 00b49300 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b49584 ["INT_ADD", "register:40f0:8", ["const:b49584:8", "const:4:8"]]
+ 00b49584 ["CALL", null, ["callee:00c5c330:8"]]
- 00b49300 bytes 684b0494
+ 00b49584 bytes 6b4b0494
- 00b492fc ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00b492fc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b492fc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b492fc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b49580 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00b49580 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b49580 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b49580 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b492fc bytes 00681891
+ 00b49580 bytes 003c1691
- 00b49308 ["COPY", "tmp:0:8", ["const:960:8"]]
- 00b49308 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b49308 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b49308 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b4958c ["COPY", "tmp:0:8", ["const:be0:8"]]
+ 00b4958c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4958c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4958c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b49308 bytes 08812591
+ 00b4958c bytes 08812f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-518a35dc323293dc9846e6041cc4ad91"></a>

### [`00b4931c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b4931c.md) → [`00b495a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b495a0.md) _ZN8firebase4util6bundle19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS0_16

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 25.00% / 新版 33.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b49348"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b495cc"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b495b4",
      "incomplete_value": true,
      "site": "00b495b4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49330",
      "incomplete_value": true,
      "site": "00b49330",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b495b0",
      "READ",
      [
        "storage",
        "01126968",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4933c",
      "PARAM",
      [
        "storage",
        "002b9a25",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b49340",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5c240"
      ]
    ]
  ],
  "added": [
    [
      "00b495b0",
      "READ",
      [
        "storage",
        "01126be8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b495c0",
      "PARAM",
      [
        "storage",
        "002b9982",
        null,
        "string"
      ]
    ],
    [
      "00b495c4",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5c240"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b49330`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b4931c.md#insn-00b49330) · [`00b49340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b4931c.md#insn-00b49340) · [`00b49348`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b4931c.md#insn-00b49348)
- 新版 [`00b495b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b495a0.md#insn-00b495b4)

~~~diff
- 00b49330 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b49330 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00b495b4 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b495b4 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b49330 bytes e80000b5
+ 00b495b4 bytes e80000b5
- 00b49340 ["INT_ADD", "register:40f0:8", ["const:b49340:8", "const:4:8"]]
- 00b49340 ["CALL", null, ["callee:00c5c240:8"]]
- 00b49340 bytes 1c4b0494
- 00b49348 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:968:8"]]
- 00b49348 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b49348 bytes 60b604f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-63be3babb553e336d05a385e674b3973"></a>

### [`00b4935c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b4935c.md) → [`00b495e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b495e0.md) _ZN8firebase4util6bundle19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 68.75% / 新版 68.75%

CFGの説明率　旧版 25.00% / 新版 33.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b49388"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4960c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b495f4",
      "incomplete_value": true,
      "site": "00b495f4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49370",
      "incomplete_value": true,
      "site": "00b49370",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b495f0",
      "READ",
      [
        "storage",
        "01126968",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b49378",
      "PARAM",
      [
        "storage",
        "002b9a25",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b49380",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5c240"
      ]
    ]
  ],
  "added": [
    [
      "00b495f0",
      "READ",
      [
        "storage",
        "01126be8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b495fc",
      "PARAM",
      [
        "storage",
        "002b9982",
        null,
        "string"
      ]
    ],
    [
      "00b49604",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5c240"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b49370`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b4935c.md#insn-00b49370) · [`00b49380`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b4935c.md#insn-00b49380) · [`00b49388`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b4935c.md#insn-00b49388)
- 新版 [`00b495f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b495e0.md#insn-00b495f4)

~~~diff
- 00b49370 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b49370 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00b495f4 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b495f4 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b49370 bytes e80000b5
+ 00b495f4 bytes e80000b5
- 00b49380 ["INT_ADD", "register:40f0:8", ["const:b49380:8", "const:4:8"]]
- 00b49380 ["CALL", null, ["callee:00c5c240:8"]]
- 00b49380 bytes 0c4b0494
- 00b49388 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:968:8"]]
- 00b49388 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b49388 bytes 60b604f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4ed285623513dcf256e0f9e9bd065830"></a>

### [`00b4939c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b4939c.md) → [`00b49620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49620.md) _ZN8firebase4util6bundle10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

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
      "definition_site": "00b49650",
      "incomplete_value": true,
      "site": "00b49650",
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
    "old": {
      "definition_site": "00b493cc",
      "incomplete_value": true,
      "site": "00b493cc",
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
            "const:968:8"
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
      "definition_site": "00b49634",
      "incomplete_value": true,
      "site": "00b49634",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b493b0",
      "incomplete_value": true,
      "site": "00b493b0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b49640",
      "incomplete_value": false,
      "site": "00b49648",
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
            "const:982:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b493bc",
      "incomplete_value": false,
      "site": "00b493c4",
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
            "const:a25:8"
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
      "00b49630",
      "READ",
      [
        "storage",
        "01126968",
        null,
        "undefined8"
      ]
    ],
    [
      "00b49640",
      "PARAM",
      [
        "storage",
        "002b9a25",
        null,
        "string"
      ]
    ],
    [
      "00b49650",
      "WRITE",
      [
        "storage",
        "01126968",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b49630",
      "READ",
      [
        "storage",
        "01126be8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b49640",
      "PARAM",
      [
        "storage",
        "002b9982",
        null,
        "string"
      ]
    ],
    [
      "00b49650",
      "WRITE",
      [
        "storage",
        "01126be8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b493c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b4939c.md#insn-00b493c4) · [`00b493cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b4939c.md#insn-00b493cc) · [`00b493ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b4939c.md#insn-00b493ac)
- 新版 [`00b49648`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49620.md#insn-00b49648) · [`00b49650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49620.md#insn-00b49650) · [`00b49630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49620.md#insn-00b49630)

~~~diff
- 00b493c4 ["INT_ADD", "register:40f0:8", ["const:b493c4:8", "const:4:8"]]
- 00b493c4 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b49648 ["INT_ADD", "register:40f0:8", ["const:b49648:8", "const:4:8"]]
+ 00b49648 ["CALL", null, ["callee:00c5c240:8"]]
- 00b493c4 bytes fb4a0494
+ 00b49648 bytes fe4a0494
- 00b493cc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:968:8"]]
- 00b493cc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b49650 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:be8:8"]]
+ 00b49650 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b493cc bytes 60b604f9
+ 00b49650 bytes 60f605f9
- 00b493ac ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:968:8"]]
- 00b493ac ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b49630 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:be8:8"]]
+ 00b49630 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b493ac bytes 68b644f9
+ 00b49630 bytes 68f645f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f101824e1ebc1f6476c1a2f8f4bd3fc6"></a>

### [`00b493e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b493e0.md) → [`00b49664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49664.md) _ZN8firebase4util6bundle10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 70.59% / 新版 70.59%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b49410"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b49694"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b493f4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b493f0",
      "READ",
      [
        "storage",
        "01126968",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b493f4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b49698"
      ]
    ],
    [
      "unmatched:00b493fc",
      "PARAM",
      [
        "storage",
        "002b9a25",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b49674",
      "READ",
      [
        "storage",
        "01126be8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b49678",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b49698"
      ]
    ],
    [
      "00b49680",
      "PARAM",
      [
        "storage",
        "002b9982",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b493f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b493e0.md#insn-00b493f4) · [`00b49408`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b493e0.md#insn-00b49408) · [`00b49410`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b493e0.md#insn-00b49410)
- 新版 [`00b4968c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49664.md#insn-00b4968c)

~~~diff
- 00b493f4 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b493f4 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b493f4 bytes 080100b5
- 00b49408 ["INT_ADD", "register:40f0:8", ["const:b49408:8", "const:4:8"]]
- 00b49408 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4968c ["INT_ADD", "register:40f0:8", ["const:b4968c:8", "const:4:8"]]
+ 00b4968c ["CALL", null, ["callee:00c5c240:8"]]
- 00b49408 bytes ea4a0494
+ 00b4968c bytes ed4a0494
- 00b49410 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:968:8"]]
- 00b49410 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b49410 bytes 60b604f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-89c6ebadc7846b5a1ffa08bd3937079f"></a>

### [`00b494cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b494cc.md) → [`00b49750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49750.md) _ZN8firebase4util6bundle12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, branch_value, call, call_argument_candidate, call_count, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 72.50% / 新版 72.50%

CFGの説明率　旧版 18.18% / 新版 18.18%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 6件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b494cc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b494d0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b494d0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b494cc",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b494d0",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b494d4",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b49750",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b49754",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b49758",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b494cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b494cc.md#insn-00b494cc) · [`00b494d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b494cc.md#insn-00b494d0) · [`00b494d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b494cc.md#insn-00b494d4)

~~~diff
- 00b494cc ["COPY", "tmp:0:8", ["register:40a8:8"]]
- 00b494cc ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00b494cc ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b494cc bytes f50f1df8
- 00b494d0 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b494d0 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b494d0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b494d0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b494d0 bytes f44f01a9
- 00b494d4 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b494d4 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b494d4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b494d4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b494d4 bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7ab790c1ac5acb1f89c356ad35198229"></a>

### [`00b4956c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b4956c.md) → [`00b497f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b497f0.md) _ZN8firebase4util6bundle14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b49830",
      "incomplete_value": true,
      "site": "00b49830",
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
    "old": {
      "definition_site": "00b495ac",
      "incomplete_value": true,
      "site": "00b495ac",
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
            "const:968:8"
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
      "definition_site": "00b4980c",
      "incomplete_value": true,
      "site": "00b4980c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49588",
      "incomplete_value": true,
      "site": "00b49588",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b49814",
      "incomplete_value": false,
      "site": "00b49828",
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
            "const:982:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49590",
      "incomplete_value": false,
      "site": "00b495a4",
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
            "const:a25:8"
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
      "00b49804",
      "READ",
      [
        "storage",
        "01126968",
        null,
        "undefined8"
      ]
    ],
    [
      "00b49814",
      "PARAM",
      [
        "storage",
        "002b9a25",
        null,
        "string"
      ]
    ],
    [
      "00b49830",
      "WRITE",
      [
        "storage",
        "01126968",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b49804",
      "READ",
      [
        "storage",
        "01126be8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b49814",
      "PARAM",
      [
        "storage",
        "002b9982",
        null,
        "string"
      ]
    ],
    [
      "00b49830",
      "WRITE",
      [
        "storage",
        "01126be8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b495a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b4956c.md#insn-00b495a4) · [`00b495ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b4956c.md#insn-00b495ac) · [`00b49580`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b4956c.md#insn-00b49580)
- 新版 [`00b49828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b497f0.md#insn-00b49828) · [`00b49830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b497f0.md#insn-00b49830) · [`00b49804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b497f0.md#insn-00b49804)

~~~diff
- 00b495a4 ["INT_ADD", "register:40f0:8", ["const:b495a4:8", "const:4:8"]]
- 00b495a4 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b49828 ["INT_ADD", "register:40f0:8", ["const:b49828:8", "const:4:8"]]
+ 00b49828 ["CALL", null, ["callee:00c5c240:8"]]
- 00b495a4 bytes 834a0494
+ 00b49828 bytes 864a0494
- 00b495ac ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:968:8"]]
- 00b495ac ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b49830 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:be8:8"]]
+ 00b49830 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b495ac bytes 80b604f9
+ 00b49830 bytes 80f605f9
- 00b49580 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:968:8"]]
- 00b49580 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b49804 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:be8:8"]]
+ 00b49804 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b49580 bytes 81b644f9
+ 00b49804 bytes 81f645f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-853ec5c6497907b75937bd79bdd9eb3d"></a>

### [`00b49618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49618.md) → [`00b4989c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b4989c.md) _ZN8firebase4util6bundle13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bf90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bf90.md) [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 67.86% / 新版 67.86%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b49658"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b498dc"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b49634"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b4962c",
      "READ",
      [
        "storage",
        "01126968",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b49634",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b498e0"
      ]
    ],
    [
      "unmatched:00b4963c",
      "PARAM",
      [
        "storage",
        "002b9a25",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b498b0",
      "READ",
      [
        "storage",
        "01126be8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b498b8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b498e0"
      ]
    ],
    [
      "00b498c0",
      "PARAM",
      [
        "storage",
        "002b9982",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b49634`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49618.md#insn-00b49634) · [`00b49650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49618.md#insn-00b49650) · [`00b49658`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49618.md#insn-00b49658)
- 新版 [`00b498d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b4989c.md#insn-00b498d4)

~~~diff
- 00b49634 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b49634 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b49634 bytes 410100b5
- 00b49650 ["INT_ADD", "register:40f0:8", ["const:b49650:8", "const:4:8"]]
- 00b49650 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b498d4 ["INT_ADD", "register:40f0:8", ["const:b498d4:8", "const:4:8"]]
+ 00b498d4 ["CALL", null, ["callee:00c5c240:8"]]
- 00b49650 bytes 584a0494
+ 00b498d4 bytes 5b4a0494
- 00b49658 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:968:8"]]
- 00b49658 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b49658 bytes 80b604f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3841f18026e20fbcb45a72247f3731e3"></a>

### [`00b49688`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49688.md) → [`00b4990c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b4990c.md) _ZN8firebase4util6bundle10GetFieldIdENS1_5FieldE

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
      "definition_site": "00b49928",
      "incomplete_value": false,
      "site": "00b4992c",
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
      "definition_site": "00b496a4",
      "incomplete_value": false,
      "site": "00b496a8",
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
      "definition_site": "00b49938",
      "incomplete_value": true,
      "site": "00b49944",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b496b4",
      "incomplete_value": true,
      "site": "00b496c0",
      "value": [
        "LOAD",
        "8",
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
      "00b49928",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00b49938",
      "DATA",
      [
        "storage",
        "011269c0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b49928",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b49938",
      "DATA",
      [
        "storage",
        "01126c40",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b496a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49688.md#insn-00b496a8) · [`00b496a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49688.md#insn-00b496a4) · [`00b496b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49688.md#insn-00b496b0)
- 新版 [`00b4992c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b4990c.md#insn-00b4992c) · [`00b49928`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b4990c.md#insn-00b49928) · [`00b49934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b4990c.md#insn-00b49934)

~~~diff
- 00b496a8 ["INT_ADD", "register:40f0:8", ["const:b496a8:8", "const:4:8"]]
- 00b496a8 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b4992c ["INT_ADD", "register:40f0:8", ["const:b4992c:8", "const:4:8"]]
+ 00b4992c ["CALL", null, ["callee:00c5c330:8"]]
- 00b496a8 bytes 7e4a0494
+ 00b4992c bytes 814a0494
- 00b496a4 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00b496a4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b496a4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b496a4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b49928 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00b49928 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b49928 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b49928 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b496a4 bytes 00681891
+ 00b49928 bytes 003c1691
- 00b496b0 ["COPY", "tmp:0:8", ["const:9c0:8"]]
- 00b496b0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b496b0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b496b0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b49934 ["COPY", "tmp:0:8", ["const:c40:8"]]
+ 00b49934 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b49934 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b49934 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b496b0 bytes 08012791
+ 00b49934 bytes 08013191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7f3fb6f56fd193fbb4b8fce268d1a619"></a>

### [`00b496c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b496c4.md) → [`00b49948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49948.md) _ZN8firebase4util10byte_class19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEEN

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
      "definition_site": "00b49974",
      "incomplete_value": true,
      "site": "00b49974",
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
            "const:c48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b496f0",
      "incomplete_value": true,
      "site": "00b496f0",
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
            "const:9c8:8"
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
      "definition_site": "00b4995c",
      "incomplete_value": true,
      "site": "00b4995c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b496d8",
      "incomplete_value": true,
      "site": "00b496d8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b49968",
      "incomplete_value": false,
      "site": "00b4996c",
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
            "const:2b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b496e4",
      "incomplete_value": false,
      "site": "00b496e8",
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
            "const:143:8"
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
      "00b49958",
      "READ",
      [
        "storage",
        "011269c8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b49968",
      "PARAM",
      [
        "storage",
        "002a6143",
        null,
        "string"
      ]
    ],
    [
      "00b49974",
      "WRITE",
      [
        "storage",
        "011269c8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b49958",
      "READ",
      [
        "storage",
        "01126c48",
        null,
        "undefined8"
      ]
    ],
    [
      "00b49968",
      "PARAM",
      [
        "storage",
        "002a602b",
        null,
        "string"
      ]
    ],
    [
      "00b49974",
      "WRITE",
      [
        "storage",
        "01126c48",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b496e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b496c4.md#insn-00b496e8) · [`00b496f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b496c4.md#insn-00b496f0) · [`00b496d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b496c4.md#insn-00b496d4)
- 新版 [`00b4996c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49948.md#insn-00b4996c) · [`00b49974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49948.md#insn-00b49974) · [`00b49958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49948.md#insn-00b49958)

~~~diff
- 00b496e8 ["INT_ADD", "register:40f0:8", ["const:b496e8:8", "const:4:8"]]
- 00b496e8 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4996c ["INT_ADD", "register:40f0:8", ["const:b4996c:8", "const:4:8"]]
+ 00b4996c ["CALL", null, ["callee:00c5c240:8"]]
- 00b496e8 bytes 324a0494
+ 00b4996c bytes 354a0494
- 00b496f0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9c8:8"]]
- 00b496f0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b49974 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c48:8"]]
+ 00b49974 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b496f0 bytes 60e604f9
+ 00b49974 bytes 602606f9
- 00b496d4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9c8:8"]]
- 00b496d4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b49958 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c48:8"]]
+ 00b49958 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b496d4 bytes 68e644f9
+ 00b49958 bytes 682646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-273b66203740be93d119a47d32001e70"></a>

### [`00b49704`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49704.md) → [`00b49988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49988.md) _ZN8firebase4util10byte_class19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00b499b4",
      "incomplete_value": true,
      "site": "00b499b4",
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
            "const:c48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49730",
      "incomplete_value": true,
      "site": "00b49730",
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
            "const:9c8:8"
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
      "definition_site": "00b4999c",
      "incomplete_value": true,
      "site": "00b4999c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49718",
      "incomplete_value": true,
      "site": "00b49718",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b499a4",
      "incomplete_value": false,
      "site": "00b499ac",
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
            "const:2b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49720",
      "incomplete_value": false,
      "site": "00b49728",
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
            "const:143:8"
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
      "00b49998",
      "READ",
      [
        "storage",
        "011269c8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b499a4",
      "PARAM",
      [
        "storage",
        "002a6143",
        null,
        "string"
      ]
    ],
    [
      "00b499b4",
      "WRITE",
      [
        "storage",
        "011269c8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b49998",
      "READ",
      [
        "storage",
        "01126c48",
        null,
        "undefined8"
      ]
    ],
    [
      "00b499a4",
      "PARAM",
      [
        "storage",
        "002a602b",
        null,
        "string"
      ]
    ],
    [
      "00b499b4",
      "WRITE",
      [
        "storage",
        "01126c48",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b49728`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49704.md#insn-00b49728) · [`00b49730`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49704.md#insn-00b49730) · [`00b49714`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49704.md#insn-00b49714)
- 新版 [`00b499ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49988.md#insn-00b499ac) · [`00b499b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49988.md#insn-00b499b4) · [`00b49998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49988.md#insn-00b49998)

~~~diff
- 00b49728 ["INT_ADD", "register:40f0:8", ["const:b49728:8", "const:4:8"]]
- 00b49728 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b499ac ["INT_ADD", "register:40f0:8", ["const:b499ac:8", "const:4:8"]]
+ 00b499ac ["CALL", null, ["callee:00c5c240:8"]]
- 00b49728 bytes 224a0494
+ 00b499ac bytes 254a0494
- 00b49730 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9c8:8"]]
- 00b49730 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b499b4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c48:8"]]
+ 00b499b4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b49730 bytes 60e604f9
+ 00b499b4 bytes 602606f9
- 00b49714 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9c8:8"]]
- 00b49714 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b49998 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c48:8"]]
+ 00b49998 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b49714 bytes 68e644f9
+ 00b49998 bytes 682646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bae8518db52ed5763d95ce80afb39484"></a>

### [`00b49788`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49788.md) → [`00b49a0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49a0c.md) _ZN8firebase4util10byte_class10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00b49a3c",
      "incomplete_value": true,
      "site": "00b49a3c",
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
            "const:c48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b497b8",
      "incomplete_value": true,
      "site": "00b497b8",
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
            "const:9c8:8"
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
      "definition_site": "00b49a20",
      "incomplete_value": true,
      "site": "00b49a20",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4979c",
      "incomplete_value": true,
      "site": "00b4979c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b49a28",
      "incomplete_value": false,
      "site": "00b49a34",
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
            "const:2b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b497a4",
      "incomplete_value": false,
      "site": "00b497b0",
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
            "const:143:8"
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
      "00b49a1c",
      "READ",
      [
        "storage",
        "011269c8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b49a28",
      "PARAM",
      [
        "storage",
        "002a6143",
        null,
        "string"
      ]
    ],
    [
      "00b49a3c",
      "WRITE",
      [
        "storage",
        "011269c8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b49a1c",
      "READ",
      [
        "storage",
        "01126c48",
        null,
        "undefined8"
      ]
    ],
    [
      "00b49a28",
      "PARAM",
      [
        "storage",
        "002a602b",
        null,
        "string"
      ]
    ],
    [
      "00b49a3c",
      "WRITE",
      [
        "storage",
        "01126c48",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b497b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49788.md#insn-00b497b0) · [`00b497b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49788.md#insn-00b497b8) · [`00b49798`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49788.md#insn-00b49798)
- 新版 [`00b49a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49a0c.md#insn-00b49a34) · [`00b49a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49a0c.md#insn-00b49a3c) · [`00b49a1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49a0c.md#insn-00b49a1c)

~~~diff
- 00b497b0 ["INT_ADD", "register:40f0:8", ["const:b497b0:8", "const:4:8"]]
- 00b497b0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b49a34 ["INT_ADD", "register:40f0:8", ["const:b49a34:8", "const:4:8"]]
+ 00b49a34 ["CALL", null, ["callee:00c5c240:8"]]
- 00b497b0 bytes 004a0494
+ 00b49a34 bytes 034a0494
- 00b497b8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9c8:8"]]
- 00b497b8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b49a3c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c48:8"]]
+ 00b49a3c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b497b8 bytes 60e604f9
+ 00b49a3c bytes 602606f9
- 00b49798 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9c8:8"]]
- 00b49798 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b49a1c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c48:8"]]
+ 00b49a1c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b49798 bytes 68e644f9
+ 00b49a1c bytes 682646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1d9016c57f2b65d9ac4cabf4c78fcca8"></a>

### [`00b497d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b497d8.md) → [`00b49a5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49a5c.md) _ZN8firebase4util10byte_class15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 94.87% / 新版 94.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b49ae4",
      "incomplete_value": true,
      "site": "00b49ae4",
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
            "const:c50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49860",
      "incomplete_value": true,
      "site": "00b49860",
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
            "const:9d0:8"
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
      "definition_site": "00b49a90",
      "incomplete_value": true,
      "site": "00b49a9c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1126000:8"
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
    "old": {
      "definition_site": "00b4980c",
      "incomplete_value": true,
      "site": "00b49818",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1126000:8"
              ],
              [
                "leaf",
                "const:9c8:8"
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
      "00b49a70",
      "READ",
      [
        "storage",
        "011269d0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b49a90",
      "READ",
      [
        "storage",
        "011269c8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b49ae4",
      "WRITE",
      [
        "storage",
        "011269d0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b49a70",
      "READ",
      [
        "storage",
        "01126c50",
        null,
        "undefined1"
      ]
    ],
    [
      "00b49a90",
      "READ",
      [
        "storage",
        "01126c48",
        null,
        "undefined8"
      ]
    ],
    [
      "00b49ae4",
      "WRITE",
      [
        "storage",
        "01126c50",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b49818`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b497d8.md#insn-00b49818) · [`00b49860`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b497d8.md#insn-00b49860) · [`00b497ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b497d8.md#insn-00b497ec)
- 新版 [`00b49a9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49a5c.md#insn-00b49a9c) · [`00b49ae4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49a5c.md#insn-00b49ae4) · [`00b49a70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49a5c.md#insn-00b49a70)

~~~diff
- 00b49818 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b49818 ["INT_ADD", "register:40f0:8", ["const:b49818:8", "const:4:8"]]
- 00b49818 ["CALLIND", null, ["register:0:8"]]
+ 00b49a9c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b49a9c ["INT_ADD", "register:40f0:8", ["const:b49a9c:8", "const:4:8"]]
+ 00b49a9c ["CALLIND", null, ["register:0:8"]]
- 00b49818 bytes 00013fd6
+ 00b49a9c bytes 00013fd6
- 00b49860 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b49860 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:9d0:8"]]
- 00b49860 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b49ae4 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b49ae4 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:c50:8"]]
+ 00b49ae4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b49860 bytes a0422739
+ 00b49ae4 bytes a0423139
- 00b497ec ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:9d0:8"]]
- 00b497ec ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00b497ec ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00b49a70 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:c50:8"]]
+ 00b49a70 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00b49a70 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00b497ec bytes a8426739
+ 00b49a70 bytes a8427139
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5ac81bcb3d7bdeea7624c3ad5b2447c3"></a>

### [`00b49874`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49874.md) → [`00b49af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49af8.md) _ZN8firebase4util10byte_class12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 85.00% / 新版 85.00%

CFGの説明率　旧版 60.00% / 新版 66.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b49b34",
      "incomplete_value": true,
      "site": "00b49b34",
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
            "const:c50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b498b0",
      "incomplete_value": true,
      "site": "00b498b0",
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
            "const:9d0:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b49900"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b49b84"
    },
    "old": null
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b49b0c",
      "READ",
      [
        "storage",
        "011269c8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b49b18",
      "READ",
      [
        "storage",
        "011269d0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b49b34",
      "WRITE",
      [
        "storage",
        "011269d0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b49b0c",
      "READ",
      [
        "storage",
        "01126c48",
        null,
        "undefined8"
      ]
    ],
    [
      "00b49b18",
      "READ",
      [
        "storage",
        "01126c50",
        null,
        "undefined1"
      ]
    ],
    [
      "00b49b34",
      "WRITE",
      [
        "storage",
        "01126c50",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4988c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49874.md#insn-00b4988c) · [`00b498b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49874.md#insn-00b498b0) · [`00b498fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49874.md#insn-00b498fc)
- 新版 [`00b49b10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49af8.md#insn-00b49b10) · [`00b49b34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49af8.md#insn-00b49b34)

~~~diff
- 00b4988c ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b4988c ["CBRANCH", null, ["local:b7:8", "tmp:0:1"]]
+ 00b49b10 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
+ 00b49b10 ["CBRANCH", null, ["local:b6:8", "tmp:0:1"]]
- 00b4988c bytes c10300b4
+ 00b49b10 bytes c10300b4
- 00b498b0 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b498b0 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b498b0 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:9d0:8"]]
- 00b498b0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b49b34 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b49b34 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b49b34 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:c50:8"]]
+ 00b49b34 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b498b0 bytes bf422739
+ 00b49b34 bytes bf423139
- 00b498fc ["COPY", "register:0:8", ["register:4040:8"]]
- 00b498fc ["INT_ADD", "register:40f0:8", ["const:b498fc:8", "const:4:8"]]
- 00b498fc ["CALLIND", null, ["register:0:8"]]
- 00b498fc bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-17a807c2aa3bfea235831c7fc759eb58"></a>

### [`00b49914`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49914.md) → [`00b49b98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49b98.md) _ZN8firebase4util10byte_class14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md) [`00c5bfd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfd0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 50.00% / 新版 50.00%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b49914"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b49914"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b49918"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b49914",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b49918",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b49928",
      "READ",
      [
        "storage",
        "011269c8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b49b98",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b49b9c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b49bac",
      "READ",
      [
        "storage",
        "01126c48",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b49914`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49914.md#insn-00b49914) · [`00b49918`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49914.md#insn-00b49918) · [`00b49930`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49914.md#insn-00b49930)

~~~diff
- 00b49914 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b49914 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b49914 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00b49914 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b49914 bytes f44fbea9
- 00b49918 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b49918 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b49918 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b49918 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b49918 bytes fd7b01a9
- 00b49930 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b49930 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b49930 bytes 410100b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-13bb2a95a6b9e249b6fada211dc094d9"></a>

### [`00b49984`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49984.md) → [`00b49c08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49c08.md) _ZN8firebase4util10byte_class11GetMethodIdENS1_6MethodE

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
      "definition_site": "00b49c24",
      "incomplete_value": false,
      "site": "00b49c28",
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
      "definition_site": "00b499a0",
      "incomplete_value": false,
      "site": "00b499a4",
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
      "definition_site": "00b49c34",
      "incomplete_value": true,
      "site": "00b49c40",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b499b0",
      "incomplete_value": true,
      "site": "00b499bc",
      "value": [
        "LOAD",
        "8",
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
      "00b49c24",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00b49c34",
      "DATA",
      [
        "storage",
        "011269d8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b49c24",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b49c34",
      "DATA",
      [
        "storage",
        "01126c58",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b499a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49984.md#insn-00b499a4) · [`00b499a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49984.md#insn-00b499a0) · [`00b499ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49984.md#insn-00b499ac)
- 新版 [`00b49c28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49c08.md#insn-00b49c28) · [`00b49c24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49c08.md#insn-00b49c24) · [`00b49c30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49c08.md#insn-00b49c30)

~~~diff
- 00b499a4 ["INT_ADD", "register:40f0:8", ["const:b499a4:8", "const:4:8"]]
- 00b499a4 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b49c28 ["INT_ADD", "register:40f0:8", ["const:b49c28:8", "const:4:8"]]
+ 00b49c28 ["CALL", null, ["callee:00c5c330:8"]]
- 00b499a4 bytes bf490494
+ 00b49c28 bytes c2490494
- 00b499a0 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00b499a0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b499a0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b499a0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b49c24 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00b49c24 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b49c24 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b49c24 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b499a0 bytes 008c1191
+ 00b49c24 bytes 00600f91
- 00b499ac ["COPY", "tmp:0:8", ["const:9d8:8"]]
- 00b499ac ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b499ac ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b499ac ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b49c30 ["COPY", "tmp:0:8", ["const:c58:8"]]
+ 00b49c30 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b49c30 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b49c30 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b499ac bytes 08612791
+ 00b49c30 bytes 08613191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8f2ce346af64795639e4050e8e2af77a"></a>

### [`00b499c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b499c0.md) → [`00b49c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49c44.md) _ZN8firebase4util10byte_class13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bf90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bf90.md) [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 71.43% / 新版 71.43%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b49a00"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b49c84"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b499dc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b499d4",
      "READ",
      [
        "storage",
        "011269c8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b499dc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b49c88"
      ]
    ],
    [
      "unmatched:00b499e4",
      "PARAM",
      [
        "storage",
        "002a6143",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b49c58",
      "READ",
      [
        "storage",
        "01126c48",
        null,
        "undefined8"
      ]
    ],
    [
      "00b49c60",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b49c88"
      ]
    ],
    [
      "00b49c68",
      "PARAM",
      [
        "storage",
        "002a602b",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b499dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b499c0.md#insn-00b499dc) · [`00b499f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b499c0.md#insn-00b499f8) · [`00b49a00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b499c0.md#insn-00b49a00)
- 新版 [`00b49c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49c44.md#insn-00b49c7c)

~~~diff
- 00b499dc ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b499dc ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b499dc bytes 410100b5
- 00b499f8 ["INT_ADD", "register:40f0:8", ["const:b499f8:8", "const:4:8"]]
- 00b499f8 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b49c7c ["INT_ADD", "register:40f0:8", ["const:b49c7c:8", "const:4:8"]]
+ 00b49c7c ["CALL", null, ["callee:00c5c240:8"]]
- 00b499f8 bytes 6e490494
+ 00b49c7c bytes 71490494
- 00b49a00 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:9c8:8"]]
- 00b49a00 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b49a00 bytes 80e604f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5960a1bafe7609313236932c3960ebbc"></a>

### [`00b49aac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49aac.md) → [`00b49d30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49d30.md) _ZN8firebase4util15character_class19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 43.75% / 新版 43.75%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b49ad8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b49d5c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b49d44",
      "incomplete_value": true,
      "site": "00b49d44",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49ac0",
      "incomplete_value": true,
      "site": "00b49ac0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b49d40",
      "READ",
      [
        "storage",
        "011269f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b49d44",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b49adc"
      ]
    ],
    [
      "unmatched:00b49ac8",
      "PARAM",
      [
        "storage",
        "002bbe83",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b49d40",
      "READ",
      [
        "storage",
        "01126c70",
        null,
        "undefined8"
      ]
    ],
    [
      "00b49d44",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b49d60"
      ]
    ],
    [
      "00b49d4c",
      "PARAM",
      [
        "storage",
        "002bbde0",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b49ad0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49aac.md#insn-00b49ad0) · [`00b49ad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49aac.md#insn-00b49ad8) · [`00b49ae8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49aac.md#insn-00b49ae8)

~~~diff
- 00b49ad0 ["INT_ADD", "register:40f0:8", ["const:b49ad0:8", "const:4:8"]]
- 00b49ad0 ["CALL", null, ["callee:00c5c240:8"]]
- 00b49ad0 bytes 38490494
- 00b49ad8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9f0:8"]]
- 00b49ad8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b49ad8 bytes 60fa04f9
- 00b49ae8 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b49ae8 ["RETURN", null, ["register:0:8"]]
- 00b49ae8 bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-52871c9a427cc9fe79b676b3ba766017"></a>

### [`00b49aec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49aec.md) → [`00b49d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49d70.md) _ZN8firebase4util15character_class10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 47.06% / 新版 47.06%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b49b1c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b49da0"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b49d84",
      "incomplete_value": true,
      "site": "00b49d84",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49b00",
      "incomplete_value": true,
      "site": "00b49b00",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b49d80",
      "READ",
      [
        "storage",
        "011269f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b49d84",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b49b20"
      ]
    ],
    [
      "unmatched:00b49b0c",
      "PARAM",
      [
        "storage",
        "002bbe83",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b49d80",
      "READ",
      [
        "storage",
        "01126c70",
        null,
        "undefined8"
      ]
    ],
    [
      "00b49d84",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b49da4"
      ]
    ],
    [
      "00b49d90",
      "PARAM",
      [
        "storage",
        "002bbde0",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b49b00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49aec.md#insn-00b49b00) · [`00b49b14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49aec.md#insn-00b49b14) · [`00b49b1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49aec.md#insn-00b49b1c)
- 新版 [`00b49d84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49d70.md#insn-00b49d84)

~~~diff
- 00b49b00 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b49b00 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00b49d84 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b49d84 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b49b00 bytes 080100b5
+ 00b49d84 bytes 080100b5
- 00b49b14 ["INT_ADD", "register:40f0:8", ["const:b49b14:8", "const:4:8"]]
- 00b49b14 ["CALL", null, ["callee:00c5c240:8"]]
- 00b49b14 bytes 27490494
- 00b49b1c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9f0:8"]]
- 00b49b1c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b49b1c bytes 60fa04f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-770a822300af3dfb7a232f162b277d14"></a>

### [`00b49b30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49b30.md) → [`00b49db4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49db4.md) _ZN8firebase4util15character_class10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 64.71% / 新版 64.71%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b49b60"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b49de4"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b49dc8",
      "incomplete_value": true,
      "site": "00b49dc8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49b44",
      "incomplete_value": true,
      "site": "00b49b44",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b49dc4",
      "READ",
      [
        "storage",
        "011269f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b49dc8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b49b64"
      ]
    ],
    [
      "unmatched:00b49b4c",
      "PARAM",
      [
        "storage",
        "002bbe83",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b49dc4",
      "READ",
      [
        "storage",
        "01126c70",
        null,
        "undefined8"
      ]
    ],
    [
      "00b49dc8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b49de8"
      ]
    ],
    [
      "00b49dd0",
      "PARAM",
      [
        "storage",
        "002bbde0",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b49b58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49b30.md#insn-00b49b58) · [`00b49b60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49b30.md#insn-00b49b60) · [`00b49b70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49b30.md#insn-00b49b70)
- 新版 [`00b49ddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49db4.md#insn-00b49ddc)

~~~diff
- 00b49b58 ["INT_ADD", "register:40f0:8", ["const:b49b58:8", "const:4:8"]]
- 00b49b58 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b49ddc ["INT_ADD", "register:40f0:8", ["const:b49ddc:8", "const:4:8"]]
+ 00b49ddc ["CALL", null, ["callee:00c5c240:8"]]
- 00b49b58 bytes 16490494
+ 00b49ddc bytes 19490494
- 00b49b60 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9f0:8"]]
- 00b49b60 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b49b60 bytes 60fa04f9
- 00b49b70 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b49b70 ["RETURN", null, ["register:0:8"]]
- 00b49b70 bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-486c7db13a97a3be89ce9e0172cec20e"></a>

### [`00b49b80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49b80.md) → [`00b49e04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49e04.md) _ZN8firebase4util15character_class15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 74.36% / 新版 74.36%

CFGの説明率　旧版 11.11% / 新版 11.11%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_call_alignment` 2件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b49c08"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b49e8c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b49e38",
      "incomplete_value": true,
      "site": "00b49e44",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1126000:8"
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
    "old": {
      "definition_site": "00b49bb4",
      "incomplete_value": true,
      "site": "00b49bc0",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1126000:8"
              ],
              [
                "leaf",
                "const:9f0:8"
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
      "00b49e18",
      "READ",
      [
        "storage",
        "011269f8",
        null,
        "undefined1"
      ]
    ],
    [
      "00b49e24",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b49c0c"
      ]
    ],
    [
      "unmatched:00b49bb4",
      "READ",
      [
        "storage",
        "011269f0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b49e18",
      "READ",
      [
        "storage",
        "01126c78",
        null,
        "undefined1"
      ]
    ],
    [
      "00b49e24",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "00b49e90"
      ]
    ],
    [
      "00b49e38",
      "READ",
      [
        "storage",
        "01126c70",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b49bc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49b80.md#insn-00b49bc0) · [`00b49bd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49b80.md#insn-00b49bd4) · [`00b49bec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49b80.md#insn-00b49bec)
- 新版 [`00b49e44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49e04.md#insn-00b49e44)

~~~diff
- 00b49bc0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b49bc0 ["INT_ADD", "register:40f0:8", ["const:b49bc0:8", "const:4:8"]]
- 00b49bc0 ["CALLIND", null, ["register:0:8"]]
+ 00b49e44 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b49e44 ["INT_ADD", "register:40f0:8", ["const:b49e44:8", "const:4:8"]]
+ 00b49e44 ["CALLIND", null, ["register:0:8"]]
- 00b49bc0 bytes 00013fd6
+ 00b49e44 bytes 00013fd6
- 00b49bd4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b49bd4 ["INT_ADD", "register:40f0:8", ["const:b49bd4:8", "const:4:8"]]
- 00b49bd4 ["CALLIND", null, ["register:0:8"]]
- 00b49bd4 bytes 00013fd6
- 00b49bec ["COPY", "register:0:8", ["register:4040:8"]]
- 00b49bec ["INT_ADD", "register:40f0:8", ["const:b49bec:8", "const:4:8"]]
- 00b49bec ["CALLIND", null, ["register:0:8"]]
- 00b49bec bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fddb0745d183c3c4862b1c0c57a93099"></a>

### [`00b49c1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49c1c.md) → [`00b49ea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49ea0.md) _ZN8firebase4util15character_class12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 92.50% / 新版 92.50%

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
      "definition_site": "00b49edc",
      "incomplete_value": true,
      "site": "00b49edc",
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
            "const:c78:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49c58",
      "incomplete_value": true,
      "site": "00b49c58",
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
            "const:9f8:8"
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
      "definition_site": "00b49f2c",
      "incomplete_value": true,
      "site": "00b49f2c",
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
            "const:c70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49ca8",
      "incomplete_value": true,
      "site": "00b49ca8",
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
            "const:9f0:8"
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
      "definition_site": "00b49eb8",
      "incomplete_value": true,
      "site": "00b49eb8",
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
      "definition_site": "00b49c34",
      "incomplete_value": true,
      "site": "00b49c34",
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
      "00b49eb4",
      "READ",
      [
        "storage",
        "011269f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b49ec0",
      "READ",
      [
        "storage",
        "011269f8",
        null,
        "undefined1"
      ]
    ],
    [
      "00b49edc",
      "WRITE",
      [
        "storage",
        "011269f8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b49eb4",
      "READ",
      [
        "storage",
        "01126c70",
        null,
        "undefined8"
      ]
    ],
    [
      "00b49ec0",
      "READ",
      [
        "storage",
        "01126c78",
        null,
        "undefined1"
      ]
    ],
    [
      "00b49edc",
      "WRITE",
      [
        "storage",
        "01126c78",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b49c58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49c1c.md#insn-00b49c58) · [`00b49ca4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49c1c.md#insn-00b49ca4) · [`00b49ca8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49c1c.md#insn-00b49ca8)
- 新版 [`00b49edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49ea0.md#insn-00b49edc) · [`00b49f28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49ea0.md#insn-00b49f28) · [`00b49f2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49ea0.md#insn-00b49f2c)

~~~diff
- 00b49c58 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b49c58 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b49c58 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:9f8:8"]]
- 00b49c58 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b49edc ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b49edc ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b49edc ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:c78:8"]]
+ 00b49edc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b49c58 bytes bfe22739
+ 00b49edc bytes bfe23139
- 00b49ca4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b49ca4 ["INT_ADD", "register:40f0:8", ["const:b49ca4:8", "const:4:8"]]
- 00b49ca4 ["CALLIND", null, ["register:0:8"]]
+ 00b49f28 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b49f28 ["INT_ADD", "register:40f0:8", ["const:b49f28:8", "const:4:8"]]
+ 00b49f28 ["CALLIND", null, ["register:0:8"]]
- 00b49ca4 bytes 00013fd6
+ 00b49f28 bytes 00013fd6
- 00b49ca8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:9f0:8"]]
- 00b49ca8 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b49ca8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b49f2c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c70:8"]]
+ 00b49f2c ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b49f2c ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b49ca8 bytes 9ffa04f9
+ 00b49f2c bytes 9f3a06f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a4bbb65632a4dd6cb96810a030cf9913"></a>

### [`00b49cbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49cbc.md) → [`00b49f40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49f40.md) _ZN8firebase4util15character_class14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md) [`00c5bfd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfd0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 67.86% / 新版 67.86%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b49cfc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b49f80"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b49cd8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b49cd0",
      "READ",
      [
        "storage",
        "011269f0",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b49cd8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b49f84"
      ]
    ],
    [
      "unmatched:00b49ce0",
      "PARAM",
      [
        "storage",
        "002bbe83",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b49f54",
      "READ",
      [
        "storage",
        "01126c70",
        null,
        "undefined8"
      ]
    ],
    [
      "00b49f5c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b49f84"
      ]
    ],
    [
      "00b49f64",
      "PARAM",
      [
        "storage",
        "002bbde0",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b49cd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49cbc.md#insn-00b49cd8) · [`00b49cf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49cbc.md#insn-00b49cf4) · [`00b49cfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49cbc.md#insn-00b49cfc)
- 新版 [`00b49f78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49f40.md#insn-00b49f78)

~~~diff
- 00b49cd8 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b49cd8 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b49cd8 bytes 410100b5
- 00b49cf4 ["INT_ADD", "register:40f0:8", ["const:b49cf4:8", "const:4:8"]]
- 00b49cf4 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b49f78 ["INT_ADD", "register:40f0:8", ["const:b49f78:8", "const:4:8"]]
+ 00b49f78 ["CALL", null, ["callee:00c5c240:8"]]
- 00b49cf4 bytes af480494
+ 00b49f78 bytes b2480494
- 00b49cfc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:9f0:8"]]
- 00b49cfc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b49cfc bytes 80fa04f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9fcfa47368f613a79df836b47f53a248"></a>

### [`00b49d2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49d2c.md) → [`00b49fb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49fb0.md) _ZN8firebase4util15character_class11GetMethodIdENS1_6MethodE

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
      "definition_site": "00b49fcc",
      "incomplete_value": false,
      "site": "00b49fd0",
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
      "definition_site": "00b49d48",
      "incomplete_value": false,
      "site": "00b49d4c",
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
      "definition_site": "00b49fdc",
      "incomplete_value": true,
      "site": "00b49fe8",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b49d58",
      "incomplete_value": true,
      "site": "00b49d64",
      "value": [
        "LOAD",
        "8",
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
      "00b49fcc",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00b49fdc",
      "DATA",
      [
        "storage",
        "01126a00",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b49fcc",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b49fdc",
      "DATA",
      [
        "storage",
        "01126c80",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b49d4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49d2c.md#insn-00b49d4c) · [`00b49d48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49d2c.md#insn-00b49d48) · [`00b49d54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49d2c.md#insn-00b49d54)
- 新版 [`00b49fd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49fb0.md#insn-00b49fd0) · [`00b49fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49fb0.md#insn-00b49fcc) · [`00b49fd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49fb0.md#insn-00b49fd8)

~~~diff
- 00b49d4c ["INT_ADD", "register:40f0:8", ["const:b49d4c:8", "const:4:8"]]
- 00b49d4c ["CALL", null, ["callee:00c5c330:8"]]
+ 00b49fd0 ["INT_ADD", "register:40f0:8", ["const:b49fd0:8", "const:4:8"]]
+ 00b49fd0 ["CALL", null, ["callee:00c5c330:8"]]
- 00b49d4c bytes d5480494
+ 00b49fd0 bytes d8480494
- 00b49d48 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00b49d48 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b49d48 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b49d48 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b49fcc ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00b49fcc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b49fcc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b49fcc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b49d48 bytes 008c1191
+ 00b49fcc bytes 00600f91
- 00b49d54 ["COPY", "tmp:0:8", ["const:a00:8"]]
- 00b49d54 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b49d54 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b49d54 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b49fd8 ["COPY", "tmp:0:8", ["const:c80:8"]]
+ 00b49fd8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b49fd8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b49fd8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b49d54 bytes 08012891
+ 00b49fd8 bytes 08013291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a468da530df11ccb4eb3b4bdb18d8649"></a>

### [`00b49d68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49d68.md) → [`00b49fec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49fec.md) _ZN8firebase4util15character_class13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bf90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bf90.md) [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 78.57% / 新版 78.57%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 4件, `store_condition` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4a02c",
      "incomplete_value": true,
      "site": "00b4a02c",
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
            "const:c70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49da8",
      "incomplete_value": true,
      "site": "00b49da8",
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
            "const:9f0:8"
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
      "definition_site": "00b4a008",
      "incomplete_value": true,
      "site": "00b4a008",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49d84",
      "incomplete_value": true,
      "site": "00b49d84",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4a014",
      "incomplete_value": true,
      "site": "00b4a024",
      "value": [
        "live",
        "register:4098:8"
      ]
    },
    "old": null,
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
      "00b4a000",
      "READ",
      [
        "storage",
        "011269f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4a010",
      "PARAM",
      [
        "storage",
        "002bbe83",
        null,
        "string"
      ]
    ],
    [
      "00b4a02c",
      "WRITE",
      [
        "storage",
        "011269f0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4a000",
      "READ",
      [
        "storage",
        "01126c70",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4a010",
      "PARAM",
      [
        "storage",
        "002bbde0",
        null,
        "string"
      ]
    ],
    [
      "00b4a02c",
      "WRITE",
      [
        "storage",
        "01126c70",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b49da0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49d68.md#insn-00b49da0) · [`00b49da8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49d68.md#insn-00b49da8) · [`00b49d7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49d68.md#insn-00b49d7c)
- 新版 [`00b4a024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49fec.md#insn-00b4a024) · [`00b4a02c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49fec.md#insn-00b4a02c) · [`00b4a000`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b49/00b49fec.md#insn-00b4a000)

~~~diff
- 00b49da0 ["INT_ADD", "register:40f0:8", ["const:b49da0:8", "const:4:8"]]
- 00b49da0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4a024 ["INT_ADD", "register:40f0:8", ["const:b4a024:8", "const:4:8"]]
+ 00b4a024 ["CALL", null, ["callee:00c5c240:8"]]
- 00b49da0 bytes 84480494
+ 00b4a024 bytes 87480494
- 00b49da8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:9f0:8"]]
- 00b49da8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4a02c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c70:8"]]
+ 00b4a02c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b49da8 bytes 80fa04f9
+ 00b4a02c bytes 803a06f9
- 00b49d7c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:9f0:8"]]
- 00b49d7c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4a000 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c70:8"]]
+ 00b4a000 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b49d7c bytes 81fa44f9
+ 00b4a000 bytes 813a46f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c34af0080baf47b4fb6d1623e3e9ee57"></a>

### [`00b49dd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49dd8.md) → [`00b4a05c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a05c.md) _ZN8firebase4util15character_class10GetFieldIdENS1_5FieldE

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
      "definition_site": "00b4a078",
      "incomplete_value": false,
      "site": "00b4a07c",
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
      "definition_site": "00b49df4",
      "incomplete_value": false,
      "site": "00b49df8",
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
      "definition_site": "00b4a088",
      "incomplete_value": true,
      "site": "00b4a094",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b49e04",
      "incomplete_value": true,
      "site": "00b49e10",
      "value": [
        "LOAD",
        "8",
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
      "00b4a078",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00b4a088",
      "DATA",
      [
        "storage",
        "01126a10",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4a078",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b4a088",
      "DATA",
      [
        "storage",
        "01126c90",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b49df8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49dd8.md#insn-00b49df8) · [`00b49df4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49dd8.md#insn-00b49df4) · [`00b49e00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49dd8.md#insn-00b49e00)
- 新版 [`00b4a07c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a05c.md#insn-00b4a07c) · [`00b4a078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a05c.md#insn-00b4a078) · [`00b4a084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a05c.md#insn-00b4a084)

~~~diff
- 00b49df8 ["INT_ADD", "register:40f0:8", ["const:b49df8:8", "const:4:8"]]
- 00b49df8 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b4a07c ["INT_ADD", "register:40f0:8", ["const:b4a07c:8", "const:4:8"]]
+ 00b4a07c ["CALL", null, ["callee:00c5c330:8"]]
- 00b49df8 bytes aa480494
+ 00b4a07c bytes ad480494
- 00b49df4 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00b49df4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b49df4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b49df4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4a078 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00b4a078 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4a078 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4a078 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b49df4 bytes 00681891
+ 00b4a078 bytes 003c1691
- 00b49e00 ["COPY", "tmp:0:8", ["const:a10:8"]]
- 00b49e00 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b49e00 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b49e00 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b4a084 ["COPY", "tmp:0:8", ["const:c90:8"]]
+ 00b4a084 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4a084 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4a084 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b49e00 bytes 08412891
+ 00b4a084 bytes 08413291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0006569a2618955761b1221a226f380f"></a>

### [`00b49e14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49e14.md) → [`00b4a098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a098.md) _ZN8firebase4util11class_class19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b49e40"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4a0c4"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4a0ac",
      "incomplete_value": true,
      "site": "00b4a0ac",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49e28",
      "incomplete_value": true,
      "site": "00b49e28",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b4a0a8",
      "READ",
      [
        "storage",
        "01126a18",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b49e34",
      "PARAM",
      [
        "storage",
        "002a850a",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b49e38",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5c240"
      ]
    ]
  ],
  "added": [
    [
      "00b4a0a8",
      "READ",
      [
        "storage",
        "01126c98",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4a0b8",
      "PARAM",
      [
        "storage",
        "002a847f",
        null,
        "string"
      ]
    ],
    [
      "00b4a0bc",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5c240"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b49e28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49e14.md#insn-00b49e28) · [`00b49e38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49e14.md#insn-00b49e38) · [`00b49e40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49e14.md#insn-00b49e40)
- 新版 [`00b4a0ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a098.md#insn-00b4a0ac)

~~~diff
- 00b49e28 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b49e28 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
+ 00b4a0ac ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b4a0ac ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b49e28 bytes e80000b5
+ 00b4a0ac bytes e80000b5
- 00b49e38 ["INT_ADD", "register:40f0:8", ["const:b49e38:8", "const:4:8"]]
- 00b49e38 ["CALL", null, ["callee:00c5c240:8"]]
- 00b49e38 bytes 5e480494
- 00b49e40 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a18:8"]]
- 00b49e40 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b49e40 bytes 600e05f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-98141218709593951ac7101ce335e20f"></a>

### [`00b49e54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49e54.md) → [`00b4a0d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a0d8.md) _ZN8firebase4util11class_class19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00b4a104",
      "incomplete_value": true,
      "site": "00b4a104",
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
            "const:c98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49e80",
      "incomplete_value": true,
      "site": "00b49e80",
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
            "const:a18:8"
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
      "definition_site": "00b4a0ec",
      "incomplete_value": true,
      "site": "00b4a0ec",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49e68",
      "incomplete_value": true,
      "site": "00b49e68",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4a0f4",
      "incomplete_value": false,
      "site": "00b4a0fc",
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
            "const:47f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49e70",
      "incomplete_value": false,
      "site": "00b49e78",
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
            "const:50a:8"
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
      "00b4a0e8",
      "READ",
      [
        "storage",
        "01126a18",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4a0f4",
      "PARAM",
      [
        "storage",
        "002a850a",
        null,
        "string"
      ]
    ],
    [
      "00b4a104",
      "WRITE",
      [
        "storage",
        "01126a18",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4a0e8",
      "READ",
      [
        "storage",
        "01126c98",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4a0f4",
      "PARAM",
      [
        "storage",
        "002a847f",
        null,
        "string"
      ]
    ],
    [
      "00b4a104",
      "WRITE",
      [
        "storage",
        "01126c98",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b49e78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49e54.md#insn-00b49e78) · [`00b49e80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49e54.md#insn-00b49e80) · [`00b49e64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49e54.md#insn-00b49e64)
- 新版 [`00b4a0fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a0d8.md#insn-00b4a0fc) · [`00b4a104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a0d8.md#insn-00b4a104) · [`00b4a0e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a0d8.md#insn-00b4a0e8)

~~~diff
- 00b49e78 ["INT_ADD", "register:40f0:8", ["const:b49e78:8", "const:4:8"]]
- 00b49e78 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4a0fc ["INT_ADD", "register:40f0:8", ["const:b4a0fc:8", "const:4:8"]]
+ 00b4a0fc ["CALL", null, ["callee:00c5c240:8"]]
- 00b49e78 bytes 4e480494
+ 00b4a0fc bytes 51480494
- 00b49e80 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a18:8"]]
- 00b49e80 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4a104 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c98:8"]]
+ 00b4a104 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b49e80 bytes 600e05f9
+ 00b4a104 bytes 604e06f9
- 00b49e64 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a18:8"]]
- 00b49e64 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4a0e8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c98:8"]]
+ 00b4a0e8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b49e64 bytes 680e45f9
+ 00b4a0e8 bytes 684e46f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-58883a86063ab2ac77e3cdaf51cb7315"></a>

### [`00b49e94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49e94.md) → [`00b4a118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a118.md) _ZN8firebase4util11class_class10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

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
      "definition_site": "00b4a148",
      "incomplete_value": true,
      "site": "00b4a148",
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
            "const:c98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49ec4",
      "incomplete_value": true,
      "site": "00b49ec4",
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
            "const:a18:8"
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
      "definition_site": "00b4a12c",
      "incomplete_value": true,
      "site": "00b4a12c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49ea8",
      "incomplete_value": true,
      "site": "00b49ea8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4a138",
      "incomplete_value": false,
      "site": "00b4a140",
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
            "const:47f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49eb4",
      "incomplete_value": false,
      "site": "00b49ebc",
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
            "const:50a:8"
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
      "00b4a128",
      "READ",
      [
        "storage",
        "01126a18",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4a138",
      "PARAM",
      [
        "storage",
        "002a850a",
        null,
        "string"
      ]
    ],
    [
      "00b4a148",
      "WRITE",
      [
        "storage",
        "01126a18",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4a128",
      "READ",
      [
        "storage",
        "01126c98",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4a138",
      "PARAM",
      [
        "storage",
        "002a847f",
        null,
        "string"
      ]
    ],
    [
      "00b4a148",
      "WRITE",
      [
        "storage",
        "01126c98",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b49ebc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49e94.md#insn-00b49ebc) · [`00b49ec4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49e94.md#insn-00b49ec4) · [`00b49ea4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49e94.md#insn-00b49ea4)
- 新版 [`00b4a140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a118.md#insn-00b4a140) · [`00b4a148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a118.md#insn-00b4a148) · [`00b4a128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a118.md#insn-00b4a128)

~~~diff
- 00b49ebc ["INT_ADD", "register:40f0:8", ["const:b49ebc:8", "const:4:8"]]
- 00b49ebc ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4a140 ["INT_ADD", "register:40f0:8", ["const:b4a140:8", "const:4:8"]]
+ 00b4a140 ["CALL", null, ["callee:00c5c240:8"]]
- 00b49ebc bytes 3d480494
+ 00b4a140 bytes 40480494
- 00b49ec4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a18:8"]]
- 00b49ec4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4a148 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c98:8"]]
+ 00b4a148 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b49ec4 bytes 600e05f9
+ 00b4a148 bytes 604e06f9
- 00b49ea4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a18:8"]]
- 00b49ea4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4a128 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c98:8"]]
+ 00b4a128 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b49ea4 bytes 680e45f9
+ 00b4a128 bytes 684e46f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-374353437cc0cd2300447bb9331d3e9d"></a>

### [`00b49ed8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49ed8.md) → [`00b4a15c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a15c.md) _ZN8firebase4util11class_class10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 33.33% / 新版 25.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b49f08"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4a18c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4a170",
      "incomplete_value": true,
      "site": "00b4a170",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49eec",
      "incomplete_value": true,
      "site": "00b49eec",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b4a16c",
      "READ",
      [
        "storage",
        "01126a18",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b49ef4",
      "PARAM",
      [
        "storage",
        "002a850a",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b49f08",
      "WRITE",
      [
        "storage",
        "01126a18",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4a16c",
      "READ",
      [
        "storage",
        "01126c98",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4a178",
      "PARAM",
      [
        "storage",
        "002a847f",
        null,
        "string"
      ]
    ],
    [
      "00b4a18c",
      "WRITE",
      [
        "storage",
        "01126c98",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b49eec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49ed8.md#insn-00b49eec) · [`00b49f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49ed8.md#insn-00b49f00) · [`00b49f08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49ed8.md#insn-00b49f08)
- 新版 [`00b4a170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a15c.md#insn-00b4a170) · [`00b4a184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a15c.md#insn-00b4a184)

~~~diff
- 00b49eec ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b49eec ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00b4a170 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b4a170 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b49eec bytes 080100b5
+ 00b4a170 bytes 080100b5
- 00b49f00 ["INT_ADD", "register:40f0:8", ["const:b49f00:8", "const:4:8"]]
- 00b49f00 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4a184 ["INT_ADD", "register:40f0:8", ["const:b4a184:8", "const:4:8"]]
+ 00b4a184 ["CALL", null, ["callee:00c5c240:8"]]
- 00b49f00 bytes 2c480494
+ 00b4a184 bytes 2f480494
- 00b49f08 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a18:8"]]
- 00b49f08 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b49f08 bytes 600e05f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7396e46ddd304d0fb7e05ac1a82eda5c"></a>

### [`00b49f28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49f28.md) → [`00b4a1ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a1ac.md) _ZN8firebase4util11class_class15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 94.87% / 新版 94.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4a234",
      "incomplete_value": true,
      "site": "00b4a234",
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
            "const:ca0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b49fb0",
      "incomplete_value": true,
      "site": "00b49fb0",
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
            "const:a20:8"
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
      "definition_site": "00b4a1e0",
      "incomplete_value": true,
      "site": "00b4a1ec",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1126000:8"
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
    "old": {
      "definition_site": "00b49f5c",
      "incomplete_value": true,
      "site": "00b49f68",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1126000:8"
              ],
              [
                "leaf",
                "const:a18:8"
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
      "00b4a1c0",
      "READ",
      [
        "storage",
        "01126a20",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4a1e0",
      "READ",
      [
        "storage",
        "01126a18",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4a234",
      "WRITE",
      [
        "storage",
        "01126a20",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4a1c0",
      "READ",
      [
        "storage",
        "01126ca0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4a1e0",
      "READ",
      [
        "storage",
        "01126c98",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4a234",
      "WRITE",
      [
        "storage",
        "01126ca0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b49f68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49f28.md#insn-00b49f68) · [`00b49fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49f28.md#insn-00b49fb0) · [`00b49f3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49f28.md#insn-00b49f3c)
- 新版 [`00b4a1ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a1ac.md#insn-00b4a1ec) · [`00b4a234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a1ac.md#insn-00b4a234) · [`00b4a1c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a1ac.md#insn-00b4a1c0)

~~~diff
- 00b49f68 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b49f68 ["INT_ADD", "register:40f0:8", ["const:b49f68:8", "const:4:8"]]
- 00b49f68 ["CALLIND", null, ["register:0:8"]]
+ 00b4a1ec ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4a1ec ["INT_ADD", "register:40f0:8", ["const:b4a1ec:8", "const:4:8"]]
+ 00b4a1ec ["CALLIND", null, ["register:0:8"]]
- 00b49f68 bytes 00013fd6
+ 00b4a1ec bytes 00013fd6
- 00b49fb0 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b49fb0 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:a20:8"]]
- 00b49fb0 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b4a234 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b4a234 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:ca0:8"]]
+ 00b4a234 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b49fb0 bytes a0822839
+ 00b4a234 bytes a0823239
- 00b49f3c ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:a20:8"]]
- 00b49f3c ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00b49f3c ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00b4a1c0 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:ca0:8"]]
+ 00b4a1c0 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00b4a1c0 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00b49f3c bytes a8826839
+ 00b4a1c0 bytes a8827239
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9867113cebf5c9f0d72011d1b5bafcd8"></a>

### [`00b49fc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49fc4.md) → [`00b4a248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a248.md) _ZN8firebase4util11class_class12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, branch_value, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_call_alignment

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 70.00% / 新版 77.78%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 2件, `unresolved_call_alignment` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4a284",
      "incomplete_value": true,
      "site": "00b4a284",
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
            "const:ca0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a000",
      "incomplete_value": true,
      "site": "00b4a000",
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
            "const:a20:8"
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
      "definition_site": "00b4a2d4",
      "incomplete_value": true,
      "site": "00b4a2d4",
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
            "const:c98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a050",
      "incomplete_value": true,
      "site": "00b4a050",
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
            "const:a18:8"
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
      "definition_site": "00b4a260",
      "incomplete_value": true,
      "site": "00b4a260",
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
      "definition_site": "00b49fdc",
      "incomplete_value": true,
      "site": "00b49fdc",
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
      "00b4a25c",
      "READ",
      [
        "storage",
        "01126a18",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4a268",
      "READ",
      [
        "storage",
        "01126a20",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4a284",
      "WRITE",
      [
        "storage",
        "01126a20",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4a25c",
      "READ",
      [
        "storage",
        "01126c98",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4a268",
      "READ",
      [
        "storage",
        "01126ca0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4a284",
      "WRITE",
      [
        "storage",
        "01126ca0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b49fdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49fc4.md#insn-00b49fdc) · [`00b4a000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49fc4.md#insn-00b4a000) · [`00b4a028`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b49/00b49fc4.md#insn-00b4a028)
- 新版 [`00b4a260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a248.md#insn-00b4a260) · [`00b4a284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a248.md#insn-00b4a284)

~~~diff
- 00b49fdc ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b49fdc ["CBRANCH", null, ["local:b7:8", "tmp:0:1"]]
+ 00b4a260 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
+ 00b4a260 ["CBRANCH", null, ["local:b6:8", "tmp:0:1"]]
- 00b49fdc bytes c10300b4
+ 00b4a260 bytes c10300b4
- 00b4a000 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b4a000 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b4a000 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:a20:8"]]
- 00b4a000 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b4a284 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b4a284 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b4a284 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:ca0:8"]]
+ 00b4a284 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b4a000 bytes bf822839
+ 00b4a284 bytes bf823239
- 00b4a028 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4a028 ["INT_ADD", "register:40f0:8", ["const:b4a028:8", "const:4:8"]]
- 00b4a028 ["CALLIND", null, ["register:0:8"]]
- 00b4a028 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c9b9fad42e1fb8e5150dca4034e4d5c1"></a>

### [`00b4a064`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a064.md) → [`00b4a2e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a2e8.md) _ZN8firebase4util11class_class14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md) [`00c5bfd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfd0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 67.86% / 新版 67.86%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4a0a4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4a328"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4a080"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b4a078",
      "READ",
      [
        "storage",
        "01126a18",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4a080",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4a32c"
      ]
    ],
    [
      "unmatched:00b4a088",
      "PARAM",
      [
        "storage",
        "002a850a",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4a2fc",
      "READ",
      [
        "storage",
        "01126c98",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4a304",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4a32c"
      ]
    ],
    [
      "00b4a30c",
      "PARAM",
      [
        "storage",
        "002a847f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4a080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a064.md#insn-00b4a080) · [`00b4a09c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a064.md#insn-00b4a09c) · [`00b4a0a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a064.md#insn-00b4a0a4)
- 新版 [`00b4a320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a2e8.md#insn-00b4a320)

~~~diff
- 00b4a080 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b4a080 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b4a080 bytes 410100b5
- 00b4a09c ["INT_ADD", "register:40f0:8", ["const:b4a09c:8", "const:4:8"]]
- 00b4a09c ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4a320 ["INT_ADD", "register:40f0:8", ["const:b4a320:8", "const:4:8"]]
+ 00b4a320 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4a09c bytes c5470494
+ 00b4a320 bytes c8470494
- 00b4a0a4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a18:8"]]
- 00b4a0a4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4a0a4 bytes 800e05f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2a6afb727738877d7e42cdd1c86b060f"></a>

### [`00b4a110`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a110.md) → [`00b4a394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a394.md) _ZN8firebase4util11class_class13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bf90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bf90.md) [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 71.43% / 新版 71.43%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4a150"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4a3d4"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4a12c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b4a124",
      "READ",
      [
        "storage",
        "01126a18",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4a12c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4a3d8"
      ]
    ],
    [
      "unmatched:00b4a134",
      "PARAM",
      [
        "storage",
        "002a850a",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4a3a8",
      "READ",
      [
        "storage",
        "01126c98",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4a3b0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4a3d8"
      ]
    ],
    [
      "00b4a3b8",
      "PARAM",
      [
        "storage",
        "002a847f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4a12c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a110.md#insn-00b4a12c) · [`00b4a148`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a110.md#insn-00b4a148) · [`00b4a150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a110.md#insn-00b4a150)
- 新版 [`00b4a3cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a394.md#insn-00b4a3cc)

~~~diff
- 00b4a12c ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b4a12c ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b4a12c bytes 410100b5
- 00b4a148 ["INT_ADD", "register:40f0:8", ["const:b4a148:8", "const:4:8"]]
- 00b4a148 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4a3cc ["INT_ADD", "register:40f0:8", ["const:b4a3cc:8", "const:4:8"]]
+ 00b4a3cc ["CALL", null, ["callee:00c5c240:8"]]
- 00b4a148 bytes 9a470494
+ 00b4a3cc bytes 9d470494
- 00b4a150 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a18:8"]]
- 00b4a150 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4a150 bytes 800e05f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9e3276e1ad27950d198d0a01f3cba773"></a>

### [`00b4a180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a180.md) → [`00b4a404`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a404.md) _ZN8firebase4util11class_class10GetFieldIdENS1_5FieldE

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
      "definition_site": "00b4a420",
      "incomplete_value": false,
      "site": "00b4a424",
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
      "definition_site": "00b4a19c",
      "incomplete_value": false,
      "site": "00b4a1a0",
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
      "definition_site": "00b4a430",
      "incomplete_value": true,
      "site": "00b4a43c",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b4a1ac",
      "incomplete_value": true,
      "site": "00b4a1b8",
      "value": [
        "LOAD",
        "8",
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
      "00b4a420",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00b4a430",
      "DATA",
      [
        "storage",
        "01126a38",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4a420",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b4a430",
      "DATA",
      [
        "storage",
        "01126cb8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4a1a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a180.md#insn-00b4a1a0) · [`00b4a19c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a180.md#insn-00b4a19c) · [`00b4a1a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a180.md#insn-00b4a1a8)
- 新版 [`00b4a424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a404.md#insn-00b4a424) · [`00b4a420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a404.md#insn-00b4a420) · [`00b4a42c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a404.md#insn-00b4a42c)

~~~diff
- 00b4a1a0 ["INT_ADD", "register:40f0:8", ["const:b4a1a0:8", "const:4:8"]]
- 00b4a1a0 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b4a424 ["INT_ADD", "register:40f0:8", ["const:b4a424:8", "const:4:8"]]
+ 00b4a424 ["CALL", null, ["callee:00c5c330:8"]]
- 00b4a1a0 bytes c0470494
+ 00b4a424 bytes c3470494
- 00b4a19c ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00b4a19c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4a19c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4a19c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4a420 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00b4a420 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4a420 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4a420 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4a19c bytes 00681891
+ 00b4a420 bytes 003c1691
- 00b4a1a8 ["COPY", "tmp:0:8", ["const:a38:8"]]
- 00b4a1a8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b4a1a8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b4a1a8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b4a42c ["COPY", "tmp:0:8", ["const:cb8:8"]]
+ 00b4a42c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4a42c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4a42c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b4a1a8 bytes 08e12891
+ 00b4a42c bytes 08e13291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b8326dbc096ae99691e5e9f229ee48ab"></a>

### [`00b4a1bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a1bc.md) → [`00b4a440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a440.md) _ZN8firebase4util16content_resolver19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9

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
      "definition_site": "00b4a46c",
      "incomplete_value": true,
      "site": "00b4a46c",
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
    "old": {
      "definition_site": "00b4a1e8",
      "incomplete_value": true,
      "site": "00b4a1e8",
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
            "const:a40:8"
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
      "definition_site": "00b4a454",
      "incomplete_value": true,
      "site": "00b4a454",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a1d0",
      "incomplete_value": true,
      "site": "00b4a1d0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4a460",
      "incomplete_value": false,
      "site": "00b4a464",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2af000:8"
          ],
          [
            "leaf",
            "const:32f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a1dc",
      "incomplete_value": false,
      "site": "00b4a1e0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2af000:8"
          ],
          [
            "leaf",
            "const:3ba:8"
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
      "00b4a450",
      "READ",
      [
        "storage",
        "01126a40",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4a460",
      "PARAM",
      [
        "storage",
        "002af3ba",
        null,
        "string"
      ]
    ],
    [
      "00b4a46c",
      "WRITE",
      [
        "storage",
        "01126a40",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4a450",
      "READ",
      [
        "storage",
        "01126cc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4a460",
      "PARAM",
      [
        "storage",
        "002af32f",
        null,
        "string"
      ]
    ],
    [
      "00b4a46c",
      "WRITE",
      [
        "storage",
        "01126cc0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4a1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a1bc.md#insn-00b4a1e0) · [`00b4a1e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a1bc.md#insn-00b4a1e8) · [`00b4a1cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a1bc.md#insn-00b4a1cc)
- 新版 [`00b4a464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a440.md#insn-00b4a464) · [`00b4a46c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a440.md#insn-00b4a46c) · [`00b4a450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a440.md#insn-00b4a450)

~~~diff
- 00b4a1e0 ["INT_ADD", "register:40f0:8", ["const:b4a1e0:8", "const:4:8"]]
- 00b4a1e0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4a464 ["INT_ADD", "register:40f0:8", ["const:b4a464:8", "const:4:8"]]
+ 00b4a464 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4a1e0 bytes 74470494
+ 00b4a464 bytes 77470494
- 00b4a1e8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a40:8"]]
- 00b4a1e8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4a46c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:cc0:8"]]
+ 00b4a46c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4a1e8 bytes 602205f9
+ 00b4a46c bytes 606206f9
- 00b4a1cc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a40:8"]]
- 00b4a1cc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4a450 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:cc0:8"]]
+ 00b4a450 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4a1cc bytes 682245f9
+ 00b4a450 bytes 686246f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8648a6d6a71100535af8f50b65570a22"></a>

### [`00b4a1fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a1fc.md) → [`00b4a480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a480.md) _ZN8firebase4util16content_resolver19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9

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
      "definition_site": "00b4a4ac",
      "incomplete_value": true,
      "site": "00b4a4ac",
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
    "old": {
      "definition_site": "00b4a228",
      "incomplete_value": true,
      "site": "00b4a228",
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
            "const:a40:8"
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
      "definition_site": "00b4a494",
      "incomplete_value": true,
      "site": "00b4a494",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a210",
      "incomplete_value": true,
      "site": "00b4a210",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4a49c",
      "incomplete_value": false,
      "site": "00b4a4a4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2af000:8"
          ],
          [
            "leaf",
            "const:32f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a218",
      "incomplete_value": false,
      "site": "00b4a220",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2af000:8"
          ],
          [
            "leaf",
            "const:3ba:8"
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
      "00b4a490",
      "READ",
      [
        "storage",
        "01126a40",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4a49c",
      "PARAM",
      [
        "storage",
        "002af3ba",
        null,
        "string"
      ]
    ],
    [
      "00b4a4ac",
      "WRITE",
      [
        "storage",
        "01126a40",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4a490",
      "READ",
      [
        "storage",
        "01126cc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4a49c",
      "PARAM",
      [
        "storage",
        "002af32f",
        null,
        "string"
      ]
    ],
    [
      "00b4a4ac",
      "WRITE",
      [
        "storage",
        "01126cc0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4a220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a1fc.md#insn-00b4a220) · [`00b4a228`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a1fc.md#insn-00b4a228) · [`00b4a20c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a1fc.md#insn-00b4a20c)
- 新版 [`00b4a4a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a480.md#insn-00b4a4a4) · [`00b4a4ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a480.md#insn-00b4a4ac) · [`00b4a490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a480.md#insn-00b4a490)

~~~diff
- 00b4a220 ["INT_ADD", "register:40f0:8", ["const:b4a220:8", "const:4:8"]]
- 00b4a220 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4a4a4 ["INT_ADD", "register:40f0:8", ["const:b4a4a4:8", "const:4:8"]]
+ 00b4a4a4 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4a220 bytes 64470494
+ 00b4a4a4 bytes 67470494
- 00b4a228 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a40:8"]]
- 00b4a228 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4a4ac ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:cc0:8"]]
+ 00b4a4ac ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4a228 bytes 602205f9
+ 00b4a4ac bytes 606206f9
- 00b4a20c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a40:8"]]
- 00b4a20c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4a490 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:cc0:8"]]
+ 00b4a490 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4a20c bytes 682245f9
+ 00b4a490 bytes 686246f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3f90ff35bf74de7d73e575dbdb0bbe19"></a>

### [`00b4a23c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a23c.md) → [`00b4a4c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a4c0.md) _ZN8firebase4util16content_resolver10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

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
      "definition_site": "00b4a4f0",
      "incomplete_value": true,
      "site": "00b4a4f0",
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
    "old": {
      "definition_site": "00b4a26c",
      "incomplete_value": true,
      "site": "00b4a26c",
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
            "const:a40:8"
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
      "definition_site": "00b4a4d4",
      "incomplete_value": true,
      "site": "00b4a4d4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a250",
      "incomplete_value": true,
      "site": "00b4a250",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4a4e0",
      "incomplete_value": false,
      "site": "00b4a4e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2af000:8"
          ],
          [
            "leaf",
            "const:32f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a25c",
      "incomplete_value": false,
      "site": "00b4a264",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2af000:8"
          ],
          [
            "leaf",
            "const:3ba:8"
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
      "00b4a4d0",
      "READ",
      [
        "storage",
        "01126a40",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4a4e0",
      "PARAM",
      [
        "storage",
        "002af3ba",
        null,
        "string"
      ]
    ],
    [
      "00b4a4f0",
      "WRITE",
      [
        "storage",
        "01126a40",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4a4d0",
      "READ",
      [
        "storage",
        "01126cc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4a4e0",
      "PARAM",
      [
        "storage",
        "002af32f",
        null,
        "string"
      ]
    ],
    [
      "00b4a4f0",
      "WRITE",
      [
        "storage",
        "01126cc0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4a264`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a23c.md#insn-00b4a264) · [`00b4a26c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a23c.md#insn-00b4a26c) · [`00b4a24c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a23c.md#insn-00b4a24c)
- 新版 [`00b4a4e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a4c0.md#insn-00b4a4e8) · [`00b4a4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a4c0.md#insn-00b4a4f0) · [`00b4a4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a4c0.md#insn-00b4a4d0)

~~~diff
- 00b4a264 ["INT_ADD", "register:40f0:8", ["const:b4a264:8", "const:4:8"]]
- 00b4a264 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4a4e8 ["INT_ADD", "register:40f0:8", ["const:b4a4e8:8", "const:4:8"]]
+ 00b4a4e8 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4a264 bytes 53470494
+ 00b4a4e8 bytes 56470494
- 00b4a26c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a40:8"]]
- 00b4a26c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4a4f0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:cc0:8"]]
+ 00b4a4f0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4a26c bytes 602205f9
+ 00b4a4f0 bytes 606206f9
- 00b4a24c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a40:8"]]
- 00b4a24c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4a4d0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:cc0:8"]]
+ 00b4a4d0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4a24c bytes 682245f9
+ 00b4a4d0 bytes 686246f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-df48bf6096e52da70924562b14ea2985"></a>

### [`00b4a280`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a280.md) → [`00b4a504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a504.md) _ZN8firebase4util16content_resolver10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 64.71% / 新版 64.71%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4a2b0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4a534"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4a518",
      "incomplete_value": true,
      "site": "00b4a518",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a294",
      "incomplete_value": true,
      "site": "00b4a294",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b4a514",
      "READ",
      [
        "storage",
        "01126a40",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4a518",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b4a2b4"
      ]
    ],
    [
      "unmatched:00b4a29c",
      "PARAM",
      [
        "storage",
        "002af3ba",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4a514",
      "READ",
      [
        "storage",
        "01126cc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4a518",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4a538"
      ]
    ],
    [
      "00b4a520",
      "PARAM",
      [
        "storage",
        "002af32f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4a294`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a280.md#insn-00b4a294) · [`00b4a2a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a280.md#insn-00b4a2a8) · [`00b4a2b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a280.md#insn-00b4a2b0)
- 新版 [`00b4a518`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a504.md#insn-00b4a518) · [`00b4a52c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a504.md#insn-00b4a52c)

~~~diff
- 00b4a294 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b4a294 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00b4a518 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b4a518 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b4a294 bytes 080100b5
+ 00b4a518 bytes 080100b5
- 00b4a2a8 ["INT_ADD", "register:40f0:8", ["const:b4a2a8:8", "const:4:8"]]
- 00b4a2a8 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4a52c ["INT_ADD", "register:40f0:8", ["const:b4a52c:8", "const:4:8"]]
+ 00b4a52c ["CALL", null, ["callee:00c5c240:8"]]
- 00b4a2a8 bytes 42470494
+ 00b4a52c bytes 45470494
- 00b4a2b0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a40:8"]]
- 00b4a2b0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4a2b0 bytes 602205f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e84fe44d0d77c69f80009728e3173705"></a>

### [`00b4a2d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a2d0.md) → [`00b4a554`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a554.md) _ZN8firebase4util16content_resolver15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 94.87% / 新版 94.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4a5dc",
      "incomplete_value": true,
      "site": "00b4a5dc",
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
    "old": {
      "definition_site": "00b4a358",
      "incomplete_value": true,
      "site": "00b4a358",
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
            "const:a48:8"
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
      "definition_site": "00b4a588",
      "incomplete_value": true,
      "site": "00b4a594",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1126000:8"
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
    "old": {
      "definition_site": "00b4a304",
      "incomplete_value": true,
      "site": "00b4a310",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1126000:8"
              ],
              [
                "leaf",
                "const:a40:8"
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
      "00b4a568",
      "READ",
      [
        "storage",
        "01126a48",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4a588",
      "READ",
      [
        "storage",
        "01126a40",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4a5dc",
      "WRITE",
      [
        "storage",
        "01126a48",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4a568",
      "READ",
      [
        "storage",
        "01126cc8",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4a588",
      "READ",
      [
        "storage",
        "01126cc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4a5dc",
      "WRITE",
      [
        "storage",
        "01126cc8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4a310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a2d0.md#insn-00b4a310) · [`00b4a358`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a2d0.md#insn-00b4a358) · [`00b4a2e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a2d0.md#insn-00b4a2e4)
- 新版 [`00b4a594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a554.md#insn-00b4a594) · [`00b4a5dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a554.md#insn-00b4a5dc) · [`00b4a568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a554.md#insn-00b4a568)

~~~diff
- 00b4a310 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4a310 ["INT_ADD", "register:40f0:8", ["const:b4a310:8", "const:4:8"]]
- 00b4a310 ["CALLIND", null, ["register:0:8"]]
+ 00b4a594 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4a594 ["INT_ADD", "register:40f0:8", ["const:b4a594:8", "const:4:8"]]
+ 00b4a594 ["CALLIND", null, ["register:0:8"]]
- 00b4a310 bytes 00013fd6
+ 00b4a594 bytes 00013fd6
- 00b4a358 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b4a358 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:a48:8"]]
- 00b4a358 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b4a5dc ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b4a5dc ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:cc8:8"]]
+ 00b4a5dc ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b4a358 bytes a0222939
+ 00b4a5dc bytes a0223339
- 00b4a2e4 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:a48:8"]]
- 00b4a2e4 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00b4a2e4 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00b4a568 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:cc8:8"]]
+ 00b4a568 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00b4a568 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00b4a2e4 bytes a8226939
+ 00b4a568 bytes a8227339
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-788684ea010d906c76475efb8d2ba4f0"></a>

### [`00b4a36c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a36c.md) → [`00b4a5f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a5f0.md) _ZN8firebase4util16content_resolver12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, branch_value, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 44.44% / 新版 36.36%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4a3a8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4a67c",
      "incomplete_value": true,
      "site": "00b4a67c",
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
    "old": {
      "definition_site": "00b4a3f8",
      "incomplete_value": true,
      "site": "00b4a3f8",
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
            "const:a40:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4a62c"
    },
    "old": null
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b4a604",
      "READ",
      [
        "storage",
        "01126a40",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4a610",
      "READ",
      [
        "storage",
        "01126a48",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4a618",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b4a3ac"
      ]
    ]
  ],
  "added": [
    [
      "00b4a604",
      "READ",
      [
        "storage",
        "01126cc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4a610",
      "READ",
      [
        "storage",
        "01126cc8",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4a618",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4a630"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4a384`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a36c.md#insn-00b4a384) · [`00b4a3a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a36c.md#insn-00b4a3a4) · [`00b4a3a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a36c.md#insn-00b4a3a8)
- 新版 [`00b4a608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a5f0.md#insn-00b4a608)

~~~diff
- 00b4a384 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b4a384 ["CBRANCH", null, ["local:b6:8", "tmp:0:1"]]
+ 00b4a608 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
+ 00b4a608 ["CBRANCH", null, ["local:b8:8", "tmp:0:1"]]
- 00b4a384 bytes c10300b4
+ 00b4a608 bytes c10300b4
- 00b4a3a4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4a3a4 ["INT_ADD", "register:40f0:8", ["const:b4a3a4:8", "const:4:8"]]
- 00b4a3a4 ["CALLIND", null, ["register:0:8"]]
- 00b4a3a4 bytes 00013fd6
- 00b4a3a8 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b4a3a8 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b4a3a8 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:a48:8"]]
- 00b4a3a8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b4a3a8 bytes bf222939
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-24fa216b03a5c0d0ee4ec27b640d504a"></a>

### [`00b4a40c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a40c.md) → [`00b4a690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a690.md) _ZN8firebase4util16content_resolver14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md) [`00c5bfd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfd0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 67.86% / 新版 67.86%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4a44c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4a6d0"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4a428"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b4a420",
      "READ",
      [
        "storage",
        "01126a40",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4a428",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4a6d4"
      ]
    ],
    [
      "unmatched:00b4a430",
      "PARAM",
      [
        "storage",
        "002af3ba",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4a6a4",
      "READ",
      [
        "storage",
        "01126cc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4a6ac",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4a6d4"
      ]
    ],
    [
      "00b4a6b4",
      "PARAM",
      [
        "storage",
        "002af32f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4a428`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a40c.md#insn-00b4a428) · [`00b4a444`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a40c.md#insn-00b4a444) · [`00b4a44c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a40c.md#insn-00b4a44c)
- 新版 [`00b4a6c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a690.md#insn-00b4a6c8)

~~~diff
- 00b4a428 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b4a428 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00b4a428 bytes 410100b5
- 00b4a444 ["INT_ADD", "register:40f0:8", ["const:b4a444:8", "const:4:8"]]
- 00b4a444 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4a6c8 ["INT_ADD", "register:40f0:8", ["const:b4a6c8:8", "const:4:8"]]
+ 00b4a6c8 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4a444 bytes db460494
+ 00b4a6c8 bytes de460494
- 00b4a44c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a40:8"]]
- 00b4a44c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4a44c bytes 802205f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5ad42238f8ffdeb84e61d39d16dd6ff9"></a>

### [`00b4a47c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a47c.md) → [`00b4a700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a700.md) _ZN8firebase4util16content_resolver11GetMethodIdENS1_6MethodE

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
      "definition_site": "00b4a71c",
      "incomplete_value": false,
      "site": "00b4a720",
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
      "definition_site": "00b4a498",
      "incomplete_value": false,
      "site": "00b4a49c",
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
      "definition_site": "00b4a72c",
      "incomplete_value": true,
      "site": "00b4a738",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b4a4a8",
      "incomplete_value": true,
      "site": "00b4a4b4",
      "value": [
        "LOAD",
        "8",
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
      "00b4a71c",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00b4a72c",
      "DATA",
      [
        "storage",
        "01126a50",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4a71c",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b4a72c",
      "DATA",
      [
        "storage",
        "01126cd0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4a49c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a47c.md#insn-00b4a49c) · [`00b4a498`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a47c.md#insn-00b4a498) · [`00b4a4a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a47c.md#insn-00b4a4a4)
- 新版 [`00b4a720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a700.md#insn-00b4a720) · [`00b4a71c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a700.md#insn-00b4a71c) · [`00b4a728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a700.md#insn-00b4a728)

~~~diff
- 00b4a49c ["INT_ADD", "register:40f0:8", ["const:b4a49c:8", "const:4:8"]]
- 00b4a49c ["CALL", null, ["callee:00c5c330:8"]]
+ 00b4a720 ["INT_ADD", "register:40f0:8", ["const:b4a720:8", "const:4:8"]]
+ 00b4a720 ["CALL", null, ["callee:00c5c330:8"]]
- 00b4a49c bytes 01470494
+ 00b4a720 bytes 04470494
- 00b4a498 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00b4a498 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4a498 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4a498 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4a71c ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00b4a71c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4a71c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4a71c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4a498 bytes 008c1191
+ 00b4a71c bytes 00600f91
- 00b4a4a4 ["COPY", "tmp:0:8", ["const:a50:8"]]
- 00b4a4a4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b4a4a4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b4a4a4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b4a728 ["COPY", "tmp:0:8", ["const:cd0:8"]]
+ 00b4a728 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4a728 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4a728 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b4a4a4 bytes 08412991
+ 00b4a728 bytes 08413391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3bf429a52bfb77455e93d1cce4c800aa"></a>

### [`00b4a4b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a4b8.md) → [`00b4a73c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a73c.md) _ZN8firebase4util16content_resolver13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bf90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bf90.md) [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_condition_or_target, call_argument_candidate, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 71.43% / 新版 71.43%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4a4f8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4a77c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4a4d4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b4a4cc",
      "READ",
      [
        "storage",
        "01126a40",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4a4d4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4a780"
      ]
    ],
    [
      "unmatched:00b4a4dc",
      "PARAM",
      [
        "storage",
        "002af3ba",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4a750",
      "READ",
      [
        "storage",
        "01126cc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4a758",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4a780"
      ]
    ],
    [
      "00b4a760",
      "PARAM",
      [
        "storage",
        "002af32f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4a4d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a4b8.md#insn-00b4a4d4) · [`00b4a4f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a4b8.md#insn-00b4a4f0) · [`00b4a4f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a4b8.md#insn-00b4a4f8)
- 新版 [`00b4a774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a73c.md#insn-00b4a774)

~~~diff
- 00b4a4d4 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b4a4d4 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b4a4d4 bytes 410100b5
- 00b4a4f0 ["INT_ADD", "register:40f0:8", ["const:b4a4f0:8", "const:4:8"]]
- 00b4a4f0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4a774 ["INT_ADD", "register:40f0:8", ["const:b4a774:8", "const:4:8"]]
+ 00b4a774 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4a4f0 bytes b0460494
+ 00b4a774 bytes b3460494
- 00b4a4f8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a40:8"]]
- 00b4a4f8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4a4f8 bytes 802205f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-26bcc8592d620fb0fc95bed684502ca9"></a>

### [`00b4a528`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a528.md) → [`00b4a7ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a7ac.md) _ZN8firebase4util16content_resolver10GetFieldIdENS1_5FieldE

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
      "definition_site": "00b4a7c8",
      "incomplete_value": false,
      "site": "00b4a7cc",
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
      "definition_site": "00b4a544",
      "incomplete_value": false,
      "site": "00b4a548",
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
      "definition_site": "00b4a7d8",
      "incomplete_value": true,
      "site": "00b4a7e4",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b4a554",
      "incomplete_value": true,
      "site": "00b4a560",
      "value": [
        "LOAD",
        "8",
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
      "00b4a7c8",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00b4a7d8",
      "DATA",
      [
        "storage",
        "01126a60",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4a7c8",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b4a7d8",
      "DATA",
      [
        "storage",
        "01126ce0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4a548`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a528.md#insn-00b4a548) · [`00b4a544`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a528.md#insn-00b4a544) · [`00b4a550`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a528.md#insn-00b4a550)
- 新版 [`00b4a7cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a7ac.md#insn-00b4a7cc) · [`00b4a7c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a7ac.md#insn-00b4a7c8) · [`00b4a7d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a7ac.md#insn-00b4a7d4)

~~~diff
- 00b4a548 ["INT_ADD", "register:40f0:8", ["const:b4a548:8", "const:4:8"]]
- 00b4a548 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b4a7cc ["INT_ADD", "register:40f0:8", ["const:b4a7cc:8", "const:4:8"]]
+ 00b4a7cc ["CALL", null, ["callee:00c5c330:8"]]
- 00b4a548 bytes d6460494
+ 00b4a7cc bytes d9460494
- 00b4a544 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00b4a544 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4a544 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4a544 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4a7c8 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00b4a7c8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4a7c8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4a7c8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4a544 bytes 00681891
+ 00b4a7c8 bytes 003c1691
- 00b4a550 ["COPY", "tmp:0:8", ["const:a60:8"]]
- 00b4a550 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b4a550 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b4a550 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b4a7d4 ["COPY", "tmp:0:8", ["const:ce0:8"]]
+ 00b4a7d4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4a7d4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4a7d4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b4a550 bytes 08812991
+ 00b4a7d4 bytes 08813391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5cda9fea81d9d904e2c76212d6abf232"></a>

### [`00b4a564`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a564.md) → [`00b4a7e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a7e8.md) _ZN8firebase4util7context19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS0_1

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
      "definition_site": "00b4a814",
      "incomplete_value": true,
      "site": "00b4a814",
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
            "const:ce8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a590",
      "incomplete_value": true,
      "site": "00b4a590",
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
            "const:a68:8"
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
      "definition_site": "00b4a7fc",
      "incomplete_value": true,
      "site": "00b4a7fc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a578",
      "incomplete_value": true,
      "site": "00b4a578",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4a808",
      "incomplete_value": false,
      "site": "00b4a80c",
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
            "const:11f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a584",
      "incomplete_value": false,
      "site": "00b4a588",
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
            "const:1aa:8"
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
      "00b4a7f8",
      "READ",
      [
        "storage",
        "01126a68",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4a808",
      "PARAM",
      [
        "storage",
        "002ae1aa",
        null,
        "string"
      ]
    ],
    [
      "00b4a814",
      "WRITE",
      [
        "storage",
        "01126a68",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4a7f8",
      "READ",
      [
        "storage",
        "01126ce8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4a808",
      "PARAM",
      [
        "storage",
        "002ae11f",
        null,
        "string"
      ]
    ],
    [
      "00b4a814",
      "WRITE",
      [
        "storage",
        "01126ce8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4a588`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a564.md#insn-00b4a588) · [`00b4a590`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a564.md#insn-00b4a590) · [`00b4a574`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a564.md#insn-00b4a574)
- 新版 [`00b4a80c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a7e8.md#insn-00b4a80c) · [`00b4a814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a7e8.md#insn-00b4a814) · [`00b4a7f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a7e8.md#insn-00b4a7f8)

~~~diff
- 00b4a588 ["INT_ADD", "register:40f0:8", ["const:b4a588:8", "const:4:8"]]
- 00b4a588 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4a80c ["INT_ADD", "register:40f0:8", ["const:b4a80c:8", "const:4:8"]]
+ 00b4a80c ["CALL", null, ["callee:00c5c240:8"]]
- 00b4a588 bytes 8a460494
+ 00b4a80c bytes 8d460494
- 00b4a590 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a68:8"]]
- 00b4a590 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4a814 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ce8:8"]]
+ 00b4a814 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4a590 bytes 603605f9
+ 00b4a814 bytes 607606f9
- 00b4a574 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a68:8"]]
- 00b4a574 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4a7f8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ce8:8"]]
+ 00b4a7f8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4a574 bytes 683645f9
+ 00b4a7f8 bytes 687646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7c6d92dca1ddf27fccbfb73cb4d741cc"></a>

### [`00b4a5a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a5a4.md) → [`00b4a828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a828.md) _ZN8firebase4util7context19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00b4a854",
      "incomplete_value": true,
      "site": "00b4a854",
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
            "const:ce8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a5d0",
      "incomplete_value": true,
      "site": "00b4a5d0",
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
            "const:a68:8"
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
      "definition_site": "00b4a83c",
      "incomplete_value": true,
      "site": "00b4a83c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a5b8",
      "incomplete_value": true,
      "site": "00b4a5b8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4a844",
      "incomplete_value": false,
      "site": "00b4a84c",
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
            "const:11f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a5c0",
      "incomplete_value": false,
      "site": "00b4a5c8",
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
            "const:1aa:8"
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
      "00b4a838",
      "READ",
      [
        "storage",
        "01126a68",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4a844",
      "PARAM",
      [
        "storage",
        "002ae1aa",
        null,
        "string"
      ]
    ],
    [
      "00b4a854",
      "WRITE",
      [
        "storage",
        "01126a68",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4a838",
      "READ",
      [
        "storage",
        "01126ce8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4a844",
      "PARAM",
      [
        "storage",
        "002ae11f",
        null,
        "string"
      ]
    ],
    [
      "00b4a854",
      "WRITE",
      [
        "storage",
        "01126ce8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4a5c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a5a4.md#insn-00b4a5c8) · [`00b4a5d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a5a4.md#insn-00b4a5d0) · [`00b4a5b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a5a4.md#insn-00b4a5b4)
- 新版 [`00b4a84c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a828.md#insn-00b4a84c) · [`00b4a854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a828.md#insn-00b4a854) · [`00b4a838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a828.md#insn-00b4a838)

~~~diff
- 00b4a5c8 ["INT_ADD", "register:40f0:8", ["const:b4a5c8:8", "const:4:8"]]
- 00b4a5c8 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4a84c ["INT_ADD", "register:40f0:8", ["const:b4a84c:8", "const:4:8"]]
+ 00b4a84c ["CALL", null, ["callee:00c5c240:8"]]
- 00b4a5c8 bytes 7a460494
+ 00b4a84c bytes 7d460494
- 00b4a5d0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a68:8"]]
- 00b4a5d0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4a854 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ce8:8"]]
+ 00b4a854 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4a5d0 bytes 603605f9
+ 00b4a854 bytes 607606f9
- 00b4a5b4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a68:8"]]
- 00b4a5b4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4a838 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ce8:8"]]
+ 00b4a838 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4a5b4 bytes 683645f9
+ 00b4a838 bytes 687646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d958d4264d80818ff50e666b8ed4ca73"></a>

### [`00b4a628`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a628.md) → [`00b4a8ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a8ac.md) _ZN8firebase4util7context10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4a8dc",
      "incomplete_value": true,
      "site": "00b4a8dc",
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
            "const:ce8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a658",
      "incomplete_value": true,
      "site": "00b4a658",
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
            "const:a68:8"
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
      "definition_site": "00b4a8c0",
      "incomplete_value": true,
      "site": "00b4a8c0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a63c",
      "incomplete_value": true,
      "site": "00b4a63c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4a8c8",
      "incomplete_value": false,
      "site": "00b4a8d4",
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
            "const:11f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a644",
      "incomplete_value": false,
      "site": "00b4a650",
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
            "const:1aa:8"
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
      "00b4a8bc",
      "READ",
      [
        "storage",
        "01126a68",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4a8c8",
      "PARAM",
      [
        "storage",
        "002ae1aa",
        null,
        "string"
      ]
    ],
    [
      "00b4a8dc",
      "WRITE",
      [
        "storage",
        "01126a68",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4a8bc",
      "READ",
      [
        "storage",
        "01126ce8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4a8c8",
      "PARAM",
      [
        "storage",
        "002ae11f",
        null,
        "string"
      ]
    ],
    [
      "00b4a8dc",
      "WRITE",
      [
        "storage",
        "01126ce8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4a650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a628.md#insn-00b4a650) · [`00b4a658`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a628.md#insn-00b4a658) · [`00b4a638`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a628.md#insn-00b4a638)
- 新版 [`00b4a8d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a8ac.md#insn-00b4a8d4) · [`00b4a8dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a8ac.md#insn-00b4a8dc) · [`00b4a8bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a8ac.md#insn-00b4a8bc)

~~~diff
- 00b4a650 ["INT_ADD", "register:40f0:8", ["const:b4a650:8", "const:4:8"]]
- 00b4a650 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4a8d4 ["INT_ADD", "register:40f0:8", ["const:b4a8d4:8", "const:4:8"]]
+ 00b4a8d4 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4a650 bytes 58460494
+ 00b4a8d4 bytes 5b460494
- 00b4a658 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a68:8"]]
- 00b4a658 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4a8dc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ce8:8"]]
+ 00b4a8dc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4a658 bytes 603605f9
+ 00b4a8dc bytes 607606f9
- 00b4a638 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a68:8"]]
- 00b4a638 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4a8bc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ce8:8"]]
+ 00b4a8bc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4a638 bytes 683645f9
+ 00b4a8bc bytes 687646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7d57d5ce5058a14dff4f480eef0d307c"></a>

### [`00b4a678`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a678.md) → [`00b4a8fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a8fc.md) _ZN8firebase4util7context15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 94.87% / 新版 94.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4a984",
      "incomplete_value": true,
      "site": "00b4a984",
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
            "const:cf0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a700",
      "incomplete_value": true,
      "site": "00b4a700",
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
            "const:a70:8"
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
      "definition_site": "00b4a930",
      "incomplete_value": true,
      "site": "00b4a93c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1126000:8"
              ],
              [
                "leaf",
                "const:ce8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a6ac",
      "incomplete_value": true,
      "site": "00b4a6b8",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1126000:8"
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
      "00b4a910",
      "READ",
      [
        "storage",
        "01126a70",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4a930",
      "READ",
      [
        "storage",
        "01126a68",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4a984",
      "WRITE",
      [
        "storage",
        "01126a70",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4a910",
      "READ",
      [
        "storage",
        "01126cf0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4a930",
      "READ",
      [
        "storage",
        "01126ce8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4a984",
      "WRITE",
      [
        "storage",
        "01126cf0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4a6b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a678.md#insn-00b4a6b8) · [`00b4a700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a678.md#insn-00b4a700) · [`00b4a68c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a678.md#insn-00b4a68c)
- 新版 [`00b4a93c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a8fc.md#insn-00b4a93c) · [`00b4a984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a8fc.md#insn-00b4a984) · [`00b4a910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a8fc.md#insn-00b4a910)

~~~diff
- 00b4a6b8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4a6b8 ["INT_ADD", "register:40f0:8", ["const:b4a6b8:8", "const:4:8"]]
- 00b4a6b8 ["CALLIND", null, ["register:0:8"]]
+ 00b4a93c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4a93c ["INT_ADD", "register:40f0:8", ["const:b4a93c:8", "const:4:8"]]
+ 00b4a93c ["CALLIND", null, ["register:0:8"]]
- 00b4a6b8 bytes 00013fd6
+ 00b4a93c bytes 00013fd6
- 00b4a700 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b4a700 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:a70:8"]]
- 00b4a700 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b4a984 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b4a984 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:cf0:8"]]
+ 00b4a984 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b4a700 bytes a0c22939
+ 00b4a984 bytes a0c23339
- 00b4a68c ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:a70:8"]]
- 00b4a68c ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00b4a68c ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00b4a910 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:cf0:8"]]
+ 00b4a910 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00b4a910 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00b4a68c bytes a8c26939
+ 00b4a910 bytes a8c27339
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-869dfce57f9fbc1dbb9d39b214cacde3"></a>

### [`00b4a714`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a714.md) → [`00b4a998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a998.md) _ZN8firebase4util7context12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 92.50% / 新版 92.50%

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
      "definition_site": "00b4a9d4",
      "incomplete_value": true,
      "site": "00b4a9d4",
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
            "const:cf0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a750",
      "incomplete_value": true,
      "site": "00b4a750",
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
            "const:a70:8"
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
      "definition_site": "00b4aa24",
      "incomplete_value": true,
      "site": "00b4aa24",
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
            "const:ce8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a7a0",
      "incomplete_value": true,
      "site": "00b4a7a0",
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
            "const:a68:8"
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
      "definition_site": "00b4a9b0",
      "incomplete_value": true,
      "site": "00b4a9b0",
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
      "definition_site": "00b4a72c",
      "incomplete_value": true,
      "site": "00b4a72c",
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
      "00b4a9ac",
      "READ",
      [
        "storage",
        "01126a68",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4a9b8",
      "READ",
      [
        "storage",
        "01126a70",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4a9d4",
      "WRITE",
      [
        "storage",
        "01126a70",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4a9ac",
      "READ",
      [
        "storage",
        "01126ce8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4a9b8",
      "READ",
      [
        "storage",
        "01126cf0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4a9d4",
      "WRITE",
      [
        "storage",
        "01126cf0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4a750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a714.md#insn-00b4a750) · [`00b4a79c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a714.md#insn-00b4a79c) · [`00b4a7a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a714.md#insn-00b4a7a0)
- 新版 [`00b4a9d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a998.md#insn-00b4a9d4) · [`00b4aa20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a998.md#insn-00b4aa20) · [`00b4aa24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4a998.md#insn-00b4aa24)

~~~diff
- 00b4a750 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b4a750 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b4a750 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:a70:8"]]
- 00b4a750 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b4a9d4 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b4a9d4 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b4a9d4 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:cf0:8"]]
+ 00b4a9d4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b4a750 bytes bfc22939
+ 00b4a9d4 bytes bfc23339
- 00b4a79c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4a79c ["INT_ADD", "register:40f0:8", ["const:b4a79c:8", "const:4:8"]]
- 00b4a79c ["CALLIND", null, ["register:0:8"]]
+ 00b4aa20 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4aa20 ["INT_ADD", "register:40f0:8", ["const:b4aa20:8", "const:4:8"]]
+ 00b4aa20 ["CALLIND", null, ["register:0:8"]]
- 00b4a79c bytes 00013fd6
+ 00b4aa20 bytes 00013fd6
- 00b4a7a0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a68:8"]]
- 00b4a7a0 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b4a7a0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b4aa24 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ce8:8"]]
+ 00b4aa24 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b4aa24 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b4a7a0 bytes 9f3605f9
+ 00b4aa24 bytes 9f7606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3e14a2dce37dda0e6c203320fb5cfc23"></a>

### [`00b4a7b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a7b4.md) → [`00b4aa38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4aa38.md) _ZN8firebase4util7context14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4aa78",
      "incomplete_value": true,
      "site": "00b4aa78",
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
            "const:ce8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a7f4",
      "incomplete_value": true,
      "site": "00b4a7f4",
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
            "const:a68:8"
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
      "definition_site": "00b4aa54",
      "incomplete_value": true,
      "site": "00b4aa54",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a7d0",
      "incomplete_value": true,
      "site": "00b4a7d0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4aa5c",
      "incomplete_value": false,
      "site": "00b4aa70",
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
            "const:11f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a7d8",
      "incomplete_value": false,
      "site": "00b4a7ec",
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
            "const:1aa:8"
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
      "00b4aa4c",
      "READ",
      [
        "storage",
        "01126a68",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4aa5c",
      "PARAM",
      [
        "storage",
        "002ae1aa",
        null,
        "string"
      ]
    ],
    [
      "00b4aa78",
      "WRITE",
      [
        "storage",
        "01126a68",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4aa4c",
      "READ",
      [
        "storage",
        "01126ce8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4aa5c",
      "PARAM",
      [
        "storage",
        "002ae11f",
        null,
        "string"
      ]
    ],
    [
      "00b4aa78",
      "WRITE",
      [
        "storage",
        "01126ce8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4a7ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a7b4.md#insn-00b4a7ec) · [`00b4a7f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a7b4.md#insn-00b4a7f4) · [`00b4a7c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a7b4.md#insn-00b4a7c8)
- 新版 [`00b4aa70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4aa38.md#insn-00b4aa70) · [`00b4aa78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4aa38.md#insn-00b4aa78) · [`00b4aa4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4aa38.md#insn-00b4aa4c)

~~~diff
- 00b4a7ec ["INT_ADD", "register:40f0:8", ["const:b4a7ec:8", "const:4:8"]]
- 00b4a7ec ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4aa70 ["INT_ADD", "register:40f0:8", ["const:b4aa70:8", "const:4:8"]]
+ 00b4aa70 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4a7ec bytes f1450494
+ 00b4aa70 bytes f4450494
- 00b4a7f4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a68:8"]]
- 00b4a7f4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4aa78 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ce8:8"]]
+ 00b4aa78 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4a7f4 bytes 803605f9
+ 00b4aa78 bytes 807606f9
- 00b4a7c8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a68:8"]]
- 00b4a7c8 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4aa4c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ce8:8"]]
+ 00b4aa4c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4a7c8 bytes 813645f9
+ 00b4aa4c bytes 817646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9708e08cf2d34de2c68ea7d70c45805e"></a>

### [`00b4a824`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a824.md) → [`00b4aaa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4aaa8.md) _ZN8firebase4util7context11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5c5e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c5e0.md) · 呼出先 1件 [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 1件 [`00c5c870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c870.md) · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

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
      "definition_site": "00b4aac4",
      "incomplete_value": false,
      "site": "00b4aac8",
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
      "definition_site": "00b4a840",
      "incomplete_value": false,
      "site": "00b4a844",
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
      "definition_site": "00b4aad4",
      "incomplete_value": true,
      "site": "00b4aae0",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b4a850",
      "incomplete_value": true,
      "site": "00b4a85c",
      "value": [
        "LOAD",
        "8",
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
      "00b4aac4",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00b4aad4",
      "DATA",
      [
        "storage",
        "01126a78",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4aac4",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b4aad4",
      "DATA",
      [
        "storage",
        "01126cf8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4a844`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a824.md#insn-00b4a844) · [`00b4a840`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a824.md#insn-00b4a840) · [`00b4a84c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a824.md#insn-00b4a84c)
- 新版 [`00b4aac8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4aaa8.md#insn-00b4aac8) · [`00b4aac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4aaa8.md#insn-00b4aac4) · [`00b4aad0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4aaa8.md#insn-00b4aad0)

~~~diff
- 00b4a844 ["INT_ADD", "register:40f0:8", ["const:b4a844:8", "const:4:8"]]
- 00b4a844 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b4aac8 ["INT_ADD", "register:40f0:8", ["const:b4aac8:8", "const:4:8"]]
+ 00b4aac8 ["CALL", null, ["callee:00c5c330:8"]]
- 00b4a844 bytes 17460494
+ 00b4aac8 bytes 1a460494
- 00b4a840 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00b4a840 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4a840 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4a840 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4aac4 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00b4aac4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4aac4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4aac4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4a840 bytes 008c1191
+ 00b4aac4 bytes 00600f91
- 00b4a84c ["COPY", "tmp:0:8", ["const:a78:8"]]
- 00b4a84c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b4a84c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b4a84c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b4aad0 ["COPY", "tmp:0:8", ["const:cf8:8"]]
+ 00b4aad0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4aad0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4aad0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b4a84c bytes 08e12991
+ 00b4aad0 bytes 08e13391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-37ac4f103331c569689ad61bb77e8c65"></a>

### [`00b4a860`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a860.md) → [`00b4aae4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4aae4.md) _ZN8firebase4util7context13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4ab24",
      "incomplete_value": true,
      "site": "00b4ab24",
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
            "const:ce8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a8a0",
      "incomplete_value": true,
      "site": "00b4a8a0",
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
            "const:a68:8"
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
      "definition_site": "00b4ab00",
      "incomplete_value": true,
      "site": "00b4ab00",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a87c",
      "incomplete_value": true,
      "site": "00b4a87c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4ab08",
      "incomplete_value": false,
      "site": "00b4ab1c",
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
            "const:11f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a884",
      "incomplete_value": false,
      "site": "00b4a898",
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
            "const:1aa:8"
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
      "00b4aaf8",
      "READ",
      [
        "storage",
        "01126a68",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ab08",
      "PARAM",
      [
        "storage",
        "002ae1aa",
        null,
        "string"
      ]
    ],
    [
      "00b4ab24",
      "WRITE",
      [
        "storage",
        "01126a68",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4aaf8",
      "READ",
      [
        "storage",
        "01126ce8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ab08",
      "PARAM",
      [
        "storage",
        "002ae11f",
        null,
        "string"
      ]
    ],
    [
      "00b4ab24",
      "WRITE",
      [
        "storage",
        "01126ce8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4a898`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a860.md#insn-00b4a898) · [`00b4a8a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a860.md#insn-00b4a8a0) · [`00b4a874`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a860.md#insn-00b4a874)
- 新版 [`00b4ab1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4aae4.md#insn-00b4ab1c) · [`00b4ab24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4aae4.md#insn-00b4ab24) · [`00b4aaf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4aae4.md#insn-00b4aaf8)

~~~diff
- 00b4a898 ["INT_ADD", "register:40f0:8", ["const:b4a898:8", "const:4:8"]]
- 00b4a898 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4ab1c ["INT_ADD", "register:40f0:8", ["const:b4ab1c:8", "const:4:8"]]
+ 00b4ab1c ["CALL", null, ["callee:00c5c240:8"]]
- 00b4a898 bytes c6450494
+ 00b4ab1c bytes c9450494
- 00b4a8a0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a68:8"]]
- 00b4a8a0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4ab24 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ce8:8"]]
+ 00b4ab24 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4a8a0 bytes 803605f9
+ 00b4ab24 bytes 807606f9
- 00b4a874 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a68:8"]]
- 00b4a874 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4aaf8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ce8:8"]]
+ 00b4aaf8 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4a874 bytes 813645f9
+ 00b4aaf8 bytes 817646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f4da89beffecfb10d923172a55aa1b6c"></a>

### [`00b4a90c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a90c.md) → [`00b4ab90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4ab90.md) _ZN8firebase4util6cursor19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS0_16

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
      "definition_site": "00b4abbc",
      "incomplete_value": true,
      "site": "00b4abbc",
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
            "const:d18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a938",
      "incomplete_value": true,
      "site": "00b4a938",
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
            "const:a98:8"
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
      "definition_site": "00b4aba4",
      "incomplete_value": true,
      "site": "00b4aba4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a920",
      "incomplete_value": true,
      "site": "00b4a920",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4abb0",
      "incomplete_value": false,
      "site": "00b4abb4",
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
            "const:b0a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a92c",
      "incomplete_value": false,
      "site": "00b4a930",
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
            "const:b95:8"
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
      "00b4aba0",
      "READ",
      [
        "storage",
        "01126a98",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4abb0",
      "PARAM",
      [
        "storage",
        "002a3b95",
        null,
        "string"
      ]
    ],
    [
      "00b4abbc",
      "WRITE",
      [
        "storage",
        "01126a98",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4aba0",
      "READ",
      [
        "storage",
        "01126d18",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4abb0",
      "PARAM",
      [
        "storage",
        "002a3b0a",
        null,
        "string"
      ]
    ],
    [
      "00b4abbc",
      "WRITE",
      [
        "storage",
        "01126d18",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4a930`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a90c.md#insn-00b4a930) · [`00b4a938`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a90c.md#insn-00b4a938) · [`00b4a91c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a90c.md#insn-00b4a91c)
- 新版 [`00b4abb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4ab90.md#insn-00b4abb4) · [`00b4abbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4ab90.md#insn-00b4abbc) · [`00b4aba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4ab90.md#insn-00b4aba0)

~~~diff
- 00b4a930 ["INT_ADD", "register:40f0:8", ["const:b4a930:8", "const:4:8"]]
- 00b4a930 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4abb4 ["INT_ADD", "register:40f0:8", ["const:b4abb4:8", "const:4:8"]]
+ 00b4abb4 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4a930 bytes a0450494
+ 00b4abb4 bytes a3450494
- 00b4a938 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a98:8"]]
- 00b4a938 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4abbc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d18:8"]]
+ 00b4abbc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4a938 bytes 604e05f9
+ 00b4abbc bytes 608e06f9
- 00b4a91c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a98:8"]]
- 00b4a91c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4aba0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d18:8"]]
+ 00b4aba0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4a91c bytes 684e45f9
+ 00b4aba0 bytes 688e46f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-536e8bb69556ab5b918e755c45f681e3"></a>

### [`00b4a94c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a94c.md) → [`00b4abd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4abd0.md) _ZN8firebase4util6cursor19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00b4abfc",
      "incomplete_value": true,
      "site": "00b4abfc",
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
            "const:d18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a978",
      "incomplete_value": true,
      "site": "00b4a978",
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
            "const:a98:8"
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
      "definition_site": "00b4abe4",
      "incomplete_value": true,
      "site": "00b4abe4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a960",
      "incomplete_value": true,
      "site": "00b4a960",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4abec",
      "incomplete_value": false,
      "site": "00b4abf4",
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
            "const:b0a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a968",
      "incomplete_value": false,
      "site": "00b4a970",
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
            "const:b95:8"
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
      "00b4abe0",
      "READ",
      [
        "storage",
        "01126a98",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4abec",
      "PARAM",
      [
        "storage",
        "002a3b95",
        null,
        "string"
      ]
    ],
    [
      "00b4abfc",
      "WRITE",
      [
        "storage",
        "01126a98",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4abe0",
      "READ",
      [
        "storage",
        "01126d18",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4abec",
      "PARAM",
      [
        "storage",
        "002a3b0a",
        null,
        "string"
      ]
    ],
    [
      "00b4abfc",
      "WRITE",
      [
        "storage",
        "01126d18",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4a970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a94c.md#insn-00b4a970) · [`00b4a978`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a94c.md#insn-00b4a978) · [`00b4a95c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a94c.md#insn-00b4a95c)
- 新版 [`00b4abf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4abd0.md#insn-00b4abf4) · [`00b4abfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4abd0.md#insn-00b4abfc) · [`00b4abe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4abd0.md#insn-00b4abe0)

~~~diff
- 00b4a970 ["INT_ADD", "register:40f0:8", ["const:b4a970:8", "const:4:8"]]
- 00b4a970 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4abf4 ["INT_ADD", "register:40f0:8", ["const:b4abf4:8", "const:4:8"]]
+ 00b4abf4 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4a970 bytes 90450494
+ 00b4abf4 bytes 93450494
- 00b4a978 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a98:8"]]
- 00b4a978 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4abfc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d18:8"]]
+ 00b4abfc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4a978 bytes 604e05f9
+ 00b4abfc bytes 608e06f9
- 00b4a95c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a98:8"]]
- 00b4a95c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4abe0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d18:8"]]
+ 00b4abe0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4a95c bytes 684e45f9
+ 00b4abe0 bytes 688e46f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4c76bdaed7efb1ebb8b8c9b627c0b2d1"></a>

### [`00b4a98c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a98c.md) → [`00b4ac10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4ac10.md) _ZN8firebase4util6cursor10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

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
      "definition_site": "00b4ac40",
      "incomplete_value": true,
      "site": "00b4ac40",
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
            "const:d18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a9bc",
      "incomplete_value": true,
      "site": "00b4a9bc",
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
            "const:a98:8"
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
      "definition_site": "00b4ac24",
      "incomplete_value": true,
      "site": "00b4ac24",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a9a0",
      "incomplete_value": true,
      "site": "00b4a9a0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4ac30",
      "incomplete_value": false,
      "site": "00b4ac38",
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
            "const:b0a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a9ac",
      "incomplete_value": false,
      "site": "00b4a9b4",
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
            "const:b95:8"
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
      "00b4ac20",
      "READ",
      [
        "storage",
        "01126a98",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ac30",
      "PARAM",
      [
        "storage",
        "002a3b95",
        null,
        "string"
      ]
    ],
    [
      "00b4ac40",
      "WRITE",
      [
        "storage",
        "01126a98",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4ac20",
      "READ",
      [
        "storage",
        "01126d18",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ac30",
      "PARAM",
      [
        "storage",
        "002a3b0a",
        null,
        "string"
      ]
    ],
    [
      "00b4ac40",
      "WRITE",
      [
        "storage",
        "01126d18",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4a9b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a98c.md#insn-00b4a9b4) · [`00b4a9bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a98c.md#insn-00b4a9bc) · [`00b4a99c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a98c.md#insn-00b4a99c)
- 新版 [`00b4ac38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4ac10.md#insn-00b4ac38) · [`00b4ac40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4ac10.md#insn-00b4ac40) · [`00b4ac20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4ac10.md#insn-00b4ac20)

~~~diff
- 00b4a9b4 ["INT_ADD", "register:40f0:8", ["const:b4a9b4:8", "const:4:8"]]
- 00b4a9b4 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4ac38 ["INT_ADD", "register:40f0:8", ["const:b4ac38:8", "const:4:8"]]
+ 00b4ac38 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4a9b4 bytes 7f450494
+ 00b4ac38 bytes 82450494
- 00b4a9bc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a98:8"]]
- 00b4a9bc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4ac40 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d18:8"]]
+ 00b4ac40 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4a9bc bytes 604e05f9
+ 00b4ac40 bytes 608e06f9
- 00b4a99c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a98:8"]]
- 00b4a99c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4ac20 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d18:8"]]
+ 00b4ac20 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4a99c bytes 684e45f9
+ 00b4ac20 bytes 688e46f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ea09663d1bf056692fd72e4013cb3c5b"></a>

### [`00b4a9d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a9d0.md) → [`00b4ac54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4ac54.md) _ZN8firebase4util6cursor10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, call_argument_candidate, comparison, comparison_count, constant, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4aa00"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4ac84"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4ac68",
      "incomplete_value": true,
      "site": "00b4ac68",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4a9e4",
      "incomplete_value": true,
      "site": "00b4a9e4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b4ac64",
      "READ",
      [
        "storage",
        "01126a98",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4a9ec",
      "PARAM",
      [
        "storage",
        "002a3b95",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b4aa00",
      "WRITE",
      [
        "storage",
        "01126a98",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4ac64",
      "READ",
      [
        "storage",
        "01126d18",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ac70",
      "PARAM",
      [
        "storage",
        "002a3b0a",
        null,
        "string"
      ]
    ],
    [
      "00b4ac84",
      "WRITE",
      [
        "storage",
        "01126d18",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4a9f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a9d0.md#insn-00b4a9f8) · [`00b4aa00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4a9d0.md#insn-00b4aa00)
- 新版 [`00b4ac7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4ac54.md#insn-00b4ac7c) · [`00b4ac84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4ac54.md#insn-00b4ac84)

~~~diff
- 00b4a9f8 ["INT_ADD", "register:40f0:8", ["const:b4a9f8:8", "const:4:8"]]
- 00b4a9f8 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4ac7c ["INT_ADD", "register:40f0:8", ["const:b4ac7c:8", "const:4:8"]]
+ 00b4ac7c ["CALL", null, ["callee:00c5c240:8"]]
- 00b4a9f8 bytes 6e450494
+ 00b4ac7c bytes 71450494
- 00b4aa00 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a98:8"]]
- 00b4aa00 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4aa00 bytes 604e05f9
+ 00b4ac84 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d18:8"]]
+ 00b4ac84 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4ac84 bytes 608e06f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8aedb0faf8e9e9a1b71e268d61fa9363"></a>

### [`00b4aa20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4aa20.md) → [`00b4aca4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4aca4.md) _ZN8firebase4util6cursor15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, operands_and_dependencies, operation_sequence, store_destination, unresolved_call_alignment

命令の説明率　旧版 92.31% / 新版 92.31%

CFGの説明率　旧版 62.50% / 新版 71.43%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4ad2c",
      "incomplete_value": true,
      "site": "00b4ad2c",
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
            "const:d20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4aaa8",
      "incomplete_value": true,
      "site": "00b4aaa8",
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
            "const:aa0:8"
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
      "definition_site": "00b4acd8",
      "incomplete_value": true,
      "site": "00b4ace4",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1126000:8"
              ],
              [
                "leaf",
                "const:d18:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4aa54",
      "incomplete_value": true,
      "site": "00b4aa60",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1126000:8"
              ],
              [
                "leaf",
                "const:a98:8"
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
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4aa8c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b4acb8",
      "READ",
      [
        "storage",
        "01126aa0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4acd8",
      "READ",
      [
        "storage",
        "01126a98",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ad2c",
      "WRITE",
      [
        "storage",
        "01126aa0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4acb8",
      "READ",
      [
        "storage",
        "01126d20",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4acd8",
      "READ",
      [
        "storage",
        "01126d18",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ad2c",
      "WRITE",
      [
        "storage",
        "01126d20",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4aa60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4aa20.md#insn-00b4aa60) · [`00b4aa8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4aa20.md#insn-00b4aa8c) · [`00b4aaa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4aa20.md#insn-00b4aaa8)
- 新版 [`00b4ace4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4aca4.md#insn-00b4ace4) · [`00b4ad2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4aca4.md#insn-00b4ad2c)

~~~diff
- 00b4aa60 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4aa60 ["INT_ADD", "register:40f0:8", ["const:b4aa60:8", "const:4:8"]]
- 00b4aa60 ["CALLIND", null, ["register:0:8"]]
+ 00b4ace4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4ace4 ["INT_ADD", "register:40f0:8", ["const:b4ace4:8", "const:4:8"]]
+ 00b4ace4 ["CALLIND", null, ["register:0:8"]]
- 00b4aa60 bytes 00013fd6
+ 00b4ace4 bytes 00013fd6
- 00b4aa8c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4aa8c ["INT_ADD", "register:40f0:8", ["const:b4aa8c:8", "const:4:8"]]
- 00b4aa8c ["CALLIND", null, ["register:0:8"]]
- 00b4aa8c bytes 00013fd6
- 00b4aaa8 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b4aaa8 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:aa0:8"]]
- 00b4aaa8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b4ad2c ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b4ad2c ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:d20:8"]]
+ 00b4ad2c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b4aaa8 bytes a0822a39
+ 00b4ad2c bytes a0823439
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1bdcc5cd544306c6605383101f5f379a"></a>

### [`00b4aabc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4aabc.md) → [`00b4ad40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4ad40.md) _ZN8firebase4util6cursor12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, branch_value, call, call_argument_candidate, call_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 85.00% / 新版 85.00%

CFGの説明率　旧版 40.00% / 新版 40.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4aaf8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4adcc",
      "incomplete_value": true,
      "site": "00b4adcc",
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
            "const:d18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ab48",
      "incomplete_value": true,
      "site": "00b4ab48",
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
            "const:a98:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4ad7c"
    },
    "old": null
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b4ad54",
      "READ",
      [
        "storage",
        "01126a98",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ad60",
      "READ",
      [
        "storage",
        "01126aa0",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:00b4aaf8",
      "WRITE",
      [
        "storage",
        "01126aa0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4ad54",
      "READ",
      [
        "storage",
        "01126d18",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ad60",
      "READ",
      [
        "storage",
        "01126d20",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4ad7c",
      "WRITE",
      [
        "storage",
        "01126d20",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4aaf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4aabc.md#insn-00b4aaf4) · [`00b4aaf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4aabc.md#insn-00b4aaf8) · [`00b4ab10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4aabc.md#insn-00b4ab10)

~~~diff
- 00b4aaf4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4aaf4 ["INT_ADD", "register:40f0:8", ["const:b4aaf4:8", "const:4:8"]]
- 00b4aaf4 ["CALLIND", null, ["register:0:8"]]
- 00b4aaf4 bytes 00013fd6
- 00b4aaf8 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b4aaf8 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b4aaf8 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:aa0:8"]]
- 00b4aaf8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b4aaf8 bytes bf822a39
- 00b4ab10 ["CBRANCH", null, ["local:b6:8", "register:101:1"]]
- 00b4ab10 bytes 20010054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-35f1a93ff63dd15488e2dc4f11da75de"></a>

### [`00b4ab5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4ab5c.md) → [`00b4ade0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4ade0.md) _ZN8firebase4util6cursor14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md) [`00c5bfd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfd0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)

変更の種類 call_argument_candidate, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 50.00% / 新版 50.00%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4ab5c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4ab5c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4ab60"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b4ab5c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b4ab60",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b4ab70",
      "READ",
      [
        "storage",
        "01126a98",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4ade0",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b4ade4",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b4adf4",
      "READ",
      [
        "storage",
        "01126d18",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4ab5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4ab5c.md#insn-00b4ab5c) · [`00b4ab60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4ab5c.md#insn-00b4ab60) · [`00b4ab78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4ab5c.md#insn-00b4ab78)

~~~diff
- 00b4ab5c ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b4ab5c ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b4ab5c ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00b4ab5c ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b4ab5c bytes f44fbea9
- 00b4ab60 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b4ab60 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b4ab60 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b4ab60 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b4ab60 bytes fd7b01a9
- 00b4ab78 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b4ab78 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b4ab78 bytes 410100b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bcc1352a6a510d6bca66e1aab5f05739"></a>

### [`00b4ac08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4ac08.md) → [`00b4ae8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4ae8c.md) _ZN8firebase4util6cursor13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bf90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bf90.md) [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_condition_or_target, call_argument_candidate, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 53.57% / 新版 53.57%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4ac08"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4ac08"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4ac0c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b4ac08",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b4ac0c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b4ac1c",
      "READ",
      [
        "storage",
        "01126a98",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4ae8c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b4ae90",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b4aea0",
      "READ",
      [
        "storage",
        "01126d18",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4ac08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4ac08.md#insn-00b4ac08) · [`00b4ac0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4ac08.md#insn-00b4ac0c) · [`00b4ac24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4ac08.md#insn-00b4ac24)

~~~diff
- 00b4ac08 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b4ac08 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b4ac08 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00b4ac08 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b4ac08 bytes f44fbea9
- 00b4ac0c ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b4ac0c ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b4ac0c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b4ac0c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b4ac0c bytes fd7b01a9
- 00b4ac24 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b4ac24 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b4ac24 bytes 410100b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-960293e9752bb8820d0bd4df17baf7c8"></a>

### [`00b4acb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4acb4.md) → [`00b4af38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4af38.md) _ZN8firebase4util4date19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS0_16Cl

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
      "definition_site": "00b4af64",
      "incomplete_value": true,
      "site": "00b4af64",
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
            "const:d50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ace0",
      "incomplete_value": true,
      "site": "00b4ace0",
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
            "const:ad0:8"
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
      "definition_site": "00b4af4c",
      "incomplete_value": true,
      "site": "00b4af4c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4acc8",
      "incomplete_value": true,
      "site": "00b4acc8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4af58",
      "incomplete_value": false,
      "site": "00b4af5c",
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
            "const:48f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4acd4",
      "incomplete_value": false,
      "site": "00b4acd8",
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
            "const:51a:8"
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
      "00b4af48",
      "READ",
      [
        "storage",
        "01126ad0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4af58",
      "PARAM",
      [
        "storage",
        "002a851a",
        null,
        "string"
      ]
    ],
    [
      "00b4af64",
      "WRITE",
      [
        "storage",
        "01126ad0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4af48",
      "READ",
      [
        "storage",
        "01126d50",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4af58",
      "PARAM",
      [
        "storage",
        "002a848f",
        null,
        "string"
      ]
    ],
    [
      "00b4af64",
      "WRITE",
      [
        "storage",
        "01126d50",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4acd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4acb4.md#insn-00b4acd8) · [`00b4ace0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4acb4.md#insn-00b4ace0) · [`00b4acc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4acb4.md#insn-00b4acc4)
- 新版 [`00b4af5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4af38.md#insn-00b4af5c) · [`00b4af64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4af38.md#insn-00b4af64) · [`00b4af48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4af38.md#insn-00b4af48)

~~~diff
- 00b4acd8 ["INT_ADD", "register:40f0:8", ["const:b4acd8:8", "const:4:8"]]
- 00b4acd8 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4af5c ["INT_ADD", "register:40f0:8", ["const:b4af5c:8", "const:4:8"]]
+ 00b4af5c ["CALL", null, ["callee:00c5c240:8"]]
- 00b4acd8 bytes b6440494
+ 00b4af5c bytes b9440494
- 00b4ace0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ad0:8"]]
- 00b4ace0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4af64 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d50:8"]]
+ 00b4af64 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4ace0 bytes 606a05f9
+ 00b4af64 bytes 60aa06f9
- 00b4acc4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ad0:8"]]
- 00b4acc4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4af48 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d50:8"]]
+ 00b4af48 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4acc4 bytes 686a45f9
+ 00b4af48 bytes 68aa46f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ee6e0aec4c79288fbc1d34bd7b45992f"></a>

### [`00b4acf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4acf4.md) → [`00b4af78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4af78.md) _ZN8firebase4util4date19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 43.75% / 新版 43.75%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4ad20"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4afa4"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4af8c",
      "incomplete_value": true,
      "site": "00b4af8c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ad08",
      "incomplete_value": true,
      "site": "00b4ad08",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b4af88",
      "READ",
      [
        "storage",
        "01126ad0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4af8c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b4ad24"
      ]
    ],
    [
      "unmatched:00b4ad10",
      "PARAM",
      [
        "storage",
        "002a851a",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4af88",
      "READ",
      [
        "storage",
        "01126d50",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4af8c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4afa8"
      ]
    ],
    [
      "00b4af94",
      "PARAM",
      [
        "storage",
        "002a848f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4ad08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4acf4.md#insn-00b4ad08) · [`00b4ad18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4acf4.md#insn-00b4ad18) · [`00b4ad20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4acf4.md#insn-00b4ad20)
- 新版 [`00b4af8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4af78.md#insn-00b4af8c)

~~~diff
- 00b4ad08 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b4ad08 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00b4af8c ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b4af8c ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b4ad08 bytes e80000b5
+ 00b4af8c bytes e80000b5
- 00b4ad18 ["INT_ADD", "register:40f0:8", ["const:b4ad18:8", "const:4:8"]]
- 00b4ad18 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4ad18 bytes a6440494
- 00b4ad20 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ad0:8"]]
- 00b4ad20 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4ad20 bytes 606a05f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-533a7a1f0fedc65296f59e0fbad763c0"></a>

### [`00b4ad34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4ad34.md) → [`00b4afb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4afb8.md) _ZN8firebase4util4date10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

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
      "definition_site": "00b4afe8",
      "incomplete_value": true,
      "site": "00b4afe8",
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
            "const:d50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ad64",
      "incomplete_value": true,
      "site": "00b4ad64",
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
            "const:ad0:8"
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
      "definition_site": "00b4afcc",
      "incomplete_value": true,
      "site": "00b4afcc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ad48",
      "incomplete_value": true,
      "site": "00b4ad48",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4afd8",
      "incomplete_value": false,
      "site": "00b4afe0",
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
            "const:48f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ad54",
      "incomplete_value": false,
      "site": "00b4ad5c",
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
            "const:51a:8"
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
      "00b4afc8",
      "READ",
      [
        "storage",
        "01126ad0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4afd8",
      "PARAM",
      [
        "storage",
        "002a851a",
        null,
        "string"
      ]
    ],
    [
      "00b4afe8",
      "WRITE",
      [
        "storage",
        "01126ad0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4afc8",
      "READ",
      [
        "storage",
        "01126d50",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4afd8",
      "PARAM",
      [
        "storage",
        "002a848f",
        null,
        "string"
      ]
    ],
    [
      "00b4afe8",
      "WRITE",
      [
        "storage",
        "01126d50",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4ad5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4ad34.md#insn-00b4ad5c) · [`00b4ad64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4ad34.md#insn-00b4ad64) · [`00b4ad44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4ad34.md#insn-00b4ad44)
- 新版 [`00b4afe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4afb8.md#insn-00b4afe0) · [`00b4afe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4afb8.md#insn-00b4afe8) · [`00b4afc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4afb8.md#insn-00b4afc8)

~~~diff
- 00b4ad5c ["INT_ADD", "register:40f0:8", ["const:b4ad5c:8", "const:4:8"]]
- 00b4ad5c ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4afe0 ["INT_ADD", "register:40f0:8", ["const:b4afe0:8", "const:4:8"]]
+ 00b4afe0 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4ad5c bytes 95440494
+ 00b4afe0 bytes 98440494
- 00b4ad64 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ad0:8"]]
- 00b4ad64 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4afe8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d50:8"]]
+ 00b4afe8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4ad64 bytes 606a05f9
+ 00b4afe8 bytes 60aa06f9
- 00b4ad44 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ad0:8"]]
- 00b4ad44 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4afc8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d50:8"]]
+ 00b4afc8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4ad44 bytes 686a45f9
+ 00b4afc8 bytes 68aa46f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7b164e0def0cd6c59da8094a982dc027"></a>

### [`00b4ad78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4ad78.md) → [`00b4affc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4affc.md) _ZN8firebase4util4date10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 64.71% / 新版 64.71%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4ada8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4b02c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4b010",
      "incomplete_value": true,
      "site": "00b4b010",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ad8c",
      "incomplete_value": true,
      "site": "00b4ad8c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b4b00c",
      "READ",
      [
        "storage",
        "01126ad0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b010",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b4adac"
      ]
    ],
    [
      "unmatched:00b4ad94",
      "PARAM",
      [
        "storage",
        "002a851a",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4b00c",
      "READ",
      [
        "storage",
        "01126d50",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b010",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4b030"
      ]
    ],
    [
      "00b4b018",
      "PARAM",
      [
        "storage",
        "002a848f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4ad8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4ad78.md#insn-00b4ad8c) · [`00b4ada0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4ad78.md#insn-00b4ada0) · [`00b4ada8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4ad78.md#insn-00b4ada8)
- 新版 [`00b4b010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4affc.md#insn-00b4b010) · [`00b4b024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4a/00b4affc.md#insn-00b4b024)

~~~diff
- 00b4ad8c ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b4ad8c ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00b4b010 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b4b010 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b4ad8c bytes 080100b5
+ 00b4b010 bytes 080100b5
- 00b4ada0 ["INT_ADD", "register:40f0:8", ["const:b4ada0:8", "const:4:8"]]
- 00b4ada0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4b024 ["INT_ADD", "register:40f0:8", ["const:b4b024:8", "const:4:8"]]
+ 00b4b024 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4ada0 bytes 84440494
+ 00b4b024 bytes 87440494
- 00b4ada8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ad0:8"]]
- 00b4ada8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4ada8 bytes 606a05f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f13884900bd2debe63ea7ee3c566a6db"></a>

### [`00b4adc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4adc8.md) → [`00b4b04c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b04c.md) _ZN8firebase4util4date15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_call_alignment

命令の説明率　旧版 92.31% / 新版 92.31%

CFGの説明率　旧版 42.86% / 新版 33.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4b0d4",
      "incomplete_value": true,
      "site": "00b4b0d4",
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
    "old": {
      "definition_site": "00b4ae50",
      "incomplete_value": true,
      "site": "00b4ae50",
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
            "const:ad8:8"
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
      "definition_site": "00b4b080",
      "incomplete_value": true,
      "site": "00b4b08c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1126000:8"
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
      "definition_site": "00b4adfc",
      "incomplete_value": true,
      "site": "00b4ae08",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1126000:8"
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
    "ordinal": 0,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4ae1c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b4b060",
      "READ",
      [
        "storage",
        "01126ad8",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:00b4adfc",
      "READ",
      [
        "storage",
        "01126ad0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b0d4",
      "WRITE",
      [
        "storage",
        "01126ad8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4b060",
      "READ",
      [
        "storage",
        "01126d58",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4b080",
      "READ",
      [
        "storage",
        "01126d50",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b0d4",
      "WRITE",
      [
        "storage",
        "01126d58",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4ae08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4adc8.md#insn-00b4ae08) · [`00b4ae1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4adc8.md#insn-00b4ae1c) · [`00b4ae50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4adc8.md#insn-00b4ae50)
- 新版 [`00b4b08c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b04c.md#insn-00b4b08c) · [`00b4b0d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b04c.md#insn-00b4b0d4)

~~~diff
- 00b4ae08 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4ae08 ["INT_ADD", "register:40f0:8", ["const:b4ae08:8", "const:4:8"]]
- 00b4ae08 ["CALLIND", null, ["register:0:8"]]
+ 00b4b08c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4b08c ["INT_ADD", "register:40f0:8", ["const:b4b08c:8", "const:4:8"]]
+ 00b4b08c ["CALLIND", null, ["register:0:8"]]
- 00b4ae08 bytes 00013fd6
+ 00b4b08c bytes 00013fd6
- 00b4ae1c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4ae1c ["INT_ADD", "register:40f0:8", ["const:b4ae1c:8", "const:4:8"]]
- 00b4ae1c ["CALLIND", null, ["register:0:8"]]
- 00b4ae1c bytes 00013fd6
- 00b4ae50 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b4ae50 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:ad8:8"]]
- 00b4ae50 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b4b0d4 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b4b0d4 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:d58:8"]]
+ 00b4b0d4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b4ae50 bytes a0622b39
+ 00b4b0d4 bytes a0623539
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-42a4978e45e725208fc84f08012b76af"></a>

### [`00b4ae64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4ae64.md) → [`00b4b0e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b0e8.md) _ZN8firebase4util4date12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_value, call, call_count, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 60.00% / 新版 60.00%

CFGの説明率　旧版 9.09% / 新版 10.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 3件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 2件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4aea0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4aef0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4b124"
    },
    "old": null
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b4b0fc",
      "READ",
      [
        "storage",
        "01126ad0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b100",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b4aef4"
      ]
    ],
    [
      "00b4b108",
      "READ",
      [
        "storage",
        "01126ad8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4b0fc",
      "READ",
      [
        "storage",
        "01126d50",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b100",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4b178"
      ]
    ],
    [
      "00b4b108",
      "READ",
      [
        "storage",
        "01126d58",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4aea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4ae64.md#insn-00b4aea0) · [`00b4aeb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4ae64.md#insn-00b4aeb0) · [`00b4aec8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4ae64.md#insn-00b4aec8)

~~~diff
- 00b4aea0 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b4aea0 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b4aea0 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:ad8:8"]]
- 00b4aea0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b4aea0 bytes bf622b39
- 00b4aeb0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4aeb0 ["INT_ADD", "register:40f0:8", ["const:b4aeb0:8", "const:4:8"]]
- 00b4aeb0 ["CALLIND", null, ["register:0:8"]]
- 00b4aeb0 bytes 00013fd6
- 00b4aec8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4aec8 ["INT_ADD", "register:40f0:8", ["const:b4aec8:8", "const:4:8"]]
- 00b4aec8 ["CALLIND", null, ["register:0:8"]]
- 00b4aec8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-54616beb1df15c41d6cb07ffb92397e3"></a>

### [`00b4af04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4af04.md) → [`00b4b188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b188.md) _ZN8firebase4util4date14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md) [`00c5bfd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfd0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 67.86% / 新版 67.86%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4af44"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4b1c8"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4af20"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b4af18",
      "READ",
      [
        "storage",
        "01126ad0",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4af20",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4b1cc"
      ]
    ],
    [
      "unmatched:00b4af28",
      "PARAM",
      [
        "storage",
        "002a851a",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4b19c",
      "READ",
      [
        "storage",
        "01126d50",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b1a4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4b1cc"
      ]
    ],
    [
      "00b4b1ac",
      "PARAM",
      [
        "storage",
        "002a848f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4af20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4af04.md#insn-00b4af20) · [`00b4af3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4af04.md#insn-00b4af3c) · [`00b4af44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4af04.md#insn-00b4af44)
- 新版 [`00b4b1c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b188.md#insn-00b4b1c0)

~~~diff
- 00b4af20 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b4af20 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b4af20 bytes 410100b5
- 00b4af3c ["INT_ADD", "register:40f0:8", ["const:b4af3c:8", "const:4:8"]]
- 00b4af3c ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4b1c0 ["INT_ADD", "register:40f0:8", ["const:b4b1c0:8", "const:4:8"]]
+ 00b4b1c0 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4af3c bytes 1d440494
+ 00b4b1c0 bytes 20440494
- 00b4af44 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ad0:8"]]
- 00b4af44 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4af44 bytes 806a05f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5caa7aeded8722d7aef2f3387fe3bc5f"></a>

### [`00b4af74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4af74.md) → [`00b4b1f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b1f8.md) _ZN8firebase4util4date11GetMethodIdENS1_6MethodE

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
      "definition_site": "00b4b214",
      "incomplete_value": false,
      "site": "00b4b218",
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
      "definition_site": "00b4af90",
      "incomplete_value": false,
      "site": "00b4af94",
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
      "definition_site": "00b4b224",
      "incomplete_value": true,
      "site": "00b4b230",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b4afa0",
      "incomplete_value": true,
      "site": "00b4afac",
      "value": [
        "LOAD",
        "8",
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
      "00b4b214",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00b4b224",
      "DATA",
      [
        "storage",
        "01126ae0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4b214",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b4b224",
      "DATA",
      [
        "storage",
        "01126d60",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4af94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4af74.md#insn-00b4af94) · [`00b4af90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4af74.md#insn-00b4af90) · [`00b4af9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4af74.md#insn-00b4af9c)
- 新版 [`00b4b218`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b1f8.md#insn-00b4b218) · [`00b4b214`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b1f8.md#insn-00b4b214) · [`00b4b220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b1f8.md#insn-00b4b220)

~~~diff
- 00b4af94 ["INT_ADD", "register:40f0:8", ["const:b4af94:8", "const:4:8"]]
- 00b4af94 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b4b218 ["INT_ADD", "register:40f0:8", ["const:b4b218:8", "const:4:8"]]
+ 00b4b218 ["CALL", null, ["callee:00c5c330:8"]]
- 00b4af94 bytes 43440494
+ 00b4b218 bytes 46440494
- 00b4af90 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00b4af90 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4af90 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4af90 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4b214 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00b4b214 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4b214 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4b214 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4af90 bytes 008c1191
+ 00b4b214 bytes 00600f91
- 00b4af9c ["COPY", "tmp:0:8", ["const:ae0:8"]]
- 00b4af9c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b4af9c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b4af9c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b4b220 ["COPY", "tmp:0:8", ["const:d60:8"]]
+ 00b4b220 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4b220 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4b220 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b4af9c bytes 08812b91
+ 00b4b220 bytes 08813591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7a772061751f31eaad02261c748d3bf8"></a>

### [`00b4afb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4afb0.md) → [`00b4b234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b234.md) _ZN8firebase4util4date13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bf90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bf90.md) [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 53.57% / 新版 53.57%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4afb0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4afb0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4afb4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b4afb0",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b4afb4",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b4afc4",
      "READ",
      [
        "storage",
        "01126ad0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4b234",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b4b238",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b4b248",
      "READ",
      [
        "storage",
        "01126d50",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4afb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4afb0.md#insn-00b4afb0) · [`00b4afb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4afb0.md#insn-00b4afb4) · [`00b4afcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4a/00b4afb0.md#insn-00b4afcc)

~~~diff
- 00b4afb0 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b4afb0 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b4afb0 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00b4afb0 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b4afb0 bytes f44fbea9
- 00b4afb4 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b4afb4 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b4afb4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b4afb4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b4afb4 bytes fd7b01a9
- 00b4afcc ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b4afcc ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b4afcc bytes 410100b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8e88cb47575b763a3c11004093da80a4"></a>

### [`00b4b020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b020.md) → [`00b4b2a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b2a4.md) _ZN8firebase4util4date10GetFieldIdENS1_5FieldE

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
      "definition_site": "00b4b2c0",
      "incomplete_value": false,
      "site": "00b4b2c4",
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
      "definition_site": "00b4b03c",
      "incomplete_value": false,
      "site": "00b4b040",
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
      "definition_site": "00b4b2d0",
      "incomplete_value": true,
      "site": "00b4b2dc",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b4b04c",
      "incomplete_value": true,
      "site": "00b4b058",
      "value": [
        "LOAD",
        "8",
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
      "00b4b2c0",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00b4b2d0",
      "DATA",
      [
        "storage",
        "01126af8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4b2c0",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b4b2d0",
      "DATA",
      [
        "storage",
        "01126d78",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4b040`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b020.md#insn-00b4b040) · [`00b4b03c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b020.md#insn-00b4b03c) · [`00b4b048`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b020.md#insn-00b4b048)
- 新版 [`00b4b2c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b2a4.md#insn-00b4b2c4) · [`00b4b2c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b2a4.md#insn-00b4b2c0) · [`00b4b2cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b2a4.md#insn-00b4b2cc)

~~~diff
- 00b4b040 ["INT_ADD", "register:40f0:8", ["const:b4b040:8", "const:4:8"]]
- 00b4b040 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b4b2c4 ["INT_ADD", "register:40f0:8", ["const:b4b2c4:8", "const:4:8"]]
+ 00b4b2c4 ["CALL", null, ["callee:00c5c330:8"]]
- 00b4b040 bytes 18440494
+ 00b4b2c4 bytes 1b440494
- 00b4b03c ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00b4b03c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4b03c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4b03c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4b2c0 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00b4b2c0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4b2c0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4b2c0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4b03c bytes 00681891
+ 00b4b2c0 bytes 003c1691
- 00b4b048 ["COPY", "tmp:0:8", ["const:af8:8"]]
- 00b4b048 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b4b048 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b4b048 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b4b2cc ["COPY", "tmp:0:8", ["const:d78:8"]]
+ 00b4b2cc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4b2cc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4b2cc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b4b048 bytes 08e12b91
+ 00b4b2cc bytes 08e13591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4be6b191b7414f03df7e0f1e240aeae7"></a>

### [`00b4b05c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b05c.md) → [`00b4b2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b2e0.md) _ZN8firebase4util12double_class19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 33.33% / 新版 25.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4b088"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4b30c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4b2f4",
      "incomplete_value": true,
      "site": "00b4b2f4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b070",
      "incomplete_value": true,
      "site": "00b4b070",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b4b2f0",
      "READ",
      [
        "storage",
        "01126b00",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4b07c",
      "PARAM",
      [
        "storage",
        "002b7d83",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b4b080",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5c240"
      ]
    ]
  ],
  "added": [
    [
      "00b4b2f0",
      "READ",
      [
        "storage",
        "01126d80",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b300",
      "PARAM",
      [
        "storage",
        "002b7cef",
        null,
        "string"
      ]
    ],
    [
      "00b4b304",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5c240"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4b070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b05c.md#insn-00b4b070) · [`00b4b080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b05c.md#insn-00b4b080) · [`00b4b088`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b05c.md#insn-00b4b088)
- 新版 [`00b4b2f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b2e0.md#insn-00b4b2f4)

~~~diff
- 00b4b070 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b4b070 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00b4b2f4 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b4b2f4 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b4b070 bytes e80000b5
+ 00b4b2f4 bytes e80000b5
- 00b4b080 ["INT_ADD", "register:40f0:8", ["const:b4b080:8", "const:4:8"]]
- 00b4b080 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4b080 bytes cc430494
- 00b4b088 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b00:8"]]
- 00b4b088 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4b088 bytes 608205f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-adee645ba3d1bc6050872a093a04702f"></a>

### [`00b4b09c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b09c.md) → [`00b4b320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b320.md) _ZN8firebase4util12double_class19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEE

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
      "definition_site": "00b4b34c",
      "incomplete_value": true,
      "site": "00b4b34c",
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
            "const:d80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b0c8",
      "incomplete_value": true,
      "site": "00b4b0c8",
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
            "const:b00:8"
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
      "definition_site": "00b4b334",
      "incomplete_value": true,
      "site": "00b4b334",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b0b0",
      "incomplete_value": true,
      "site": "00b4b0b0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4b33c",
      "incomplete_value": false,
      "site": "00b4b344",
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
            "const:cef:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b0b8",
      "incomplete_value": false,
      "site": "00b4b0c0",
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
            "const:d83:8"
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
      "00b4b330",
      "READ",
      [
        "storage",
        "01126b00",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b33c",
      "PARAM",
      [
        "storage",
        "002b7d83",
        null,
        "string"
      ]
    ],
    [
      "00b4b34c",
      "WRITE",
      [
        "storage",
        "01126b00",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4b330",
      "READ",
      [
        "storage",
        "01126d80",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b33c",
      "PARAM",
      [
        "storage",
        "002b7cef",
        null,
        "string"
      ]
    ],
    [
      "00b4b34c",
      "WRITE",
      [
        "storage",
        "01126d80",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b09c.md#insn-00b4b0c0) · [`00b4b0c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b09c.md#insn-00b4b0c8) · [`00b4b0ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b09c.md#insn-00b4b0ac)
- 新版 [`00b4b344`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b320.md#insn-00b4b344) · [`00b4b34c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b320.md#insn-00b4b34c) · [`00b4b330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b320.md#insn-00b4b330)

~~~diff
- 00b4b0c0 ["INT_ADD", "register:40f0:8", ["const:b4b0c0:8", "const:4:8"]]
- 00b4b0c0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4b344 ["INT_ADD", "register:40f0:8", ["const:b4b344:8", "const:4:8"]]
+ 00b4b344 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4b0c0 bytes bc430494
+ 00b4b344 bytes bf430494
- 00b4b0c8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b00:8"]]
- 00b4b0c8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4b34c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d80:8"]]
+ 00b4b34c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4b0c8 bytes 608205f9
+ 00b4b34c bytes 60c206f9
- 00b4b0ac ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b00:8"]]
- 00b4b0ac ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4b330 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d80:8"]]
+ 00b4b330 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4b0ac bytes 688245f9
+ 00b4b330 bytes 68c246f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c862c8d82b65b471caa0d608c0b42d58"></a>

### [`00b4b0dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b0dc.md) → [`00b4b360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b360.md) _ZN8firebase4util12double_class10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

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
      "definition_site": "00b4b390",
      "incomplete_value": true,
      "site": "00b4b390",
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
            "const:d80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b10c",
      "incomplete_value": true,
      "site": "00b4b10c",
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
            "const:b00:8"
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
      "definition_site": "00b4b374",
      "incomplete_value": true,
      "site": "00b4b374",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b0f0",
      "incomplete_value": true,
      "site": "00b4b0f0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4b380",
      "incomplete_value": false,
      "site": "00b4b388",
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
            "const:cef:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b0fc",
      "incomplete_value": false,
      "site": "00b4b104",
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
            "const:d83:8"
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
      "00b4b370",
      "READ",
      [
        "storage",
        "01126b00",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b380",
      "PARAM",
      [
        "storage",
        "002b7d83",
        null,
        "string"
      ]
    ],
    [
      "00b4b390",
      "WRITE",
      [
        "storage",
        "01126b00",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4b370",
      "READ",
      [
        "storage",
        "01126d80",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b380",
      "PARAM",
      [
        "storage",
        "002b7cef",
        null,
        "string"
      ]
    ],
    [
      "00b4b390",
      "WRITE",
      [
        "storage",
        "01126d80",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4b104`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b0dc.md#insn-00b4b104) · [`00b4b10c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b0dc.md#insn-00b4b10c) · [`00b4b0ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b0dc.md#insn-00b4b0ec)
- 新版 [`00b4b388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b360.md#insn-00b4b388) · [`00b4b390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b360.md#insn-00b4b390) · [`00b4b370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b360.md#insn-00b4b370)

~~~diff
- 00b4b104 ["INT_ADD", "register:40f0:8", ["const:b4b104:8", "const:4:8"]]
- 00b4b104 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4b388 ["INT_ADD", "register:40f0:8", ["const:b4b388:8", "const:4:8"]]
+ 00b4b388 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4b104 bytes ab430494
+ 00b4b388 bytes ae430494
- 00b4b10c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b00:8"]]
- 00b4b10c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4b390 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d80:8"]]
+ 00b4b390 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4b10c bytes 608205f9
+ 00b4b390 bytes 60c206f9
- 00b4b0ec ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b00:8"]]
- 00b4b0ec ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4b370 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d80:8"]]
+ 00b4b370 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4b0ec bytes 688245f9
+ 00b4b370 bytes 68c246f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cded5c5b16b11446aa865a27da543e62"></a>

### [`00b4b120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b120.md) → [`00b4b3a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b3a4.md) _ZN8firebase4util12double_class10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4b3d4",
      "incomplete_value": true,
      "site": "00b4b3d4",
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
            "const:d80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b150",
      "incomplete_value": true,
      "site": "00b4b150",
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
            "const:b00:8"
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
      "definition_site": "00b4b3b8",
      "incomplete_value": true,
      "site": "00b4b3b8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b134",
      "incomplete_value": true,
      "site": "00b4b134",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4b3c0",
      "incomplete_value": false,
      "site": "00b4b3cc",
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
            "const:cef:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b13c",
      "incomplete_value": false,
      "site": "00b4b148",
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
            "const:d83:8"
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
      "00b4b3b4",
      "READ",
      [
        "storage",
        "01126b00",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b3c0",
      "PARAM",
      [
        "storage",
        "002b7d83",
        null,
        "string"
      ]
    ],
    [
      "00b4b3d4",
      "WRITE",
      [
        "storage",
        "01126b00",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4b3b4",
      "READ",
      [
        "storage",
        "01126d80",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b3c0",
      "PARAM",
      [
        "storage",
        "002b7cef",
        null,
        "string"
      ]
    ],
    [
      "00b4b3d4",
      "WRITE",
      [
        "storage",
        "01126d80",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4b148`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b120.md#insn-00b4b148) · [`00b4b150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b120.md#insn-00b4b150) · [`00b4b130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b120.md#insn-00b4b130)
- 新版 [`00b4b3cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b3a4.md#insn-00b4b3cc) · [`00b4b3d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b3a4.md#insn-00b4b3d4) · [`00b4b3b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b3a4.md#insn-00b4b3b4)

~~~diff
- 00b4b148 ["INT_ADD", "register:40f0:8", ["const:b4b148:8", "const:4:8"]]
- 00b4b148 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4b3cc ["INT_ADD", "register:40f0:8", ["const:b4b3cc:8", "const:4:8"]]
+ 00b4b3cc ["CALL", null, ["callee:00c5c240:8"]]
- 00b4b148 bytes 9a430494
+ 00b4b3cc bytes 9d430494
- 00b4b150 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b00:8"]]
- 00b4b150 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4b3d4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d80:8"]]
+ 00b4b3d4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4b150 bytes 608205f9
+ 00b4b3d4 bytes 60c206f9
- 00b4b130 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b00:8"]]
- 00b4b130 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4b3b4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d80:8"]]
+ 00b4b3b4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4b130 bytes 688245f9
+ 00b4b3b4 bytes 68c246f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cba095ef1e6b0773d48bdeafdea7b88c"></a>

### [`00b4b170`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b170.md) → [`00b4b3f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b3f4.md) _ZN8firebase4util12double_class15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 94.87% / 新版 94.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4b47c",
      "incomplete_value": true,
      "site": "00b4b47c",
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
      "definition_site": "00b4b1f8",
      "incomplete_value": true,
      "site": "00b4b1f8",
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
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b4b428",
      "incomplete_value": true,
      "site": "00b4b434",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1126000:8"
              ],
              [
                "leaf",
                "const:d80:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b1a4",
      "incomplete_value": true,
      "site": "00b4b1b0",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1126000:8"
              ],
              [
                "leaf",
                "const:b00:8"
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
      "00b4b408",
      "READ",
      [
        "storage",
        "01126b08",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4b428",
      "READ",
      [
        "storage",
        "01126b00",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b47c",
      "WRITE",
      [
        "storage",
        "01126b08",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4b408",
      "READ",
      [
        "storage",
        "01126d88",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4b428",
      "READ",
      [
        "storage",
        "01126d80",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b47c",
      "WRITE",
      [
        "storage",
        "01126d88",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4b1b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b170.md#insn-00b4b1b0) · [`00b4b1f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b170.md#insn-00b4b1f8) · [`00b4b184`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b170.md#insn-00b4b184)
- 新版 [`00b4b434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b3f4.md#insn-00b4b434) · [`00b4b47c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b3f4.md#insn-00b4b47c) · [`00b4b408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b3f4.md#insn-00b4b408)

~~~diff
- 00b4b1b0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4b1b0 ["INT_ADD", "register:40f0:8", ["const:b4b1b0:8", "const:4:8"]]
- 00b4b1b0 ["CALLIND", null, ["register:0:8"]]
+ 00b4b434 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4b434 ["INT_ADD", "register:40f0:8", ["const:b4b434:8", "const:4:8"]]
+ 00b4b434 ["CALLIND", null, ["register:0:8"]]
- 00b4b1b0 bytes 00013fd6
+ 00b4b434 bytes 00013fd6
- 00b4b1f8 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b4b1f8 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:b08:8"]]
- 00b4b1f8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b4b47c ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b4b47c ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:d88:8"]]
+ 00b4b47c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b4b1f8 bytes a0222c39
+ 00b4b47c bytes a0223639
- 00b4b184 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:b08:8"]]
- 00b4b184 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00b4b184 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00b4b408 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:d88:8"]]
+ 00b4b408 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00b4b408 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00b4b184 bytes a8226c39
+ 00b4b408 bytes a8227639
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

