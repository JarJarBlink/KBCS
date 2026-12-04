# v16.0.3 → v16.0.4 · 最優先の変更候補 (76)

[一覧の目次](README.md)

<a id="compare-1eff0c2c4621638bc796b6a851781e79"></a>

### [`00b66fbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66fbc.md) → [`00b67240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67240.md) _ZN8firebase7options10GetFieldIdENS0_5FieldE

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
      "definition_site": "00b6725c",
      "incomplete_value": false,
      "site": "00b67260",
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
      "definition_site": "00b66fd8",
      "incomplete_value": false,
      "site": "00b66fdc",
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
      "definition_site": "00b6726c",
      "incomplete_value": true,
      "site": "00b67278",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b66fe8",
      "incomplete_value": true,
      "site": "00b66ff4",
      "value": [
        "LOAD",
        "8",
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
      "00b6725c",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00b6726c",
      "DATA",
      [
        "storage",
        "01127210",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b6725c",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b6726c",
      "DATA",
      [
        "storage",
        "01127490",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b66fdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66fbc.md#insn-00b66fdc) · [`00b66fd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66fbc.md#insn-00b66fd8) · [`00b66fe4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66fbc.md#insn-00b66fe4)
- 新版 [`00b67260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67240.md#insn-00b67260) · [`00b6725c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67240.md#insn-00b6725c) · [`00b67268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67240.md#insn-00b67268)

~~~diff
- 00b66fdc ["INT_ADD", "register:40f0:8", ["const:b66fdc:8", "const:4:8"]]
- 00b66fdc ["CALL", null, ["callee:00c5c330:8"]]
+ 00b67260 ["INT_ADD", "register:40f0:8", ["const:b67260:8", "const:4:8"]]
+ 00b67260 ["CALL", null, ["callee:00c5c330:8"]]
- 00b66fdc bytes 31d40394
+ 00b67260 bytes 34d40394
- 00b66fd8 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00b66fd8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b66fd8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b66fd8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b6725c ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00b6725c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b6725c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b6725c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b66fd8 bytes 00681891
+ 00b6725c bytes 003c1691
- 00b66fe4 ["COPY", "tmp:0:8", ["const:210:8"]]
- 00b66fe4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b66fe4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b66fe4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b67268 ["COPY", "tmp:0:8", ["const:490:8"]]
+ 00b67268 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b67268 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b67268 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b66fe4 bytes 08410891
+ 00b67268 bytes 08411291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2762de4f81cf58bd9471fc8cf677abbe"></a>

### [`00b66ff8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66ff8.md) → [`00b6727c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b6727c.md) _ZN8firebase17version_registrar19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEE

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
      "definition_site": "00b672a8",
      "incomplete_value": true,
      "site": "00b672a8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:498:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b67024",
      "incomplete_value": true,
      "site": "00b67024",
      "value": [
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
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b67290",
      "incomplete_value": true,
      "site": "00b67290",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b6700c",
      "incomplete_value": true,
      "site": "00b6700c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00b6700c"
      ],
      [
        "FALL_THROUGH",
        "00b67290"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00b67290",
      "incomplete_value": true,
      "site": "00b672a8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b6700c",
      "incomplete_value": true,
      "site": "00b67024",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b6728c",
      "READ",
      [
        "storage",
        "01127218",
        null,
        "undefined8"
      ]
    ],
    [
      "00b672a8",
      "WRITE",
      [
        "storage",
        "01127218",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b6728c",
      "READ",
      [
        "storage",
        "01127498",
        null,
        "undefined8"
      ]
    ],
    [
      "00b672a8",
      "WRITE",
      [
        "storage",
        "01127498",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b67024`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66ff8.md#insn-00b67024) · [`00b67008`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66ff8.md#insn-00b67008) · [`00b6701c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66ff8.md#insn-00b6701c)
- 新版 [`00b672a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b6727c.md#insn-00b672a8) · [`00b6728c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b6727c.md#insn-00b6728c) · [`00b672a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b6727c.md#insn-00b672a0)

~~~diff
- 00b67024 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:218:8"]]
- 00b67024 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b672a8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:498:8"]]
+ 00b672a8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b67024 bytes 600e01f9
+ 00b672a8 bytes 604e02f9
- 00b67008 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:218:8"]]
- 00b67008 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b6728c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:498:8"]]
+ 00b6728c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b67008 bytes 680e41f9
+ 00b6728c bytes 684e42f9
- 00b6701c ["INT_ADD", "register:40f0:8", ["const:b6701c:8", "const:4:8"]]
- 00b6701c ["CALL", null, ["callee:00c5c240:8"]]
+ 00b672a0 ["INT_ADD", "register:40f0:8", ["const:b672a0:8", "const:4:8"]]
+ 00b672a0 ["CALL", null, ["callee:00c5c240:8"]]
- 00b6701c bytes e5d30394
+ 00b672a0 bytes e8d30394
~~~


<a id="compare-a14271fc6b1f1fc750b6f4d9171520ff"></a>

### [`00b67038`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67038.md) → [`00b672bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b672bc.md) _ZN8firebase17version_registrar19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEE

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
      "definition_site": "00b672e8",
      "incomplete_value": true,
      "site": "00b672e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:498:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b67064",
      "incomplete_value": true,
      "site": "00b67064",
      "value": [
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
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b672d0",
      "incomplete_value": true,
      "site": "00b672d0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b6704c",
      "incomplete_value": true,
      "site": "00b6704c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00b6704c"
      ],
      [
        "FALL_THROUGH",
        "00b672d0"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00b672d0",
      "incomplete_value": true,
      "site": "00b672e8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b6704c",
      "incomplete_value": true,
      "site": "00b67064",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b672cc",
      "READ",
      [
        "storage",
        "01127218",
        null,
        "undefined8"
      ]
    ],
    [
      "00b672e8",
      "WRITE",
      [
        "storage",
        "01127218",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b672cc",
      "READ",
      [
        "storage",
        "01127498",
        null,
        "undefined8"
      ]
    ],
    [
      "00b672e8",
      "WRITE",
      [
        "storage",
        "01127498",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b67064`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67038.md#insn-00b67064) · [`00b67048`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67038.md#insn-00b67048) · [`00b6705c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67038.md#insn-00b6705c)
- 新版 [`00b672e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b672bc.md#insn-00b672e8) · [`00b672cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b672bc.md#insn-00b672cc) · [`00b672e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b672bc.md#insn-00b672e0)

~~~diff
- 00b67064 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:218:8"]]
- 00b67064 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b672e8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:498:8"]]
+ 00b672e8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b67064 bytes 600e01f9
+ 00b672e8 bytes 604e02f9
- 00b67048 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:218:8"]]
- 00b67048 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b672cc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:498:8"]]
+ 00b672cc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b67048 bytes 680e41f9
+ 00b672cc bytes 684e42f9
- 00b6705c ["INT_ADD", "register:40f0:8", ["const:b6705c:8", "const:4:8"]]
- 00b6705c ["CALL", null, ["callee:00c5c240:8"]]
+ 00b672e0 ["INT_ADD", "register:40f0:8", ["const:b672e0:8", "const:4:8"]]
+ 00b672e0 ["CALL", null, ["callee:00c5c240:8"]]
- 00b6705c bytes d5d30394
+ 00b672e0 bytes d8d30394
~~~


<a id="compare-c7f1e46bfe795d205303431388486f48"></a>

### [`00b67078`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67078.md) → [`00b672fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b672fc.md) _ZN8firebase17version_registrar10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00b6732c",
      "incomplete_value": true,
      "site": "00b6732c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:498:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b670a8",
      "incomplete_value": true,
      "site": "00b670a8",
      "value": [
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
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b67310",
      "incomplete_value": true,
      "site": "00b67310",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b6708c",
      "incomplete_value": true,
      "site": "00b6708c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00b6708c"
      ],
      [
        "FALL_THROUGH",
        "00b67310"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00b67310",
      "incomplete_value": true,
      "site": "00b6732c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b6708c",
      "incomplete_value": true,
      "site": "00b670a8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b6730c",
      "READ",
      [
        "storage",
        "01127218",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6732c",
      "WRITE",
      [
        "storage",
        "01127218",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b6730c",
      "READ",
      [
        "storage",
        "01127498",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6732c",
      "WRITE",
      [
        "storage",
        "01127498",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b670a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67078.md#insn-00b670a8) · [`00b67088`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67078.md#insn-00b67088) · [`00b670a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67078.md#insn-00b670a0)
- 新版 [`00b6732c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b672fc.md#insn-00b6732c) · [`00b6730c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b672fc.md#insn-00b6730c) · [`00b67324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b672fc.md#insn-00b67324)

~~~diff
- 00b670a8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:218:8"]]
- 00b670a8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b6732c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:498:8"]]
+ 00b6732c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b670a8 bytes 600e01f9
+ 00b6732c bytes 604e02f9
- 00b67088 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:218:8"]]
- 00b67088 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b6730c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:498:8"]]
+ 00b6730c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b67088 bytes 680e41f9
+ 00b6730c bytes 684e42f9
- 00b670a0 ["INT_ADD", "register:40f0:8", ["const:b670a0:8", "const:4:8"]]
- 00b670a0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b67324 ["INT_ADD", "register:40f0:8", ["const:b67324:8", "const:4:8"]]
+ 00b67324 ["CALL", null, ["callee:00c5c240:8"]]
- 00b670a0 bytes c4d30394
+ 00b67324 bytes c7d30394
~~~


<a id="compare-12283cd748a1a95958eac465c6c844b7"></a>

### [`00b670bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b670bc.md) → [`00b67340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67340.md) _ZN8firebase17version_registrar10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00b67370",
      "incomplete_value": true,
      "site": "00b67370",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:498:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b670ec",
      "incomplete_value": true,
      "site": "00b670ec",
      "value": [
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
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b67354",
      "incomplete_value": true,
      "site": "00b67354",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b670d0",
      "incomplete_value": true,
      "site": "00b670d0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00b670d0"
      ],
      [
        "FALL_THROUGH",
        "00b67354"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00b67354",
      "incomplete_value": true,
      "site": "00b67370",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b670d0",
      "incomplete_value": true,
      "site": "00b670ec",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b67350",
      "READ",
      [
        "storage",
        "01127218",
        null,
        "undefined8"
      ]
    ],
    [
      "00b67370",
      "WRITE",
      [
        "storage",
        "01127218",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b67350",
      "READ",
      [
        "storage",
        "01127498",
        null,
        "undefined8"
      ]
    ],
    [
      "00b67370",
      "WRITE",
      [
        "storage",
        "01127498",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b670ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b670bc.md#insn-00b670ec) · [`00b670cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b670bc.md#insn-00b670cc) · [`00b670e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b670bc.md#insn-00b670e4)
- 新版 [`00b67370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67340.md#insn-00b67370) · [`00b67350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67340.md#insn-00b67350) · [`00b67368`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67340.md#insn-00b67368)

~~~diff
- 00b670ec ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:218:8"]]
- 00b670ec ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b67370 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:498:8"]]
+ 00b67370 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b670ec bytes 600e01f9
+ 00b67370 bytes 604e02f9
- 00b670cc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:218:8"]]
- 00b670cc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b67350 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:498:8"]]
+ 00b67350 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b670cc bytes 680e41f9
+ 00b67350 bytes 684e42f9
- 00b670e4 ["INT_ADD", "register:40f0:8", ["const:b670e4:8", "const:4:8"]]
- 00b670e4 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b67368 ["INT_ADD", "register:40f0:8", ["const:b67368:8", "const:4:8"]]
+ 00b67368 ["CALL", null, ["callee:00c5c240:8"]]
- 00b670e4 bytes b3d30394
+ 00b67368 bytes b6d30394
~~~


<a id="compare-98361593c522bf5d54821c54a43343ee"></a>

### [`00b6710c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b6710c.md) → [`00b67390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67390.md) _ZN8firebase17version_registrar15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00b673e8",
      "incomplete_value": true,
      "site": "00b673e8",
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
            "const:4a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b67164",
      "incomplete_value": true,
      "site": "00b67164",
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
            "const:220:8"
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
      "definition_site": "00b673c4",
      "incomplete_value": true,
      "site": "00b673d0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:498:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b67140",
      "incomplete_value": true,
      "site": "00b6714c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:218:8"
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
      "00b673a4",
      "READ",
      [
        "storage",
        "01127220",
        null,
        "undefined1"
      ]
    ],
    [
      "00b673c4",
      "READ",
      [
        "storage",
        "01127218",
        null,
        "undefined8"
      ]
    ],
    [
      "00b673e8",
      "WRITE",
      [
        "storage",
        "01127220",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b673a4",
      "READ",
      [
        "storage",
        "011274a0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b673c4",
      "READ",
      [
        "storage",
        "01127498",
        null,
        "undefined8"
      ]
    ],
    [
      "00b673e8",
      "WRITE",
      [
        "storage",
        "011274a0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b6714c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b6710c.md#insn-00b6714c) · [`00b67164`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b6710c.md#insn-00b67164) · [`00b67120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b6710c.md#insn-00b67120)
- 新版 [`00b673d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67390.md#insn-00b673d0) · [`00b673e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67390.md#insn-00b673e8) · [`00b673a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67390.md#insn-00b673a4)

~~~diff
- 00b6714c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b6714c ["INT_ADD", "register:40f0:8", ["const:b6714c:8", "const:4:8"]]
- 00b6714c ["CALLIND", null, ["register:0:8"]]
+ 00b673d0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b673d0 ["INT_ADD", "register:40f0:8", ["const:b673d0:8", "const:4:8"]]
+ 00b673d0 ["CALLIND", null, ["register:0:8"]]
- 00b6714c bytes 00013fd6
+ 00b673d0 bytes 00013fd6
- 00b67164 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b67164 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:220:8"]]
- 00b67164 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b673e8 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b673e8 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:4a0:8"]]
+ 00b673e8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b67164 bytes a0820839
+ 00b673e8 bytes a0821239
- 00b67120 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:220:8"]]
- 00b67120 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00b67120 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00b673a4 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:4a0:8"]]
+ 00b673a4 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00b673a4 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00b67120 bytes a8824839
+ 00b673a4 bytes a8825239
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e587e0da3787bffe6577c07a570a3286"></a>

### [`00b67178`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67178.md) → [`00b673fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b673fc.md) _ZN8firebase17version_registrar12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00b67438",
      "incomplete_value": true,
      "site": "00b67438",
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
            "const:4a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b671b4",
      "incomplete_value": true,
      "site": "00b671b4",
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
            "const:220:8"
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
      "definition_site": "00b67458",
      "incomplete_value": true,
      "site": "00b67458",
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
            "const:498:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b671d4",
      "incomplete_value": true,
      "site": "00b671d4",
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
            "const:218:8"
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
      "definition_site": "00b67414",
      "incomplete_value": true,
      "site": "00b67414",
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
      "definition_site": "00b67190",
      "incomplete_value": true,
      "site": "00b67190",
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
      "00b67410",
      "READ",
      [
        "storage",
        "01127218",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6741c",
      "READ",
      [
        "storage",
        "01127220",
        null,
        "undefined1"
      ]
    ],
    [
      "00b67438",
      "WRITE",
      [
        "storage",
        "01127220",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b67410",
      "READ",
      [
        "storage",
        "01127498",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6741c",
      "READ",
      [
        "storage",
        "011274a0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b67438",
      "WRITE",
      [
        "storage",
        "011274a0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b671b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67178.md#insn-00b671b4) · [`00b671d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67178.md#insn-00b671d0) · [`00b671d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67178.md#insn-00b671d4)
- 新版 [`00b67438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b673fc.md#insn-00b67438) · [`00b67454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b673fc.md#insn-00b67454) · [`00b67458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b673fc.md#insn-00b67458)

~~~diff
- 00b671b4 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b671b4 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b671b4 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:220:8"]]
- 00b671b4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b67438 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b67438 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b67438 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:4a0:8"]]
+ 00b67438 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b671b4 bytes bf820839
+ 00b67438 bytes bf821239
- 00b671d0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b671d0 ["INT_ADD", "register:40f0:8", ["const:b671d0:8", "const:4:8"]]
- 00b671d0 ["CALLIND", null, ["register:0:8"]]
+ 00b67454 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b67454 ["INT_ADD", "register:40f0:8", ["const:b67454:8", "const:4:8"]]
+ 00b67454 ["CALLIND", null, ["register:0:8"]]
- 00b671d0 bytes 00013fd6
+ 00b67454 bytes 00013fd6
- 00b671d4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:218:8"]]
- 00b671d4 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b671d4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b67458 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:498:8"]]
+ 00b67458 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b67458 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b671d4 bytes 9f0e01f9
+ 00b67458 bytes 9f4e02f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a717b6beaa89096a71605f2a1c40c81e"></a>

### [`00b671e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b671e8.md) → [`00b6746c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b6746c.md) _ZN8firebase17version_registrar14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b674ac",
      "incomplete_value": true,
      "site": "00b674ac",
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
            "const:498:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b67228",
      "incomplete_value": true,
      "site": "00b67228",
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
            "const:218:8"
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
      "definition_site": "00b67488",
      "incomplete_value": true,
      "site": "00b67488",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b67204",
      "incomplete_value": true,
      "site": "00b67204",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00b67204"
      ],
      [
        "FALL_THROUGH",
        "00b67488"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00b67488",
      "incomplete_value": true,
      "site": "00b674ac",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b67204",
      "incomplete_value": true,
      "site": "00b67228",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b67480",
      "READ",
      [
        "storage",
        "01127218",
        null,
        "undefined8"
      ]
    ],
    [
      "00b674ac",
      "WRITE",
      [
        "storage",
        "01127218",
        null,
        "undefined8"
      ]
    ],
    [
      "00b674c0",
      "PARAM",
      [
        "storage",
        "00c91838",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b67480",
      "READ",
      [
        "storage",
        "01127498",
        null,
        "undefined8"
      ]
    ],
    [
      "00b674ac",
      "WRITE",
      [
        "storage",
        "01127498",
        null,
        "undefined8"
      ]
    ],
    [
      "00b674c0",
      "PARAM",
      [
        "storage",
        "00c91ac8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b67228`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b671e8.md#insn-00b67228) · [`00b671fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b671e8.md#insn-00b671fc) · [`00b67220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b671e8.md#insn-00b67220)
- 新版 [`00b674ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b6746c.md#insn-00b674ac) · [`00b67480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b6746c.md#insn-00b67480) · [`00b674a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b6746c.md#insn-00b674a4)

~~~diff
- 00b67228 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:218:8"]]
- 00b67228 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b674ac ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:498:8"]]
+ 00b674ac ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b67228 bytes 800e01f9
+ 00b674ac bytes 804e02f9
- 00b671fc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:218:8"]]
- 00b671fc ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b67480 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:498:8"]]
+ 00b67480 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b671fc bytes 810e41f9
+ 00b67480 bytes 814e42f9
- 00b67220 ["INT_ADD", "register:40f0:8", ["const:b67220:8", "const:4:8"]]
- 00b67220 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b674a4 ["INT_ADD", "register:40f0:8", ["const:b674a4:8", "const:4:8"]]
+ 00b674a4 ["CALL", null, ["callee:00c5c240:8"]]
- 00b67220 bytes 64d30394
+ 00b674a4 bytes 67d30394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-929d782feb7792111dea351d70690ca0"></a>

### [`00b67258`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67258.md) → [`00b674dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b674dc.md) _ZN8firebase17version_registrar11GetMethodIdENS0_6MethodE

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
      "definition_site": "00b674f8",
      "incomplete_value": false,
      "site": "00b674fc",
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
      "definition_site": "00b67274",
      "incomplete_value": false,
      "site": "00b67278",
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
      "definition_site": "00b67508",
      "incomplete_value": true,
      "site": "00b67514",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b67284",
      "incomplete_value": true,
      "site": "00b67290",
      "value": [
        "LOAD",
        "8",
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
      "00b674f8",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00b67508",
      "DATA",
      [
        "storage",
        "01127228",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b674f8",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b67508",
      "DATA",
      [
        "storage",
        "011274a8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b67278`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67258.md#insn-00b67278) · [`00b67274`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67258.md#insn-00b67274) · [`00b67280`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67258.md#insn-00b67280)
- 新版 [`00b674fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b674dc.md#insn-00b674fc) · [`00b674f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b674dc.md#insn-00b674f8) · [`00b67504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b674dc.md#insn-00b67504)

~~~diff
- 00b67278 ["INT_ADD", "register:40f0:8", ["const:b67278:8", "const:4:8"]]
- 00b67278 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b674fc ["INT_ADD", "register:40f0:8", ["const:b674fc:8", "const:4:8"]]
+ 00b674fc ["CALL", null, ["callee:00c5c330:8"]]
- 00b67278 bytes 8ad30394
+ 00b674fc bytes 8dd30394
- 00b67274 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00b67274 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b67274 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b67274 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b674f8 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00b674f8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b674f8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b674f8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b67274 bytes 008c1191
+ 00b674f8 bytes 00600f91
- 00b67280 ["COPY", "tmp:0:8", ["const:228:8"]]
- 00b67280 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b67280 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b67280 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b67504 ["COPY", "tmp:0:8", ["const:4a8:8"]]
+ 00b67504 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b67504 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b67504 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b67280 bytes 08a10891
+ 00b67504 bytes 08a11291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-258eb17950893022fb32058c52cfe3e3"></a>

### [`00b67294`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67294.md) → [`00b67518`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67518.md) _ZN8firebase17version_registrar13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b67558",
      "incomplete_value": true,
      "site": "00b67558",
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
            "const:498:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b672d4",
      "incomplete_value": true,
      "site": "00b672d4",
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
            "const:218:8"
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
      "definition_site": "00b67534",
      "incomplete_value": true,
      "site": "00b67534",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b672b0",
      "incomplete_value": true,
      "site": "00b672b0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00b672b0"
      ],
      [
        "FALL_THROUGH",
        "00b67534"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00b67534",
      "incomplete_value": true,
      "site": "00b67558",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b672b0",
      "incomplete_value": true,
      "site": "00b672d4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b6752c",
      "READ",
      [
        "storage",
        "01127218",
        null,
        "undefined8"
      ]
    ],
    [
      "00b67558",
      "WRITE",
      [
        "storage",
        "01127218",
        null,
        "undefined8"
      ]
    ],
    [
      "00b67570",
      "PARAM",
      [
        "storage",
        "01127240",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b6752c",
      "READ",
      [
        "storage",
        "01127498",
        null,
        "undefined8"
      ]
    ],
    [
      "00b67558",
      "WRITE",
      [
        "storage",
        "01127498",
        null,
        "undefined8"
      ]
    ],
    [
      "00b67570",
      "PARAM",
      [
        "storage",
        "011274c0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b672d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67294.md#insn-00b672d4) · [`00b672a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67294.md#insn-00b672a8) · [`00b672cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67294.md#insn-00b672cc)
- 新版 [`00b67558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67518.md#insn-00b67558) · [`00b6752c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67518.md#insn-00b6752c) · [`00b67550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67518.md#insn-00b67550)

~~~diff
- 00b672d4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:218:8"]]
- 00b672d4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b67558 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:498:8"]]
+ 00b67558 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b672d4 bytes 800e01f9
+ 00b67558 bytes 804e02f9
- 00b672a8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:218:8"]]
- 00b672a8 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b6752c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:498:8"]]
+ 00b6752c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b672a8 bytes 810e41f9
+ 00b6752c bytes 814e42f9
- 00b672cc ["INT_ADD", "register:40f0:8", ["const:b672cc:8", "const:4:8"]]
- 00b672cc ["CALL", null, ["callee:00c5c240:8"]]
+ 00b67550 ["INT_ADD", "register:40f0:8", ["const:b67550:8", "const:4:8"]]
+ 00b67550 ["CALL", null, ["callee:00c5c240:8"]]
- 00b672cc bytes 39d30394
+ 00b67550 bytes 3cd30394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d10882db455a05ee9d1e1f205e28b85b"></a>

### [`00b67304`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67304.md) → [`00b67588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67588.md) _ZN8firebase17version_registrar10GetFieldIdENS0_5FieldE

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
      "definition_site": "00b675a4",
      "incomplete_value": false,
      "site": "00b675a8",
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
      "definition_site": "00b67320",
      "incomplete_value": false,
      "site": "00b67324",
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
      "definition_site": "00b675b4",
      "incomplete_value": true,
      "site": "00b675c0",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b67330",
      "incomplete_value": true,
      "site": "00b6733c",
      "value": [
        "LOAD",
        "8",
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
      "00b675a4",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00b675b4",
      "DATA",
      [
        "storage",
        "01127240",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b675a4",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b675b4",
      "DATA",
      [
        "storage",
        "011274c0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b67324`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67304.md#insn-00b67324) · [`00b67320`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67304.md#insn-00b67320) · [`00b6732c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67304.md#insn-00b6732c)
- 新版 [`00b675a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67588.md#insn-00b675a8) · [`00b675a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67588.md#insn-00b675a4) · [`00b675b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67588.md#insn-00b675b0)

~~~diff
- 00b67324 ["INT_ADD", "register:40f0:8", ["const:b67324:8", "const:4:8"]]
- 00b67324 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b675a8 ["INT_ADD", "register:40f0:8", ["const:b675a8:8", "const:4:8"]]
+ 00b675a8 ["CALL", null, ["callee:00c5c330:8"]]
- 00b67324 bytes 5fd30394
+ 00b675a8 bytes 62d30394
- 00b67320 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00b67320 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b67320 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b67320 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b675a4 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00b675a4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b675a4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b675a4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b67320 bytes 00681891
+ 00b675a4 bytes 003c1691
- 00b6732c ["COPY", "tmp:0:8", ["const:240:8"]]
- 00b6732c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b6732c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b6732c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b675b0 ["COPY", "tmp:0:8", ["const:4c0:8"]]
+ 00b675b0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b675b0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b675b0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b6732c bytes 08010991
+ 00b675b0 bytes 08011391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2ea0cd60c46260e8aea2ef5871b6dcb2"></a>

### [`00b67340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67340.md) → [`00b675c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b675c4.md) _ZN8firebase10AppOptions11LoadDefaultEPS0_P7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5cf60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cf60.md) · 呼出先 13件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00b674e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b674e4.md) [`00b676cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b676cc.md) [`00b67ad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67ad8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`00c5d1f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1f0.md) · 呼出先 13件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00b67768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67768.md) [`00b67950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67950.md) [`00b67d5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67d5c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.10% / 新版 98.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b6760c",
      "incomplete_value": true,
      "site": "00b6761c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:448:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b67388",
      "incomplete_value": true,
      "site": "00b67398",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:1c8:8"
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
      "definition_site": "00b67610",
      "incomplete_value": true,
      "site": "00b6761c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:458:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b6738c",
      "incomplete_value": true,
      "site": "00b67398",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:1d8:8"
              ]
            ]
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
      "00b6760c",
      "READ",
      [
        "storage",
        "011271c8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b67610",
      "READ",
      [
        "storage",
        "011271d8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b6760c",
      "READ",
      [
        "storage",
        "01127448",
        null,
        "undefined8"
      ]
    ],
    [
      "00b67610",
      "READ",
      [
        "storage",
        "01127458",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b67398`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67340.md#insn-00b67398) · [`00b67378`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67340.md#insn-00b67378) · [`00b67388`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67340.md#insn-00b67388)
- 新版 [`00b6761c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b675c4.md#insn-00b6761c) · [`00b675fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b675c4.md#insn-00b675fc) · [`00b6760c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b675c4.md#insn-00b6760c)

~~~diff
- 00b67398 ["INT_ADD", "register:40f0:8", ["const:b67398:8", "const:4:8"]]
- 00b67398 ["CALL", null, ["callee:00c5bed0:8"]]
+ 00b6761c ["INT_ADD", "register:40f0:8", ["const:b6761c:8", "const:4:8"]]
+ 00b6761c ["CALL", null, ["callee:00c5bed0:8"]]
- 00b67398 bytes 2ad20394
+ 00b6761c bytes 2dd20394
- 00b67378 ["INT_ADD", "register:40f0:8", ["const:b67378:8", "const:4:8"]]
- 00b67378 ["CALL", null, ["callee:00b67768:8"]]
+ 00b675fc ["INT_ADD", "register:40f0:8", ["const:b675fc:8", "const:4:8"]]
+ 00b675fc ["CALL", null, ["callee:00b67768:8"]]
- 00b67378 bytes 5b000094
+ 00b675fc bytes 5b000094
- 00b67388 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:1c8:8"]]
- 00b67388 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b6760c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:448:8"]]
+ 00b6760c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b67388 bytes 01e540f9
+ 00b6760c bytes 012542f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b92fea1becaf18f91fd90c87c6526e42"></a>

### [`00b674e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b674e4.md) → [`00b67768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67768.md) FUN_00b67768

採用 · 移動量 `+0x284` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 4件 [`00b67340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67340.md) [`00b67d3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67d3c.md) [`00b67e34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67e34.md) [`00b692d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b69/00b692d0.md) · 呼出先 5件 [`00b67ad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67ad8.md) [`00c5bf40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bf40.md) [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md) [`00c5bfd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfd0.md) [`00c5cda0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cda0.md)
- 新版 呼出元 4件 [`00b675c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b675c4.md) [`00b67fc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67fc0.md) [`00b680b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b68/00b680b8.md) [`00b69554`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b69/00b69554.md) · 呼出先 5件 [`00b67d5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67d5c.md) [`00c5c1d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c1d0.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md) [`00c5d030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d030.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 83.61% / 新版 83.61%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 14件, `store_destination` 6件

アドレスに依存する影響 `branch_value` 4件, `store_condition` 4件, `store_destination` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b67784",
      "incomplete_value": false,
      "site": "00b67784",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1127000:8"
          ],
          [
            "leaf",
            "const:4c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b67500",
      "incomplete_value": false,
      "site": "00b67500",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1127000:8"
          ],
          [
            "leaf",
            "const:248:8"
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
      "definition_site": "00b677d0",
      "incomplete_value": true,
      "site": "00b677d0",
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
            "const:390:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b6754c",
      "incomplete_value": true,
      "site": "00b6754c",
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
            "const:110:8"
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
      "definition_site": "00b67828",
      "incomplete_value": true,
      "site": "00b67828",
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
            "const:3f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b675a4",
      "incomplete_value": true,
      "site": "00b675a4",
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
            "const:170:8"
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
      "00b6777c",
      "READ",
      [
        "storage",
        "01127248",
        null,
        "undefined4"
      ]
    ],
    [
      "00b67784",
      "WRITE",
      [
        "storage",
        "01127248",
        null,
        "undefined4"
      ]
    ],
    [
      "00b677a8",
      "READ",
      [
        "storage",
        "01127110",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b6777c",
      "READ",
      [
        "storage",
        "011274c8",
        null,
        "undefined4"
      ]
    ],
    [
      "00b67784",
      "WRITE",
      [
        "storage",
        "011274c8",
        null,
        "undefined4"
      ]
    ],
    [
      "00b677a8",
      "READ",
      [
        "storage",
        "01127390",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b67500`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b674e4.md#insn-00b67500) · [`00b67544`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b674e4.md#insn-00b67544) · [`00b6754c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b674e4.md#insn-00b6754c)
- 新版 [`00b67784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67768.md#insn-00b67784) · [`00b677c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67768.md#insn-00b677c8) · [`00b677d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67768.md#insn-00b677d0)

~~~diff
- 00b67500 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:248:8"]]
- 00b67500 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:4"]]
+ 00b67784 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:4c8:8"]]
+ 00b67784 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:4"]]
- 00b67500 bytes a94a02b9
+ 00b67784 bytes a9ca04b9
- 00b67544 ["INT_ADD", "register:40f0:8", ["const:b67544:8", "const:4:8"]]
- 00b67544 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b677c8 ["INT_ADD", "register:40f0:8", ["const:b677c8:8", "const:4:8"]]
+ 00b677c8 ["CALL", null, ["callee:00c5c240:8"]]
- 00b67544 bytes 9bd20394
+ 00b677c8 bytes 9ed20394
- 00b6754c ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:110:8"]]
- 00b6754c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b677d0 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:390:8"]]
+ 00b677d0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b6754c bytes a08a00f9
+ 00b677d0 bytes a0ca01f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b9bb7b64a23f2c2f987d5c813dfddb68"></a>

### [`00b67ad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67ad8.md) → [`00b67d5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67d5c.md) FUN_00b67d5c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 6件 [`00b67340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67340.md) [`00b674e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b674e4.md) [`00b67c88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67c88.md) [`00b67d3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67d3c.md) [`00b67e34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67e34.md) · 呼出先 4件 [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md) [`00c5c070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c070.md) [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md) [`00c5cdc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cdc0.md)
- 新版 呼出元 6件 [`00b675c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b675c4.md) [`00b67768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67768.md) [`00b67f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67f0c.md) [`00b67fc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67fc0.md) [`00b680b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b68/00b680b8.md) · 呼出先 4件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md) [`00c5c300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c300.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5d050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d050.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 85.05% / 新版 85.05%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `store_destination` 10件

アドレスに依存する影響 `branch_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b67d90",
      "incomplete_value": true,
      "site": "00b67d90",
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
            "const:4c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b67b0c",
      "incomplete_value": true,
      "site": "00b67b0c",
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
            "const:248:8"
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
      "definition_site": "00b67dd0",
      "incomplete_value": true,
      "site": "00b67dd0",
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
            "const:398:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b67b4c",
      "incomplete_value": true,
      "site": "00b67b4c",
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
            "const:118:8"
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
      "definition_site": "00b67df0",
      "incomplete_value": true,
      "site": "00b67df0",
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
            "const:390:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b67b6c",
      "incomplete_value": true,
      "site": "00b67b6c",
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
            "const:110:8"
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
      "00b67d70",
      "READ",
      [
        "storage",
        "01127248",
        null,
        "undefined4"
      ]
    ],
    [
      "00b67d80",
      "PARAM",
      [
        "storage",
        "002bbedc",
        null,
        "string"
      ]
    ],
    [
      "00b67d88",
      "READ",
      [
        "storage",
        "01127248",
        null,
        "undefined4"
      ]
    ]
  ],
  "added": [
    [
      "00b67d70",
      "READ",
      [
        "storage",
        "011274c8",
        null,
        "undefined4"
      ]
    ],
    [
      "00b67d80",
      "PARAM",
      [
        "storage",
        "002bbe39",
        null,
        "string"
      ]
    ],
    [
      "00b67d88",
      "READ",
      [
        "storage",
        "011274c8",
        null,
        "undefined4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b67b00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67ad8.md#insn-00b67b00) · [`00b67b0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67ad8.md#insn-00b67b0c) · [`00b67b4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67ad8.md#insn-00b67b4c)
- 新版 [`00b67d84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67d5c.md#insn-00b67d84) · [`00b67d90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67d5c.md#insn-00b67d90) · [`00b67dd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67d5c.md#insn-00b67dd0)

~~~diff
- 00b67b00 ["INT_ADD", "register:40f0:8", ["const:b67b00:8", "const:4:8"]]
- 00b67b00 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b67d84 ["INT_ADD", "register:40f0:8", ["const:b67d84:8", "const:4:8"]]
+ 00b67d84 ["CALL", null, ["callee:00c5c330:8"]]
- 00b67b00 bytes 68d10394
+ 00b67d84 bytes 6bd10394
- 00b67b0c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:248:8"]]
- 00b67b0c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:4"]]
+ 00b67d90 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:4c8:8"]]
+ 00b67d90 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:4"]]
- 00b67b0c bytes 884a02b9
+ 00b67d90 bytes 88ca04b9
- 00b67b4c ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b67b4c ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b67b4c ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:118:8"]]
- 00b67b4c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b67dd0 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b67dd0 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b67dd0 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:398:8"]]
+ 00b67dd0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b67b4c bytes bf620439
+ 00b67dd0 bytes bf620e39
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7d998e6e260c804e4e7d353eb0f2c307"></a>

### [`00b67d3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67d3c.md) → [`00b67fc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67fc0.md) _ZN8firebase3App6CreateEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5b9f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b9f0.md) · 呼出先 7件 [`0087ac8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0087a/0087ac8c.md) [`00b674e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b674e4.md) [`00b67ad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67ad8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5bd40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd40.md)
- 新版 呼出元 1件 [`00c5bc80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bc80.md) · 呼出先 7件 [`0087aff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087a/0087aff4.md) [`00b67768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67768.md) [`00b67d5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67d5c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.21% / 新版 98.21%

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
      "definition_site": "00b6803c",
      "incomplete_value": true,
      "site": "00b68040",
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
      "definition_site": "00b67db8",
      "incomplete_value": true,
      "site": "00b67dbc",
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
    "ordinal": 2,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b68058",
      "incomplete_value": false,
      "site": "00b6805c",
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
            "const:d2a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b67dd4",
      "incomplete_value": false,
      "site": "00b67dd8",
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
            "const:dbe:8"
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
      "00b6802c",
      "READ",
      [
        "storage",
        "00c9c818",
        null,
        "pointer"
      ]
    ],
    [
      "00b6803c",
      "READ",
      [
        "storage",
        "00c912a0",
        "_ZN8firebase15kDefaultAppNameE",
        "pointer"
      ]
    ],
    [
      "00b6803c",
      "PARAM",
      [
        "storage",
        "002b5a41",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b6802c",
      "READ",
      [
        "storage",
        "00c9caa8",
        null,
        "pointer"
      ]
    ],
    [
      "00b6803c",
      "READ",
      [
        "storage",
        "00c91530",
        "_ZN8firebase15kDefaultAppNameE",
        "pointer"
      ]
    ],
    [
      "00b6803c",
      "PARAM",
      [
        "storage",
        "002b5922",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b67dbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67d3c.md#insn-00b67dbc) · [`00b67dd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67d3c.md#insn-00b67dd8) · [`00b67d64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67d3c.md#insn-00b67d64)
- 新版 [`00b68040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67fc0.md#insn-00b68040) · [`00b6805c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67fc0.md#insn-00b6805c) · [`00b67fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67fc0.md#insn-00b67fe8)

~~~diff
- 00b67dbc ["INT_ADD", "register:40f0:8", ["const:b67dbc:8", "const:4:8"]]
- 00b67dbc ["CALL", null, ["callee:00c5d200:8"]]
+ 00b68040 ["INT_ADD", "register:40f0:8", ["const:b68040:8", "const:4:8"]]
+ 00b68040 ["CALL", null, ["callee:00c5d200:8"]]
- 00b67dbc bytes 6dd40394
+ 00b68040 bytes 70d40394
- 00b67dd8 ["INT_ADD", "register:40f0:8", ["const:b67dd8:8", "const:4:8"]]
- 00b67dd8 ["CALL", null, ["callee:00c5bfd0:8"]]
+ 00b6805c ["INT_ADD", "register:40f0:8", ["const:b6805c:8", "const:4:8"]]
+ 00b6805c ["CALL", null, ["callee:00c5bfd0:8"]]
- 00b67dd8 bytes dacf0394
+ 00b6805c bytes ddcf0394
- 00b67d64 ["INT_ADD", "register:40f0:8", ["const:b67d64:8", "const:4:8"]]
- 00b67d64 ["CALL", null, ["callee:00b67768:8"]]
+ 00b67fe8 ["INT_ADD", "register:40f0:8", ["const:b67fe8:8", "const:4:8"]]
+ 00b67fe8 ["CALL", null, ["callee:00b67768:8"]]
- 00b67d64 bytes e0fdff97
+ 00b67fe8 bytes e0fdff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-72392b5a16eec2a729628c214723ebd6"></a>

### [`00b67e34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67e34.md) → [`00b680b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b68/00b680b8.md) _ZN8firebase3App6CreateERKNS_10AppOptionsEPKcP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5cf70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cf70.md) · 呼出先 28件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`0057504c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/0057504c.md) [`00589a54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589a54.md) [`0087ac8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0087a/0087ac8c.md) [`00b674e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b674e4.md)
- 新版 呼出元 1件 [`00c5d200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d200.md) · 呼出先 28件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`00589a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589a64.md) [`0087aff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087a/0087aff4.md) [`00b67768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67768.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.74% / 新版 98.74%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 14件

アドレスに依存する影響 `call_argument_candidate` 14件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b68124",
      "incomplete_value": false,
      "site": "00b68130",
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
            "const:1b4:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b67ea0",
      "incomplete_value": false,
      "site": "00b67eac",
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
            "const:248:8"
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
      "definition_site": "00b6812c",
      "incomplete_value": true,
      "site": "00b68130",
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
      "definition_site": "00b67ea8",
      "incomplete_value": true,
      "site": "00b67eac",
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
    "ordinal": 2,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b68160",
      "incomplete_value": true,
      "site": "00b6816c",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40b8:8"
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
    "old": {
      "definition_site": "00b67edc",
      "incomplete_value": true,
      "site": "00b67ee8",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40b8:8"
              ],
              [
                "leaf",
                "const:110:8"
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
      "00b6811c",
      "READ",
      [
        "storage",
        "00c9c898",
        null,
        "pointer"
      ]
    ],
    [
      "00b68124",
      "PARAM",
      [
        "storage",
        "002bd248",
        null,
        "string"
      ]
    ],
    [
      "00b6812c",
      "READ",
      [
        "storage",
        "00ca5730",
        "_ZN8firebase22kFirebaseVersionStringE",
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b6811c",
      "READ",
      [
        "storage",
        "00c9cb28",
        null,
        "pointer"
      ]
    ],
    [
      "00b68124",
      "PARAM",
      [
        "storage",
        "002bd1b4",
        null,
        "string"
      ]
    ],
    [
      "00b6812c",
      "READ",
      [
        "storage",
        "00ca59c0",
        "_ZN8firebase22kFirebaseVersionStringE",
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b67eac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67e34.md#insn-00b67eac) · [`00b67ee8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67e34.md#insn-00b67ee8) · [`00b67f28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b67/00b67e34.md#insn-00b67f28)
- 新版 [`00b68130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b68/00b680b8.md#insn-00b68130) · [`00b6816c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b68/00b680b8.md#insn-00b6816c) · [`00b681ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b68/00b680b8.md#insn-00b681ac)

~~~diff
- 00b67eac ["INT_ADD", "register:40f0:8", ["const:b67eac:8", "const:4:8"]]
- 00b67eac ["CALL", null, ["callee:00c5c460:8"]]
+ 00b68130 ["INT_ADD", "register:40f0:8", ["const:b68130:8", "const:4:8"]]
+ 00b68130 ["CALL", null, ["callee:00c5c460:8"]]
- 00b67eac bytes c9d00394
+ 00b68130 bytes ccd00394
- 00b67ee8 ["INT_ADD", "register:40f0:8", ["const:b67ee8:8", "const:4:8"]]
- 00b67ee8 ["CALL", null, ["callee:00c5bed0:8"]]
+ 00b6816c ["INT_ADD", "register:40f0:8", ["const:b6816c:8", "const:4:8"]]
+ 00b6816c ["CALL", null, ["callee:00c5bed0:8"]]
- 00b67ee8 bytes 56cf0394
+ 00b6816c bytes 59cf0394
- 00b67f28 ["INT_ADD", "register:40f0:8", ["const:b67f28:8", "const:4:8"]]
- 00b67f28 ["CALL", null, ["callee:00c5bed0:8"]]
+ 00b681ac ["INT_ADD", "register:40f0:8", ["const:b681ac:8", "const:4:8"]]
+ 00b681ac ["CALL", null, ["callee:00c5bed0:8"]]
- 00b67f28 bytes 46cf0394
+ 00b681ac bytes 49cf0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5f11d52010b42fdeb25cfb33d3c9aed2"></a>

### [`00b690d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b69/00b690d8.md) → [`00b6935c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b69/00b6935c.md) _ZN8firebase3App15RegisterLibraryEPKcS2_Pv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5c850`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c850.md) · 呼出先 5件 [`0057504c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/0057504c.md) [`00c5bc40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bc40.md) [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md) [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md) [`00c5c7c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c7c0.md)
- 新版 呼出元 1件 [`00c5cae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cae0.md) · 呼出先 5件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`00c5bed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bed0.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5ca50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ca50.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 91.18% / 新版 91.18%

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
      "definition_site": "00b69384",
      "incomplete_value": false,
      "site": "00b69388",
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
            "const:b16:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b69100",
      "incomplete_value": false,
      "site": "00b69104",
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
            "const:baa:8"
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
      "definition_site": "00b69394",
      "incomplete_value": true,
      "site": "00b693a0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:498:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b69110",
      "incomplete_value": true,
      "site": "00b6911c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:218:8"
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
      "definition_site": "00b69398",
      "incomplete_value": true,
      "site": "00b693a0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:4a8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b69114",
      "incomplete_value": true,
      "site": "00b6911c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:228:8"
              ]
            ]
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
      "00b6937c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b69108"
      ]
    ],
    [
      "00b69384",
      "PARAM",
      [
        "storage",
        "002b8baa",
        null,
        "string"
      ]
    ],
    [
      "00b69394",
      "READ",
      [
        "storage",
        "01127218",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b6937c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b6938c"
      ]
    ],
    [
      "00b69384",
      "PARAM",
      [
        "storage",
        "002b8b16",
        null,
        "string"
      ]
    ],
    [
      "00b69394",
      "READ",
      [
        "storage",
        "01127498",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b69104`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b69/00b690d8.md#insn-00b69104) · [`00b6911c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b69/00b690d8.md#insn-00b6911c) · [`00b69138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b69/00b690d8.md#insn-00b69138)
- 新版 [`00b69388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b69/00b6935c.md#insn-00b69388) · [`00b693a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b69/00b6935c.md#insn-00b693a0) · [`00b693bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b69/00b6935c.md#insn-00b693bc)

~~~diff
- 00b69104 ["INT_ADD", "register:40f0:8", ["const:b69104:8", "const:4:8"]]
- 00b69104 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b69388 ["INT_ADD", "register:40f0:8", ["const:b69388:8", "const:4:8"]]
+ 00b69388 ["CALL", null, ["callee:00c5c330:8"]]
- 00b69104 bytes e7cb0394
+ 00b69388 bytes eacb0394
- 00b6911c ["INT_ADD", "register:40f0:8", ["const:b6911c:8", "const:4:8"]]
- 00b6911c ["CALL", null, ["callee:00c5bed0:8"]]
+ 00b693a0 ["INT_ADD", "register:40f0:8", ["const:b693a0:8", "const:4:8"]]
+ 00b693a0 ["CALL", null, ["callee:00c5bed0:8"]]
- 00b6911c bytes c9ca0394
+ 00b693a0 bytes ccca0394
- 00b69138 ["INT_ADD", "register:40f0:8", ["const:b69138:8", "const:4:8"]]
- 00b69138 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b693bc ["INT_ADD", "register:40f0:8", ["const:b693bc:8", "const:4:8"]]
+ 00b693bc ["CALL", null, ["callee:00c5c330:8"]]
- 00b69138 bytes dacb0394
+ 00b693bc bytes ddcb0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-26d72620c72f10a26918bddb0ba6e7cc"></a>

### [`00b691ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b69/00b691ec.md) → [`00b69470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b69/00b69470.md) _ZN8firebase3App31SetDataCollectionDefaultEnabledEb

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`0057504c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/0057504c.md) [`00c5bd40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd40.md) [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md) [`00c5c460`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c460.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md) [`00c5c6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c6f0.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b69488",
      "incomplete_value": true,
      "site": "00b69488",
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
      "definition_site": "00b69204",
      "incomplete_value": true,
      "site": "00b69204",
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
      "definition_site": "00b694a4",
      "incomplete_value": true,
      "site": "00b694b4",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:3e0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b69220",
      "incomplete_value": true,
      "site": "00b69230",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:160:8"
              ]
            ]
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
      "00b69484",
      "READ",
      [
        "storage",
        "01127160",
        null,
        "undefined8"
      ]
    ],
    [
      "00b694a4",
      "READ",
      [
        "storage",
        "01127160",
        null,
        "undefined8"
      ]
    ],
    [
      "00b694d8",
      "PARAM",
      [
        "storage",
        "002bd268",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b69484",
      "READ",
      [
        "storage",
        "011273e0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b694a4",
      "READ",
      [
        "storage",
        "011273e0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b694d8",
      "PARAM",
      [
        "storage",
        "002bd1d4",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b69230`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b69/00b691ec.md#insn-00b69230) · [`00b69200`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b69/00b691ec.md#insn-00b69200) · [`00b69218`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b69/00b691ec.md#insn-00b69218)
- 新版 [`00b694b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b69/00b69470.md#insn-00b694b4) · [`00b69484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b69/00b69470.md#insn-00b69484) · [`00b6949c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b69/00b69470.md#insn-00b6949c)

~~~diff
- 00b69230 ["INT_ADD", "register:40f0:8", ["const:b69230:8", "const:4:8"]]
- 00b69230 ["CALL", null, ["callee:0057505c:8"]]
+ 00b694b4 ["INT_ADD", "register:40f0:8", ["const:b694b4:8", "const:4:8"]]
+ 00b694b4 ["CALL", null, ["callee:0057505c:8"]]
- 00b69230 bytes 872fe897
+ 00b694b4 bytes ea2ee897
- 00b69200 ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:160:8"]]
- 00b69200 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b69484 ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:3e0:8"]]
+ 00b69484 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b69200 bytes c8b240f9
+ 00b69484 bytes c8f241f9
- 00b69218 ["INT_ADD", "register:40f0:8", ["const:b69218:8", "const:4:8"]]
- 00b69218 ["CALL", null, ["callee:00c5c6f0:8"]]
+ 00b6949c ["INT_ADD", "register:40f0:8", ["const:b6949c:8", "const:4:8"]]
+ 00b6949c ["CALL", null, ["callee:00c5c6f0:8"]]
- 00b69218 bytes 92cc0394
+ 00b6949c bytes 95cc0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b95c4b394afacdbdc5e7176cd40ced5a"></a>

### [`00b69260`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b69/00b69260.md) → [`00b694e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b69/00b694e4.md) _ZNK8firebase3App30IsDataCollectionDefaultEnabledEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00497da8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497da8.md) [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md) [`00c5c460`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c460.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md) [`00c5c6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c6f0.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.00% / 新版 96.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b694f8",
      "incomplete_value": true,
      "site": "00b694f8",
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
      "definition_site": "00b69274",
      "incomplete_value": true,
      "site": "00b69274",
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
      "definition_site": "00b69510",
      "incomplete_value": true,
      "site": "00b6951c",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:3d8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b6928c",
      "incomplete_value": true,
      "site": "00b69298",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:158:8"
              ]
            ]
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
      "00b694f4",
      "READ",
      [
        "storage",
        "01127158",
        null,
        "undefined8"
      ]
    ],
    [
      "00b69510",
      "READ",
      [
        "storage",
        "01127158",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b694f4",
      "READ",
      [
        "storage",
        "011273d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b69510",
      "READ",
      [
        "storage",
        "011273d8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b69298`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b69/00b69260.md#insn-00b69298) · [`00b69270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b69/00b69260.md#insn-00b69270) · [`00b69284`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b69/00b69260.md#insn-00b69284)
- 新版 [`00b6951c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b69/00b694e4.md#insn-00b6951c) · [`00b694f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b69/00b694e4.md#insn-00b694f4) · [`00b69508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b69/00b694e4.md#insn-00b69508)

~~~diff
- 00b69298 ["INT_ADD", "register:40f0:8", ["const:b69298:8", "const:4:8"]]
- 00b69298 ["CALL", null, ["callee:00497db8:8"]]
+ 00b6951c ["INT_ADD", "register:40f0:8", ["const:b6951c:8", "const:4:8"]]
+ 00b6951c ["CALL", null, ["callee:00497db8:8"]]
- 00b69298 bytes c4bae497
+ 00b6951c bytes 27bae497
- 00b69270 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:158:8"]]
- 00b69270 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b694f4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:3d8:8"]]
+ 00b694f4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b69270 bytes 88ae40f9
+ 00b694f4 bytes 88ee41f9
- 00b69284 ["INT_ADD", "register:40f0:8", ["const:b69284:8", "const:4:8"]]
- 00b69284 ["CALL", null, ["callee:00c5c6f0:8"]]
+ 00b69508 ["INT_ADD", "register:40f0:8", ["const:b69508:8", "const:4:8"]]
+ 00b69508 ["CALL", null, ["callee:00c5c6f0:8"]]
- 00b69284 bytes 77cc0394
+ 00b69508 bytes 7acc0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f9d2746b0fe2264b3e9e2128f7d50ac1"></a>

### [`00b69870`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b69/00b69870.md) → [`00b69af4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b69/00b69af4.md) _ZN8firebase10AppOptions18LoadFromJsonConfigEPKcPS0_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 15件 [`0087ac8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0087a/0087ac8c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md)
- 新版 呼出元 0件  · 呼出先 15件 [`0087aff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087a/0087aff4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.02% / 新版 97.02%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 13件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b69b4c",
      "incomplete_value": true,
      "site": "00b69b5c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:a70:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b698c8",
      "incomplete_value": true,
      "site": "00b698d8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:7e0:8"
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
      "definition_site": "00b69bf4",
      "incomplete_value": true,
      "site": "00b69bf8",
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
            "const:5ff:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b69970",
      "incomplete_value": true,
      "site": "00b69974",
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
            "const:68a:8"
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
      "definition_site": "00b69c14",
      "incomplete_value": true,
      "site": "00b69c18",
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
            "const:adc:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b69990",
      "incomplete_value": true,
      "site": "00b69994",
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
            "const:b7f:8"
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
      "00b69b4c",
      "READ",
      [
        "storage",
        "00c9c7e0",
        null,
        "pointer"
      ]
    ],
    [
      "00b69bf4",
      "PARAM",
      [
        "storage",
        "002b268a",
        null,
        "string"
      ]
    ],
    [
      "00b69c14",
      "PARAM",
      [
        "storage",
        "002b9b7f",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b69b4c",
      "READ",
      [
        "storage",
        "00c9ca70",
        null,
        "pointer"
      ]
    ],
    [
      "00b69bf4",
      "PARAM",
      [
        "storage",
        "002b25ff",
        null,
        "string"
      ]
    ],
    [
      "00b69c14",
      "PARAM",
      [
        "storage",
        "002b9adc",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b698d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b69/00b69870.md#insn-00b698d8) · [`00b69974`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b69/00b69870.md#insn-00b69974) · [`00b69994`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b69/00b69870.md#insn-00b69994)
- 新版 [`00b69b5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b69/00b69af4.md#insn-00b69b5c) · [`00b69bf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b69/00b69af4.md#insn-00b69bf8) · [`00b69c18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b69/00b69af4.md#insn-00b69c18)

~~~diff
- 00b698d8 ["INT_ADD", "register:40f0:8", ["const:b698d8:8", "const:4:8"]]
- 00b698d8 ["CALL", null, ["callee:00c5d240:8"]]
+ 00b69b5c ["INT_ADD", "register:40f0:8", ["const:b69b5c:8", "const:4:8"]]
+ 00b69b5c ["CALL", null, ["callee:00c5d240:8"]]
- 00b698d8 bytes b6cd0394
+ 00b69b5c bytes b9cd0394
- 00b69974 ["INT_ADD", "register:40f0:8", ["const:b69974:8", "const:4:8"]]
- 00b69974 ["CALL", null, ["callee:00c5bfd0:8"]]
+ 00b69bf8 ["INT_ADD", "register:40f0:8", ["const:b69bf8:8", "const:4:8"]]
+ 00b69bf8 ["CALL", null, ["callee:00c5bfd0:8"]]
- 00b69974 bytes f3c80394
+ 00b69bf8 bytes f6c80394
- 00b69994 ["INT_ADD", "register:40f0:8", ["const:b69994:8", "const:4:8"]]
- 00b69994 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b69c18 ["INT_ADD", "register:40f0:8", ["const:b69c18:8", "const:4:8"]]
+ 00b69c18 ["CALL", null, ["callee:00c5c330:8"]]
- 00b69994 bytes c3c90394
+ 00b69c18 bytes c6c90394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-14dba8fc4211350da2e325d978775d2c"></a>

### [`00b6a050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6a/00b6a050.md) → [`00b6a2d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6a/00b6a2d4.md) _ZN11flatbuffers10IDLOptionsC2Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5c930`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c930.md) · 呼出先 1件 [`00c5c660`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c660.md)
- 新版 呼出元 1件 [`00c5cbc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cbc0.md) · 呼出先 1件 [`00c5c8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8f0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.65% / 新版 95.65%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b6a300",
      "incomplete_value": false,
      "site": "00b6a31c",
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
            "const:5b6:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b6a07c",
      "incomplete_value": false,
      "site": "00b6a098",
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
            "const:641:8"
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
      "definition_site": "00b6a368",
      "incomplete_value": false,
      "site": "00b6a3ac",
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
            "const:2a9:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b6a0e4",
      "incomplete_value": false,
      "site": "00b6a128",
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
            "const:33d:8"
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
      "definition_site": "00b6a414",
      "incomplete_value": false,
      "site": "00b6a41c",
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
            "const:422:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b6a190",
      "incomplete_value": false,
      "site": "00b6a198",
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
            "const:4ad:8"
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
      "00b6a300",
      "PARAM",
      [
        "storage",
        "002a8641",
        null,
        "string"
      ]
    ],
    [
      "00b6a368",
      "PARAM",
      [
        "storage",
        "002bd33d",
        null,
        "string"
      ]
    ],
    [
      "00b6a3b8",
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
      "00b6a300",
      "PARAM",
      [
        "storage",
        "002a85b6",
        null,
        "string"
      ]
    ],
    [
      "00b6a368",
      "PARAM",
      [
        "storage",
        "002bd2a9",
        null,
        "string"
      ]
    ],
    [
      "00b6a3b8",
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

- 旧版 [`00b6a098`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6a/00b6a050.md#insn-00b6a098) · [`00b6a128`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6a/00b6a050.md#insn-00b6a128) · [`00b6a198`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6a/00b6a050.md#insn-00b6a198)
- 新版 [`00b6a31c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6a/00b6a2d4.md#insn-00b6a31c) · [`00b6a3ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6a/00b6a2d4.md#insn-00b6a3ac) · [`00b6a41c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6a/00b6a2d4.md#insn-00b6a41c)

~~~diff
- 00b6a098 ["INT_ADD", "register:40f0:8", ["const:b6a098:8", "const:4:8"]]
- 00b6a098 ["CALL", null, ["callee:00c5c8f0:8"]]
+ 00b6a31c ["INT_ADD", "register:40f0:8", ["const:b6a31c:8", "const:4:8"]]
+ 00b6a31c ["CALL", null, ["callee:00c5c8f0:8"]]
- 00b6a098 bytes 72c90394
+ 00b6a31c bytes 75c90394
- 00b6a128 ["INT_ADD", "register:40f0:8", ["const:b6a128:8", "const:4:8"]]
- 00b6a128 ["CALL", null, ["callee:00c5c8f0:8"]]
+ 00b6a3ac ["INT_ADD", "register:40f0:8", ["const:b6a3ac:8", "const:4:8"]]
+ 00b6a3ac ["CALL", null, ["callee:00c5c8f0:8"]]
- 00b6a128 bytes 4ec90394
+ 00b6a3ac bytes 51c90394
- 00b6a198 ["INT_ADD", "register:40f0:8", ["const:b6a198:8", "const:4:8"]]
- 00b6a198 ["CALL", null, ["callee:00c5c8f0:8"]]
+ 00b6a41c ["INT_ADD", "register:40f0:8", ["const:b6a41c:8", "const:4:8"]]
+ 00b6a41c ["CALL", null, ["callee:00c5c8f0:8"]]
- 00b6a198 bytes 32c90394
+ 00b6a41c bytes 35c90394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e7125e08ebbf972f386bd1652fd13007"></a>

### [`00b6a1c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6a/00b6a1c0.md) → [`00b6a444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6a/00b6a444.md) _ZN11flatbuffers6ParserC2ERKNS_10IDLOptionsE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5c9a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c9a0.md) · 呼出先 8件 [`006398ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/006398ac.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md)
- 新版 呼出元 1件 [`00c5cc30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cc30.md) · 呼出先 8件 [`006398bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/006398bc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.29% / 新版 97.29%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 10件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b6abd4",
      "incomplete_value": true,
      "site": "00b6abd4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:5c6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b6a950",
      "incomplete_value": true,
      "site": "00b6a950",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:651:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 234,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b6ac90",
      "incomplete_value": true,
      "site": "00b6ac90",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:5e4:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b6aa0c",
      "incomplete_value": true,
      "site": "00b6aa0c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:66f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 250,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b6ac94",
      "incomplete_value": true,
      "site": "00b6ac94",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b6aa10",
      "incomplete_value": true,
      "site": "00b6aa10",
      "value": [
        "LOAD",
        "8",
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
    "ordinal": 251,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b6a664",
      "READ",
      [
        "storage",
        "002af4b1",
        null,
        "string"
      ]
    ],
    [
      "00b6abac",
      "READ",
      [
        "storage",
        "002a8651",
        null,
        "string"
      ]
    ],
    [
      "00b6ac70",
      "READ",
      [
        "storage",
        "002b066f",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b6a664",
      "READ",
      [
        "storage",
        "002af426",
        null,
        "string"
      ]
    ],
    [
      "00b6abac",
      "READ",
      [
        "storage",
        "002a85c6",
        null,
        "string"
      ]
    ],
    [
      "00b6ac70",
      "READ",
      [
        "storage",
        "002b05e4",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b6b334`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6a/00b6a1c0.md#insn-00b6b334) · [`00b6a2b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6a/00b6a1c0.md#insn-00b6a2b4) · [`00b6a2d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6a/00b6a1c0.md#insn-00b6a2d0)
- 新版 [`00b6b5b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6a/00b6a444.md#insn-00b6b5b8) · [`00b6a538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6a/00b6a444.md#insn-00b6a538) · [`00b6a554`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6a/00b6a444.md#insn-00b6a554)

~~~diff
- 00b6b334 ["COPY", "tmp:0:8", ["const:216:8"]]
- 00b6b334 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00b6b334 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00b6b334 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00b6b5b8 ["COPY", "tmp:0:8", ["const:18b:8"]]
+ 00b6b5b8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00b6b5b8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00b6b5b8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00b6b334 bytes 29590891
+ 00b6b5b8 bytes 292d0691
- 00b6a2b4 ["INT_ADD", "register:40f0:8", ["const:b6a2b4:8", "const:4:8"]]
- 00b6a2b4 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b6a538 ["INT_ADD", "register:40f0:8", ["const:b6a538:8", "const:4:8"]]
+ 00b6a538 ["CALL", null, ["callee:00c591c0:8"]]
- 00b6a2b4 bytes 1fbb0394
+ 00b6a538 bytes 22bb0394
- 00b6a2d0 ["INT_ADD", "register:40f0:8", ["const:b6a2d0:8", "const:4:8"]]
- 00b6a2d0 ["CALL", null, ["callee:00c593c0:8"]]
+ 00b6a554 ["INT_ADD", "register:40f0:8", ["const:b6a554:8", "const:4:8"]]
+ 00b6a554 ["CALL", null, ["callee:00c593c0:8"]]
- 00b6a2d0 bytes 98bb0394
+ 00b6a554 bytes 9bbb0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c1a35fc405bd959e6f98ec41142e7de5"></a>

### [`00b6be4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6b/00b6be4c.md) → [`00b6c0d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6c/00b6c0d0.md) _ZN8firebase10AppOptions28PopulateRequiredWithDefaultsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5c9d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c9d0.md) · 呼出先 5件 [`0087ac8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0087a/0087ac8c.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5bd40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd40.md) [`00c5c150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c150.md) [`00c5cf60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cf60.md)
- 新版 呼出元 1件 [`00c5cc60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cc60.md) · 呼出先 5件 [`0087aff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087a/0087aff4.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3e0.md) [`00c5d1f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1f0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.60% / 新版 98.60%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b6c1cc",
      "incomplete_value": false,
      "site": "00b6c1d0",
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
            "const:6d6:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b6bf48",
      "incomplete_value": false,
      "site": "00b6bf4c",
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
            "const:761:8"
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
      "definition_site": "00b6c2d8",
      "incomplete_value": false,
      "site": "00b6c2dc",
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
            "const:dad:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b6c054",
      "incomplete_value": false,
      "site": "00b6c058",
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
            "const:e38:8"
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
      "00b6c1cc",
      "PARAM",
      [
        "storage",
        "002a9761",
        null,
        "string"
      ]
    ],
    [
      "00b6c2d8",
      "PARAM",
      [
        "storage",
        "002a4e38",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b6c1cc",
      "PARAM",
      [
        "storage",
        "002a96d6",
        null,
        "string"
      ]
    ],
    [
      "00b6c2d8",
      "PARAM",
      [
        "storage",
        "002a4dad",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b6bf4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6b/00b6be4c.md#insn-00b6bf4c) · [`00b6c058`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6b/00b6be4c.md#insn-00b6c058) · [`00b6bf28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6b/00b6be4c.md#insn-00b6bf28)
- 新版 [`00b6c1d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6c/00b6c0d0.md#insn-00b6c1d0) · [`00b6c2dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6c/00b6c0d0.md#insn-00b6c2dc) · [`00b6c1ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6c/00b6c0d0.md#insn-00b6c1ac)

~~~diff
- 00b6bf4c ["INT_ADD", "register:40f0:8", ["const:b6bf4c:8", "const:4:8"]]
- 00b6bf4c ["CALL", null, ["callee:00c5bfd0:8"]]
+ 00b6c1d0 ["INT_ADD", "register:40f0:8", ["const:b6c1d0:8", "const:4:8"]]
+ 00b6c1d0 ["CALL", null, ["callee:00c5bfd0:8"]]
- 00b6bf4c bytes 7dbf0394
+ 00b6c1d0 bytes 80bf0394
- 00b6c058 ["INT_ADD", "register:40f0:8", ["const:b6c058:8", "const:4:8"]]
- 00b6c058 ["CALL", null, ["callee:00c5bfd0:8"]]
+ 00b6c2dc ["INT_ADD", "register:40f0:8", ["const:b6c2dc:8", "const:4:8"]]
+ 00b6c2dc ["CALL", null, ["callee:00c5bfd0:8"]]
- 00b6c058 bytes 3abf0394
+ 00b6c2dc bytes 3dbf0394
- 00b6bf28 ["INT_ADD", "register:40f0:8", ["const:b6bf28:8", "const:4:8"]]
- 00b6bf28 ["CALL", null, ["callee:00c5d1f0:8"]]
+ 00b6c1ac ["INT_ADD", "register:40f0:8", ["const:b6c1ac:8", "const:4:8"]]
+ 00b6c1ac ["CALL", null, ["callee:00c5d1f0:8"]]
- 00b6bf28 bytes 0ec40394
+ 00b6c1ac bytes 11c40394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3324c6a5d74841e0b80dc81ff2053f86"></a>

### [`00b6ef70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6ef70.md) → [`00b6f1f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f1f4.md) _ZN20google_play_services10InitializeEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5cda0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cda0.md) · 呼出先 17件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5bb30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bb30.md)
- 新版 呼出元 1件 [`00c5d030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d030.md) · 呼出先 17件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5bdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdc0.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 84.94% / 新版 84.94%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 5件, `call_argument_candidate` 13件, `store_condition` 5件, `store_destination` 11件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b6f234",
      "incomplete_value": false,
      "site": "00b6f234",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1127000:8"
          ],
          [
            "leaf",
            "const:4d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b6efb0",
      "incomplete_value": false,
      "site": "00b6efb0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1127000:8"
          ],
          [
            "leaf",
            "const:250:8"
          ]
        ]
      ]
    },
    "ordinal": 12,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b6f284",
      "incomplete_value": true,
      "site": "00b6f284",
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
            "const:4d8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b6f000",
      "incomplete_value": true,
      "site": "00b6f000",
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
            "const:258:8"
          ]
        ]
      ]
    },
    "ordinal": 15,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b6f3cc",
      "incomplete_value": true,
      "site": "00b6f3cc",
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
            "const:4f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b6f148",
      "incomplete_value": true,
      "site": "00b6f148",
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
            "const:270:8"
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
      "00b6f228",
      "READ",
      [
        "storage",
        "01127250",
        null,
        "undefined4"
      ]
    ],
    [
      "00b6f22c",
      "READ",
      [
        "storage",
        "01127258",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6f234",
      "WRITE",
      [
        "storage",
        "01127250",
        null,
        "undefined4"
      ]
    ]
  ],
  "added": [
    [
      "00b6f228",
      "READ",
      [
        "storage",
        "011274d0",
        null,
        "undefined4"
      ]
    ],
    [
      "00b6f22c",
      "READ",
      [
        "storage",
        "011274d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6f234",
      "WRITE",
      [
        "storage",
        "011274d0",
        null,
        "undefined4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b6efb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6ef70.md#insn-00b6efb0) · [`00b6f000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6ef70.md#insn-00b6f000) · [`00b6f004`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6e/00b6ef70.md#insn-00b6f004)
- 新版 [`00b6f234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f1f4.md#insn-00b6f234) · [`00b6f284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f1f4.md#insn-00b6f284) · [`00b6f288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f1f4.md#insn-00b6f288)

~~~diff
- 00b6efb0 ["INT_ADD", "tmp:0:8", ["register:40c0:8", "const:250:8"]]
- 00b6efb0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:4"]]
+ 00b6f234 ["INT_ADD", "tmp:0:8", ["register:40c0:8", "const:4d0:8"]]
+ 00b6f234 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:4"]]
- 00b6efb0 bytes 085302b9
+ 00b6f234 bytes 08d304b9
- 00b6f000 ["INT_ADD", "tmp:0:8", ["register:40c8:8", "const:258:8"]]
- 00b6f000 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40a8:8"]]
+ 00b6f284 ["INT_ADD", "tmp:0:8", ["register:40c8:8", "const:4d8:8"]]
+ 00b6f284 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40a8:8"]]
- 00b6f000 bytes 352f01f9
+ 00b6f284 bytes 356f02f9
- 00b6f004 ["INT_ADD", "register:40f0:8", ["const:b6f004:8", "const:4:8"]]
- 00b6f004 ["CALL", null, ["callee:00c5c1d0:8"]]
+ 00b6f288 ["INT_ADD", "register:40f0:8", ["const:b6f288:8", "const:4:8"]]
+ 00b6f288 ["CALL", null, ["callee:00c5c1d0:8"]]
- 00b6f004 bytes cfb30394
+ 00b6f288 bytes d2b30394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e31d03b088c8ab157d9a9e971b91c05c"></a>

### [`00b6f37c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6f/00b6f37c.md) → [`00b6f600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f600.md) _ZN20google_play_services9TerminateEP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5cdc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cdc0.md) · 呼出先 7件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5bb30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bb30.md) [`00c5bcf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bcf0.md) [`00c5be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5be80.md) [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md)
- 新版 呼出元 1件 [`00c5d050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d050.md) · 呼出先 7件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdc0.md) [`00c5bf80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf80.md) [`00c5c110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c110.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 82.19% / 新版 82.19%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 2件, `call_argument_candidate` 4件, `store_destination` 5件

アドレスに依存する影響 `branch_value` 2件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b6f620",
      "incomplete_value": true,
      "site": "00b6f620",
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
            "const:4d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b6f39c",
      "incomplete_value": true,
      "site": "00b6f39c",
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
            "const:250:8"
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
      "definition_site": "00b6f684",
      "incomplete_value": true,
      "site": "00b6f684",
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
            "const:4f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b6f400",
      "incomplete_value": true,
      "site": "00b6f400",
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
            "const:270:8"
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
      "definition_site": "00b6f6ac",
      "incomplete_value": true,
      "site": "00b6f6ac",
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
            "const:510:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b6f428",
      "incomplete_value": true,
      "site": "00b6f428",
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
            "const:290:8"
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
      "00b6f614",
      "READ",
      [
        "storage",
        "01127250",
        null,
        "undefined4"
      ]
    ],
    [
      "00b6f620",
      "WRITE",
      [
        "storage",
        "01127250",
        null,
        "undefined4"
      ]
    ],
    [
      "00b6f62c",
      "READ",
      [
        "storage",
        "01127258",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b6f614",
      "READ",
      [
        "storage",
        "011274d0",
        null,
        "undefined4"
      ]
    ],
    [
      "00b6f620",
      "WRITE",
      [
        "storage",
        "011274d0",
        null,
        "undefined4"
      ]
    ],
    [
      "00b6f62c",
      "READ",
      [
        "storage",
        "011274d8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b6f39c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6f/00b6f37c.md#insn-00b6f39c) · [`00b6f3cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6f/00b6f37c.md#insn-00b6f3cc) · [`00b6f3fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6f/00b6f37c.md#insn-00b6f3fc)
- 新版 [`00b6f620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f600.md#insn-00b6f620) · [`00b6f650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f600.md#insn-00b6f650) · [`00b6f680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f600.md#insn-00b6f680)

~~~diff
- 00b6f39c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:250:8"]]
- 00b6f39c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:4"]]
+ 00b6f620 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:4d0:8"]]
+ 00b6f620 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:4"]]
- 00b6f39c bytes 095102b9
+ 00b6f620 bytes 09d104b9
- 00b6f3cc ["INT_ADD", "register:40f0:8", ["const:b6f3cc:8", "const:4:8"]]
- 00b6f3cc ["CALL", null, ["callee:00c5c570:8"]]
+ 00b6f650 ["INT_ADD", "register:40f0:8", ["const:b6f650:8", "const:4:8"]]
+ 00b6f650 ["CALL", null, ["callee:00c5c570:8"]]
- 00b6f3cc bytes c5b30394
+ 00b6f650 bytes c8b30394
- 00b6f3fc ["COPY", "register:0:8", ["register:4040:8"]]
- 00b6f3fc ["INT_ADD", "register:40f0:8", ["const:b6f3fc:8", "const:4:8"]]
- 00b6f3fc ["CALLIND", null, ["register:0:8"]]
+ 00b6f680 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b6f680 ["INT_ADD", "register:40f0:8", ["const:b6f680:8", "const:4:8"]]
+ 00b6f680 ["CALLIND", null, ["register:0:8"]]
- 00b6f3fc bytes 00013fd6
+ 00b6f680 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-39ffeeba8830b38315159c0c1dcc4d1e"></a>

### [`00b6f4a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6f/00b6f4a0.md) → [`00b6f724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f724.md) _ZN20google_play_services17CheckAvailabilityEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5cfc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cfc0.md) · 呼出先 4件 [`00576618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/00576618.md) [`00c5bc40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bc40.md) [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md) [`00c5cda0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cda0.md)
- 新版 呼出元 1件 [`00c5d250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d250.md) · 呼出先 4件 [`00576628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576628.md) [`00c5bed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bed0.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md) [`00c5d030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d030.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination

命令の説明率　旧版 89.16% / 新版 89.16%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_destination` 2件

アドレスに依存する影響 `branch_value` 1件, `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b6f858",
      "incomplete_value": true,
      "site": "00b6f858",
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
            "const:141:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b6f5d4",
      "incomplete_value": true,
      "site": "00b6f5d4",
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
            "const:141:8"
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
      "definition_site": "00b6f85c",
      "incomplete_value": true,
      "site": "00b6f85c",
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
            "const:144:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b6f5d8",
      "incomplete_value": true,
      "site": "00b6f5d8",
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
            "const:144:8"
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
      "definition_site": "00b6f744",
      "incomplete_value": true,
      "site": "00b6f744",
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
      "definition_site": "00b6f4c0",
      "incomplete_value": true,
      "site": "00b6f4c0",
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
      "00b6f738",
      "READ",
      [
        "storage",
        "01127258",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6f74c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b6f4f0"
      ]
    ],
    [
      "00b6f768",
      "READ",
      [
        "storage",
        "01127258",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b6f738",
      "READ",
      [
        "storage",
        "011274d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6f74c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b6f774"
      ]
    ],
    [
      "00b6f768",
      "READ",
      [
        "storage",
        "011274d8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b6f504`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6f/00b6f4a0.md#insn-00b6f504) · [`00b6f538`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6f/00b6f4a0.md#insn-00b6f538) · [`00b6f4b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6f/00b6f4a0.md#insn-00b6f4b4)
- 新版 [`00b6f788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f724.md#insn-00b6f788) · [`00b6f7bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f724.md#insn-00b6f7bc) · [`00b6f738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f724.md#insn-00b6f738)

~~~diff
- 00b6f504 ["INT_ADD", "register:40f0:8", ["const:b6f504:8", "const:4:8"]]
- 00b6f504 ["CALL", null, ["callee:00c5bed0:8"]]
+ 00b6f788 ["INT_ADD", "register:40f0:8", ["const:b6f788:8", "const:4:8"]]
+ 00b6f788 ["CALL", null, ["callee:00c5bed0:8"]]
- 00b6f504 bytes cfb10394
+ 00b6f788 bytes d2b10394
- 00b6f538 ["INT_ADD", "register:40f0:8", ["const:b6f538:8", "const:4:8"]]
- 00b6f538 ["CALL", null, ["callee:00576628:8"]]
+ 00b6f7bc ["INT_ADD", "register:40f0:8", ["const:b6f7bc:8", "const:4:8"]]
+ 00b6f7bc ["CALL", null, ["callee:00576628:8"]]
- 00b6f538 bytes 381ce897
+ 00b6f7bc bytes 9b1be897
- 00b6f4b4 ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:258:8"]]
- 00b6f4b4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b6f738 ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:4d8:8"]]
+ 00b6f738 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b6f4b4 bytes c82e41f9
+ 00b6f738 bytes c86e42f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0b6b9d012576f99bf9e166eea14bde1a"></a>

### [`00b6f5ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6f/00b6f5ec.md) → [`00b6f870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f870.md) _ZN20google_play_services17CallMakeAvailableEPv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00b6f760`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6f/00b6f760.md) · 呼出先 8件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5bb30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bb30.md) [`00c5be40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5be40.md) [`00c5bea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bea0.md)
- 新版 呼出元 1件 [`00b6f9e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f9e4.md) · 呼出先 8件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdc0.md) [`00c5c0d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c0d0.md) [`00c5c130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c130.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 94.44% / 新版 94.44%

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
      "definition_site": "00b6f8a8",
      "incomplete_value": true,
      "site": "00b6f8b8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:4f8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b6f624",
      "incomplete_value": true,
      "site": "00b6f634",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:278:8"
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
      "definition_site": "00b6f8ac",
      "incomplete_value": true,
      "site": "00b6f8b8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:508:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b6f628",
      "incomplete_value": true,
      "site": "00b6f634",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:288:8"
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
      "definition_site": "00b6f8ec",
      "incomplete_value": true,
      "site": "00b6f8f0",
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
      "definition_site": "00b6f668",
      "incomplete_value": true,
      "site": "00b6f66c",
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
      "00b6f8a8",
      "READ",
      [
        "storage",
        "01127278",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6f8ac",
      "READ",
      [
        "storage",
        "01127288",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6f8e4",
      "READ",
      [
        "storage",
        "01127258",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b6f8a8",
      "READ",
      [
        "storage",
        "011274f8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6f8ac",
      "READ",
      [
        "storage",
        "01127508",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6f8e4",
      "READ",
      [
        "storage",
        "011274d8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b6f634`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6f/00b6f5ec.md#insn-00b6f634) · [`00b6f66c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6f/00b6f5ec.md#insn-00b6f66c) · [`00b6f688`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6f/00b6f5ec.md#insn-00b6f688)
- 新版 [`00b6f8b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f870.md#insn-00b6f8b8) · [`00b6f8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f870.md#insn-00b6f8f0) · [`00b6f90c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f870.md#insn-00b6f90c)

~~~diff
- 00b6f634 ["INT_ADD", "register:40f0:8", ["const:b6f634:8", "const:4:8"]]
- 00b6f634 ["CALL", null, ["callee:00c5d270:8"]]
+ 00b6f8b8 ["INT_ADD", "register:40f0:8", ["const:b6f8b8:8", "const:4:8"]]
+ 00b6f8b8 ["CALL", null, ["callee:00c5d270:8"]]
- 00b6f634 bytes 6bb60394
+ 00b6f8b8 bytes 6eb60394
- 00b6f66c ["INT_ADD", "register:40f0:8", ["const:b6f66c:8", "const:4:8"]]
- 00b6f66c ["CALL", null, ["callee:00c5c130:8"]]
+ 00b6f8f0 ["INT_ADD", "register:40f0:8", ["const:b6f8f0:8", "const:4:8"]]
+ 00b6f8f0 ["CALL", null, ["callee:00c5c130:8"]]
- 00b6f66c bytes 0db20394
+ 00b6f8f0 bytes 10b20394
- 00b6f688 ["INT_ADD", "register:40f0:8", ["const:b6f688:8", "const:4:8"]]
- 00b6f688 ["CALL", null, ["callee:00c5c0d0:8"]]
+ 00b6f90c ["INT_ADD", "register:40f0:8", ["const:b6f90c:8", "const:4:8"]]
+ 00b6f90c ["CALL", null, ["callee:00c5c0d0:8"]]
- 00b6f688 bytes eeb10394
+ 00b6f90c bytes f1b10394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-83cfce42d2b8d171ff3461d121bd5a64"></a>

### [`00b6f760`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6f/00b6f760.md) → [`00b6f9e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f9e4.md) _ZN20google_play_services13MakeAvailableEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5cdb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cdb0.md) · 呼出先 14件 [`00b6f5ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6f/00b6f5ec.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5bb30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bb30.md) [`00c5bc40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bc40.md)
- 新版 呼出元 1件 [`00c5d040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d040.md) · 呼出先 14件 [`00b6f870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f870.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdc0.md) [`00c5bed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bed0.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 91.97% / 新版 91.97%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 2件, `call_argument_candidate` 3件

アドレスに依存する影響 `branch_value` 1件, `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b6fa20",
      "incomplete_value": true,
      "site": "00b6fa20",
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
      "definition_site": "00b6f79c",
      "incomplete_value": true,
      "site": "00b6f79c",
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
      "definition_site": "00b6fa3c",
      "incomplete_value": true,
      "site": "00b6fa3c",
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
      "definition_site": "00b6f7b8",
      "incomplete_value": true,
      "site": "00b6f7b8",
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
    "ordinal": 1,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b6fad0",
      "incomplete_value": true,
      "site": "00b6fad0",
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
      "definition_site": "00b6f84c",
      "incomplete_value": true,
      "site": "00b6f84c",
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
    "ordinal": 6,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b6fa18",
      "READ",
      [
        "storage",
        "01127258",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6fa38",
      "READ",
      [
        "storage",
        "01127258",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6fa6c",
      "READ",
      [
        "storage",
        "01127258",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b6fa18",
      "READ",
      [
        "storage",
        "011274d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6fa38",
      "READ",
      [
        "storage",
        "011274d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b6fa6c",
      "READ",
      [
        "storage",
        "011274d8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b6f7fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6f/00b6f760.md#insn-00b6f7fc) · [`00b6f820`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6f/00b6f760.md#insn-00b6f820) · [`00b6f85c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6f/00b6f760.md#insn-00b6f85c)
- 新版 [`00b6fa80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f9e4.md#insn-00b6fa80) · [`00b6faa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f9e4.md#insn-00b6faa4) · [`00b6fae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f9e4.md#insn-00b6fae0)

~~~diff
- 00b6f7fc ["INT_ADD", "register:40f0:8", ["const:b6f7fc:8", "const:4:8"]]
- 00b6f7fc ["CALL", null, ["callee:00c5c170:8"]]
+ 00b6fa80 ["INT_ADD", "register:40f0:8", ["const:b6fa80:8", "const:4:8"]]
+ 00b6fa80 ["CALL", null, ["callee:00c5c170:8"]]
- 00b6f7fc bytes b9b10394
+ 00b6fa80 bytes bcb10394
- 00b6f820 ["INT_ADD", "register:40f0:8", ["const:b6f820:8", "const:4:8"]]
- 00b6f820 ["CALL", null, ["callee:00c5cfa0:8"]]
+ 00b6faa4 ["INT_ADD", "register:40f0:8", ["const:b6faa4:8", "const:4:8"]]
+ 00b6faa4 ["CALL", null, ["callee:00c5cfa0:8"]]
- 00b6f820 bytes 3cb50394
+ 00b6faa4 bytes 3fb50394
- 00b6f85c ["INT_ADD", "register:40f0:8", ["const:b6f85c:8", "const:4:8"]]
- 00b6f85c ["CALL", null, ["callee:00c5bed0:8"]]
+ 00b6fae0 ["INT_ADD", "register:40f0:8", ["const:b6fae0:8", "const:4:8"]]
+ 00b6fae0 ["CALL", null, ["callee:00c5bed0:8"]]
- 00b6f85c bytes f9b00394
+ 00b6fae0 bytes fcb00394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d3a57fa705a6f60dc090f4c088569539"></a>

### [`00b6faf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6f/00b6faf0.md) → [`00b6fd74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6fd74.md) _ZN11flatbuffers19FLATBUFFERS_VERSIONEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 66.67% / 新版 66.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00b6fd78",
      "incomplete_value": false,
      "site": "00b6fd7c",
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
            "const:e5b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b6faf4",
      "incomplete_value": false,
      "site": "00b6faf8",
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
            "const:efe:8"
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
      "00b6fd78",
      "DATA",
      [
        "storage",
        "002bbefe",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b6fd78",
      "DATA",
      [
        "storage",
        "002bbe5b",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b6faf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6f/00b6faf0.md#insn-00b6faf4)
- 新版 [`00b6fd78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6fd74.md#insn-00b6fd78)

~~~diff
- 00b6faf4 ["COPY", "tmp:0:8", ["const:efe:8"]]
- 00b6faf4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b6faf4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b6faf4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b6fd78 ["COPY", "tmp:0:8", ["const:e5b:8"]]
+ 00b6fd78 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b6fd78 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b6fd78 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b6faf4 bytes 00f83b91
+ 00b6fd78 bytes 006c3991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a8efdc5ffac5f2c9308f9a2ad326fa93"></a>

### [`00b6fafc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6f/00b6fafc.md) → [`00b6fd80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6fd80.md) _ZN11flatbuffers6Parser7MessageERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5d810`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d810.md) · 呼出先 7件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md) [`00c59150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59150.md) [`00c5d080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d080.md)
- 新版 呼出元 1件 [`00c5daa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5daa0.md) · 呼出先 7件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md) [`00c5d310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d310.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.55% / 新版 97.55%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b6fdd0",
      "incomplete_value": false,
      "site": "00b6fddc",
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
      "definition_site": "00b6fb4c",
      "incomplete_value": false,
      "site": "00b6fb58",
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
    "ordinal": 0,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b6fe78",
      "incomplete_value": false,
      "site": "00b6fe84",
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
            "const:9b7:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b6fbf4",
      "incomplete_value": false,
      "site": "00b6fc00",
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
            "const:a42:8"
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
      "definition_site": "00b6fe98",
      "incomplete_value": false,
      "site": "00b6fea4",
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
            "const:764:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b6fc14",
      "incomplete_value": false,
      "site": "00b6fc20",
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
            "const:7f8:8"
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
      "00b6fdd0",
      "PARAM",
      [
        "storage",
        "002b4cef",
        null,
        null
      ]
    ],
    [
      "00b6fe78",
      "PARAM",
      [
        "storage",
        "002b0a42",
        null,
        null
      ]
    ],
    [
      "00b6fe98",
      "PARAM",
      [
        "storage",
        "002bd7f8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b6fdd0",
      "PARAM",
      [
        "storage",
        "002b4bd0",
        null,
        null
      ]
    ],
    [
      "00b6fe78",
      "PARAM",
      [
        "storage",
        "002b09b7",
        null,
        null
      ]
    ],
    [
      "00b6fe98",
      "PARAM",
      [
        "storage",
        "002bd764",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b6fb58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6f/00b6fafc.md#insn-00b6fb58) · [`00b6fc00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6f/00b6fafc.md#insn-00b6fc00) · [`00b6fc20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6f/00b6fafc.md#insn-00b6fc20)
- 新版 [`00b6fddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6fd80.md#insn-00b6fddc) · [`00b6fe84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6fd80.md#insn-00b6fe84) · [`00b6fea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6fd80.md#insn-00b6fea4)

~~~diff
- 00b6fb58 ["INT_ADD", "register:40f0:8", ["const:b6fb58:8", "const:4:8"]]
- 00b6fb58 ["CALL", null, ["callee:00c592b0:8"]]
+ 00b6fddc ["INT_ADD", "register:40f0:8", ["const:b6fddc:8", "const:4:8"]]
+ 00b6fddc ["CALL", null, ["callee:00c592b0:8"]]
- 00b6fb58 bytes 32a50394
+ 00b6fddc bytes 35a50394
- 00b6fc00 ["INT_ADD", "register:40f0:8", ["const:b6fc00:8", "const:4:8"]]
- 00b6fc00 ["CALL", null, ["callee:00c592b0:8"]]
+ 00b6fe84 ["INT_ADD", "register:40f0:8", ["const:b6fe84:8", "const:4:8"]]
+ 00b6fe84 ["CALL", null, ["callee:00c592b0:8"]]
- 00b6fc00 bytes 08a50394
+ 00b6fe84 bytes 0ba50394
- 00b6fc20 ["INT_ADD", "register:40f0:8", ["const:b6fc20:8", "const:4:8"]]
- 00b6fc20 ["CALL", null, ["callee:00c592b0:8"]]
+ 00b6fea4 ["INT_ADD", "register:40f0:8", ["const:b6fea4:8", "const:4:8"]]
+ 00b6fea4 ["CALL", null, ["callee:00c592b0:8"]]
- 00b6fc20 bytes 00a50394
+ 00b6fea4 bytes 03a50394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-80061fff932fecaf3d29d4b3a9c9c1f7"></a>

### [`00b6fd88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6f/00b6fd88.md) → [`00b7000c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b70/00b7000c.md) _ZN11flatbuffers11NumToStringIiEENSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEET_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5d080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d080.md) · 呼出先 8件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59250.md) [`00c59280`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59280.md) [`00c59330`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`00c5d310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d310.md) · 呼出先 8件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c594e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c594e0.md) [`00c59510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59510.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.21% / 新版 91.21%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b70068",
      "incomplete_value": true,
      "site": "00b7007c",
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
      "definition_site": "00b6fde4",
      "incomplete_value": true,
      "site": "00b6fdf8",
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
    "ordinal": 15,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b70060",
      "incomplete_value": true,
      "site": "00b70080",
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
      "definition_site": "00b6fddc",
      "incomplete_value": true,
      "site": "00b6fdfc",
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
    "ordinal": 16,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b700f0",
      "incomplete_value": true,
      "site": "00b700fc",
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
      "definition_site": "00b6fe6c",
      "incomplete_value": true,
      "site": "00b6fe78",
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
      "00b70040",
      "READ",
      [
        "storage",
        "00c9bcb8",
        null,
        "pointer"
      ]
    ],
    [
      "00b70044",
      "READ",
      [
        "storage",
        "00c9c8e0",
        null,
        "pointer"
      ]
    ],
    [
      "00b7007c",
      "DATA",
      [
        "storage",
        "00c91c70",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b70040",
      "READ",
      [
        "storage",
        "00c9bf48",
        null,
        "pointer"
      ]
    ],
    [
      "00b70044",
      "READ",
      [
        "storage",
        "00c9cb70",
        null,
        "pointer"
      ]
    ],
    [
      "00b7007c",
      "DATA",
      [
        "storage",
        "00c91f00",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b6fdbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6f/00b6fd88.md#insn-00b6fdbc) · [`00b6fdc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6f/00b6fd88.md#insn-00b6fdc0) · [`00b6fe04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6f/00b6fd88.md#insn-00b6fe04)
- 新版 [`00b70040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b70/00b7000c.md#insn-00b70040) · [`00b70044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b70/00b7000c.md#insn-00b70044) · [`00b70088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b70/00b7000c.md#insn-00b70088)

~~~diff
- 00b6fdbc ["INT_ADD", "tmp:0:8", ["register:40d0:8", "const:cb8:8"]]
- 00b6fdbc ["LOAD", "register:40d0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b70040 ["INT_ADD", "tmp:0:8", ["register:40d0:8", "const:f48:8"]]
+ 00b70040 ["LOAD", "register:40d0:8", ["const:1b1:8", "tmp:0:8"]]
- 00b6fdbc bytes 5a5f46f9
+ 00b70040 bytes 5aa747f9
- 00b6fdc0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:8e0:8"]]
- 00b6fdc0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b70044 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:b70:8"]]
+ 00b70044 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b6fdc0 bytes 087144f9
+ 00b70044 bytes 08b945f9
- 00b6fe04 ["INT_ADD", "register:40f0:8", ["const:b6fe04:8", "const:4:8"]]
- 00b6fe04 ["CALL", null, ["callee:00c59510:8"]]
+ 00b70088 ["INT_ADD", "register:40f0:8", ["const:b70088:8", "const:4:8"]]
+ 00b70088 ["CALL", null, ["callee:00c59510:8"]]
- 00b6fe04 bytes 1fa50394
+ 00b70088 bytes 22a50394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5aa338fd00e0f6d14cf09487cab3d214"></a>

### [`00b6fef4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6f/00b6fef4.md) → [`00b70178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b70/00b70178.md) _ZN11flatbuffers11NumToStringIlEENSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEET_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5d0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d0a0.md) · 呼出先 8件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59250.md) [`00c59280`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59280.md) [`00c592c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c592c0.md)
- 新版 呼出元 1件 [`00c5d330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d330.md) · 呼出先 8件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c594e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c594e0.md) [`00c59510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59510.md) [`00c59550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59550.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.11% / 新版 91.11%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b701d0",
      "incomplete_value": true,
      "site": "00b701e4",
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
      "definition_site": "00b6ff4c",
      "incomplete_value": true,
      "site": "00b6ff60",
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
    "ordinal": 15,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b701c8",
      "incomplete_value": true,
      "site": "00b701e8",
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
      "definition_site": "00b6ff44",
      "incomplete_value": true,
      "site": "00b6ff64",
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
    "ordinal": 16,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b70258",
      "incomplete_value": true,
      "site": "00b70264",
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
      "definition_site": "00b6ffd4",
      "incomplete_value": true,
      "site": "00b6ffe0",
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
      "00b701a8",
      "READ",
      [
        "storage",
        "00c9bcb8",
        null,
        "pointer"
      ]
    ],
    [
      "00b701ac",
      "READ",
      [
        "storage",
        "00c9c8e0",
        null,
        "pointer"
      ]
    ],
    [
      "00b701e4",
      "DATA",
      [
        "storage",
        "00c91c70",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b701a8",
      "READ",
      [
        "storage",
        "00c9bf48",
        null,
        "pointer"
      ]
    ],
    [
      "00b701ac",
      "READ",
      [
        "storage",
        "00c9cb70",
        null,
        "pointer"
      ]
    ],
    [
      "00b701e4",
      "DATA",
      [
        "storage",
        "00c91f00",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b6ff24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6f/00b6fef4.md#insn-00b6ff24) · [`00b6ff28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6f/00b6fef4.md#insn-00b6ff28) · [`00b6ff6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b6f/00b6fef4.md#insn-00b6ff6c)
- 新版 [`00b701a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b70/00b70178.md#insn-00b701a8) · [`00b701ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b70/00b70178.md#insn-00b701ac) · [`00b701f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b70/00b70178.md#insn-00b701f0)

~~~diff
- 00b6ff24 ["INT_ADD", "tmp:0:8", ["register:40d0:8", "const:cb8:8"]]
- 00b6ff24 ["LOAD", "register:40d0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b701a8 ["INT_ADD", "tmp:0:8", ["register:40d0:8", "const:f48:8"]]
+ 00b701a8 ["LOAD", "register:40d0:8", ["const:1b1:8", "tmp:0:8"]]
- 00b6ff24 bytes 5a5f46f9
+ 00b701a8 bytes 5aa747f9
- 00b6ff28 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:8e0:8"]]
- 00b6ff28 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b701ac ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:b70:8"]]
+ 00b701ac ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b6ff28 bytes 087144f9
+ 00b701ac bytes 08b945f9
- 00b6ff6c ["INT_ADD", "register:40f0:8", ["const:b6ff6c:8", "const:4:8"]]
- 00b6ff6c ["CALL", null, ["callee:00c59510:8"]]
+ 00b701f0 ["INT_ADD", "register:40f0:8", ["const:b701f0:8", "const:4:8"]]
+ 00b701f0 ["CALL", null, ["callee:00c59510:8"]]
- 00b6ff6c bytes c5a40394
+ 00b701f0 bytes c8a40394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4a26dc69972794d445b719569be7f0c4"></a>

### [`00b70240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b70/00b70240.md) → [`00b704c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b70/00b704c4.md) _ZN11flatbuffers6Parser12RecurseErrorEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5d5c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d5c0.md) · 呼出先 7件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md) [`00c59150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59150.md) [`00c5a070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a070.md)
- 新版 呼出元 1件 [`00c5d850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d850.md) · 呼出先 7件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md) [`00c5a300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a300.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.70% / 新版 98.70%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b7051c",
      "incomplete_value": false,
      "site": "00b70538",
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
            "const:5db:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b70298",
      "incomplete_value": false,
      "site": "00b702b4",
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
            "const:666:8"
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
      "00b7051c",
      "PARAM",
      [
        "storage",
        "002a8666",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b7051c",
      "PARAM",
      [
        "storage",
        "002a85db",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b702b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b70/00b70240.md#insn-00b702b4) · [`00b70270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b70/00b70240.md#insn-00b70270) · [`00b70288`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b70/00b70240.md#insn-00b70288)
- 新版 [`00b70538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b70/00b704c4.md#insn-00b70538) · [`00b704f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b70/00b704c4.md#insn-00b704f4) · [`00b7050c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b70/00b704c4.md#insn-00b7050c)

~~~diff
- 00b702b4 ["INT_ADD", "register:40f0:8", ["const:b702b4:8", "const:4:8"]]
- 00b702b4 ["CALL", null, ["callee:00c592b0:8"]]
+ 00b70538 ["INT_ADD", "register:40f0:8", ["const:b70538:8", "const:4:8"]]
+ 00b70538 ["CALL", null, ["callee:00c592b0:8"]]
- 00b702b4 bytes 5ba30394
+ 00b70538 bytes 5ea30394
- 00b70270 ["INT_ADD", "register:40f0:8", ["const:b70270:8", "const:4:8"]]
- 00b70270 ["CALL", null, ["callee:00c5d310:8"]]
+ 00b704f4 ["INT_ADD", "register:40f0:8", ["const:b704f4:8", "const:4:8"]]
+ 00b704f4 ["CALL", null, ["callee:00c5d310:8"]]
- 00b70270 bytes 84b30394
+ 00b704f4 bytes 87b30394
- 00b70288 ["INT_ADD", "register:40f0:8", ["const:b70288:8", "const:4:8"]]
- 00b70288 ["CALL", null, ["callee:00c5a300:8"]]
+ 00b7050c ["INT_ADD", "register:40f0:8", ["const:b7050c:8", "const:4:8"]]
+ 00b7050c ["CALL", null, ["callee:00c5a300:8"]]
- 00b70288 bytes 7aa70394
+ 00b7050c bytes 7da70394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c35d70a9e87ea07cb308b61787a12e49"></a>

### [`00b7074c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b70/00b7074c.md) → [`00b709d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b70/00b709d0.md) _ZN11flatbuffers6Parser11ParseHexNumEiPm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5d560`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d560.md) · 呼出先 11件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md) [`00c59150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59150.md)
- 新版 呼出元 1件 [`00c5d7f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d7f0.md) · 呼出先 11件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.46% / 新版 99.46%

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
      "definition_site": "00b70a7c",
      "incomplete_value": false,
      "site": "00b70a98",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a2000:8"
          ],
          [
            "leaf",
            "const:af3:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b707f8",
      "incomplete_value": false,
      "site": "00b70814",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a2000:8"
          ],
          [
            "leaf",
            "const:b7e:8"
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
      "definition_site": "00b70bc8",
      "incomplete_value": true,
      "site": "00b70bd4",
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
      "definition_site": "00b70944",
      "incomplete_value": true,
      "site": "00b70950",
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
    "ordinal": 8,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b70a7c",
      "PARAM",
      [
        "storage",
        "002a2b7e",
        null,
        "string"
      ]
    ],
    [
      "00b70bb8",
      "READ",
      [
        "storage",
        "00c9c8d0",
        null,
        "pointer"
      ]
    ],
    [
      "00b70bc8",
      "READ",
      [
        "storage",
        "011272a0",
        "_ZN11flatbuffers13ClassicLocale9instance_E",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b70a7c",
      "PARAM",
      [
        "storage",
        "002a2af3",
        null,
        "string"
      ]
    ],
    [
      "00b70bb8",
      "READ",
      [
        "storage",
        "00c9cb60",
        null,
        "pointer"
      ]
    ],
    [
      "00b70bc8",
      "READ",
      [
        "storage",
        "01127520",
        "_ZN11flatbuffers13ClassicLocale9instance_E",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b70814`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b70/00b7074c.md#insn-00b70814) · [`00b70950`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b70/00b7074c.md#insn-00b70950) · [`00b707d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b70/00b7074c.md#insn-00b707d0)
- 新版 [`00b70a98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b70/00b709d0.md#insn-00b70a98) · [`00b70bd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b70/00b709d0.md#insn-00b70bd4) · [`00b70a54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b70/00b709d0.md#insn-00b70a54)

~~~diff
- 00b70814 ["INT_ADD", "register:40f0:8", ["const:b70814:8", "const:4:8"]]
- 00b70814 ["CALL", null, ["callee:00c592b0:8"]]
+ 00b70a98 ["INT_ADD", "register:40f0:8", ["const:b70a98:8", "const:4:8"]]
+ 00b70a98 ["CALL", null, ["callee:00c592b0:8"]]
- 00b70814 bytes 03a20394
+ 00b70a98 bytes 06a20394
- 00b70950 ["INT_ADD", "register:40f0:8", ["const:b70950:8", "const:4:8"]]
- 00b70950 ["CALL", null, ["callee:00c5e490:8"]]
+ 00b70bd4 ["INT_ADD", "register:40f0:8", ["const:b70bd4:8", "const:4:8"]]
+ 00b70bd4 ["CALL", null, ["callee:00c5e490:8"]]
- 00b70950 bytes 2cb60394
+ 00b70bd4 bytes 2fb60394
- 00b707d0 ["INT_ADD", "register:40f0:8", ["const:b707d0:8", "const:4:8"]]
- 00b707d0 ["CALL", null, ["callee:00c5d310:8"]]
+ 00b70a54 ["INT_ADD", "register:40f0:8", ["const:b70a54:8", "const:4:8"]]
+ 00b70a54 ["CALL", null, ["callee:00c5d310:8"]]
- 00b707d0 bytes 2cb20394
+ 00b70a54 bytes 2fb20394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3c7b8857d3a3fb895b222250935312e6"></a>

### [`00b70a34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b70/00b70a34.md) → [`00b70cb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b70/00b70cb8.md) _ZN11flatbuffers6Parser17SkipByteOrderMarkEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5d6f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d6f0.md) · 呼出先 5件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59150.md) [`00c5d810`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d810.md)
- 新版 呼出元 1件 [`00c5d980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d980.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md) [`00c5daa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5daa0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.75% / 新版 92.75%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b70d38",
      "incomplete_value": true,
      "site": "00b70d4c",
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
      "definition_site": "00b70ab4",
      "incomplete_value": true,
      "site": "00b70ac8",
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
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b70d3c",
      "incomplete_value": true,
      "site": "00b70d50",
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
                "const:63d:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b70ab8",
      "incomplete_value": true,
      "site": "00b70acc",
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
                "const:6c8:8"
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
      "00b70d38",
      "READ",
      [
        "storage",
        "002b26d5",
        null,
        "string"
      ]
    ],
    [
      "00b70d3c",
      "READ",
      [
        "storage",
        "002b26c8",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b70d38",
      "READ",
      [
        "storage",
        "002b264a",
        null,
        "string"
      ]
    ],
    [
      "00b70d3c",
      "READ",
      [
        "storage",
        "002b263d",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b70aa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b70/00b70a34.md#insn-00b70aa8) · [`00b70ab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b70/00b70a34.md#insn-00b70ab0) · [`00b70ae8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b70/00b70a34.md#insn-00b70ae8)
- 新版 [`00b70d2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b70/00b70cb8.md#insn-00b70d2c) · [`00b70d34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b70/00b70cb8.md#insn-00b70d34) · [`00b70d6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b70/00b70cb8.md#insn-00b70d6c)

~~~diff
- 00b70aa8 ["INT_ADD", "register:40f0:8", ["const:b70aa8:8", "const:4:8"]]
- 00b70aa8 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b70d2c ["INT_ADD", "register:40f0:8", ["const:b70d2c:8", "const:4:8"]]
+ 00b70d2c ["CALL", null, ["callee:00c591c0:8"]]
- 00b70aa8 bytes 22a10394
+ 00b70d2c bytes 25a10394
- 00b70ab0 ["COPY", "tmp:0:8", ["const:6c8:8"]]
- 00b70ab0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00b70ab0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00b70ab0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00b70d34 ["COPY", "tmp:0:8", ["const:63d:8"]]
+ 00b70d34 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00b70d34 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00b70d34 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00b70ab0 bytes 29211b91
+ 00b70d34 bytes 29f51891
- 00b70ae8 ["INT_ADD", "register:40f0:8", ["const:b70ae8:8", "const:4:8"]]
- 00b70ae8 ["CALL", null, ["callee:00c593e0:8"]]
+ 00b70d6c ["INT_ADD", "register:40f0:8", ["const:b70d6c:8", "const:4:8"]]
+ 00b70d6c ["CALL", null, ["callee:00c593e0:8"]]
- 00b70ae8 bytes 9aa10394
+ 00b70d6c bytes 9da10394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4d828a82fbefd1fec6a1eadb1a8c128a"></a>

### [`00b70b48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b70/00b70b48.md) → [`00b70dcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b70/00b70dcc.md) _ZN11flatbuffers6Parser4NextEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5d790`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d790.md) · 呼出先 14件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59150.md) [`00c5a070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a070.md)
- 新版 呼出元 1件 [`00c5da20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5da20.md) · 呼出先 14件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md) [`00c5a300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a300.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.23% / 新版 98.23%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_value` 10件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b71f88",
      "incomplete_value": true,
      "site": "00b71f88",
      "value": [
        "LOAD",
        "8",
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
                "const:2e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b71d04",
      "incomplete_value": true,
      "site": "00b71d04",
      "value": [
        "LOAD",
        "8",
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
                "const:2e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 155,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b71f74",
      "incomplete_value": true,
      "site": "00b71f8c",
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
      "definition_site": "00b71cf0",
      "incomplete_value": true,
      "site": "00b71d08",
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
    "ordinal": 156,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b71f74",
      "incomplete_value": true,
      "site": "00b71f8c",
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
      "definition_site": "00b71cf0",
      "incomplete_value": true,
      "site": "00b71d08",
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
    "ordinal": 157,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b70ebc",
      "DATA",
      [
        "storage",
        "0030df2e",
        "switchD_00b70c40::switchdataD_0030df2e",
        "ushort"
      ]
    ],
    [
      "00b710e0",
      "READ",
      [
        "storage",
        "002a7320",
        null,
        "string"
      ]
    ],
    [
      "00b710e0",
      "READ",
      [
        "storage",
        "002b47fc",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b70ebc",
      "DATA",
      [
        "storage",
        "0030df2e",
        "switchD_00b70ec4::switchdataD_0030df2e",
        "ushort"
      ]
    ],
    [
      "00b710e0",
      "READ",
      [
        "storage",
        "002a7208",
        null,
        "string"
      ]
    ],
    [
      "00b710e0",
      "READ",
      [
        "storage",
        "002b46dd",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b70f38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b70/00b70b48.md#insn-00b70f38) · [`00b71154`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b70/00b70b48.md#insn-00b71154) · [`00b71a84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b70/00b70b48.md#insn-00b71a84)
- 新版 [`00b711bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b70/00b70dcc.md#insn-00b711bc) · [`00b713d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b70/00b70dcc.md#insn-00b713d8) · [`00b71d08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b70/00b70dcc.md#insn-00b71d08)

~~~diff
- 00b70f38 ["INT_ADD", "register:40f0:8", ["const:b70f38:8", "const:4:8"]]
- 00b70f38 ["CALL", null, ["callee:00c5e460:8"]]
+ 00b711bc ["INT_ADD", "register:40f0:8", ["const:b711bc:8", "const:4:8"]]
+ 00b711bc ["CALL", null, ["callee:00c5e460:8"]]
- 00b70f38 bytes a6b40394
+ 00b711bc bytes a9b40394
- 00b71154 ["INT_ADD", "register:40f0:8", ["const:b71154:8", "const:4:8"]]
- 00b71154 ["CALL", null, ["callee:00c5a300:8"]]
+ 00b713d8 ["INT_ADD", "register:40f0:8", ["const:b713d8:8", "const:4:8"]]
+ 00b713d8 ["CALL", null, ["callee:00c5a300:8"]]
- 00b71154 bytes c7a30394
+ 00b713d8 bytes caa30394
- 00b71a84 ["INT_ADD", "register:40f0:8", ["const:b71a84:8", "const:4:8"]]
- 00b71a84 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b71d08 ["INT_ADD", "register:40f0:8", ["const:b71d08:8", "const:4:8"]]
+ 00b71d08 ["CALL", null, ["callee:00c591c0:8"]]
- 00b71a84 bytes 2b9d0394
+ 00b71d08 bytes 2e9d0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6a63f2efd54b69718f1f8d9de9da26c3"></a>

### [`00b72e44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b72/00b72e44.md) → [`00b730c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b73/00b730c8.md) _ZN11flatbuffers6Parser18LookupCreateStructERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEbb

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5d700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d700.md) · 呼出先 17件 [`00b5bc44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5b/00b5bc44.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md)
- 新版 呼出元 1件 [`00c5d990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d990.md) · 呼出先 17件 [`00b5bec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5bec8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.66% / 新版 99.66%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b73308",
      "incomplete_value": false,
      "site": "00b73310",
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
            "const:9b7:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b73084",
      "incomplete_value": false,
      "site": "00b7308c",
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
            "const:a42:8"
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
      "00b73308",
      "PARAM",
      [
        "storage",
        "002b0a42",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b73308",
      "PARAM",
      [
        "storage",
        "002b09b7",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b7308c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b72/00b72e44.md#insn-00b7308c) · [`00b72e8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b72/00b72e44.md#insn-00b72e8c) · [`00b72e9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b72/00b72e44.md#insn-00b72e9c)
- 新版 [`00b73310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b73/00b730c8.md#insn-00b73310) · [`00b73110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b73/00b730c8.md#insn-00b73110) · [`00b73120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b73/00b730c8.md#insn-00b73120)

~~~diff
- 00b7308c ["INT_ADD", "register:40f0:8", ["const:b7308c:8", "const:4:8"]]
- 00b7308c ["CALL", null, ["callee:00b5bec8:8"]]
+ 00b73310 ["INT_ADD", "register:40f0:8", ["const:b73310:8", "const:4:8"]]
+ 00b73310 ["CALL", null, ["callee:00b5bec8:8"]]
- 00b7308c bytes eea2ff97
+ 00b73310 bytes eea2ff97
- 00b72e8c ["INT_ADD", "register:40f0:8", ["const:b72e8c:8", "const:4:8"]]
- 00b72e8c ["CALL", null, ["callee:00c5dd70:8"]]
+ 00b73110 ["INT_ADD", "register:40f0:8", ["const:b73110:8", "const:4:8"]]
+ 00b73110 ["CALL", null, ["callee:00c5dd70:8"]]
- 00b72e8c bytes 15ab0394
+ 00b73110 bytes 18ab0394
- 00b72e9c ["INT_ADD", "register:40f0:8", ["const:b72e9c:8", "const:4:8"]]
- 00b72e9c ["CALL", null, ["callee:00c5dde0:8"]]
+ 00b73120 ["INT_ADD", "register:40f0:8", ["const:b73120:8", "const:4:8"]]
+ 00b73120 ["CALL", null, ["callee:00c5dde0:8"]]
- 00b72e9c bytes 2dab0394
+ 00b73120 bytes 30ab0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-971208b09552f57eb9c35183f00f3109"></a>

### [`00b732dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b73/00b732dc.md) → [`00b73560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b73/00b73560.md) _ZN11flatbuffers6Parser9ParseTypeERNS_4TypeE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00b732dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b73/00b732dc.md) [`00c5d870`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d870.md) · 呼出先 12件 [`00b732dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b73/00b732dc.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 2件 [`00b73560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b73/00b73560.md) [`00c5db00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5db00.md) · 呼出先 12件 [`00b73560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b73/00b73560.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.14% / 新版 94.14%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b73a48",
      "incomplete_value": true,
      "site": "00b73a48",
      "value": [
        "LOAD",
        "8",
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
                "const:2f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b737c4",
      "incomplete_value": true,
      "site": "00b737c4",
      "value": [
        "LOAD",
        "8",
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
                "const:2f:8"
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
      "definition_site": "00b73a34",
      "incomplete_value": true,
      "site": "00b73a4c",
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
      "definition_site": "00b737b0",
      "incomplete_value": true,
      "site": "00b737c8",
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
    "ordinal": 32,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b73a34",
      "incomplete_value": true,
      "site": "00b73a4c",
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
      "definition_site": "00b737b0",
      "incomplete_value": true,
      "site": "00b737c8",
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
      "00b735d8",
      "DATA",
      [
        "storage",
        "0030e0d8",
        "switchD_00b7335c::switchdataD_0030e0d8",
        "byte"
      ]
    ],
    [
      "00b735f0",
      "PARAM",
      [
        "storage",
        "002b168e",
        null,
        null
      ]
    ],
    [
      "00b73648",
      "READ",
      [
        "storage",
        "002b26fa",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b735d8",
      "DATA",
      [
        "storage",
        "0030e0d8",
        "switchD_00b735e0::switchdataD_0030e0d8",
        "byte"
      ]
    ],
    [
      "00b735f0",
      "PARAM",
      [
        "storage",
        "002b1603",
        null,
        null
      ]
    ],
    [
      "00b73648",
      "READ",
      [
        "storage",
        "002b266f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b736e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b73/00b732dc.md#insn-00b736e8) · [`00b73350`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b73/00b732dc.md#insn-00b73350) · [`00b7336c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b73/00b732dc.md#insn-00b7336c)
- 新版 [`00b7396c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b73/00b73560.md#insn-00b7396c) · [`00b735d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b73/00b73560.md#insn-00b735d4) · [`00b735f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b73/00b73560.md#insn-00b735f0)

~~~diff
- 00b736e8 ["COPY", "tmp:0:8", ["const:264:8"]]
- 00b736e8 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 00b736e8 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 00b736e8 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 00b7396c ["COPY", "tmp:0:8", ["const:1d9:8"]]
+ 00b7396c ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 00b7396c ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 00b7396c ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 00b736e8 bytes 21900991
+ 00b7396c bytes 21640791
- 00b73350 ["COPY", "register:4050:8", ["const:b73360:8"]]
+ 00b735d4 ["COPY", "register:4050:8", ["const:b735e4:8"]]
- 00b73350 bytes 8a000010
+ 00b735d4 bytes 8a000010
- 00b7336c ["COPY", "tmp:0:8", ["const:68e:8"]]
- 00b7336c ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 00b7336c ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 00b7336c ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 00b735f0 ["COPY", "tmp:0:8", ["const:603:8"]]
+ 00b735f0 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 00b735f0 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 00b735f0 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 00b7336c bytes 21381a91
+ 00b735f0 bytes 210c1891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f1c58874d737b052e46aa5771423f5a1"></a>

### [`00b73a98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b73/00b73a98.md) → [`00b73d1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b73/00b73d1c.md) _ZN11flatbuffers6Parser8AddFieldERNS_9StructDefERKNSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEERKNS_4TypeEPPNS_8FieldD

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5d820`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d820.md) · 呼出先 9件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59150.md) [`00c5c150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c150.md)
- 新版 呼出元 1件 [`00c5dab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dab0.md) · 呼出先 9件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md) [`00c5c3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.44% / 新版 99.44%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b73d90",
      "incomplete_value": false,
      "site": "00b73dbc",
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
            "const:f6:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b73b0c",
      "incomplete_value": false,
      "site": "00b73b38",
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
            "const:18a:8"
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
      "00b73d90",
      "PARAM",
      [
        "storage",
        "002b818a",
        null,
        null
      ]
    ],
    [
      "00b73e88",
      "DATA",
      [
        "storage",
        "0030e0dd",
        "switchD_00b73c10::switchdataD_0030e0dd",
        "byte"
      ]
    ],
    [
      "00b73eb8",
      "DATA",
      [
        "storage",
        "0030e0f0",
        "switchD_00b73c40::switchdataD_0030e0f0",
        "byte"
      ]
    ]
  ],
  "added": [
    [
      "00b73d90",
      "PARAM",
      [
        "storage",
        "002b80f6",
        null,
        null
      ]
    ],
    [
      "00b73e88",
      "DATA",
      [
        "storage",
        "0030e0dd",
        "switchD_00b73e94::switchdataD_0030e0dd",
        "byte"
      ]
    ],
    [
      "00b73eb8",
      "DATA",
      [
        "storage",
        "0030e0f0",
        "switchD_00b73ec4::switchdataD_0030e0f0",
        "byte"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b73b38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b73/00b73a98.md#insn-00b73b38) · [`00b73ae0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b73/00b73a98.md#insn-00b73ae0) · [`00b73b0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b73/00b73a98.md#insn-00b73b0c)
- 新版 [`00b73dbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b73/00b73d1c.md#insn-00b73dbc) · [`00b73d64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b73/00b73d1c.md#insn-00b73d64) · [`00b73d90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b73/00b73d1c.md#insn-00b73d90)

~~~diff
- 00b73b38 ["INT_ADD", "register:40f0:8", ["const:b73b38:8", "const:4:8"]]
- 00b73b38 ["CALL", null, ["callee:00c5c8f0:8"]]
+ 00b73dbc ["INT_ADD", "register:40f0:8", ["const:b73dbc:8", "const:4:8"]]
+ 00b73dbc ["CALL", null, ["callee:00c5c8f0:8"]]
- 00b73b38 bytes caa20394
+ 00b73dbc bytes cda20394
- 00b73ae0 ["INT_ADD", "register:40f0:8", ["const:b73ae0:8", "const:4:8"]]
- 00b73ae0 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b73d64 ["INT_ADD", "register:40f0:8", ["const:b73d64:8", "const:4:8"]]
+ 00b73d64 ["CALL", null, ["callee:00c591c0:8"]]
- 00b73ae0 bytes 14950394
+ 00b73d64 bytes 17950394
- 00b73b0c ["COPY", "tmp:0:8", ["const:18a:8"]]
- 00b73b0c ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 00b73b0c ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 00b73b0c ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 00b73d90 ["COPY", "tmp:0:8", ["const:f6:8"]]
+ 00b73d90 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 00b73d90 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 00b73d90 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 00b73b0c bytes 21280691
+ 00b73d90 bytes 21d80391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dcf98f6cb58a73b664e0bde6a7c8cee6"></a>

### [`00b73fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b73/00b73fec.md) → [`00b74270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b74/00b74270.md) _ZN11flatbuffers6Parser10ParseFieldERNS_9StructDefE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5d510`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d510.md) · 呼出先 27件 [`00b5bc44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5b/00b5bc44.md) [`00b77dbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b77/00b77dbc.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00c5d7a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d7a0.md) · 呼出先 27件 [`00b5bec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5bec8.md) [`00b78040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b78/00b78040.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.87% / 新版 93.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 12件, `store_value` 58件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b74364",
      "incomplete_value": true,
      "site": "00b7437c",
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
      "definition_site": "00b740e0",
      "incomplete_value": true,
      "site": "00b740f8",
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
    "ordinal": 25,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b7436c",
      "incomplete_value": true,
      "site": "00b7437c",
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
                "const:20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b740e8",
      "incomplete_value": true,
      "site": "00b740f8",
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
                "const:20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 26,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b74364",
      "incomplete_value": true,
      "site": "00b74380",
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
                "const:224:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b740e0",
      "incomplete_value": true,
      "site": "00b740fc",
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
                "const:33c:8"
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
      "00b74364",
      "READ",
      [
        "storage",
        "002a733c",
        null,
        "string"
      ]
    ],
    [
      "00b74364",
      "READ",
      [
        "storage",
        "002a734c",
        null,
        "string"
      ]
    ],
    [
      "00b7436c",
      "READ",
      [
        "storage",
        "002a735c",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b74364",
      "READ",
      [
        "storage",
        "002a7224",
        null,
        "string"
      ]
    ],
    [
      "00b74364",
      "READ",
      [
        "storage",
        "002a7234",
        null,
        "string"
      ]
    ],
    [
      "00b7436c",
      "READ",
      [
        "storage",
        "002a7244",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b74474`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b73/00b73fec.md#insn-00b74474) · [`00b747e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b73/00b73fec.md#insn-00b747e8) · [`00b74dd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b73/00b73fec.md#insn-00b74dd0)
- 新版 [`00b746f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b74/00b74270.md#insn-00b746f8) · [`00b74a6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b74/00b74270.md#insn-00b74a6c) · [`00b75054`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b74/00b74270.md#insn-00b75054)

~~~diff
- 00b74474 ["INT_ADD", "register:40f0:8", ["const:b74474:8", "const:4:8"]]
- 00b74474 ["CALL", null, ["callee:00b5bec8:8"]]
+ 00b746f8 ["INT_ADD", "register:40f0:8", ["const:b746f8:8", "const:4:8"]]
+ 00b746f8 ["CALL", null, ["callee:00b5bec8:8"]]
- 00b74474 bytes f49dff97
+ 00b746f8 bytes f49dff97
- 00b747e8 ["INT_ADD", "register:40f0:8", ["const:b747e8:8", "const:4:8"]]
- 00b747e8 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b74a6c ["INT_ADD", "register:40f0:8", ["const:b74a6c:8", "const:4:8"]]
+ 00b74a6c ["CALL", null, ["callee:00c591e0:8"]]
- 00b747e8 bytes da910394
+ 00b74a6c bytes dd910394
- 00b74dd0 ["INT_ADD", "register:40f0:8", ["const:b74dd0:8", "const:4:8"]]
- 00b74dd0 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b75054 ["INT_ADD", "register:40f0:8", ["const:b75054:8", "const:4:8"]]
+ 00b75054 ["CALL", null, ["callee:00c591e0:8"]]
- 00b74dd0 bytes 60900394
+ 00b75054 bytes 63900394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dc67359eb21a7da8cf0126cac9f01f04"></a>

### [`00b764d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b76/00b764d0.md) → [`00b76754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b76/00b76754.md) _ZN11flatbuffers6Parser16ParseSingleValueEPKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERNS_5ValueEb

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5d6d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d6d0.md) · 呼出先 35件 [`00b77dbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b77/00b77dbc.md) [`00b7914c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b79/00b7914c.md) [`00b799f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b79/00b799f0.md) [`00b7e1c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7e/00b7e1c0.md) [`00b7e718`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7e/00b7e718.md)
- 新版 呼出元 1件 [`00c5d960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d960.md) · 呼出先 35件 [`00b78040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b78/00b78040.md) [`00b793d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b79/00b793d0.md) [`00b79c74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b79/00b79c74.md) [`00b7e444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7e/00b7e444.md) [`00b7e99c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7e/00b7e99c.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.73% / 新版 97.73%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 7件, `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b768cc",
      "incomplete_value": true,
      "site": "00b768e0",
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
                "const:2bd000:8"
              ],
              [
                "leaf",
                "const:314:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b76648",
      "incomplete_value": true,
      "site": "00b7665c",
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
                "const:2bd000:8"
              ],
              [
                "leaf",
                "const:3a8:8"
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
      "definition_site": "00b768e4",
      "incomplete_value": true,
      "site": "00b768e4",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b76660",
      "incomplete_value": true,
      "site": "00b76660",
      "value": [
        "LOAD",
        "8",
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
    "ordinal": 19,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b778e0",
      "incomplete_value": true,
      "site": "00b778f0",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b7765c",
      "incomplete_value": true,
      "site": "00b7766c",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 162,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b768cc",
      "READ",
      [
        "storage",
        "002bd3a8",
        null,
        "string"
      ]
    ],
    [
      "00b768d0",
      "READ",
      [
        "storage",
        "002bd3b6",
        null,
        "string"
      ]
    ],
    [
      "00b76ae8",
      "DATA",
      [
        "storage",
        "00c91dc0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00b768cc",
      "READ",
      [
        "storage",
        "002bd314",
        null,
        "string"
      ]
    ],
    [
      "00b768d0",
      "READ",
      [
        "storage",
        "002bd322",
        null,
        "string"
      ]
    ],
    [
      "00b76ae8",
      "DATA",
      [
        "storage",
        "00c92050",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b76920`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b76/00b764d0.md#insn-00b76920) · [`00b76978`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b76/00b764d0.md#insn-00b76978) · [`00b769e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b76/00b764d0.md#insn-00b769e4)
- 新版 [`00b76ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b76/00b76754.md#insn-00b76ba4) · [`00b76bfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b76/00b76754.md#insn-00b76bfc) · [`00b76c68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b76/00b76754.md#insn-00b76c68)

~~~diff
- 00b76920 ["INT_ADD", "register:40f0:8", ["const:b76920:8", "const:4:8"]]
- 00b76920 ["CALL", null, ["callee:00c5da20:8"]]
+ 00b76ba4 ["INT_ADD", "register:40f0:8", ["const:b76ba4:8", "const:4:8"]]
+ 00b76ba4 ["CALL", null, ["callee:00c5da20:8"]]
- 00b76920 bytes 9c9b0394
+ 00b76ba4 bytes 9f9b0394
- 00b76978 ["INT_ADD", "register:40f0:8", ["const:b76978:8", "const:4:8"]]
- 00b76978 ["CALL", null, ["callee:00c5c3e0:8"]]
+ 00b76bfc ["INT_ADD", "register:40f0:8", ["const:b76bfc:8", "const:4:8"]]
+ 00b76bfc ["CALL", null, ["callee:00c5c3e0:8"]]
- 00b76978 bytes f6950394
+ 00b76bfc bytes f9950394
- 00b769e4 ["INT_ADD", "register:40f0:8", ["const:b769e4:8", "const:4:8"]]
- 00b769e4 ["CALL", null, ["callee:00c592b0:8"]]
+ 00b76c68 ["INT_ADD", "register:40f0:8", ["const:b76c68:8", "const:4:8"]]
+ 00b76c68 ["CALL", null, ["callee:00c592b0:8"]]
- 00b769e4 bytes 8f890394
+ 00b76c68 bytes 92890394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7c639f77a7947e598b0aaf30adc77f18"></a>

### [`00b776cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b77/00b776cc.md) → [`00b77950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b77/00b77950.md) _ZN11flatbuffers6Parser13ParseMetaDataEPNS_11SymbolTableINS_5ValueEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5d5f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d5f0.md) · 呼出先 13件 [`00639ee4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/00639ee4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`00c5d880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d880.md) · 呼出先 13件 [`00639ef4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/00639ef4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.16% / 新版 99.16%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b77c48",
      "incomplete_value": false,
      "site": "00b77c4c",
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
            "const:e3e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b779c4",
      "incomplete_value": false,
      "site": "00b779c8",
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
            "const:ec9:8"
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
      "00b77ab8",
      "PARAM",
      [
        "storage",
        "002b818a",
        null,
        null
      ]
    ],
    [
      "00b77c48",
      "PARAM",
      [
        "storage",
        "002a4ec9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b77ab8",
      "PARAM",
      [
        "storage",
        "002b80f6",
        null,
        null
      ]
    ],
    [
      "00b77c48",
      "PARAM",
      [
        "storage",
        "002a4e3e",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b779c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b77/00b776cc.md#insn-00b779c8) · [`00b77714`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b77/00b776cc.md#insn-00b77714) · [`00b777ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b77/00b776cc.md#insn-00b777ac)
- 新版 [`00b77c4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b77/00b77950.md#insn-00b77c4c) · [`00b77998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b77/00b77950.md#insn-00b77998) · [`00b77a30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b77/00b77950.md#insn-00b77a30)

~~~diff
- 00b779c8 ["INT_ADD", "register:40f0:8", ["const:b779c8:8", "const:4:8"]]
- 00b779c8 ["CALL", null, ["callee:00c593e0:8"]]
+ 00b77c4c ["INT_ADD", "register:40f0:8", ["const:b77c4c:8", "const:4:8"]]
+ 00b77c4c ["CALL", null, ["callee:00c593e0:8"]]
- 00b779c8 bytes e2850394
+ 00b77c4c bytes e5850394
- 00b77714 ["INT_ADD", "register:40f0:8", ["const:b77714:8", "const:4:8"]]
- 00b77714 ["CALL", null, ["callee:00c5da20:8"]]
+ 00b77998 ["INT_ADD", "register:40f0:8", ["const:b77998:8", "const:4:8"]]
+ 00b77998 ["CALL", null, ["callee:00c5da20:8"]]
- 00b77714 bytes 1f980394
+ 00b77998 bytes 22980394
- 00b777ac ["INT_ADD", "register:40f0:8", ["const:b777ac:8", "const:4:8"]]
- 00b777ac ["CALL", null, ["callee:00c591c0:8"]]
+ 00b77a30 ["INT_ADD", "register:40f0:8", ["const:b77a30:8", "const:4:8"]]
+ 00b77a30 ["CALL", null, ["callee:00c591c0:8"]]
- 00b777ac bytes e1850394
+ 00b77a30 bytes e4850394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3c2bcfe72e18e5d0648b16c04b22e637"></a>

### [`00b77dbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b77/00b77dbc.md) → [`00b78040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b78/00b78040.md) FUN_00b78040

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 6件 [`00b73fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b73/00b73fec.md) [`00b764d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b76/00b764d0.md) [`00b79e94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b79/00b79e94.md) [`00b7c308`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7c/00b7c308.md) [`00b7d08c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7d/00b7d08c.md) · 呼出先 12件 [`00b99470`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99470.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md)
- 新版 呼出元 6件 [`00b74270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b74/00b74270.md) [`00b76754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b76/00b76754.md) [`00b7a118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7a/00b7a118.md) [`00b7c58c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7c/00b7c58c.md) [`00b7d310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7d/00b7d310.md) · 呼出先 12件 [`00b996f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b996f4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.22% / 新版 98.22%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b781d0",
      "incomplete_value": false,
      "site": "00b781e4",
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
            "const:dac:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b77f4c",
      "incomplete_value": false,
      "site": "00b77f60",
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
            "const:ecb:8"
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
      "definition_site": "00b781f4",
      "incomplete_value": false,
      "site": "00b78214",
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
            "const:e7d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b77f70",
      "incomplete_value": false,
      "site": "00b77f90",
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
            "const:f9c:8"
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
      "definition_site": "00b782dc",
      "incomplete_value": false,
      "site": "00b782f0",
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
            "const:dac:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b78058",
      "incomplete_value": false,
      "site": "00b7806c",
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
            "const:ecb:8"
          ]
        ]
      ]
    },
    "ordinal": 14,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b78080",
      "READ",
      [
        "storage",
        "00c9c8d0",
        null,
        "pointer"
      ]
    ],
    [
      "00b780c4",
      "READ",
      [
        "storage",
        "011272a0",
        "_ZN11flatbuffers13ClassicLocale9instance_E",
        "undefined8"
      ]
    ],
    [
      "00b780d8",
      "READ",
      [
        "storage",
        "011272a0",
        "_ZN11flatbuffers13ClassicLocale9instance_E",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b78080",
      "READ",
      [
        "storage",
        "00c9cb60",
        null,
        "pointer"
      ]
    ],
    [
      "00b780c4",
      "READ",
      [
        "storage",
        "01127520",
        "_ZN11flatbuffers13ClassicLocale9instance_E",
        "undefined8"
      ]
    ],
    [
      "00b780d8",
      "READ",
      [
        "storage",
        "01127520",
        "_ZN11flatbuffers13ClassicLocale9instance_E",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b77f60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b77/00b77dbc.md#insn-00b77f60) · [`00b77f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b77/00b77dbc.md#insn-00b77f90) · [`00b7806c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b77/00b77dbc.md#insn-00b7806c)
- 新版 [`00b781e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b78/00b78040.md#insn-00b781e4) · [`00b78214`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b78/00b78040.md#insn-00b78214) · [`00b782f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b78/00b78040.md#insn-00b782f0)

~~~diff
- 00b77f60 ["INT_ADD", "register:40f0:8", ["const:b77f60:8", "const:4:8"]]
- 00b77f60 ["CALL", null, ["callee:00c5a300:8"]]
+ 00b781e4 ["INT_ADD", "register:40f0:8", ["const:b781e4:8", "const:4:8"]]
+ 00b781e4 ["CALL", null, ["callee:00c5a300:8"]]
- 00b77f60 bytes 44880394
+ 00b781e4 bytes 47880394
- 00b77f90 ["INT_ADD", "register:40f0:8", ["const:b77f90:8", "const:4:8"]]
- 00b77f90 ["CALL", null, ["callee:00c592b0:8"]]
+ 00b78214 ["INT_ADD", "register:40f0:8", ["const:b78214:8", "const:4:8"]]
+ 00b78214 ["CALL", null, ["callee:00c592b0:8"]]
- 00b77f90 bytes 24840394
+ 00b78214 bytes 27840394
- 00b7806c ["INT_ADD", "register:40f0:8", ["const:b7806c:8", "const:4:8"]]
- 00b7806c ["CALL", null, ["callee:00c5a300:8"]]
+ 00b782f0 ["INT_ADD", "register:40f0:8", ["const:b782f0:8", "const:4:8"]]
+ 00b782f0 ["CALL", null, ["callee:00c5a300:8"]]
- 00b7806c bytes 01880394
+ 00b782f0 bytes 04880394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4fe47cce6771ed1d928cfecabcddf3b4"></a>

### [`00b7840c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b78/00b7840c.md) → [`00b78690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b78/00b78690.md) _ZN11flatbuffers11NumToStringIjEENSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEET_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5d090`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d090.md) · 呼出先 8件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59250.md) [`00c59280`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59280.md) [`00c59330`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`00c5d320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d320.md) · 呼出先 8件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c594e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c594e0.md) [`00c59510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59510.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 89.01% / 新版 89.01%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b786ec",
      "incomplete_value": true,
      "site": "00b78700",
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
      "definition_site": "00b78468",
      "incomplete_value": true,
      "site": "00b7847c",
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
    "ordinal": 15,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b78774",
      "incomplete_value": true,
      "site": "00b78780",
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
      "definition_site": "00b784f0",
      "incomplete_value": true,
      "site": "00b784fc",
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
      "00b786c4",
      "READ",
      [
        "storage",
        "00c9bcb8",
        null,
        "pointer"
      ]
    ],
    [
      "00b786c8",
      "READ",
      [
        "storage",
        "00c9c8e0",
        null,
        "pointer"
      ]
    ],
    [
      "00b78700",
      "DATA",
      [
        "storage",
        "00c91c70",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b786c4",
      "READ",
      [
        "storage",
        "00c9bf48",
        null,
        "pointer"
      ]
    ],
    [
      "00b786c8",
      "READ",
      [
        "storage",
        "00c9cb70",
        null,
        "pointer"
      ]
    ],
    [
      "00b78700",
      "DATA",
      [
        "storage",
        "00c91f00",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b78440`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b78/00b7840c.md#insn-00b78440) · [`00b78444`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b78/00b7840c.md#insn-00b78444) · [`00b78488`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b78/00b7840c.md#insn-00b78488)
- 新版 [`00b786c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b78/00b78690.md#insn-00b786c4) · [`00b786c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b78/00b78690.md#insn-00b786c8) · [`00b7870c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b78/00b78690.md#insn-00b7870c)

~~~diff
- 00b78440 ["INT_ADD", "tmp:0:8", ["register:40d0:8", "const:cb8:8"]]
- 00b78440 ["LOAD", "register:40d0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b786c4 ["INT_ADD", "tmp:0:8", ["register:40d0:8", "const:f48:8"]]
+ 00b786c4 ["LOAD", "register:40d0:8", ["const:1b1:8", "tmp:0:8"]]
- 00b78440 bytes 5a5f46f9
+ 00b786c4 bytes 5aa747f9
- 00b78444 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:8e0:8"]]
- 00b78444 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b786c8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:b70:8"]]
+ 00b786c8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b78444 bytes 087144f9
+ 00b786c8 bytes 08b945f9
- 00b78488 ["INT_ADD", "register:40f0:8", ["const:b78488:8", "const:4:8"]]
- 00b78488 ["CALL", null, ["callee:00c59510:8"]]
+ 00b7870c ["INT_ADD", "register:40f0:8", ["const:b7870c:8", "const:4:8"]]
+ 00b7870c ["CALL", null, ["callee:00c59510:8"]]
- 00b78488 bytes 7e830394
+ 00b7870c bytes 81830394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0933f2d01de4e04fc201d0af5841d596"></a>

### [`00b785bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b78/00b785bc.md) → [`00b78840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b78/00b78840.md) _ZN11flatbuffers6Parser13ParseAnyValueERNS_5ValueEPNS_8FieldDefEmPKNS_9StructDefEmb

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00b785bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b78/00b785bc.md) [`00c5d5d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d5d0.md) · 呼出先 29件 [`00b5bc44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5b/00b5bc44.md) [`00b785bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b78/00b785bc.md) [`00b7914c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b79/00b7914c.md) [`00b799f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b79/00b799f0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 2件 [`00b78840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b78/00b78840.md) [`00c5d860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d860.md) · 呼出先 29件 [`00b5bec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5bec8.md) [`00b78840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b78/00b78840.md) [`00b793d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b79/00b793d0.md) [`00b79c74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b79/00b79c74.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.46% / 新版 99.46%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b78b68",
      "incomplete_value": false,
      "site": "00b78b74",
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
            "const:8b3:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b788e4",
      "incomplete_value": false,
      "site": "00b788f0",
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
            "const:93e:8"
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
      "00b78898",
      "DATA",
      [
        "storage",
        "0030e127",
        "switchD_00b78624::switchdataD_0030e127",
        "byte"
      ]
    ],
    [
      "00b78b68",
      "PARAM",
      [
        "storage",
        "002aa93e",
        null,
        "string"
      ]
    ],
    [
      "00b78ddc",
      "PARAM",
      [
        "storage",
        "002bc020",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b78898",
      "DATA",
      [
        "storage",
        "0030e127",
        "switchD_00b788a8::switchdataD_0030e127",
        "byte"
      ]
    ],
    [
      "00b78b68",
      "PARAM",
      [
        "storage",
        "002aa8b3",
        null,
        "string"
      ]
    ],
    [
      "00b78ddc",
      "PARAM",
      [
        "storage",
        "002bbf7d",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b788f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b78/00b785bc.md#insn-00b788f0) · [`00b78610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b78/00b785bc.md#insn-00b78610) · [`00b78654`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b78/00b785bc.md#insn-00b78654)
- 新版 [`00b78b74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b78/00b78840.md#insn-00b78b74) · [`00b78894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b78/00b78840.md#insn-00b78894) · [`00b788d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b78/00b78840.md#insn-00b788d8)

~~~diff
- 00b788f0 ["INT_ADD", "register:40f0:8", ["const:b788f0:8", "const:4:8"]]
- 00b788f0 ["CALL", null, ["callee:00b5bec8:8"]]
+ 00b78b74 ["INT_ADD", "register:40f0:8", ["const:b78b74:8", "const:4:8"]]
+ 00b78b74 ["CALL", null, ["callee:00b5bec8:8"]]
- 00b788f0 bytes d58cff97
+ 00b78b74 bytes d58cff97
- 00b78610 ["COPY", "register:4050:8", ["const:b78628:8"]]
+ 00b78894 ["COPY", "register:4050:8", ["const:b788ac:8"]]
- 00b78610 bytes ca000010
+ 00b78894 bytes ca000010
- 00b78654 ["INT_ADD", "register:40f0:8", ["const:b78654:8", "const:4:8"]]
- 00b78654 ["CALL", null, ["callee:00c5dda0:8"]]
+ 00b788d8 ["INT_ADD", "register:40f0:8", ["const:b788d8:8", "const:4:8"]]
+ 00b788d8 ["CALL", null, ["callee:00c5dda0:8"]]
- 00b78654 bytes 2f950394
+ 00b788d8 bytes 32950394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-edb20ab523e303cc015231cc6147b935"></a>

### [`00b7914c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b79/00b7914c.md) → [`00b793d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b79/00b793d0.md) FUN_00b793d0

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 5件 [`00b764d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b76/00b764d0.md) [`00b785bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b78/00b785bc.md) [`00b79e94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b79/00b79e94.md) [`00b7c308`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7c/00b7c308.md) [`00b7d08c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7d/00b7d08c.md) · 呼出先 12件 [`00b997b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b997b0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md)
- 新版 呼出元 5件 [`00b76754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b76/00b76754.md) [`00b78840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b78/00b78840.md) [`00b7a118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7a/00b7a118.md) [`00b7c58c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7c/00b7c58c.md) [`00b7d310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7d/00b7d310.md) · 呼出先 12件 [`00b99a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b99a34.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.22% / 新版 98.22%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b79560",
      "incomplete_value": false,
      "site": "00b79574",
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
            "const:dac:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b792dc",
      "incomplete_value": false,
      "site": "00b792f0",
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
            "const:ecb:8"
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
      "definition_site": "00b79584",
      "incomplete_value": false,
      "site": "00b795a4",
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
            "const:e7d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b79300",
      "incomplete_value": false,
      "site": "00b79320",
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
            "const:f9c:8"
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
      "definition_site": "00b7966c",
      "incomplete_value": false,
      "site": "00b79680",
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
            "const:dac:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b793e8",
      "incomplete_value": false,
      "site": "00b793fc",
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
            "const:ecb:8"
          ]
        ]
      ]
    },
    "ordinal": 14,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b79410",
      "READ",
      [
        "storage",
        "00c9c8d0",
        null,
        "pointer"
      ]
    ],
    [
      "00b79454",
      "READ",
      [
        "storage",
        "011272a0",
        "_ZN11flatbuffers13ClassicLocale9instance_E",
        "undefined8"
      ]
    ],
    [
      "00b79468",
      "READ",
      [
        "storage",
        "011272a0",
        "_ZN11flatbuffers13ClassicLocale9instance_E",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b79410",
      "READ",
      [
        "storage",
        "00c9cb60",
        null,
        "pointer"
      ]
    ],
    [
      "00b79454",
      "READ",
      [
        "storage",
        "01127520",
        "_ZN11flatbuffers13ClassicLocale9instance_E",
        "undefined8"
      ]
    ],
    [
      "00b79468",
      "READ",
      [
        "storage",
        "01127520",
        "_ZN11flatbuffers13ClassicLocale9instance_E",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b792f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b79/00b7914c.md#insn-00b792f0) · [`00b79320`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b79/00b7914c.md#insn-00b79320) · [`00b793fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b79/00b7914c.md#insn-00b793fc)
- 新版 [`00b79574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b79/00b793d0.md#insn-00b79574) · [`00b795a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b79/00b793d0.md#insn-00b795a4) · [`00b79680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b79/00b793d0.md#insn-00b79680)

~~~diff
- 00b792f0 ["INT_ADD", "register:40f0:8", ["const:b792f0:8", "const:4:8"]]
- 00b792f0 ["CALL", null, ["callee:00c5a300:8"]]
+ 00b79574 ["INT_ADD", "register:40f0:8", ["const:b79574:8", "const:4:8"]]
+ 00b79574 ["CALL", null, ["callee:00c5a300:8"]]
- 00b792f0 bytes 60830394
+ 00b79574 bytes 63830394
- 00b79320 ["INT_ADD", "register:40f0:8", ["const:b79320:8", "const:4:8"]]
- 00b79320 ["CALL", null, ["callee:00c592b0:8"]]
+ 00b795a4 ["INT_ADD", "register:40f0:8", ["const:b795a4:8", "const:4:8"]]
+ 00b795a4 ["CALL", null, ["callee:00c592b0:8"]]
- 00b79320 bytes 407f0394
+ 00b795a4 bytes 437f0394
- 00b793fc ["INT_ADD", "register:40f0:8", ["const:b793fc:8", "const:4:8"]]
- 00b793fc ["CALL", null, ["callee:00c5a300:8"]]
+ 00b79680 ["INT_ADD", "register:40f0:8", ["const:b79680:8", "const:4:8"]]
+ 00b79680 ["CALL", null, ["callee:00c5a300:8"]]
- 00b793fc bytes 1d830394
+ 00b79680 bytes 20830394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a8b5f6ec1fa6ab8b48b7fc6e52ba2dd1"></a>

### [`00b799f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b79/00b799f0.md) → [`00b79c74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b79/00b79c74.md) FUN_00b79c74

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 5件 [`00b764d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b76/00b764d0.md) [`00b785bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b78/00b785bc.md) [`00b79e94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b79/00b79e94.md) [`00b7c308`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7c/00b7c308.md) [`00b7d08c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7d/00b7d08c.md) · 呼出先 12件 [`00b98f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b98/00b98f90.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md)
- 新版 呼出元 5件 [`00b76754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b76/00b76754.md) [`00b78840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b78/00b78840.md) [`00b7a118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7a/00b7a118.md) [`00b7c58c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7c/00b7c58c.md) [`00b7d310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7d/00b7d310.md) · 呼出先 12件 [`00b99214`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b99214.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.22% / 新版 98.22%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b79e04",
      "incomplete_value": false,
      "site": "00b79e18",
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
            "const:dac:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b79b80",
      "incomplete_value": false,
      "site": "00b79b94",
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
            "const:ecb:8"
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
      "definition_site": "00b79e28",
      "incomplete_value": false,
      "site": "00b79e48",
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
            "const:e7d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b79ba4",
      "incomplete_value": false,
      "site": "00b79bc4",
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
            "const:f9c:8"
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
      "definition_site": "00b79f10",
      "incomplete_value": false,
      "site": "00b79f24",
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
            "const:dac:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b79c8c",
      "incomplete_value": false,
      "site": "00b79ca0",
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
            "const:ecb:8"
          ]
        ]
      ]
    },
    "ordinal": 14,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b79cb4",
      "READ",
      [
        "storage",
        "00c9c8d0",
        null,
        "pointer"
      ]
    ],
    [
      "00b79cf8",
      "READ",
      [
        "storage",
        "011272a0",
        "_ZN11flatbuffers13ClassicLocale9instance_E",
        "undefined8"
      ]
    ],
    [
      "00b79d0c",
      "READ",
      [
        "storage",
        "011272a0",
        "_ZN11flatbuffers13ClassicLocale9instance_E",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b79cb4",
      "READ",
      [
        "storage",
        "00c9cb60",
        null,
        "pointer"
      ]
    ],
    [
      "00b79cf8",
      "READ",
      [
        "storage",
        "01127520",
        "_ZN11flatbuffers13ClassicLocale9instance_E",
        "undefined8"
      ]
    ],
    [
      "00b79d0c",
      "READ",
      [
        "storage",
        "01127520",
        "_ZN11flatbuffers13ClassicLocale9instance_E",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b79b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b79/00b799f0.md#insn-00b79b94) · [`00b79bc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b79/00b799f0.md#insn-00b79bc4) · [`00b79ca0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b79/00b799f0.md#insn-00b79ca0)
- 新版 [`00b79e18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b79/00b79c74.md#insn-00b79e18) · [`00b79e48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b79/00b79c74.md#insn-00b79e48) · [`00b79f24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b79/00b79c74.md#insn-00b79f24)

~~~diff
- 00b79b94 ["INT_ADD", "register:40f0:8", ["const:b79b94:8", "const:4:8"]]
- 00b79b94 ["CALL", null, ["callee:00c5a300:8"]]
+ 00b79e18 ["INT_ADD", "register:40f0:8", ["const:b79e18:8", "const:4:8"]]
+ 00b79e18 ["CALL", null, ["callee:00c5a300:8"]]
- 00b79b94 bytes 37810394
+ 00b79e18 bytes 3a810394
- 00b79bc4 ["INT_ADD", "register:40f0:8", ["const:b79bc4:8", "const:4:8"]]
- 00b79bc4 ["CALL", null, ["callee:00c592b0:8"]]
+ 00b79e48 ["INT_ADD", "register:40f0:8", ["const:b79e48:8", "const:4:8"]]
+ 00b79e48 ["CALL", null, ["callee:00c592b0:8"]]
- 00b79bc4 bytes 177d0394
+ 00b79e48 bytes 1a7d0394
- 00b79ca0 ["INT_ADD", "register:40f0:8", ["const:b79ca0:8", "const:4:8"]]
- 00b79ca0 ["CALL", null, ["callee:00c5a300:8"]]
+ 00b79f24 ["INT_ADD", "register:40f0:8", ["const:b79f24:8", "const:4:8"]]
+ 00b79f24 ["CALL", null, ["callee:00c5a300:8"]]
- 00b79ca0 bytes f4800394
+ 00b79f24 bytes f7800394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b9de2e793bb0bce7919a45e293e6755f"></a>

### [`00b79e94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b79/00b79e94.md) → [`00b7a118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7a/00b7a118.md) _ZN11flatbuffers6Parser10ParseTableERKNS_9StructDefEPNSt6__ndk112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEEPj

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5d520`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d520.md) · 呼出先 41件 [`00b77dbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b77/00b77dbc.md) [`00b7914c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b79/00b7914c.md) [`00b799f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b79/00b799f0.md) [`00b7e1c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7e/00b7e1c0.md) [`00b7e718`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7e/00b7e718.md)
- 新版 呼出元 1件 [`00c5d7b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d7b0.md) · 呼出先 41件 [`00b78040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b78/00b78040.md) [`00b793d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b79/00b793d0.md) [`00b79c74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b79/00b79c74.md) [`00b7e444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7e/00b7e444.md) [`00b7e99c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7e/00b7e99c.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 99.66% / 新版 99.66%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b7a4c8",
      "incomplete_value": true,
      "site": "00b7a4dc",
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
                "const:739:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b7a244",
      "incomplete_value": true,
      "site": "00b7a258",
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
                "const:858:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 47,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b7a4c8",
      "incomplete_value": true,
      "site": "00b7a4dc",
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
      "definition_site": "00b7a244",
      "incomplete_value": true,
      "site": "00b7a258",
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
    "ordinal": 48,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b7a4cc",
      "incomplete_value": true,
      "site": "00b7a4e0",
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
                "const:1e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b7a248",
      "incomplete_value": true,
      "site": "00b7a25c",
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
                "const:1e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 49,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b7a2d8",
      "READ",
      [
        "storage",
        "002a9892",
        null,
        "string"
      ]
    ],
    [
      "00b7a2d8",
      "READ",
      [
        "storage",
        "002a98a2",
        null,
        "string"
      ]
    ],
    [
      "00b7a2dc",
      "READ",
      [
        "storage",
        "002a98b1",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b7a2d8",
      "READ",
      [
        "storage",
        "002a9807",
        null,
        "string"
      ]
    ],
    [
      "00b7a2d8",
      "READ",
      [
        "storage",
        "002a9817",
        null,
        "string"
      ]
    ],
    [
      "00b7a2dc",
      "READ",
      [
        "storage",
        "002a9826",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b7c064`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b79/00b79e94.md#insn-00b7c064) · [`00b7c078`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b79/00b79e94.md#insn-00b7c078) · [`00b79ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b79/00b79e94.md#insn-00b79ef0)
- 新版 [`00b7c2e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7a/00b7a118.md#insn-00b7c2e8) · [`00b7c2fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7a/00b7a118.md#insn-00b7c2fc) · [`00b7a174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7a/00b7a118.md#insn-00b7a174)

~~~diff
- 00b7c064 ["INT_ADD", "register:40f0:8", ["const:b7c064:8", "const:4:8"]]
- 00b7c064 ["CALL", null, ["callee:00c593e0:8"]]
+ 00b7c2e8 ["INT_ADD", "register:40f0:8", ["const:b7c2e8:8", "const:4:8"]]
+ 00b7c2e8 ["CALL", null, ["callee:00c593e0:8"]]
- 00b7c064 bytes 3b740394
+ 00b7c2e8 bytes 3e740394
- 00b7c078 ["INT_ADD", "register:40f0:8", ["const:b7c078:8", "const:4:8"]]
- 00b7c078 ["CALL", null, ["callee:00c592b0:8"]]
+ 00b7c2fc ["INT_ADD", "register:40f0:8", ["const:b7c2fc:8", "const:4:8"]]
+ 00b7c2fc ["CALL", null, ["callee:00c592b0:8"]]
- 00b7c078 bytes ea730394
+ 00b7c2fc bytes ed730394
- 00b79ef0 ["INT_ADD", "register:40f0:8", ["const:b79ef0:8", "const:4:8"]]
- 00b79ef0 ["CALL", null, ["callee:00c5d850:8"]]
+ 00b7a174 ["INT_ADD", "register:40f0:8", ["const:b7a174:8", "const:4:8"]]
+ 00b7a174 ["CALL", null, ["callee:00c5d850:8"]]
- 00b79ef0 bytes b48d0394
+ 00b7a174 bytes b78d0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-46cd6c6fb6cdd26a06c381d67dcf0902"></a>

### [`00b7c308`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7c/00b7c308.md) → [`00b7c58c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7c/00b7c58c.md) _ZN11flatbuffers6Parser11ParseVectorERKNS_4TypeEPjPNS_8FieldDefEm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5d580`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d580.md) · 呼出先 31件 [`00b77dbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b77/00b77dbc.md) [`00b7914c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b79/00b7914c.md) [`00b799f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b79/00b799f0.md) [`00b7e1c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7e/00b7e1c0.md) [`00b7e718`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7e/00b7e718.md)
- 新版 呼出元 1件 [`00c5d810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d810.md) · 呼出先 31件 [`00b78040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b78/00b78040.md) [`00b793d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b79/00b793d0.md) [`00b79c74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b79/00b79c74.md) [`00b7e444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7e/00b7e444.md) [`00b7e99c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7e/00b7e99c.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 99.88% / 新版 99.88%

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
      "site": "00b7d2b8",
      "value": [
        "leaf",
        "ram:b81150:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00b7d034",
      "value": [
        "leaf",
        "ram:b80ecc:8"
      ]
    },
    "ordinal": 46,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b7c64c",
      "DATA",
      [
        "storage",
        "0030e15a",
        "switchD_00b7c3d4::switchdataD_0030e15a",
        "byte"
      ]
    ],
    [
      "00b7c738",
      "DATA",
      [
        "storage",
        "0030e16d",
        "switchD_00b7c4c0::switchdataD_0030e16d",
        "byte"
      ]
    ],
    [
      "00b7c798",
      "DATA",
      [
        "storage",
        "0030e180",
        "switchD_00b7c52c::switchdataD_0030e180",
        "byte"
      ]
    ]
  ],
  "added": [
    [
      "00b7c64c",
      "DATA",
      [
        "storage",
        "0030e15a",
        "switchD_00b7c658::switchdataD_0030e15a",
        "byte"
      ]
    ],
    [
      "00b7c738",
      "DATA",
      [
        "storage",
        "0030e16d",
        "switchD_00b7c744::switchdataD_0030e16d",
        "byte"
      ]
    ],
    [
      "00b7c798",
      "DATA",
      [
        "storage",
        "0030e180",
        "switchD_00b7c7b0::switchdataD_0030e180",
        "byte"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b7d034`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7c/00b7c308.md#insn-00b7d034) · [`00b7c388`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7c/00b7c308.md#insn-00b7c388) · [`00b7c3c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7c/00b7c308.md#insn-00b7c3c4)
- 新版 [`00b7d2b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7c/00b7c58c.md#insn-00b7d2b8) · [`00b7c60c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7c/00b7c58c.md#insn-00b7c60c) · [`00b7c648`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7c/00b7c58c.md#insn-00b7c648)

~~~diff
- 00b7d034 ["INT_ADD", "register:40f0:8", ["const:b7d034:8", "const:4:8"]]
- 00b7d034 ["CALL", null, ["ram:b80ecc:8"]]
+ 00b7d2b8 ["INT_ADD", "register:40f0:8", ["const:b7d2b8:8", "const:4:8"]]
+ 00b7d2b8 ["CALL", null, ["ram:b81150:8"]]
- 00b7d034 bytes a60f0094
+ 00b7d2b8 bytes a60f0094
- 00b7c388 ["INT_ADD", "register:40f0:8", ["const:b7c388:8", "const:4:8"]]
- 00b7c388 ["CALL", null, ["callee:00c5da80:8"]]
+ 00b7c60c ["INT_ADD", "register:40f0:8", ["const:b7c60c:8", "const:4:8"]]
+ 00b7c60c ["CALL", null, ["callee:00c5da80:8"]]
- 00b7c388 bytes 1a850394
+ 00b7c60c bytes 1d850394
- 00b7c3c4 ["COPY", "register:4050:8", ["const:b7c3d8:8"]]
+ 00b7c648 ["COPY", "register:4050:8", ["const:b7c65c:8"]]
- 00b7c3c4 bytes aa000010
+ 00b7c648 bytes aa000010
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9d5d1956a881466db315abc542915228"></a>

### [`00b7dad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7d/00b7dad8.md) → [`00b7dd5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7d/00b7dd5c.md) _ZN11flatbuffers6Parser9ParseHashERNS_5ValueEPNS_8FieldDefE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5d850`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d850.md) · 呼出先 11件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5c8f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c8f0.md) [`00c5d080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d080.md) [`00c5d090`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d090.md)
- 新版 呼出元 1件 [`00c5dae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dae0.md) · 呼出先 11件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5cb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb80.md) [`00c5d310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d310.md) [`00c5d320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d320.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 91.75% / 新版 91.75%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b7dea8",
      "incomplete_value": false,
      "site": "00b7deb0",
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
            "const:734:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b7dc24",
      "incomplete_value": false,
      "site": "00b7dc2c",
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
            "const:7bf:8"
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
      "definition_site": "00b7dedc",
      "incomplete_value": false,
      "site": "00b7dee4",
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
            "const:72b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b7dc58",
      "incomplete_value": false,
      "site": "00b7dc60",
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
            "const:7b6:8"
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
      "definition_site": "00b7df10",
      "incomplete_value": false,
      "site": "00b7df18",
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
            "const:72b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b7dc8c",
      "incomplete_value": false,
      "site": "00b7dc94",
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
            "const:7b6:8"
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
      "00b7ddf8",
      "DATA",
      [
        "storage",
        "0030e206",
        "switchD_00b7db7c::switchdataD_0030e206",
        "byte"
      ]
    ],
    [
      "00b7dea8",
      "PARAM",
      [
        "storage",
        "002b07bf",
        null,
        "string"
      ]
    ],
    [
      "00b7dedc",
      "PARAM",
      [
        "storage",
        "002b07b6",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b7ddf8",
      "DATA",
      [
        "storage",
        "0030e206",
        "switchD_00b7de00::switchdataD_0030e206",
        "byte"
      ]
    ],
    [
      "00b7dea8",
      "PARAM",
      [
        "storage",
        "002b0734",
        null,
        "string"
      ]
    ],
    [
      "00b7dedc",
      "PARAM",
      [
        "storage",
        "002b072b",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b7dc2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7d/00b7dad8.md#insn-00b7dc2c) · [`00b7dc60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7d/00b7dad8.md#insn-00b7dc60) · [`00b7dc94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7d/00b7dad8.md#insn-00b7dc94)
- 新版 [`00b7deb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7d/00b7dd5c.md#insn-00b7deb0) · [`00b7dee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7d/00b7dd5c.md#insn-00b7dee4) · [`00b7df18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7d/00b7dd5c.md#insn-00b7df18)

~~~diff
- 00b7dc2c ["INT_ADD", "register:40f0:8", ["const:b7dc2c:8", "const:4:8"]]
- 00b7dc2c ["CALL", null, ["callee:00c5cb80:8"]]
+ 00b7deb0 ["INT_ADD", "register:40f0:8", ["const:b7deb0:8", "const:4:8"]]
+ 00b7deb0 ["CALL", null, ["callee:00c5cb80:8"]]
- 00b7dc2c bytes 317b0394
+ 00b7deb0 bytes 347b0394
- 00b7dc60 ["INT_ADD", "register:40f0:8", ["const:b7dc60:8", "const:4:8"]]
- 00b7dc60 ["CALL", null, ["callee:00c5cb80:8"]]
+ 00b7dee4 ["INT_ADD", "register:40f0:8", ["const:b7dee4:8", "const:4:8"]]
+ 00b7dee4 ["CALL", null, ["callee:00c5cb80:8"]]
- 00b7dc60 bytes 247b0394
+ 00b7dee4 bytes 277b0394
- 00b7dc94 ["INT_ADD", "register:40f0:8", ["const:b7dc94:8", "const:4:8"]]
- 00b7dc94 ["CALL", null, ["callee:00c5cb80:8"]]
+ 00b7df18 ["INT_ADD", "register:40f0:8", ["const:b7df18:8", "const:4:8"]]
+ 00b7df18 ["CALL", null, ["callee:00c5cb80:8"]]
- 00b7dc94 bytes 177b0394
+ 00b7df18 bytes 1a7b0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e9deaa5b1fa300c823ce9d5959b89c7f"></a>

### [`00b7e1c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7e/00b7e1c0.md) → [`00b7e444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7e/00b7e444.md) FUN_00b7e444

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 4件 [`00b764d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b76/00b764d0.md) [`00b79e94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b79/00b79e94.md) [`00b7c308`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7c/00b7c308.md) [`00b7d08c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7d/00b7d08c.md) · 呼出先 12件 [`00b99130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99130.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md)
- 新版 呼出元 4件 [`00b76754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b76/00b76754.md) [`00b7a118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7a/00b7a118.md) [`00b7c58c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7c/00b7c58c.md) [`00b7d310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7d/00b7d310.md) · 呼出先 12件 [`00b993b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b993b4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.25% / 新版 98.25%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b7e6e4",
      "incomplete_value": false,
      "site": "00b7e6f8",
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
            "const:dac:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b7e460",
      "incomplete_value": false,
      "site": "00b7e474",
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
            "const:ecb:8"
          ]
        ]
      ]
    },
    "ordinal": 14,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b7e708",
      "incomplete_value": false,
      "site": "00b7e728",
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
            "const:e7d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b7e484",
      "incomplete_value": false,
      "site": "00b7e4a4",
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
            "const:f9c:8"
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
      "00b7e484",
      "READ",
      [
        "storage",
        "00c9c8d0",
        null,
        "pointer"
      ]
    ],
    [
      "00b7e4c8",
      "READ",
      [
        "storage",
        "011272a0",
        "_ZN11flatbuffers13ClassicLocale9instance_E",
        "undefined8"
      ]
    ],
    [
      "00b7e4dc",
      "READ",
      [
        "storage",
        "011272a0",
        "_ZN11flatbuffers13ClassicLocale9instance_E",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b7e484",
      "READ",
      [
        "storage",
        "00c9cb60",
        null,
        "pointer"
      ]
    ],
    [
      "00b7e4c8",
      "READ",
      [
        "storage",
        "01127520",
        "_ZN11flatbuffers13ClassicLocale9instance_E",
        "undefined8"
      ]
    ],
    [
      "00b7e4dc",
      "READ",
      [
        "storage",
        "01127520",
        "_ZN11flatbuffers13ClassicLocale9instance_E",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b7e474`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7e/00b7e1c0.md#insn-00b7e474) · [`00b7e4a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7e/00b7e1c0.md#insn-00b7e4a4) · [`00b7e200`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7e/00b7e1c0.md#insn-00b7e200)
- 新版 [`00b7e6f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7e/00b7e444.md#insn-00b7e6f8) · [`00b7e728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7e/00b7e444.md#insn-00b7e728) · [`00b7e484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7e/00b7e444.md#insn-00b7e484)

~~~diff
- 00b7e474 ["INT_ADD", "register:40f0:8", ["const:b7e474:8", "const:4:8"]]
- 00b7e474 ["CALL", null, ["callee:00c5a300:8"]]
+ 00b7e6f8 ["INT_ADD", "register:40f0:8", ["const:b7e6f8:8", "const:4:8"]]
+ 00b7e6f8 ["CALL", null, ["callee:00c5a300:8"]]
- 00b7e474 bytes ff6e0394
+ 00b7e6f8 bytes 026f0394
- 00b7e4a4 ["INT_ADD", "register:40f0:8", ["const:b7e4a4:8", "const:4:8"]]
- 00b7e4a4 ["CALL", null, ["callee:00c592b0:8"]]
+ 00b7e728 ["INT_ADD", "register:40f0:8", ["const:b7e728:8", "const:4:8"]]
+ 00b7e728 ["CALL", null, ["callee:00c592b0:8"]]
- 00b7e4a4 bytes df6a0394
+ 00b7e728 bytes e26a0394
- 00b7e200 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:8d0:8"]]
- 00b7e200 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b7e484 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:b60:8"]]
+ 00b7e484 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b7e200 bytes 086944f9
+ 00b7e484 bytes 08b145f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-be008e5cce6f4f6c9425f61328abaeeb"></a>

### [`00b7e718`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7e/00b7e718.md) → [`00b7e99c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7e/00b7e99c.md) FUN_00b7e99c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 4件 [`00b764d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b76/00b764d0.md) [`00b79e94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b79/00b79e94.md) [`00b7c308`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7c/00b7c308.md) [`00b7d08c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7d/00b7d08c.md) · 呼出先 12件 [`00b992d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b992d0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md)
- 新版 呼出元 4件 [`00b76754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b76/00b76754.md) [`00b7a118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7a/00b7a118.md) [`00b7c58c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7c/00b7c58c.md) [`00b7d310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7d/00b7d310.md) · 呼出先 12件 [`00b99554`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b99554.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.25% / 新版 98.25%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b7eb30",
      "incomplete_value": false,
      "site": "00b7eb44",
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
            "const:dac:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b7e8ac",
      "incomplete_value": false,
      "site": "00b7e8c0",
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
            "const:ecb:8"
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
      "definition_site": "00b7eb54",
      "incomplete_value": false,
      "site": "00b7eb74",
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
            "const:e7d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b7e8d0",
      "incomplete_value": false,
      "site": "00b7e8f0",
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
            "const:f9c:8"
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
      "definition_site": "00b7ec3c",
      "incomplete_value": false,
      "site": "00b7ec50",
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
            "const:dac:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b7e9b8",
      "incomplete_value": false,
      "site": "00b7e9cc",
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
            "const:ecb:8"
          ]
        ]
      ]
    },
    "ordinal": 14,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b7e9dc",
      "READ",
      [
        "storage",
        "00c9c8d0",
        null,
        "pointer"
      ]
    ],
    [
      "00b7ea20",
      "READ",
      [
        "storage",
        "011272a0",
        "_ZN11flatbuffers13ClassicLocale9instance_E",
        "undefined8"
      ]
    ],
    [
      "00b7ea34",
      "READ",
      [
        "storage",
        "011272a0",
        "_ZN11flatbuffers13ClassicLocale9instance_E",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b7e9dc",
      "READ",
      [
        "storage",
        "00c9cb60",
        null,
        "pointer"
      ]
    ],
    [
      "00b7ea20",
      "READ",
      [
        "storage",
        "01127520",
        "_ZN11flatbuffers13ClassicLocale9instance_E",
        "undefined8"
      ]
    ],
    [
      "00b7ea34",
      "READ",
      [
        "storage",
        "01127520",
        "_ZN11flatbuffers13ClassicLocale9instance_E",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b7e8c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7e/00b7e718.md#insn-00b7e8c0) · [`00b7e8f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7e/00b7e718.md#insn-00b7e8f0) · [`00b7e9cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7e/00b7e718.md#insn-00b7e9cc)
- 新版 [`00b7eb44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7e/00b7e99c.md#insn-00b7eb44) · [`00b7eb74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7e/00b7e99c.md#insn-00b7eb74) · [`00b7ec50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7e/00b7e99c.md#insn-00b7ec50)

~~~diff
- 00b7e8c0 ["INT_ADD", "register:40f0:8", ["const:b7e8c0:8", "const:4:8"]]
- 00b7e8c0 ["CALL", null, ["callee:00c5a300:8"]]
+ 00b7eb44 ["INT_ADD", "register:40f0:8", ["const:b7eb44:8", "const:4:8"]]
+ 00b7eb44 ["CALL", null, ["callee:00c5a300:8"]]
- 00b7e8c0 bytes ec6d0394
+ 00b7eb44 bytes ef6d0394
- 00b7e8f0 ["INT_ADD", "register:40f0:8", ["const:b7e8f0:8", "const:4:8"]]
- 00b7e8f0 ["CALL", null, ["callee:00c592b0:8"]]
+ 00b7eb74 ["INT_ADD", "register:40f0:8", ["const:b7eb74:8", "const:4:8"]]
+ 00b7eb74 ["CALL", null, ["callee:00c592b0:8"]]
- 00b7e8f0 bytes cc690394
+ 00b7eb74 bytes cf690394
- 00b7e9cc ["INT_ADD", "register:40f0:8", ["const:b7e9cc:8", "const:4:8"]]
- 00b7e9cc ["CALL", null, ["callee:00c5a300:8"]]
+ 00b7ec50 ["INT_ADD", "register:40f0:8", ["const:b7ec50:8", "const:4:8"]]
+ 00b7ec50 ["CALL", null, ["callee:00c5a300:8"]]
- 00b7e9cc bytes a96d0394
+ 00b7ec50 bytes ac6d0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f52d613b585a5db93ed01c3b2fddeb3c"></a>

### [`00b7eedc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7e/00b7eedc.md) → [`00b7f160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7f/00b7f160.md) FUN_00b7f160

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 4件 [`00b764d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b76/00b764d0.md) [`00b79e94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b79/00b79e94.md) [`00b7c308`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7c/00b7c308.md) [`00b7d08c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7d/00b7d08c.md) · 呼出先 12件 [`00b99610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99610.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md)
- 新版 呼出元 4件 [`00b76754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b76/00b76754.md) [`00b7a118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7a/00b7a118.md) [`00b7c58c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7c/00b7c58c.md) [`00b7d310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7d/00b7d310.md) · 呼出先 12件 [`00b99894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b99894.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.25% / 新版 98.25%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b7f318",
      "incomplete_value": false,
      "site": "00b7f338",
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
            "const:e7d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b7f094",
      "incomplete_value": false,
      "site": "00b7f0b4",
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
            "const:f9c:8"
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
      "definition_site": "00b7f400",
      "incomplete_value": false,
      "site": "00b7f414",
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
            "const:dac:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b7f17c",
      "incomplete_value": false,
      "site": "00b7f190",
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
            "const:ecb:8"
          ]
        ]
      ]
    },
    "ordinal": 14,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b7f424",
      "incomplete_value": false,
      "site": "00b7f444",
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
            "const:e7d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b7f1a0",
      "incomplete_value": false,
      "site": "00b7f1c0",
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
            "const:f9c:8"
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
      "00b7f1a0",
      "READ",
      [
        "storage",
        "00c9c8d0",
        null,
        "pointer"
      ]
    ],
    [
      "00b7f1e4",
      "READ",
      [
        "storage",
        "011272a0",
        "_ZN11flatbuffers13ClassicLocale9instance_E",
        "undefined8"
      ]
    ],
    [
      "00b7f1f8",
      "READ",
      [
        "storage",
        "011272a0",
        "_ZN11flatbuffers13ClassicLocale9instance_E",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b7f1a0",
      "READ",
      [
        "storage",
        "00c9cb60",
        null,
        "pointer"
      ]
    ],
    [
      "00b7f1e4",
      "READ",
      [
        "storage",
        "01127520",
        "_ZN11flatbuffers13ClassicLocale9instance_E",
        "undefined8"
      ]
    ],
    [
      "00b7f1f8",
      "READ",
      [
        "storage",
        "01127520",
        "_ZN11flatbuffers13ClassicLocale9instance_E",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b7f0b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7e/00b7eedc.md#insn-00b7f0b4) · [`00b7f190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7e/00b7eedc.md#insn-00b7f190) · [`00b7f1c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7e/00b7eedc.md#insn-00b7f1c0)
- 新版 [`00b7f338`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7f/00b7f160.md#insn-00b7f338) · [`00b7f414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7f/00b7f160.md#insn-00b7f414) · [`00b7f444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7f/00b7f160.md#insn-00b7f444)

~~~diff
- 00b7f0b4 ["INT_ADD", "register:40f0:8", ["const:b7f0b4:8", "const:4:8"]]
- 00b7f0b4 ["CALL", null, ["callee:00c592b0:8"]]
+ 00b7f338 ["INT_ADD", "register:40f0:8", ["const:b7f338:8", "const:4:8"]]
+ 00b7f338 ["CALL", null, ["callee:00c592b0:8"]]
- 00b7f0b4 bytes db670394
+ 00b7f338 bytes de670394
- 00b7f190 ["INT_ADD", "register:40f0:8", ["const:b7f190:8", "const:4:8"]]
- 00b7f190 ["CALL", null, ["callee:00c5a300:8"]]
+ 00b7f414 ["INT_ADD", "register:40f0:8", ["const:b7f414:8", "const:4:8"]]
+ 00b7f414 ["CALL", null, ["callee:00c5a300:8"]]
- 00b7f190 bytes b86b0394
+ 00b7f414 bytes bb6b0394
- 00b7f1c0 ["INT_ADD", "register:40f0:8", ["const:b7f1c0:8", "const:4:8"]]
- 00b7f1c0 ["CALL", null, ["callee:00c592b0:8"]]
+ 00b7f444 ["INT_ADD", "register:40f0:8", ["const:b7f444:8", "const:4:8"]]
+ 00b7f444 ["CALL", null, ["callee:00c592b0:8"]]
- 00b7f1c0 bytes 98670394
+ 00b7f444 bytes 9b670394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5abaa19b077b22c23aa9d1421d21e15d"></a>

### [`00b7f520`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7f/00b7f520.md) → [`00b7f7a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7f/00b7f7a4.md) FUN_00b7f7a4

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 4件 [`00b764d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b76/00b764d0.md) [`00b79e94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b79/00b79e94.md) [`00b7c308`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7c/00b7c308.md) [`00b7d08c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7d/00b7d08c.md) · 呼出先 12件 [`00b99950`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99950.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md)
- 新版 呼出元 4件 [`00b76754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b76/00b76754.md) [`00b7a118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7a/00b7a118.md) [`00b7c58c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7c/00b7c58c.md) [`00b7d310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7d/00b7d310.md) · 呼出先 12件 [`00b99bd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b99bd4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.39% / 新版 98.39%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b7f8b0",
      "incomplete_value": false,
      "site": "00b7f8c4",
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
            "const:dac:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b7f62c",
      "incomplete_value": false,
      "site": "00b7f640",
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
            "const:ecb:8"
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
      "definition_site": "00b7f8d4",
      "incomplete_value": false,
      "site": "00b7f8f4",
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
            "const:e7d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b7f650",
      "incomplete_value": false,
      "site": "00b7f670",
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
            "const:f9c:8"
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
      "definition_site": "00b7fa78",
      "incomplete_value": true,
      "site": "00b7fa8c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4010:8"
          ],
          [
            "leaf",
            "const:dac:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b7f7f4",
      "incomplete_value": true,
      "site": "00b7f808",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4010:8"
          ],
          [
            "leaf",
            "const:ecb:8"
          ]
        ]
      ]
    },
    "ordinal": 20,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b7f8b0",
      "PARAM",
      [
        "storage",
        "002b6ecb",
        null,
        "string"
      ]
    ],
    [
      "00b7f8d4",
      "PARAM",
      [
        "storage",
        "002b5f9c",
        null,
        null
      ]
    ],
    [
      "00b7fa78",
      "PARAM",
      [
        "storage",
        "002b6ecb",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b7f8b0",
      "PARAM",
      [
        "storage",
        "002b6dac",
        null,
        "string"
      ]
    ],
    [
      "00b7f8d4",
      "PARAM",
      [
        "storage",
        "002b5e7d",
        null,
        null
      ]
    ],
    [
      "00b7fa78",
      "PARAM",
      [
        "storage",
        "002b6dac",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b7f640`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7f/00b7f520.md#insn-00b7f640) · [`00b7f670`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7f/00b7f520.md#insn-00b7f670) · [`00b7f808`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7f/00b7f520.md#insn-00b7f808)
- 新版 [`00b7f8c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7f/00b7f7a4.md#insn-00b7f8c4) · [`00b7f8f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7f/00b7f7a4.md#insn-00b7f8f4) · [`00b7fa8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7f/00b7f7a4.md#insn-00b7fa8c)

~~~diff
- 00b7f640 ["INT_ADD", "register:40f0:8", ["const:b7f640:8", "const:4:8"]]
- 00b7f640 ["CALL", null, ["callee:00c5a300:8"]]
+ 00b7f8c4 ["INT_ADD", "register:40f0:8", ["const:b7f8c4:8", "const:4:8"]]
+ 00b7f8c4 ["CALL", null, ["callee:00c5a300:8"]]
- 00b7f640 bytes 8c6a0394
+ 00b7f8c4 bytes 8f6a0394
- 00b7f670 ["INT_ADD", "register:40f0:8", ["const:b7f670:8", "const:4:8"]]
- 00b7f670 ["CALL", null, ["callee:00c592b0:8"]]
+ 00b7f8f4 ["INT_ADD", "register:40f0:8", ["const:b7f8f4:8", "const:4:8"]]
+ 00b7f8f4 ["CALL", null, ["callee:00c592b0:8"]]
- 00b7f670 bytes 6c660394
+ 00b7f8f4 bytes 6f660394
- 00b7f808 ["INT_ADD", "register:40f0:8", ["const:b7f808:8", "const:4:8"]]
- 00b7f808 ["CALL", null, ["callee:00c5a300:8"]]
+ 00b7fa8c ["INT_ADD", "register:40f0:8", ["const:b7fa8c:8", "const:4:8"]]
+ 00b7fa8c ["CALL", null, ["callee:00c5a300:8"]]
- 00b7f808 bytes 1a6a0394
+ 00b7fa8c bytes 1d6a0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d2ae359cf47dc18836e503a7facb087c"></a>

### [`00b7f9e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7f/00b7f9e4.md) → [`00b7fc68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7f/00b7fc68.md) FUN_00b7fc68

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 4件 [`00b764d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b76/00b764d0.md) [`00b79e94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b79/00b79e94.md) [`00b7c308`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7c/00b7c308.md) [`00b7d08c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7d/00b7d08c.md) · 呼出先 12件 [`00b99af0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99af0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md)
- 新版 呼出元 4件 [`00b76754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b76/00b76754.md) [`00b7a118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7a/00b7a118.md) [`00b7c58c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7c/00b7c58c.md) [`00b7d310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7d/00b7d310.md) · 呼出先 12件 [`00b99d74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b99d74.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.51% / 新版 98.51%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b7fd88",
      "incomplete_value": false,
      "site": "00b7fd9c",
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
            "const:dac:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b7fb04",
      "incomplete_value": false,
      "site": "00b7fb18",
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
            "const:ecb:8"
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
      "definition_site": "00b7fdac",
      "incomplete_value": false,
      "site": "00b7fdcc",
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
            "const:e7d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b7fb28",
      "incomplete_value": false,
      "site": "00b7fb48",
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
            "const:f9c:8"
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
      "definition_site": "00b7ff8c",
      "incomplete_value": false,
      "site": "00b7ffa0",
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
            "const:dac:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b7fd08",
      "incomplete_value": false,
      "site": "00b7fd1c",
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
            "const:ecb:8"
          ]
        ]
      ]
    },
    "ordinal": 20,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b7fd88",
      "PARAM",
      [
        "storage",
        "002b6ecb",
        null,
        "string"
      ]
    ],
    [
      "00b7fdac",
      "PARAM",
      [
        "storage",
        "002b5f9c",
        null,
        null
      ]
    ],
    [
      "00b7ff8c",
      "PARAM",
      [
        "storage",
        "002b6ecb",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b7fd88",
      "PARAM",
      [
        "storage",
        "002b6dac",
        null,
        "string"
      ]
    ],
    [
      "00b7fdac",
      "PARAM",
      [
        "storage",
        "002b5e7d",
        null,
        null
      ]
    ],
    [
      "00b7ff8c",
      "PARAM",
      [
        "storage",
        "002b6dac",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b7fa98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7f/00b7f9e4.md#insn-00b7fa98) · [`00b7fb18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7f/00b7f9e4.md#insn-00b7fb18) · [`00b7fb48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7f/00b7f9e4.md#insn-00b7fb48)
- 新版 [`00b7fd1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7f/00b7fc68.md#insn-00b7fd1c) · [`00b7fd9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7f/00b7fc68.md#insn-00b7fd9c) · [`00b7fdcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7f/00b7fc68.md#insn-00b7fdcc)

~~~diff
- 00b7fa98 ["INT_ADD", "register:40f0:8", ["const:b7fa98:8", "const:4:8"]]
- 00b7fa98 ["CALL", null, ["callee:00c59310:8"]]
+ 00b7fd1c ["INT_ADD", "register:40f0:8", ["const:b7fd1c:8", "const:4:8"]]
+ 00b7fd1c ["CALL", null, ["callee:00c59310:8"]]
- 00b7fa98 bytes 7a650394
+ 00b7fd1c bytes 7d650394
- 00b7fb18 ["INT_ADD", "register:40f0:8", ["const:b7fb18:8", "const:4:8"]]
- 00b7fb18 ["CALL", null, ["callee:00c5a300:8"]]
+ 00b7fd9c ["INT_ADD", "register:40f0:8", ["const:b7fd9c:8", "const:4:8"]]
+ 00b7fd9c ["CALL", null, ["callee:00c5a300:8"]]
- 00b7fb18 bytes 56690394
+ 00b7fd9c bytes 59690394
- 00b7fb48 ["INT_ADD", "register:40f0:8", ["const:b7fb48:8", "const:4:8"]]
- 00b7fb48 ["CALL", null, ["callee:00c592b0:8"]]
+ 00b7fdcc ["INT_ADD", "register:40f0:8", ["const:b7fdcc:8", "const:4:8"]]
+ 00b7fdcc ["CALL", null, ["callee:00c592b0:8"]]
- 00b7fb48 bytes 36650394
+ 00b7fdcc bytes 39650394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-486e8984704d3ea35373354a74a8a0e0"></a>

### [`00b7fef8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7f/00b7fef8.md) → [`00b8017c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b8017c.md) FUN_00b8017c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 4件 [`00b764d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b76/00b764d0.md) [`00b79e94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b79/00b79e94.md) [`00b7c308`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7c/00b7c308.md) [`00b7d08c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7d/00b7d08c.md) · 呼出先 11件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md)
- 新版 呼出元 4件 [`00b76754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b76/00b76754.md) [`00b7a118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7a/00b7a118.md) [`00b7c58c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7c/00b7c58c.md) [`00b7d310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7d/00b7d310.md) · 呼出先 11件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.43% / 新版 98.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b8024c",
      "incomplete_value": false,
      "site": "00b80260",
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
            "const:dac:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b7ffc8",
      "incomplete_value": false,
      "site": "00b7ffdc",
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
            "const:ecb:8"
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
      "definition_site": "00b80270",
      "incomplete_value": false,
      "site": "00b80290",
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
            "const:e7d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b7ffec",
      "incomplete_value": false,
      "site": "00b8000c",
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
            "const:f9c:8"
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
      "00b8024c",
      "PARAM",
      [
        "storage",
        "002b6ecb",
        null,
        "string"
      ]
    ],
    [
      "00b80270",
      "PARAM",
      [
        "storage",
        "002b5f9c",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b8024c",
      "PARAM",
      [
        "storage",
        "002b6dac",
        null,
        "string"
      ]
    ],
    [
      "00b80270",
      "PARAM",
      [
        "storage",
        "002b5e7d",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b7ffdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7f/00b7fef8.md#insn-00b7ffdc) · [`00b8000c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7f/00b7fef8.md#insn-00b8000c) · [`00b7ff38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7f/00b7fef8.md#insn-00b7ff38)
- 新版 [`00b80260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b8017c.md#insn-00b80260) · [`00b80290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b8017c.md#insn-00b80290) · [`00b801bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b8017c.md#insn-00b801bc)

~~~diff
- 00b7ffdc ["INT_ADD", "register:40f0:8", ["const:b7ffdc:8", "const:4:8"]]
- 00b7ffdc ["CALL", null, ["callee:00c5a300:8"]]
+ 00b80260 ["INT_ADD", "register:40f0:8", ["const:b80260:8", "const:4:8"]]
+ 00b80260 ["CALL", null, ["callee:00c5a300:8"]]
- 00b7ffdc bytes 25680394
+ 00b80260 bytes 28680394
- 00b8000c ["INT_ADD", "register:40f0:8", ["const:b8000c:8", "const:4:8"]]
- 00b8000c ["CALL", null, ["callee:00c592b0:8"]]
+ 00b80290 ["INT_ADD", "register:40f0:8", ["const:b80290:8", "const:4:8"]]
+ 00b80290 ["CALL", null, ["callee:00c592b0:8"]]
- 00b8000c bytes 05640394
+ 00b80290 bytes 08640394
- 00b7ff38 ["INT_ADD", "register:40f0:8", ["const:b7ff38:8", "const:4:8"]]
- 00b7ff38 ["CALL", null, ["callee:00c598e0:8"]]
+ 00b801bc ["INT_ADD", "register:40f0:8", ["const:b801bc:8", "const:4:8"]]
+ 00b801bc ["CALL", null, ["callee:00c598e0:8"]]
- 00b7ff38 bytes c6650394
+ 00b801bc bytes c9650394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-98d5dd7e847f1d06392b4a33c2bb68d6"></a>

### [`00b801d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b80/00b801d8.md) → [`00b8045c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b8045c.md) FUN_00b8045c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 5件 [`00b764d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b76/00b764d0.md) [`00b79e94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b79/00b79e94.md) [`00b7c308`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7c/00b7c308.md) [`00b7d08c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7d/00b7d08c.md) [`00b827fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b82/00b827fc.md) · 呼出先 11件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md)
- 新版 呼出元 5件 [`00b76754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b76/00b76754.md) [`00b7a118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7a/00b7a118.md) [`00b7c58c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7c/00b7c58c.md) [`00b7d310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7d/00b7d310.md) [`00b82a80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b82/00b82a80.md) · 呼出先 11件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.46% / 新版 98.46%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b8052c",
      "incomplete_value": false,
      "site": "00b80540",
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
            "const:dac:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b802a8",
      "incomplete_value": false,
      "site": "00b802bc",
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
            "const:ecb:8"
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
      "definition_site": "00b80550",
      "incomplete_value": false,
      "site": "00b80570",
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
            "const:e7d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b802cc",
      "incomplete_value": false,
      "site": "00b802ec",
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
            "const:f9c:8"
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
      "00b8052c",
      "PARAM",
      [
        "storage",
        "002b6ecb",
        null,
        "string"
      ]
    ],
    [
      "00b80550",
      "PARAM",
      [
        "storage",
        "002b5f9c",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b8052c",
      "PARAM",
      [
        "storage",
        "002b6dac",
        null,
        "string"
      ]
    ],
    [
      "00b80550",
      "PARAM",
      [
        "storage",
        "002b5e7d",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b802bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b80/00b801d8.md#insn-00b802bc) · [`00b802ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b80/00b801d8.md#insn-00b802ec) · [`00b80218`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b80/00b801d8.md#insn-00b80218)
- 新版 [`00b80540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b8045c.md#insn-00b80540) · [`00b80570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b8045c.md#insn-00b80570) · [`00b8049c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b8045c.md#insn-00b8049c)

~~~diff
- 00b802bc ["INT_ADD", "register:40f0:8", ["const:b802bc:8", "const:4:8"]]
- 00b802bc ["CALL", null, ["callee:00c5a300:8"]]
+ 00b80540 ["INT_ADD", "register:40f0:8", ["const:b80540:8", "const:4:8"]]
+ 00b80540 ["CALL", null, ["callee:00c5a300:8"]]
- 00b802bc bytes 6d670394
+ 00b80540 bytes 70670394
- 00b802ec ["INT_ADD", "register:40f0:8", ["const:b802ec:8", "const:4:8"]]
- 00b802ec ["CALL", null, ["callee:00c592b0:8"]]
+ 00b80570 ["INT_ADD", "register:40f0:8", ["const:b80570:8", "const:4:8"]]
+ 00b80570 ["CALL", null, ["callee:00c592b0:8"]]
- 00b802ec bytes 4d630394
+ 00b80570 bytes 50630394
- 00b80218 ["INT_ADD", "register:40f0:8", ["const:b80218:8", "const:4:8"]]
- 00b80218 ["CALL", null, ["callee:00c598f0:8"]]
+ 00b8049c ["INT_ADD", "register:40f0:8", ["const:b8049c:8", "const:4:8"]]
+ 00b8049c ["CALL", null, ["callee:00c598f0:8"]]
- 00b80218 bytes 12650394
+ 00b8049c bytes 15650394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-681c835b01d92fff087578d4aa4f3730"></a>

### [`00b808f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b80/00b808f4.md) → [`00b80b78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b80b78.md) _ZN11flatbuffers6Parser19ParseAlignAttributeERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEmPm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5d720`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d720.md) · 呼出先 8件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md) [`00c59150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59150.md) [`00c5d080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d080.md)
- 新版 呼出元 1件 [`00c5d9b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d9b0.md) · 呼出先 8件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md) [`00c5d310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d310.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.53% / 新版 98.53%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b80c98",
      "incomplete_value": false,
      "site": "00b80ca8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a2000:8"
          ],
          [
            "leaf",
            "const:b22:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b80a14",
      "incomplete_value": false,
      "site": "00b80a24",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a2000:8"
          ],
          [
            "leaf",
            "const:bad:8"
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
      "definition_site": "00b80cb0",
      "incomplete_value": false,
      "site": "00b80cbc",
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
            "const:fa7:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b80a2c",
      "incomplete_value": false,
      "site": "00b80a38",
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
            "const:4a:8"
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
      "definition_site": "00b80d18",
      "incomplete_value": false,
      "site": "00b80d34",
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
            "const:b69:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b80a94",
      "incomplete_value": false,
      "site": "00b80ab0",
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
            "const:bf4:8"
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
      "00b80c0c",
      "READ",
      [
        "storage",
        "00c9c8d0",
        null,
        "pointer"
      ]
    ],
    [
      "00b80c24",
      "READ",
      [
        "storage",
        "00c9c8d0",
        null,
        "pointer"
      ]
    ],
    [
      "00b80c34",
      "READ",
      [
        "storage",
        "011272a0",
        "_ZN11flatbuffers13ClassicLocale9instance_E",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b80c0c",
      "READ",
      [
        "storage",
        "00c9cb60",
        null,
        "pointer"
      ]
    ],
    [
      "00b80c24",
      "READ",
      [
        "storage",
        "00c9cb60",
        null,
        "pointer"
      ]
    ],
    [
      "00b80c34",
      "READ",
      [
        "storage",
        "01127520",
        "_ZN11flatbuffers13ClassicLocale9instance_E",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b80a24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b80/00b808f4.md#insn-00b80a24) · [`00b80a38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b80/00b808f4.md#insn-00b80a38) · [`00b80ab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b80/00b808f4.md#insn-00b80ab0)
- 新版 [`00b80ca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b80b78.md#insn-00b80ca8) · [`00b80cbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b80b78.md#insn-00b80cbc) · [`00b80d34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b80b78.md#insn-00b80d34)

~~~diff
- 00b80a24 ["INT_ADD", "register:40f0:8", ["const:b80a24:8", "const:4:8"]]
- 00b80a24 ["CALL", null, ["callee:00c593e0:8"]]
+ 00b80ca8 ["INT_ADD", "register:40f0:8", ["const:b80ca8:8", "const:4:8"]]
+ 00b80ca8 ["CALL", null, ["callee:00c593e0:8"]]
- 00b80a24 bytes cb610394
+ 00b80ca8 bytes ce610394
- 00b80a38 ["INT_ADD", "register:40f0:8", ["const:b80a38:8", "const:4:8"]]
- 00b80a38 ["CALL", null, ["callee:00c592b0:8"]]
+ 00b80cbc ["INT_ADD", "register:40f0:8", ["const:b80cbc:8", "const:4:8"]]
+ 00b80cbc ["CALL", null, ["callee:00c592b0:8"]]
- 00b80a38 bytes 7a610394
+ 00b80cbc bytes 7d610394
- 00b80ab0 ["INT_ADD", "register:40f0:8", ["const:b80ab0:8", "const:4:8"]]
- 00b80ab0 ["CALL", null, ["callee:00c592b0:8"]]
+ 00b80d34 ["INT_ADD", "register:40f0:8", ["const:b80d34:8", "const:4:8"]]
+ 00b80d34 ["CALL", null, ["callee:00c592b0:8"]]
- 00b80ab0 bytes 5c610394
+ 00b80d34 bytes 5f610394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ed494b76d67831a9ad7981a7464cef6e"></a>

### [`00b80c24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b80/00b80c24.md) → [`00b80ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b80ea8.md) _ZN11flatbuffers11NumToStringImEENSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEET_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5d0b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d0b0.md) · 呼出先 8件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59250.md) [`00c59280`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59280.md) [`00c592a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c592a0.md)
- 新版 呼出元 1件 [`00c5d340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d340.md) · 呼出先 8件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c594e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c594e0.md) [`00c59510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59510.md) [`00c59530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59530.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.11% / 新版 91.11%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b80f00",
      "incomplete_value": true,
      "site": "00b80f14",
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
      "definition_site": "00b80c7c",
      "incomplete_value": true,
      "site": "00b80c90",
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
    "ordinal": 15,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b80ef8",
      "incomplete_value": true,
      "site": "00b80f18",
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
      "definition_site": "00b80c74",
      "incomplete_value": true,
      "site": "00b80c94",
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
    "ordinal": 16,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b80f88",
      "incomplete_value": true,
      "site": "00b80f94",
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
      "definition_site": "00b80d04",
      "incomplete_value": true,
      "site": "00b80d10",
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
      "00b80ed8",
      "READ",
      [
        "storage",
        "00c9bcb8",
        null,
        "pointer"
      ]
    ],
    [
      "00b80edc",
      "READ",
      [
        "storage",
        "00c9c8e0",
        null,
        "pointer"
      ]
    ],
    [
      "00b80f14",
      "DATA",
      [
        "storage",
        "00c91c70",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b80ed8",
      "READ",
      [
        "storage",
        "00c9bf48",
        null,
        "pointer"
      ]
    ],
    [
      "00b80edc",
      "READ",
      [
        "storage",
        "00c9cb70",
        null,
        "pointer"
      ]
    ],
    [
      "00b80f14",
      "DATA",
      [
        "storage",
        "00c91f00",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b80c54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b80/00b80c24.md#insn-00b80c54) · [`00b80c58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b80/00b80c24.md#insn-00b80c58) · [`00b80c9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b80/00b80c24.md#insn-00b80c9c)
- 新版 [`00b80ed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b80ea8.md#insn-00b80ed8) · [`00b80edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b80ea8.md#insn-00b80edc) · [`00b80f20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b80ea8.md#insn-00b80f20)

~~~diff
- 00b80c54 ["INT_ADD", "tmp:0:8", ["register:40d0:8", "const:cb8:8"]]
- 00b80c54 ["LOAD", "register:40d0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b80ed8 ["INT_ADD", "tmp:0:8", ["register:40d0:8", "const:f48:8"]]
+ 00b80ed8 ["LOAD", "register:40d0:8", ["const:1b1:8", "tmp:0:8"]]
- 00b80c54 bytes 5a5f46f9
+ 00b80ed8 bytes 5aa747f9
- 00b80c58 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:8e0:8"]]
- 00b80c58 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b80edc ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:b70:8"]]
+ 00b80edc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b80c58 bytes 087144f9
+ 00b80edc bytes 08b945f9
- 00b80c9c ["INT_ADD", "register:40f0:8", ["const:b80c9c:8", "const:4:8"]]
- 00b80c9c ["CALL", null, ["callee:00c59510:8"]]
+ 00b80f20 ["INT_ADD", "register:40f0:8", ["const:b80f20:8", "const:4:8"]]
+ 00b80f20 ["CALL", null, ["callee:00c59510:8"]]
- 00b80c9c bytes 79610394
+ 00b80f20 bytes 7c610394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7f337bc32c1ed562ca9cf7f04aa7e0ea"></a>

### [`00b81e5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b81/00b81e5c.md) → [`00b820e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b82/00b820e0.md) _ZN11flatbuffers6Parser19ParseEnumFromStringERKNS_4TypeEPNSt6__ndk112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5d730`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d730.md) · 呼出先 11件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59070.md) [`00c59150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59150.md)
- 新版 呼出元 1件 [`00c5d9c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d9c0.md) · 呼出先 11件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59300.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.96% / 新版 96.96%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b82344",
      "incomplete_value": true,
      "site": "00b82354",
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
                "const:60b:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b820c0",
      "incomplete_value": true,
      "site": "00b820d0",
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
                "const:696:8"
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
      "definition_site": "00b82344",
      "incomplete_value": true,
      "site": "00b82354",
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
      "definition_site": "00b820c0",
      "incomplete_value": true,
      "site": "00b820d0",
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
    "ordinal": 20,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b82348",
      "incomplete_value": true,
      "site": "00b82358",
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
                "const:20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b820c4",
      "incomplete_value": true,
      "site": "00b820d4",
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
                "const:20:8"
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
      "00b82250",
      "PARAM",
      [
        "storage",
        "002ae31b",
        null,
        "string"
      ]
    ],
    [
      "00b82344",
      "READ",
      [
        "storage",
        "002b3696",
        null,
        "string"
      ]
    ],
    [
      "00b82344",
      "READ",
      [
        "storage",
        "002b36a6",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b82250",
      "PARAM",
      [
        "storage",
        "002ae290",
        null,
        "string"
      ]
    ],
    [
      "00b82344",
      "READ",
      [
        "storage",
        "002b360b",
        null,
        "string"
      ]
    ],
    [
      "00b82344",
      "READ",
      [
        "storage",
        "002b361b",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b81fd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b81/00b81e5c.md#insn-00b81fd0) · [`00b81ef8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b81/00b81e5c.md#insn-00b81ef8) · [`00b81f44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b81/00b81e5c.md#insn-00b81f44)
- 新版 [`00b82254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b82/00b820e0.md#insn-00b82254) · [`00b8217c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b82/00b820e0.md#insn-00b8217c) · [`00b821c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b82/00b820e0.md#insn-00b821c8)

~~~diff
- 00b81fd0 ["INT_ADD", "register:40f0:8", ["const:b81fd0:8", "const:4:8"]]
- 00b81fd0 ["CALL", null, ["callee:00c593e0:8"]]
+ 00b82254 ["INT_ADD", "register:40f0:8", ["const:b82254:8", "const:4:8"]]
+ 00b82254 ["CALL", null, ["callee:00c593e0:8"]]
- 00b81fd0 bytes 605c0394
+ 00b82254 bytes 635c0394
- 00b81ef8 ["INT_ADD", "register:40f0:8", ["const:b81ef8:8", "const:4:8"]]
- 00b81ef8 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b8217c ["INT_ADD", "register:40f0:8", ["const:b8217c:8", "const:4:8"]]
+ 00b8217c ["CALL", null, ["callee:00c591e0:8"]]
- 00b81ef8 bytes 165c0394
+ 00b8217c bytes 195c0394
- 00b81f44 ["INT_ADD", "register:40f0:8", ["const:b81f44:8", "const:4:8"]]
- 00b81f44 ["CALL", null, ["callee:00c59300:8"]]
+ 00b821c8 ["INT_ADD", "register:40f0:8", ["const:b821c8:8", "const:4:8"]]
+ 00b821c8 ["CALL", null, ["callee:00c59300:8"]]
- 00b81f44 bytes 4b5c0394
+ 00b821c8 bytes 4e5c0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-60ad083863b18d66beeed1e9fdf5c608"></a>

### [`00b822fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b82/00b822fc.md) → [`00b82580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b82/00b82580.md) _ZN11flatbuffers11NumToStringIsEENSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEET_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5d0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d0c0.md) · 呼出先 8件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59250.md) [`00c59280`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59280.md) [`00c59330`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`00c5d350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d350.md) · 呼出先 8件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c594e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c594e0.md) [`00c59510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59510.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.91% / 新版 87.91%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b825dc",
      "incomplete_value": true,
      "site": "00b825f0",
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
      "definition_site": "00b82358",
      "incomplete_value": true,
      "site": "00b8236c",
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
    "ordinal": 15,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b825d4",
      "incomplete_value": true,
      "site": "00b825f4",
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
      "definition_site": "00b82350",
      "incomplete_value": true,
      "site": "00b82370",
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
    "ordinal": 16,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b82664",
      "incomplete_value": true,
      "site": "00b82670",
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
      "definition_site": "00b823e0",
      "incomplete_value": true,
      "site": "00b823ec",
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
      "00b825b4",
      "READ",
      [
        "storage",
        "00c9bcb8",
        null,
        "pointer"
      ]
    ],
    [
      "00b825b8",
      "READ",
      [
        "storage",
        "00c9c8e0",
        null,
        "pointer"
      ]
    ],
    [
      "00b825f0",
      "DATA",
      [
        "storage",
        "00c91c70",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b825b4",
      "READ",
      [
        "storage",
        "00c9bf48",
        null,
        "pointer"
      ]
    ],
    [
      "00b825b8",
      "READ",
      [
        "storage",
        "00c9cb70",
        null,
        "pointer"
      ]
    ],
    [
      "00b825f0",
      "DATA",
      [
        "storage",
        "00c91f00",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b82330`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b82/00b822fc.md#insn-00b82330) · [`00b82334`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b82/00b822fc.md#insn-00b82334) · [`00b82378`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b82/00b822fc.md#insn-00b82378)
- 新版 [`00b825b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b82/00b82580.md#insn-00b825b4) · [`00b825b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b82/00b82580.md#insn-00b825b8) · [`00b825fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b82/00b82580.md#insn-00b825fc)

~~~diff
- 00b82330 ["INT_ADD", "tmp:0:8", ["register:40d0:8", "const:cb8:8"]]
- 00b82330 ["LOAD", "register:40d0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b825b4 ["INT_ADD", "tmp:0:8", ["register:40d0:8", "const:f48:8"]]
+ 00b825b4 ["LOAD", "register:40d0:8", ["const:1b1:8", "tmp:0:8"]]
- 00b82330 bytes 5a5f46f9
+ 00b825b4 bytes 5aa747f9
- 00b82334 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:8e0:8"]]
- 00b82334 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b825b8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:b70:8"]]
+ 00b825b8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b82334 bytes 087144f9
+ 00b825b8 bytes 08b945f9
- 00b82378 ["INT_ADD", "register:40f0:8", ["const:b82378:8", "const:4:8"]]
- 00b82378 ["CALL", null, ["callee:00c59510:8"]]
+ 00b825fc ["INT_ADD", "register:40f0:8", ["const:b825fc:8", "const:4:8"]]
+ 00b825fc ["CALL", null, ["callee:00c59510:8"]]
- 00b82378 bytes c25b0394
+ 00b825fc bytes c55b0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7b6842825cd594e6da17581e9a489b8e"></a>

### [`00b82468`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b82/00b82468.md) → [`00b826ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b82/00b826ec.md) _ZN11flatbuffers11NumToStringItEENSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEET_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5d0d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d0d0.md) · 呼出先 8件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59250.md) [`00c59280`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59280.md) [`00c59330`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`00c5d360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d360.md) · 呼出先 8件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c594e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c594e0.md) [`00c59510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59510.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.91% / 新版 87.91%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b82748",
      "incomplete_value": true,
      "site": "00b8275c",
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
      "definition_site": "00b824c4",
      "incomplete_value": true,
      "site": "00b824d8",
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
    "ordinal": 15,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b82740",
      "incomplete_value": true,
      "site": "00b82760",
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
      "definition_site": "00b824bc",
      "incomplete_value": true,
      "site": "00b824dc",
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
    "ordinal": 16,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b827d0",
      "incomplete_value": true,
      "site": "00b827dc",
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
      "definition_site": "00b8254c",
      "incomplete_value": true,
      "site": "00b82558",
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
      "00b82720",
      "READ",
      [
        "storage",
        "00c9bcb8",
        null,
        "pointer"
      ]
    ],
    [
      "00b82724",
      "READ",
      [
        "storage",
        "00c9c8e0",
        null,
        "pointer"
      ]
    ],
    [
      "00b8275c",
      "DATA",
      [
        "storage",
        "00c91c70",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b82720",
      "READ",
      [
        "storage",
        "00c9bf48",
        null,
        "pointer"
      ]
    ],
    [
      "00b82724",
      "READ",
      [
        "storage",
        "00c9cb70",
        null,
        "pointer"
      ]
    ],
    [
      "00b8275c",
      "DATA",
      [
        "storage",
        "00c91f00",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b8249c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b82/00b82468.md#insn-00b8249c) · [`00b824a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b82/00b82468.md#insn-00b824a0) · [`00b824e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b82/00b82468.md#insn-00b824e4)
- 新版 [`00b82720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b82/00b826ec.md#insn-00b82720) · [`00b82724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b82/00b826ec.md#insn-00b82724) · [`00b82768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b82/00b826ec.md#insn-00b82768)

~~~diff
- 00b8249c ["INT_ADD", "tmp:0:8", ["register:40d0:8", "const:cb8:8"]]
- 00b8249c ["LOAD", "register:40d0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b82720 ["INT_ADD", "tmp:0:8", ["register:40d0:8", "const:f48:8"]]
+ 00b82720 ["LOAD", "register:40d0:8", ["const:1b1:8", "tmp:0:8"]]
- 00b8249c bytes 5a5f46f9
+ 00b82720 bytes 5aa747f9
- 00b824a0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:8e0:8"]]
- 00b824a0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b82724 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:b70:8"]]
+ 00b82724 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b824a0 bytes 087144f9
+ 00b82724 bytes 08b945f9
- 00b824e4 ["INT_ADD", "register:40f0:8", ["const:b824e4:8", "const:4:8"]]
- 00b824e4 ["CALL", null, ["callee:00c59510:8"]]
+ 00b82768 ["INT_ADD", "register:40f0:8", ["const:b82768:8", "const:4:8"]]
+ 00b82768 ["CALL", null, ["callee:00c59510:8"]]
- 00b824e4 bytes 675b0394
+ 00b82768 bytes 6a5b0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ebfeb4001823b4242979e469891ed900"></a>

### [`00b825d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b82/00b825d4.md) → [`00b82858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b82/00b82858.md) _ZN11flatbuffers6Parser10TokenErrorEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5d530`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d530.md) · 呼出先 10件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`00c5d7c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d7c0.md) · 呼出先 10件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.10% / 新版 97.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b82924",
      "incomplete_value": true,
      "site": "00b82928",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b826a0",
      "incomplete_value": true,
      "site": "00b826a4",
      "value": [
        "LOAD",
        "8",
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
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b829c8",
      "incomplete_value": false,
      "site": "00b829d8",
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
            "const:651:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b82744",
      "incomplete_value": false,
      "site": "00b82754",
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
            "const:6dc:8"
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
      "00b82918",
      "DATA",
      [
        "storage",
        "00c919f8",
        null,
        "undefined *"
      ]
    ],
    [
      "00b829c8",
      "PARAM",
      [
        "storage",
        "002b06dc",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b82918",
      "DATA",
      [
        "storage",
        "00c91c88",
        null,
        "undefined *"
      ]
    ],
    [
      "00b829c8",
      "PARAM",
      [
        "storage",
        "002b0651",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b826a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b82/00b825d4.md#insn-00b826a4) · [`00b82754`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b82/00b825d4.md#insn-00b82754) · [`00b82650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b82/00b825d4.md#insn-00b82650)
- 新版 [`00b82928`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b82/00b82858.md#insn-00b82928) · [`00b829d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b82/00b82858.md#insn-00b829d8) · [`00b828d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b82/00b82858.md#insn-00b828d4)

~~~diff
- 00b826a4 ["INT_ADD", "register:40f0:8", ["const:b826a4:8", "const:4:8"]]
- 00b826a4 ["CALL", null, ["callee:00c59310:8"]]
+ 00b82928 ["INT_ADD", "register:40f0:8", ["const:b82928:8", "const:4:8"]]
+ 00b82928 ["CALL", null, ["callee:00c59310:8"]]
- 00b826a4 bytes 775a0394
+ 00b82928 bytes 7a5a0394
- 00b82754 ["INT_ADD", "register:40f0:8", ["const:b82754:8", "const:4:8"]]
- 00b82754 ["CALL", null, ["callee:00c5a300:8"]]
+ 00b829d8 ["INT_ADD", "register:40f0:8", ["const:b829d8:8", "const:4:8"]]
+ 00b829d8 ["CALL", null, ["callee:00c5a300:8"]]
- 00b82754 bytes 475e0394
+ 00b829d8 bytes 4a5e0394
- 00b82650 ["INT_ADD", "register:40f0:8", ["const:b82650:8", "const:4:8"]]
- 00b82650 ["CALL", null, ["callee:00c5d1a0:8"]]
+ 00b828d4 ["INT_ADD", "register:40f0:8", ["const:b828d4:8", "const:4:8"]]
+ 00b828d4 ["CALL", null, ["callee:00c5d1a0:8"]]
- 00b82650 bytes 306a0394
+ 00b828d4 bytes 336a0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b19edbd3905e611cc60d730b0e7d259e"></a>

### [`00b827fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b82/00b827fc.md) → [`00b82a80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b82/00b82a80.md) _ZN11flatbuffers6Parser13ParseFunctionEPKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERNS_5ValueE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5d5e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d5e0.md) · 呼出先 23件 [`00b5bc44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5b/00b5bc44.md) [`00b801d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b80/00b801d8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00c5d870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d870.md) · 呼出先 23件 [`00b5bec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5bec8.md) [`00b8045c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b8045c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.32% / 新版 97.32%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 10件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b830e8",
      "incomplete_value": true,
      "site": "00b83108",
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
      "definition_site": "00b82e64",
      "incomplete_value": true,
      "site": "00b82e84",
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
    "ordinal": 82,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b830f0",
      "incomplete_value": true,
      "site": "00b8310c",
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
                "const:674:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b82e6c",
      "incomplete_value": true,
      "site": "00b82e88",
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
                "const:6ff:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 83,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b82c28",
      "incomplete_value": false,
      "site": "00b82c34",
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
            "const:638:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b829a4",
      "incomplete_value": false,
      "site": "00b829b0",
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
            "const:6c3:8"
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
      "00b82c28",
      "PARAM",
      [
        "storage",
        "002b16c3",
        null,
        "string"
      ]
    ],
    [
      "00b82c3c",
      "PARAM",
      [
        "storage",
        "002ae2e4",
        null,
        "string"
      ]
    ],
    [
      "00b82c58",
      "PARAM",
      [
        "storage",
        "002a7436",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b82c28",
      "PARAM",
      [
        "storage",
        "002b1638",
        null,
        "string"
      ]
    ],
    [
      "00b82c3c",
      "PARAM",
      [
        "storage",
        "002ae259",
        null,
        "string"
      ]
    ],
    [
      "00b82c58",
      "PARAM",
      [
        "storage",
        "002a731e",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b829b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b82/00b827fc.md#insn-00b829b0) · [`00b829c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b82/00b827fc.md#insn-00b829c4) · [`00b829f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b82/00b827fc.md#insn-00b829f0)
- 新版 [`00b82c34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b82/00b82a80.md#insn-00b82c34) · [`00b82c48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b82/00b82a80.md#insn-00b82c48) · [`00b82c74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b82/00b82a80.md#insn-00b82c74)

~~~diff
- 00b829b0 ["INT_ADD", "register:40f0:8", ["const:b829b0:8", "const:4:8"]]
- 00b829b0 ["CALL", null, ["callee:00b5bec8:8"]]
+ 00b82c34 ["INT_ADD", "register:40f0:8", ["const:b82c34:8", "const:4:8"]]
+ 00b82c34 ["CALL", null, ["callee:00b5bec8:8"]]
- 00b829b0 bytes a564ff97
+ 00b82c34 bytes a564ff97
- 00b829c4 ["INT_ADD", "register:40f0:8", ["const:b829c4:8", "const:4:8"]]
- 00b829c4 ["CALL", null, ["callee:00c592b0:8"]]
+ 00b82c48 ["INT_ADD", "register:40f0:8", ["const:b82c48:8", "const:4:8"]]
+ 00b82c48 ["CALL", null, ["callee:00c592b0:8"]]
- 00b829c4 bytes 97590394
+ 00b82c48 bytes 9a590394
- 00b829f0 ["INT_ADD", "register:40f0:8", ["const:b829f0:8", "const:4:8"]]
- 00b829f0 ["CALL", null, ["callee:00c592b0:8"]]
+ 00b82c74 ["INT_ADD", "register:40f0:8", ["const:b82c74:8", "const:4:8"]]
+ 00b82c74 ["CALL", null, ["callee:00c592b0:8"]]
- 00b829f0 bytes 8c590394
+ 00b82c74 bytes 8f590394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-be4ea0a3204b2ef03ba895730707ac38"></a>

### [`00b831e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b83/00b831e4.md) → [`00b83468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b83/00b83468.md) _ZN11flatbuffers6Parser13TryTypedValueEPKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEibRNS_5ValueENS_8BaseTypeEPb

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5d610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d610.md) · 呼出先 11件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md)
- 新版 呼出元 1件 [`00c5d8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d8a0.md) · 呼出先 11件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.45% / 新版 96.45%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b8350c",
      "incomplete_value": true,
      "site": "00b83524",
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
                "const:a:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b83288",
      "incomplete_value": true,
      "site": "00b832a0",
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
                "const:a:8"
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
      "definition_site": "00b83510",
      "incomplete_value": true,
      "site": "00b83528",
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
                "const:6f9:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b8328c",
      "incomplete_value": true,
      "site": "00b832a4",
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
                "const:818:8"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b835a0",
      "incomplete_value": false,
      "site": "00b835bc",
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
            "const:31e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b8331c",
      "incomplete_value": false,
      "site": "00b83338",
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
            "const:436:8"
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
      "00b8350c",
      "READ",
      [
        "storage",
        "002b4822",
        null,
        "string"
      ]
    ],
    [
      "00b83510",
      "READ",
      [
        "storage",
        "002b4818",
        null,
        "string"
      ]
    ],
    [
      "00b8353c",
      "DATA",
      [
        "storage",
        "00c91e20",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00b8350c",
      "READ",
      [
        "storage",
        "002b4703",
        null,
        "string"
      ]
    ],
    [
      "00b83510",
      "READ",
      [
        "storage",
        "002b46f9",
        null,
        "string"
      ]
    ],
    [
      "00b8353c",
      "DATA",
      [
        "storage",
        "00c920b0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b83338`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b83/00b831e4.md#insn-00b83338) · [`00b833ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b83/00b831e4.md#insn-00b833ac) · [`00b8377c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b83/00b831e4.md#insn-00b8377c)
- 新版 [`00b835bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b83/00b83468.md#insn-00b835bc) · [`00b83630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b83/00b83468.md#insn-00b83630) · [`00b83a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b83/00b83468.md#insn-00b83a00)

~~~diff
- 00b83338 ["INT_ADD", "register:40f0:8", ["const:b83338:8", "const:4:8"]]
- 00b83338 ["CALL", null, ["callee:00c592b0:8"]]
+ 00b835bc ["INT_ADD", "register:40f0:8", ["const:b835bc:8", "const:4:8"]]
+ 00b835bc ["CALL", null, ["callee:00c592b0:8"]]
- 00b83338 bytes 3a570394
+ 00b835bc bytes 3d570394
- 00b833ac ["INT_ADD", "register:40f0:8", ["const:b833ac:8", "const:4:8"]]
- 00b833ac ["CALL", null, ["callee:00c592b0:8"]]
+ 00b83630 ["INT_ADD", "register:40f0:8", ["const:b83630:8", "const:4:8"]]
+ 00b83630 ["CALL", null, ["callee:00c592b0:8"]]
- 00b833ac bytes 1d570394
+ 00b83630 bytes 20570394
- 00b8377c ["INT_ADD", "register:40f0:8", ["const:b8377c:8", "const:4:8"]]
- 00b8377c ["CALL", null, ["callee:00c593e0:8"]]
+ 00b83a00 ["INT_ADD", "register:40f0:8", ["const:b83a00:8", "const:4:8"]]
+ 00b83a00 ["CALL", null, ["callee:00c593e0:8"]]
- 00b8377c bytes 75560394
+ 00b83a00 bytes 78560394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2f55487912ce9f083594dece51c0252d"></a>

### [`00b83d48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b83/00b83d48.md) → [`00b83fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b83/00b83fcc.md) _ZN11flatbuffers6Parser9ParseEnumEbPPNS_7EnumDefEPKc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5d840`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d840.md) · 呼出先 36件 [`0054a974`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0054a/0054a974.md) [`00bad02c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bad/00bad02c.md) [`00bae488`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bae/00bae488.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00c5dad0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dad0.md) · 呼出先 36件 [`0054a984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a984.md) [`00bad2b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bad/00bad2b0.md) [`00bae70c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bae/00bae70c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.27% / 新版 97.27%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_value` 18件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b8459c",
      "incomplete_value": true,
      "site": "00b845b0",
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
                "const:20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b84318",
      "incomplete_value": true,
      "site": "00b8432c",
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
                "const:20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 95,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b8459c",
      "incomplete_value": true,
      "site": "00b845b0",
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
      "definition_site": "00b84318",
      "incomplete_value": true,
      "site": "00b8432c",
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
    "ordinal": 96,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b845a8",
      "incomplete_value": true,
      "site": "00b845b8",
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
      "definition_site": "00b84324",
      "incomplete_value": true,
      "site": "00b84334",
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
    "ordinal": 97,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b84414",
      "READ",
      [
        "storage",
        "002a8651",
        null,
        "string"
      ]
    ],
    [
      "00b844a0",
      "READ",
      [
        "storage",
        "002bd3bf",
        null,
        "string"
      ]
    ],
    [
      "00b844a0",
      "READ",
      [
        "storage",
        "002bd3cf",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b84414",
      "READ",
      [
        "storage",
        "002a85c6",
        null,
        "string"
      ]
    ],
    [
      "00b844a0",
      "READ",
      [
        "storage",
        "002bd32b",
        null,
        "string"
      ]
    ],
    [
      "00b844a0",
      "READ",
      [
        "storage",
        "002bd33b",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b840bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b83/00b83d48.md#insn-00b840bc) · [`00b845b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b83/00b83d48.md#insn-00b845b8) · [`00b84d94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b83/00b83d48.md#insn-00b84d94)
- 新版 [`00b84340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b83/00b83fcc.md#insn-00b84340) · [`00b8483c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b83/00b83fcc.md#insn-00b8483c) · [`00b85018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b83/00b83fcc.md#insn-00b85018)

~~~diff
- 00b840bc ["INT_ADD", "register:40f0:8", ["const:b840bc:8", "const:4:8"]]
- 00b840bc ["CALL", null, ["callee:00c59330:8"]]
+ 00b84340 ["INT_ADD", "register:40f0:8", ["const:b84340:8", "const:4:8"]]
+ 00b84340 ["CALL", null, ["callee:00c59330:8"]]
- 00b840bc bytes f9530394
+ 00b84340 bytes fc530394
- 00b845b8 ["INT_ADD", "register:40f0:8", ["const:b845b8:8", "const:4:8"]]
- 00b845b8 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b8483c ["INT_ADD", "register:40f0:8", ["const:b8483c:8", "const:4:8"]]
+ 00b8483c ["CALL", null, ["callee:00c591c0:8"]]
- 00b845b8 bytes 5e520394
+ 00b8483c bytes 61520394
- 00b84d94 ["INT_ADD", "register:40f0:8", ["const:b84d94:8", "const:4:8"]]
- 00b84d94 ["CALL", null, ["callee:00c592b0:8"]]
+ 00b85018 ["INT_ADD", "register:40f0:8", ["const:b85018:8", "const:4:8"]]
+ 00b85018 ["CALL", null, ["callee:00c592b0:8"]]
- 00b84d94 bytes a3500394
+ 00b85018 bytes a6500394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-13977d197ea9b0537410421aefff5dea"></a>

### [`00b853a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b85/00b853a4.md) → [`00b85628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b85/00b85628.md) _ZN11flatbuffers6Parser9StartEnumERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEbPPNS_7EnumDefE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5d880`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d880.md) · 呼出先 9件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59150.md) [`00c5c150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c150.md)
- 新版 呼出元 1件 [`00c5db10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5db10.md) · 呼出先 9件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md) [`00c5c3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.25% / 新版 99.25%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b85778",
      "incomplete_value": false,
      "site": "00b85784",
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
            "const:2b7:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b854f4",
      "incomplete_value": false,
      "site": "00b85500",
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
            "const:342:8"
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
      "00b85778",
      "PARAM",
      [
        "storage",
        "002ad342",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b85778",
      "PARAM",
      [
        "storage",
        "002ad2b7",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b85500`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b85/00b853a4.md#insn-00b85500) · [`00b853e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b85/00b853a4.md#insn-00b853e4) · [`00b85470`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b85/00b853a4.md#insn-00b85470)
- 新版 [`00b85784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b85/00b85628.md#insn-00b85784) · [`00b85668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b85/00b85628.md#insn-00b85668) · [`00b856f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b85/00b85628.md#insn-00b856f4)

~~~diff
- 00b85500 ["INT_ADD", "register:40f0:8", ["const:b85500:8", "const:4:8"]]
- 00b85500 ["CALL", null, ["callee:00c593e0:8"]]
+ 00b85784 ["INT_ADD", "register:40f0:8", ["const:b85784:8", "const:4:8"]]
+ 00b85784 ["CALL", null, ["callee:00c593e0:8"]]
- 00b85500 bytes 144f0394
+ 00b85784 bytes 174f0394
- 00b853e4 ["INT_ADD", "register:40f0:8", ["const:b853e4:8", "const:4:8"]]
- 00b853e4 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b85668 ["INT_ADD", "register:40f0:8", ["const:b85668:8", "const:4:8"]]
+ 00b85668 ["CALL", null, ["callee:00c591c0:8"]]
- 00b853e4 bytes d34e0394
+ 00b85668 bytes d64e0394
- 00b85470 ["INT_ADD", "register:40f0:8", ["const:b85470:8", "const:4:8"]]
- 00b85470 ["CALL", null, ["callee:00c5c3e0:8"]]
+ 00b856f4 ["INT_ADD", "register:40f0:8", ["const:b856f4:8", "const:4:8"]]
+ 00b856f4 ["CALL", null, ["callee:00c5c3e0:8"]]
- 00b85470 bytes 385b0394
+ 00b856f4 bytes 3b5b0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0e114c6e17164f502f11de30cb750d55"></a>

### [`00b856c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b85/00b856c4.md) → [`00b85948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b85/00b85948.md) _ZN11flatbuffers14EnumValBuilder21AssignEnumeratorValueERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5d230`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d230.md) · 呼出先 7件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md) [`00c59150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59150.md) [`00c5d250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d250.md)
- 新版 呼出元 1件 [`00c5d4c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4c0.md) · 呼出先 7件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md) [`00c5d4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.15% / 新版 99.15%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b85a60",
      "incomplete_value": false,
      "site": "00b85a70",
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
            "const:e7d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b857dc",
      "incomplete_value": false,
      "site": "00b857ec",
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
            "const:f9c:8"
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
      "00b85a60",
      "PARAM",
      [
        "storage",
        "002b5f9c",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b85a60",
      "PARAM",
      [
        "storage",
        "002b5e7d",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b857ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b85/00b856c4.md#insn-00b857ec) · [`00b8572c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b85/00b856c4.md#insn-00b8572c) · [`00b85780`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b85/00b856c4.md#insn-00b85780)
- 新版 [`00b85a70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b85/00b85948.md#insn-00b85a70) · [`00b859b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b85/00b85948.md#insn-00b859b0) · [`00b85a04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b85/00b85948.md#insn-00b85a04)

~~~diff
- 00b857ec ["INT_ADD", "register:40f0:8", ["const:b857ec:8", "const:4:8"]]
- 00b857ec ["CALL", null, ["callee:00c592b0:8"]]
+ 00b85a70 ["INT_ADD", "register:40f0:8", ["const:b85a70:8", "const:4:8"]]
+ 00b85a70 ["CALL", null, ["callee:00c592b0:8"]]
- 00b857ec bytes 0d4e0394
+ 00b85a70 bytes 104e0394
- 00b8572c ["INT_ADD", "register:40f0:8", ["const:b8572c:8", "const:4:8"]]
- 00b8572c ["CALL", null, ["callee:00c5d4f0:8"]]
+ 00b859b0 ["INT_ADD", "register:40f0:8", ["const:b859b0:8", "const:4:8"]]
+ 00b859b0 ["CALL", null, ["callee:00c5d4f0:8"]]
- 00b8572c bytes cd5e0394
+ 00b859b0 bytes d05e0394
- 00b85780 ["INT_ADD", "register:40f0:8", ["const:b85780:8", "const:4:8"]]
- 00b85780 ["CALL", null, ["callee:00c5d4e0:8"]]
+ 00b85a04 ["INT_ADD", "register:40f0:8", ["const:b85a04:8", "const:4:8"]]
+ 00b85a04 ["CALL", null, ["callee:00c5d4e0:8"]]
- 00b85780 bytes b45e0394
+ 00b85a04 bytes b75e0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d6dbde5fc55bf201fd09bf0500ed8f2e"></a>

### [`00b864cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b86/00b864cc.md) → [`00b86750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b86/00b86750.md) _ZN11flatbuffers6Parser9ParseDeclEPKc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5d830`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d830.md) · 呼出先 30件 [`0054a974`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0054a/0054a974.md) [`00b77dbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b77/00b77dbc.md) [`00b8733c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b87/00b8733c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00c5dac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dac0.md) · 呼出先 30件 [`0054a984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a984.md) [`00b78040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b78/00b78040.md) [`00b875c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b87/00b875c0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.00% / 新版 96.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `store_value` 14件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b8687c",
      "incomplete_value": true,
      "site": "00b868ac",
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
                "const:699:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b865f8",
      "incomplete_value": true,
      "site": "00b86628",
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
                "const:724:8"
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
      "definition_site": "00b86c90",
      "incomplete_value": true,
      "site": "00b86c90",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:5e4:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b86a0c",
      "incomplete_value": true,
      "site": "00b86a0c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:66f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 70,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b86c94",
      "incomplete_value": true,
      "site": "00b86c94",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b86a10",
      "incomplete_value": true,
      "site": "00b86a10",
      "value": [
        "LOAD",
        "8",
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
    "ordinal": 71,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b86860",
      "PARAM",
      [
        "storage",
        "002b6ebe",
        null,
        "string"
      ]
    ],
    [
      "00b8687c",
      "READ",
      [
        "storage",
        "002b2724",
        null,
        "string"
      ]
    ],
    [
      "00b86c74",
      "READ",
      [
        "storage",
        "002b066f",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b86860",
      "PARAM",
      [
        "storage",
        "002b6d9f",
        null,
        "string"
      ]
    ],
    [
      "00b8687c",
      "READ",
      [
        "storage",
        "002b2699",
        null,
        "string"
      ]
    ],
    [
      "00b86c74",
      "READ",
      [
        "storage",
        "002b05e4",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b86bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b86/00b864cc.md#insn-00b86bc8) · [`00b86cfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b86/00b864cc.md#insn-00b86cfc) · [`00b86d80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b86/00b864cc.md#insn-00b86d80)
- 新版 [`00b86e4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b86/00b86750.md#insn-00b86e4c) · [`00b86f80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b86/00b86750.md#insn-00b86f80) · [`00b87004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b86/00b86750.md#insn-00b87004)

~~~diff
- 00b86bc8 ["INT_ADD", "register:40f0:8", ["const:b86bc8:8", "const:4:8"]]
- 00b86bc8 ["CALL", null, ["callee:00c5d770:8"]]
+ 00b86e4c ["INT_ADD", "register:40f0:8", ["const:b86e4c:8", "const:4:8"]]
+ 00b86e4c ["CALL", null, ["callee:00c5d770:8"]]
- 00b86bc8 bytes 465a0394
+ 00b86e4c bytes 495a0394
- 00b86cfc ["INT_ADD", "register:40f0:8", ["const:b86cfc:8", "const:4:8"]]
- 00b86cfc ["CALL", null, ["callee:00c591c0:8"]]
+ 00b86f80 ["INT_ADD", "register:40f0:8", ["const:b86f80:8", "const:4:8"]]
+ 00b86f80 ["CALL", null, ["callee:00c591c0:8"]]
- 00b86cfc bytes 8d480394
+ 00b86f80 bytes 90480394
- 00b86d80 ["INT_ADD", "register:40f0:8", ["const:b86d80:8", "const:4:8"]]
- 00b86d80 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b87004 ["INT_ADD", "register:40f0:8", ["const:b87004:8", "const:4:8"]]
+ 00b87004 ["CALL", null, ["callee:00c591e0:8"]]
- 00b86d80 bytes 74480394
+ 00b87004 bytes 77480394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e8938e47700fcd606fe9d3865a42effb"></a>

### [`00b87474`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b87/00b87474.md) → [`00b876f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b87/00b876f8.md) _ZN11flatbuffers6Parser12ParseServiceEPKc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5d5b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d5b0.md) · 呼出先 21件 [`0054a974`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0054a/0054a974.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md)
- 新版 呼出元 1件 [`00c5d840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d840.md) · 呼出先 21件 [`0054a984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a984.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.70% / 新版 99.70%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b8807c",
      "incomplete_value": false,
      "site": "00b88080",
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
            "const:dce:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b87df8",
      "incomplete_value": false,
      "site": "00b87dfc",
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
            "const:e62:8"
          ]
        ]
      ]
    },
    "ordinal": 56,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b87c14",
      "PARAM",
      [
        "storage",
        "002af533",
        null,
        "string"
      ]
    ],
    [
      "00b8807c",
      "PARAM",
      [
        "storage",
        "002b7e62",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b87c14",
      "PARAM",
      [
        "storage",
        "002af4a8",
        null,
        "string"
      ]
    ],
    [
      "00b8807c",
      "PARAM",
      [
        "storage",
        "002b7dce",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b87dfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b87/00b87474.md#insn-00b87dfc) · [`00b874e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b87/00b87474.md#insn-00b874e0) · [`00b874fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b87/00b87474.md#insn-00b874fc)
- 新版 [`00b88080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b87/00b876f8.md#insn-00b88080) · [`00b87764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b87/00b876f8.md#insn-00b87764) · [`00b87780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b87/00b876f8.md#insn-00b87780)

~~~diff
- 00b87dfc ["INT_ADD", "register:40f0:8", ["const:b87dfc:8", "const:4:8"]]
- 00b87dfc ["CALL", null, ["callee:00c593e0:8"]]
+ 00b88080 ["INT_ADD", "register:40f0:8", ["const:b88080:8", "const:4:8"]]
+ 00b88080 ["CALL", null, ["callee:00c593e0:8"]]
- 00b87dfc bytes d5440394
+ 00b88080 bytes d8440394
- 00b874e0 ["INT_ADD", "register:40f0:8", ["const:b874e0:8", "const:4:8"]]
- 00b874e0 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b87764 ["INT_ADD", "register:40f0:8", ["const:b87764:8", "const:4:8"]]
+ 00b87764 ["CALL", null, ["callee:00c591c0:8"]]
- 00b874e0 bytes 94460394
+ 00b87764 bytes 97460394
- 00b874fc ["INT_ADD", "register:40f0:8", ["const:b874fc:8", "const:4:8"]]
- 00b874fc ["CALL", null, ["callee:00c5c8e0:8"]]
+ 00b87780 ["INT_ADD", "register:40f0:8", ["const:b87780:8", "const:4:8"]]
+ 00b87780 ["CALL", null, ["callee:00c5c8e0:8"]]
- 00b874fc bytes 55540394
+ 00b87780 bytes 58540394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5ae621b09de92c0a1f4e24895aabd1d8"></a>

### [`00b88754`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b88/00b88754.md) → [`00b889d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b88/00b889d8.md) _ZN11flatbuffers6Parser14ParseProtoDeclEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5d630`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d630.md) · 呼出先 25件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`00c5d8c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d8c0.md) · 呼出先 25件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.37% / 新版 98.37%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b88d18",
      "incomplete_value": true,
      "site": "00b88d1c",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00b88a94",
      "incomplete_value": true,
      "site": "00b88a98",
      "value": [
        "LOAD",
        "8",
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
    "ordinal": 13,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b88ed8",
      "incomplete_value": false,
      "site": "00b88ee8",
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
            "const:27d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b88c54",
      "incomplete_value": false,
      "site": "00b88c64",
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
            "const:308:8"
          ]
        ]
      ]
    },
    "ordinal": 23,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b892f4",
      "incomplete_value": false,
      "site": "00b89300",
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
            "const:e0b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b89070",
      "incomplete_value": false,
      "site": "00b8907c",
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
            "const:eae:8"
          ]
        ]
      ]
    },
    "ordinal": 51,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b88a4c",
      "PARAM",
      [
        "storage",
        "002b2739",
        null,
        "string"
      ]
    ],
    [
      "00b88a6c",
      "PARAM",
      [
        "storage",
        "002b36d3",
        null,
        "string"
      ]
    ],
    [
      "00b88b88",
      "PARAM",
      [
        "storage",
        "002b07a9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b88a4c",
      "PARAM",
      [
        "storage",
        "002b26ae",
        null,
        "string"
      ]
    ],
    [
      "00b88a6c",
      "PARAM",
      [
        "storage",
        "002b3648",
        null,
        "string"
      ]
    ],
    [
      "00b88b88",
      "PARAM",
      [
        "storage",
        "002b071e",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b88a98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b88/00b88754.md#insn-00b88a98) · [`00b88c64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b88/00b88754.md#insn-00b88c64) · [`00b8907c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b88/00b88754.md#insn-00b8907c)
- 新版 [`00b88d1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b88/00b889d8.md#insn-00b88d1c) · [`00b88ee8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b88/00b889d8.md#insn-00b88ee8) · [`00b89300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b88/00b889d8.md#insn-00b89300)

~~~diff
- 00b88a98 ["INT_ADD", "register:40f0:8", ["const:b88a98:8", "const:4:8"]]
- 00b88a98 ["CALL", null, ["callee:00c59310:8"]]
+ 00b88d1c ["INT_ADD", "register:40f0:8", ["const:b88d1c:8", "const:4:8"]]
+ 00b88d1c ["CALL", null, ["callee:00c59310:8"]]
- 00b88a98 bytes 7a410394
+ 00b88d1c bytes 7d410394
- 00b88c64 ["INT_ADD", "register:40f0:8", ["const:b88c64:8", "const:4:8"]]
- 00b88c64 ["CALL", null, ["callee:00c5a300:8"]]
+ 00b88ee8 ["INT_ADD", "register:40f0:8", ["const:b88ee8:8", "const:4:8"]]
+ 00b88ee8 ["CALL", null, ["callee:00c5a300:8"]]
- 00b88c64 bytes 03450394
+ 00b88ee8 bytes 06450394
- 00b8907c ["INT_ADD", "register:40f0:8", ["const:b8907c:8", "const:4:8"]]
- 00b8907c ["CALL", null, ["callee:00c593e0:8"]]
+ 00b89300 ["INT_ADD", "register:40f0:8", ["const:b89300:8", "const:4:8"]]
+ 00b89300 ["CALL", null, ["callee:00c593e0:8"]]
- 00b8907c bytes 35400394
+ 00b89300 bytes 38400394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3a67e782291518b9f60b9db0b657c285"></a>

### [`00b891d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b89/00b891d8.md) → [`00b8945c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b89/00b8945c.md) _ZN11flatbuffers6Parser16ParseProtoFieldsEPNS_9StructDefEbb

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00b891d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b89/00b891d8.md) [`00c5d6b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d6b0.md) · 呼出先 35件 [`00b891d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b89/00b891d8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md)
- 新版 呼出元 2件 [`00b8945c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b89/00b8945c.md) [`00c5d940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d940.md) · 呼出先 35件 [`00b8945c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b89/00b8945c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.77% / 新版 98.77%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 11件, `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b8ac0c",
      "incomplete_value": true,
      "site": "00b8ac20",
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
                "live",
                "register:4048:8"
              ],
              [
                "leaf",
                "const:833:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b8a988",
      "incomplete_value": true,
      "site": "00b8a99c",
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
                "live",
                "register:4048:8"
              ],
              [
                "leaf",
                "const:8be:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 260,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b8ac0c",
      "incomplete_value": true,
      "site": "00b8ac20",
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
      "definition_site": "00b8a988",
      "incomplete_value": true,
      "site": "00b8a99c",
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
    "ordinal": 261,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b8ac10",
      "incomplete_value": true,
      "site": "00b8ac24",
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
                "const:20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b8a98c",
      "incomplete_value": true,
      "site": "00b8a9a0",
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
                "const:20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 262,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b89660",
      "DATA",
      [
        "storage",
        "0030e20c",
        "switchD_00b893e4::switchdataD_0030e20c",
        "byte"
      ]
    ],
    [
      "00b89798",
      "PARAM",
      [
        "storage",
        "002b07a9",
        null,
        "string"
      ]
    ],
    [
      "00b897b8",
      "PARAM",
      [
        "storage",
        "002b36cc",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b89660",
      "DATA",
      [
        "storage",
        "0030e20c",
        "switchD_00b89668::switchdataD_0030e20c",
        "byte"
      ]
    ],
    [
      "00b89798",
      "PARAM",
      [
        "storage",
        "002b071e",
        null,
        "string"
      ]
    ],
    [
      "00b897b8",
      "PARAM",
      [
        "storage",
        "002b3641",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b89518`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b89/00b891d8.md#insn-00b89518) · [`00b89538`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b89/00b891d8.md#insn-00b89538) · [`00b89640`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b89/00b891d8.md#insn-00b89640)
- 新版 [`00b8979c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b89/00b8945c.md#insn-00b8979c) · [`00b897bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b89/00b8945c.md#insn-00b897bc) · [`00b898c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b89/00b8945c.md#insn-00b898c4)

~~~diff
- 00b89518 ["INT_ADD", "register:40f0:8", ["const:b89518:8", "const:4:8"]]
- 00b89518 ["CALL", null, ["callee:00c59380:8"]]
+ 00b8979c ["INT_ADD", "register:40f0:8", ["const:b8979c:8", "const:4:8"]]
+ 00b8979c ["CALL", null, ["callee:00c59380:8"]]
- 00b89518 bytes f63e0394
+ 00b8979c bytes f93e0394
- 00b89538 ["INT_ADD", "register:40f0:8", ["const:b89538:8", "const:4:8"]]
- 00b89538 ["CALL", null, ["callee:00c59380:8"]]
+ 00b897bc ["INT_ADD", "register:40f0:8", ["const:b897bc:8", "const:4:8"]]
+ 00b897bc ["CALL", null, ["callee:00c59380:8"]]
- 00b89538 bytes ee3e0394
+ 00b897bc bytes f13e0394
- 00b89640 ["INT_ADD", "register:40f0:8", ["const:b89640:8", "const:4:8"]]
- 00b89640 ["CALL", null, ["callee:00c59380:8"]]
+ 00b898c4 ["INT_ADD", "register:40f0:8", ["const:b898c4:8", "const:4:8"]]
+ 00b898c4 ["CALL", null, ["callee:00c59380:8"]]
- 00b89640 bytes ac3e0394
+ 00b898c4 bytes af3e0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-abf27c1e85205fb66b0b56ec9ce90a22"></a>

### [`00b8ac54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8a/00b8ac54.md) → [`00b8aed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8a/00b8aed8.md) _ZN11flatbuffers6Parser18ParseProtoMapFieldEPNS_9StructDefE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5d710`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d710.md) · 呼出先 15件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`00c5d9a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d9a0.md) · 呼出先 15件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.39% / 新版 99.39%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b8b314",
      "incomplete_value": true,
      "site": "00b8b31c",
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
            "const:f6:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b8b090",
      "incomplete_value": true,
      "site": "00b8b098",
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
            "const:18a:8"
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
      "00b8b178",
      "PARAM",
      [
        "storage",
        "002ac1dd",
        null,
        "string"
      ]
    ],
    [
      "00b8b314",
      "PARAM",
      [
        "storage",
        "002b818a",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b8b178",
      "PARAM",
      [
        "storage",
        "002ac152",
        null,
        "string"
      ]
    ],
    [
      "00b8b314",
      "PARAM",
      [
        "storage",
        "002b80f6",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b8b098`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8a/00b8ac54.md#insn-00b8b098) · [`00b8ac90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8a/00b8ac54.md#insn-00b8ac90) · [`00b8acb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8a/00b8ac54.md#insn-00b8acb0)
- 新版 [`00b8b31c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8a/00b8aed8.md#insn-00b8b31c) · [`00b8af14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8a/00b8aed8.md#insn-00b8af14) · [`00b8af34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8a/00b8aed8.md#insn-00b8af34)

~~~diff
- 00b8b098 ["INT_ADD", "register:40f0:8", ["const:b8b098:8", "const:4:8"]]
- 00b8b098 ["CALL", null, ["callee:00c5c8f0:8"]]
+ 00b8b31c ["INT_ADD", "register:40f0:8", ["const:b8b31c:8", "const:4:8"]]
+ 00b8b31c ["CALL", null, ["callee:00c5c8f0:8"]]
- 00b8b098 bytes 72450394
+ 00b8b31c bytes 75450394
- 00b8ac90 ["INT_ADD", "register:40f0:8", ["const:b8ac90:8", "const:4:8"]]
- 00b8ac90 ["CALL", null, ["callee:00c5da20:8"]]
+ 00b8af14 ["INT_ADD", "register:40f0:8", ["const:b8af14:8", "const:4:8"]]
+ 00b8af14 ["CALL", null, ["callee:00c5da20:8"]]
- 00b8ac90 bytes c04a0394
+ 00b8af14 bytes c34a0394
- 00b8acb0 ["INT_ADD", "register:40f0:8", ["const:b8acb0:8", "const:4:8"]]
- 00b8acb0 ["CALL", null, ["callee:00c5da80:8"]]
+ 00b8af34 ["INT_ADD", "register:40f0:8", ["const:b8af34:8", "const:4:8"]]
+ 00b8af34 ["CALL", null, ["callee:00c5da80:8"]]
- 00b8acb0 bytes d04a0394
+ 00b8af34 bytes d34a0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3d1b4a7a7a344b3021437ee54090be5a"></a>

### [`00b8b490`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8b/00b8b490.md) → [`00b8b714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8b/00b8b714.md) _ZN11flatbuffers6Parser30ParseFlexBufferNumericConstantEPN11flexbuffers7BuilderE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5d780`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d780.md) · 呼出先 6件 [`00b9a97c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9a/00b9a97c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59150.md) [`00c59660`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59660.md)
- 新版 呼出元 1件 [`00c5da10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5da10.md) · 呼出先 6件 [`00b9ac00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9ac00.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md) [`00c598f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c598f0.md)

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
      "definition_site": "00b8b784",
      "incomplete_value": false,
      "site": "00b8b790",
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
            "const:714:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b8b500",
      "incomplete_value": false,
      "site": "00b8b50c",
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
            "const:833:8"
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
      "00b8b784",
      "PARAM",
      [
        "storage",
        "002b4833",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b8b784",
      "PARAM",
      [
        "storage",
        "002b4714",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b8b50c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8b/00b8b490.md#insn-00b8b50c) · [`00b8b4e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8b/00b8b490.md#insn-00b8b4e4) · [`00b8b500`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8b/00b8b490.md#insn-00b8b500)
- 新版 [`00b8b790`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8b/00b8b714.md#insn-00b8b790) · [`00b8b768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8b/00b8b714.md#insn-00b8b768) · [`00b8b784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8b/00b8b714.md#insn-00b8b784)

~~~diff
- 00b8b50c ["INT_ADD", "register:40f0:8", ["const:b8b50c:8", "const:4:8"]]
- 00b8b50c ["CALL", null, ["callee:00c593e0:8"]]
+ 00b8b790 ["INT_ADD", "register:40f0:8", ["const:b8b790:8", "const:4:8"]]
+ 00b8b790 ["CALL", null, ["callee:00c593e0:8"]]
- 00b8b50c bytes 11370394
+ 00b8b790 bytes 14370394
- 00b8b4e4 ["INT_ADD", "register:40f0:8", ["const:b8b4e4:8", "const:4:8"]]
- 00b8b4e4 ["CALL", null, ["callee:00c598f0:8"]]
+ 00b8b768 ["INT_ADD", "register:40f0:8", ["const:b8b768:8", "const:4:8"]]
+ 00b8b768 ["CALL", null, ["callee:00c598f0:8"]]
- 00b8b4e4 bytes 5f380394
+ 00b8b768 bytes 62380394
- 00b8b500 ["COPY", "tmp:0:8", ["const:833:8"]]
- 00b8b500 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b8b500 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b8b500 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b8b784 ["COPY", "tmp:0:8", ["const:714:8"]]
+ 00b8b784 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b8b784 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b8b784 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b8b500 bytes 00cc2091
+ 00b8b784 bytes 00501c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cea6537d8e87c0204d4c4753036c7be9"></a>

### [`00b8b5c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8b/00b8b5c8.md) → [`00b8b84c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8b/00b8b84c.md) _ZN11flatbuffers6Parser20ParseFlexBufferValueEPN11flexbuffers7BuilderE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00b8b5c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8b/00b8b5c8.md) [`00c5d740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d740.md) · 呼出先 22件 [`00b8b5c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8b/00b8b5c8.md) [`00b9a97c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9a/00b9a97c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 2件 [`00b8b84c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8b/00b8b84c.md) [`00c5d9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d9d0.md) · 呼出先 22件 [`00b8b84c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8b/00b8b84c.md) [`00b9ac00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9ac00.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.61% / 新版 98.61%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 4件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b8bd30",
      "incomplete_value": true,
      "site": "00b8bd40",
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
                "const:328:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b8baac",
      "incomplete_value": true,
      "site": "00b8babc",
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
                "const:440:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 43,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b8bd30",
      "incomplete_value": true,
      "site": "00b8bd40",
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
      "definition_site": "00b8baac",
      "incomplete_value": true,
      "site": "00b8babc",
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
    "ordinal": 44,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b8c0e8",
      "incomplete_value": true,
      "site": "00b8c0fc",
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
                "const:158:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b8be64",
      "incomplete_value": true,
      "site": "00b8be78",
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
                "const:1e3:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 80,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b8b930",
      "DATA",
      [
        "storage",
        "0030e214",
        "switchD_00b8b6b4::switchdataD_0030e214",
        "byte"
      ]
    ],
    [
      "00b8bc34",
      "DATA",
      [
        "storage",
        "0030e218",
        "switchD_00b8b9b8::switchdataD_0030e218",
        "byte"
      ]
    ],
    [
      "00b8bc4c",
      "PARAM",
      [
        "storage",
        "002ad25a",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b8b930",
      "DATA",
      [
        "storage",
        "0030e214",
        "switchD_00b8b938::switchdataD_0030e214",
        "byte"
      ]
    ],
    [
      "00b8bc34",
      "DATA",
      [
        "storage",
        "0030e218",
        "switchD_00b8bc3c::switchdataD_0030e218",
        "byte"
      ]
    ],
    [
      "00b8bc4c",
      "PARAM",
      [
        "storage",
        "002ad1cf",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b8bbc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8b/00b8b5c8.md#insn-00b8bbc8) · [`00b8b61c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8b/00b8b5c8.md#insn-00b8b61c) · [`00b8b678`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8b/00b8b5c8.md#insn-00b8b678)
- 新版 [`00b8be4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8b/00b8b84c.md#insn-00b8be4c) · [`00b8b8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8b/00b8b84c.md#insn-00b8b8a0) · [`00b8b8fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8b/00b8b84c.md#insn-00b8b8fc)

~~~diff
- 00b8bbc8 ["INT_ADD", "register:40f0:8", ["const:b8bbc8:8", "const:4:8"]]
- 00b8bbc8 ["CALL", null, ["callee:00c5e480:8"]]
+ 00b8be4c ["INT_ADD", "register:40f0:8", ["const:b8be4c:8", "const:4:8"]]
+ 00b8be4c ["CALL", null, ["callee:00c5e480:8"]]
- 00b8bbc8 bytes 8a490394
+ 00b8be4c bytes 8d490394
- 00b8b61c ["INT_ADD", "register:40f0:8", ["const:b8b61c:8", "const:4:8"]]
- 00b8b61c ["CALL", null, ["callee:00c5d850:8"]]
+ 00b8b8a0 ["INT_ADD", "register:40f0:8", ["const:b8b8a0:8", "const:4:8"]]
+ 00b8b8a0 ["CALL", null, ["callee:00c5d850:8"]]
- 00b8b61c bytes e9470394
+ 00b8b8a0 bytes ec470394
- 00b8b678 ["INT_ADD", "register:40f0:8", ["const:b8b678:8", "const:4:8"]]
- 00b8b678 ["CALL", null, ["callee:00c5da80:8"]]
+ 00b8b8fc ["INT_ADD", "register:40f0:8", ["const:b8b8fc:8", "const:4:8"]]
+ 00b8b8fc ["CALL", null, ["callee:00c5da80:8"]]
- 00b8b678 bytes 5e480394
+ 00b8b8fc bytes 61480394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-03014c25e80252ca4acadbac20545c7a"></a>

### [`00b8c588`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8c/00b8c588.md) → [`00b8c80c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8c/00b8c80c.md) _ZN11flatbuffers6Parser9ParseRootEPKcPS2_S2_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5d860`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d860.md) · 呼出先 17件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md) [`00c59150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59150.md)
- 新版 呼出元 1件 [`00c5daf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5daf0.md) · 呼出先 17件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.79% / 新版 98.79%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b8cb80",
      "incomplete_value": false,
      "site": "00b8cb8c",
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
            "const:695:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b8c8fc",
      "incomplete_value": false,
      "site": "00b8c908",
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
            "const:720:8"
          ]
        ]
      ]
    },
    "ordinal": 16,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b8cb9c",
      "incomplete_value": false,
      "site": "00b8cba8",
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
            "const:3c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b8c918",
      "incomplete_value": false,
      "site": "00b8c924",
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
            "const:df:8"
          ]
        ]
      ]
    },
    "ordinal": 17,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b8cc64",
      "incomplete_value": false,
      "site": "00b8cc74",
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
            "const:348:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b8c9e0",
      "incomplete_value": false,
      "site": "00b8c9f0",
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
            "const:3d3:8"
          ]
        ]
      ]
    },
    "ordinal": 26,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b8cb80",
      "PARAM",
      [
        "storage",
        "002a8720",
        null,
        "string"
      ]
    ],
    [
      "00b8cb9c",
      "PARAM",
      [
        "storage",
        "002bc0df",
        null,
        "string"
      ]
    ],
    [
      "00b8cc64",
      "PARAM",
      [
        "storage",
        "002ae3d3",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b8cb80",
      "PARAM",
      [
        "storage",
        "002a8695",
        null,
        "string"
      ]
    ],
    [
      "00b8cb9c",
      "PARAM",
      [
        "storage",
        "002bc03c",
        null,
        "string"
      ]
    ],
    [
      "00b8cc64",
      "PARAM",
      [
        "storage",
        "002ae348",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b8c908`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8c/00b8c588.md#insn-00b8c908) · [`00b8c924`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8c/00b8c588.md#insn-00b8c924) · [`00b8c9f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8c/00b8c588.md#insn-00b8c9f0)
- 新版 [`00b8cb8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8c/00b8c80c.md#insn-00b8cb8c) · [`00b8cba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8c/00b8c80c.md#insn-00b8cba8) · [`00b8cc74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8c/00b8c80c.md#insn-00b8cc74)

~~~diff
- 00b8c908 ["INT_ADD", "register:40f0:8", ["const:b8c908:8", "const:4:8"]]
- 00b8c908 ["CALL", null, ["callee:00c593e0:8"]]
+ 00b8cb8c ["INT_ADD", "register:40f0:8", ["const:b8cb8c:8", "const:4:8"]]
+ 00b8cb8c ["CALL", null, ["callee:00c593e0:8"]]
- 00b8c908 bytes 12320394
+ 00b8cb8c bytes 15320394
- 00b8c924 ["INT_ADD", "register:40f0:8", ["const:b8c924:8", "const:4:8"]]
- 00b8c924 ["CALL", null, ["callee:00c593e0:8"]]
+ 00b8cba8 ["INT_ADD", "register:40f0:8", ["const:b8cba8:8", "const:4:8"]]
+ 00b8cba8 ["CALL", null, ["callee:00c593e0:8"]]
- 00b8c924 bytes 0b320394
+ 00b8cba8 bytes 0e320394
- 00b8c9f0 ["INT_ADD", "register:40f0:8", ["const:b8c9f0:8", "const:4:8"]]
- 00b8c9f0 ["CALL", null, ["callee:00c5a300:8"]]
+ 00b8cc74 ["INT_ADD", "register:40f0:8", ["const:b8cc74:8", "const:4:8"]]
+ 00b8cc74 ["CALL", null, ["callee:00c5a300:8"]]
- 00b8c9f0 bytes a0350394
+ 00b8cc74 bytes a3350394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a82753da290caa7886843b2f1e5e980d"></a>

### [`00b8cd10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8c/00b8cd10.md) → [`00b8cf94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8c/00b8cf94.md) _ZN11flatbuffers6Parser11DoParseJsonEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5d550`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d550.md) · 呼出先 8件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59150.md) [`00c5d3d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d3d0.md)
- 新版 呼出元 1件 [`00c5d7e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d7e0.md) · 呼出先 8件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md) [`00c5d660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d660.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.33% / 新版 94.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b8cff0",
      "incomplete_value": true,
      "site": "00b8d000",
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
                "const:2ad000:8"
              ],
              [
                "leaf",
                "const:2f1:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b8cd6c",
      "incomplete_value": true,
      "site": "00b8cd7c",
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
                "const:2ad000:8"
              ],
              [
                "leaf",
                "const:37c:8"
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
      "definition_site": "00b8cff0",
      "incomplete_value": true,
      "site": "00b8d000",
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
      "definition_site": "00b8cd6c",
      "incomplete_value": true,
      "site": "00b8cd7c",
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
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b8cff4",
      "incomplete_value": true,
      "site": "00b8d004",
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
                "const:1f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b8cd70",
      "incomplete_value": true,
      "site": "00b8cd80",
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
                "const:1f:8"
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
      "00b8cff0",
      "READ",
      [
        "storage",
        "002ad37c",
        null,
        "string"
      ]
    ],
    [
      "00b8cff0",
      "READ",
      [
        "storage",
        "002ad38c",
        null,
        "string"
      ]
    ],
    [
      "00b8cff4",
      "READ",
      [
        "storage",
        "002ad39b",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b8cff0",
      "READ",
      [
        "storage",
        "002ad2f1",
        null,
        "string"
      ]
    ],
    [
      "00b8cff0",
      "READ",
      [
        "storage",
        "002ad301",
        null,
        "string"
      ]
    ],
    [
      "00b8cff4",
      "READ",
      [
        "storage",
        "002ad310",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b8cd58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8c/00b8cd10.md#insn-00b8cd58) · [`00b8cd64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8c/00b8cd10.md#insn-00b8cd64) · [`00b8cd98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8c/00b8cd10.md#insn-00b8cd98)
- 新版 [`00b8cfdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8c/00b8cf94.md#insn-00b8cfdc) · [`00b8cfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8c/00b8cf94.md#insn-00b8cfe8) · [`00b8d01c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8c/00b8cf94.md#insn-00b8d01c)

~~~diff
- 00b8cd58 ["INT_ADD", "register:40f0:8", ["const:b8cd58:8", "const:4:8"]]
- 00b8cd58 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b8cfdc ["INT_ADD", "register:40f0:8", ["const:b8cfdc:8", "const:4:8"]]
+ 00b8cfdc ["CALL", null, ["callee:00c591c0:8"]]
- 00b8cd58 bytes 76300394
+ 00b8cfdc bytes 79300394
- 00b8cd64 ["COPY", "tmp:0:8", ["const:37c:8"]]
- 00b8cd64 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00b8cd64 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00b8cd64 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00b8cfe8 ["COPY", "tmp:0:8", ["const:2f1:8"]]
+ 00b8cfe8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00b8cfe8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00b8cfe8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00b8cd64 bytes 29f10d91
+ 00b8cfe8 bytes 29c50b91
- 00b8cd98 ["INT_ADD", "register:40f0:8", ["const:b8cd98:8", "const:4:8"]]
- 00b8cd98 ["CALL", null, ["callee:00c5da80:8"]]
+ 00b8d01c ["INT_ADD", "register:40f0:8", ["const:b8d01c:8", "const:4:8"]]
+ 00b8d01c ["CALL", null, ["callee:00c5da80:8"]]
- 00b8cd98 bytes 96420394
+ 00b8d01c bytes 99420394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b7f3c5064caf48da03ba5ea4b7d5b48b"></a>

### [`00b8cf54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8c/00b8cf54.md) → [`00b8d1d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8d/00b8d1d8.md) _ZN11flatbuffers6Parser7DoParseEPKcPS2_S2_S2_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00b8cf54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8c/00b8cf54.md) [`00c5d800`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d800.md) · 呼出先 39件 [`006398ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/006398ac.md) [`00b8cf54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8c/00b8cf54.md) [`00b8eb48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8e/00b8eb48.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`00b8d1d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8d/00b8d1d8.md) [`00c5da90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5da90.md) · 呼出先 39件 [`006398bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/006398bc.md) [`00b8d1d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8d/00b8d1d8.md) [`00b8edcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8e/00b8edcc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.94% / 新版 97.94%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 12件, `store_value` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b8e8fc",
      "incomplete_value": true,
      "site": "00b8e910",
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
                "const:29:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b8e678",
      "incomplete_value": true,
      "site": "00b8e68c",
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
                "const:29:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 242,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b8e8f8",
      "incomplete_value": true,
      "site": "00b8e914",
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
      "definition_site": "00b8e674",
      "incomplete_value": true,
      "site": "00b8e690",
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
    "ordinal": 243,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b8e8f8",
      "incomplete_value": true,
      "site": "00b8e914",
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
      "definition_site": "00b8e674",
      "incomplete_value": true,
      "site": "00b8e690",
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
    "ordinal": 244,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b8d510",
      "DATA",
      [
        "storage",
        "00ca5738",
        null,
        "pointer"
      ]
    ],
    [
      "00b8d6a4",
      "PARAM",
      [
        "storage",
        "002b36cc",
        null,
        "string"
      ]
    ],
    [
      "00b8d6c4",
      "PARAM",
      [
        "storage",
        "002b6ec4",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b8d510",
      "DATA",
      [
        "storage",
        "00ca59c8",
        null,
        "pointer"
      ]
    ],
    [
      "00b8d6a4",
      "PARAM",
      [
        "storage",
        "002b3641",
        null,
        "string"
      ]
    ],
    [
      "00b8d6c4",
      "PARAM",
      [
        "storage",
        "002b6da5",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b8d444`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8c/00b8cf54.md#insn-00b8d444) · [`00b8dbe8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8c/00b8cf54.md#insn-00b8dbe8) · [`00b8ddd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8c/00b8cf54.md#insn-00b8ddd8)
- 新版 [`00b8d6c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8d/00b8d1d8.md#insn-00b8d6c8) · [`00b8de6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8d/00b8d1d8.md#insn-00b8de6c) · [`00b8e05c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8d/00b8d1d8.md#insn-00b8e05c)

~~~diff
- 00b8d444 ["INT_ADD", "register:40f0:8", ["const:b8d444:8", "const:4:8"]]
- 00b8d444 ["CALL", null, ["callee:00c59380:8"]]
+ 00b8d6c8 ["INT_ADD", "register:40f0:8", ["const:b8d6c8:8", "const:4:8"]]
+ 00b8d6c8 ["CALL", null, ["callee:00c59380:8"]]
- 00b8d444 bytes 2b2f0394
+ 00b8d6c8 bytes 2e2f0394
- 00b8dbe8 ["INT_ADD", "register:40f0:8", ["const:b8dbe8:8", "const:4:8"]]
- 00b8dbe8 ["CALL", null, ["callee:00c593e0:8"]]
+ 00b8de6c ["INT_ADD", "register:40f0:8", ["const:b8de6c:8", "const:4:8"]]
+ 00b8de6c ["CALL", null, ["callee:00c593e0:8"]]
- 00b8dbe8 bytes 5a2d0394
+ 00b8de6c bytes 5d2d0394
- 00b8ddd8 ["INT_ADD", "register:40f0:8", ["const:b8ddd8:8", "const:4:8"]]
- 00b8ddd8 ["CALL", null, ["callee:00c5e2d0:8"]]
+ 00b8e05c ["INT_ADD", "register:40f0:8", ["const:b8e05c:8", "const:4:8"]]
+ 00b8e05c ["CALL", null, ["callee:00c5e2d0:8"]]
- 00b8ddd8 bytes 9a400394
+ 00b8e05c bytes 9d400394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c96f2a3567b40aac6bedf835ab9e08f3"></a>

### [`00b8f16c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8f/00b8f16c.md) → [`00b8f3f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8f/00b8f3f0.md) _ZN11flatbuffers6Parser9SerializeEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 32件 [`00540c30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/00540c30.md) [`0054a974`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0054a/0054a974.md) [`00bb19ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb1/00bb19ec.md) [`00bb26d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb2/00bb26d0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 32件 [`00540c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540c40.md) [`0054a984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a984.md) [`00bb1c70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb1c70.md) [`00bb2954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb2/00bb2954.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 99.88% / 新版 99.88%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

アドレスに依存する影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00b8f4f8",
      "incomplete_value": false,
      "site": "00b8f4f8",
      "value": [
        "leaf",
        "const:bb1c70:8"
      ]
    },
    "old": {
      "definition_site": "00b8f274",
      "incomplete_value": false,
      "site": "00b8f274",
      "value": [
        "leaf",
        "const:bb19ec:8"
      ]
    },
    "ordinal": 27,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00b8f5d8",
      "incomplete_value": false,
      "site": "00b8f5d8",
      "value": [
        "leaf",
        "const:bb2954:8"
      ]
    },
    "old": {
      "definition_site": "00b8f354",
      "incomplete_value": false,
      "site": "00b8f354",
      "value": [
        "leaf",
        "const:bb26d0:8"
      ]
    },
    "ordinal": 31,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b8ffe4",
      "incomplete_value": false,
      "site": "00b8ffec",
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
            "const:eef:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b8fd60",
      "incomplete_value": false,
      "site": "00b8fd68",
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
            "const:f7a:8"
          ]
        ]
      ]
    },
    "ordinal": 61,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b8f4f8",
      "DATA",
      [
        "storage",
        "00bb19ec",
        null,
        null
      ]
    ],
    [
      "00b8f5d8",
      "DATA",
      [
        "storage",
        "00bb26d0",
        null,
        null
      ]
    ],
    [
      "00b8fcc0",
      "READ",
      [
        "storage",
        "00c9c930",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b8f4f8",
      "DATA",
      [
        "storage",
        "00bb1c70",
        null,
        null
      ]
    ],
    [
      "00b8f5d8",
      "DATA",
      [
        "storage",
        "00bb2954",
        null,
        null
      ]
    ],
    [
      "00b8fcc0",
      "READ",
      [
        "storage",
        "00c9cbc0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b8f4f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8f/00b8f16c.md#insn-00b8f4f8) · [`00b8fd68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8f/00b8f16c.md#insn-00b8fd68) · [`00b8f200`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8f/00b8f16c.md#insn-00b8f200)
- 新版 [`00b8f77c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8f/00b8f3f0.md#insn-00b8f77c) · [`00b8ffec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8f/00b8f3f0.md#insn-00b8ffec) · [`00b8f484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8f/00b8f3f0.md#insn-00b8f484)

~~~diff
- 00b8f4f8 ["INT_ADD", "register:40f0:8", ["const:b8f4f8:8", "const:4:8"]]
- 00b8f4f8 ["CALL", null, ["callee:0054a984:8"]]
+ 00b8f77c ["INT_ADD", "register:40f0:8", ["const:b8f77c:8", "const:4:8"]]
+ 00b8f77c ["CALL", null, ["callee:0054a984:8"]]
- 00b8f4f8 bytes 1fede697
+ 00b8f77c bytes 82ece697
- 00b8fd68 ["INT_ADD", "register:40f0:8", ["const:b8fd68:8", "const:4:8"]]
- 00b8fd68 ["CALL", null, ["callee:00c5d660:8"]]
+ 00b8ffec ["INT_ADD", "register:40f0:8", ["const:b8ffec:8", "const:4:8"]]
+ 00b8ffec ["CALL", null, ["callee:00c5d660:8"]]
- 00b8fd68 bytes 9a350394
+ 00b8ffec bytes 9d350394
- 00b8f200 ["INT_ADD", "register:40f0:8", ["const:b8f200:8", "const:4:8"]]
- 00b8f200 ["CALL", null, ["callee:00c5cd40:8"]]
+ 00b8f484 ["INT_ADD", "register:40f0:8", ["const:b8f484:8", "const:4:8"]]
+ 00b8f484 ["CALL", null, ["callee:00c5cd40:8"]]
- 00b8f200 bytes 2c360394
+ 00b8f484 bytes 2f360394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e173dbb02ecddb504c1a824fe04f6250"></a>

### [`00b918a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b91/00b918a0.md) → [`00b91b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b91/00b91b24.md) _ZN11flatbuffers9StructDef11DeserializeERNS_6ParserEPKN10reflection6ObjectE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5d930`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d930.md) · 呼出先 14件 [`00b941e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b94/00b941e0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`00c5dbc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dbc0.md) · 呼出先 14件 [`00b94464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b94464.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.23% / 新版 99.23%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b91f94",
      "incomplete_value": true,
      "site": "00b91f98",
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
            "const:f6:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b91d10",
      "incomplete_value": true,
      "site": "00b91d14",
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
            "const:18a:8"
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
      "00b91dc4",
      "READ",
      [
        "storage",
        "002b066f",
        null,
        "string"
      ]
    ],
    [
      "00b91dc8",
      "READ",
      [
        "storage",
        "002b0675",
        null,
        "string"
      ]
    ],
    [
      "00b91f94",
      "PARAM",
      [
        "storage",
        "002b818a",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b91dc4",
      "READ",
      [
        "storage",
        "002b05e4",
        null,
        "string"
      ]
    ],
    [
      "00b91dc8",
      "READ",
      [
        "storage",
        "002b05ea",
        null,
        "string"
      ]
    ],
    [
      "00b91f94",
      "PARAM",
      [
        "storage",
        "002b80f6",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b91d14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b91/00b918a0.md#insn-00b91d14) · [`00b91914`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b91/00b918a0.md#insn-00b91914) · [`00b919f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b91/00b918a0.md#insn-00b919f4)
- 新版 [`00b91f98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b91/00b91b24.md#insn-00b91f98) · [`00b91b98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b91/00b91b24.md#insn-00b91b98) · [`00b91c78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b91/00b91b24.md#insn-00b91c78)

~~~diff
- 00b91d14 ["INT_ADD", "register:40f0:8", ["const:b91d14:8", "const:4:8"]]
- 00b91d14 ["CALL", null, ["callee:00c5c8f0:8"]]
+ 00b91f98 ["INT_ADD", "register:40f0:8", ["const:b91f98:8", "const:4:8"]]
+ 00b91f98 ["CALL", null, ["callee:00c5c8f0:8"]]
- 00b91d14 bytes 532a0394
+ 00b91f98 bytes 562a0394
- 00b91914 ["INT_ADD", "register:40f0:8", ["const:b91914:8", "const:4:8"]]
- 00b91914 ["CALL", null, ["callee:00b94464:8"]]
+ 00b91b98 ["INT_ADD", "register:40f0:8", ["const:b91b98:8", "const:4:8"]]
+ 00b91b98 ["CALL", null, ["callee:00b94464:8"]]
- 00b91914 bytes 330a0094
+ 00b91b98 bytes 330a0094
- 00b919f4 ["INT_ADD", "register:40f0:8", ["const:b919f4:8", "const:4:8"]]
- 00b919f4 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b91c78 ["INT_ADD", "register:40f0:8", ["const:b91c78:8", "const:4:8"]]
+ 00b91c78 ["CALL", null, ["callee:00c591c0:8"]]
- 00b919f4 bytes 4f1d0394
+ 00b91c78 bytes 521d0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cdb1af95b44a997f719221fa7b8864a1"></a>

### [`00b91ebc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b91/00b91ebc.md) → [`00b92140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b92/00b92140.md) _ZN11flatbuffers8FieldDef11DeserializeERNS_6ParserEPKN10reflection5FieldE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5d8e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d8e0.md) · 呼出先 12件 [`00b941e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b94/00b941e0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`00c5db70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5db70.md) · 呼出先 12件 [`00b94464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b94464.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 99.28% / 新版 99.28%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b924c0",
      "incomplete_value": true,
      "site": "00b924c0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:5d0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b9223c",
      "incomplete_value": true,
      "site": "00b9223c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:65b:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 50,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b9249c",
      "READ",
      [
        "storage",
        "002a865b",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b9249c",
      "READ",
      [
        "storage",
        "002a85d0",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b91f44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b91/00b91ebc.md#insn-00b91f44) · [`00b91f64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b91/00b91ebc.md#insn-00b91f64) · [`00b91f94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b91/00b91ebc.md#insn-00b91f94)
- 新版 [`00b921c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b92/00b92140.md#insn-00b921c8) · [`00b921e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b92/00b92140.md#insn-00b921e8) · [`00b92218`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b92/00b92140.md#insn-00b92218)

~~~diff
- 00b91f44 ["INT_ADD", "register:40f0:8", ["const:b91f44:8", "const:4:8"]]
- 00b91f44 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b921c8 ["INT_ADD", "register:40f0:8", ["const:b921c8:8", "const:4:8"]]
+ 00b921c8 ["CALL", null, ["callee:00c591c0:8"]]
- 00b91f44 bytes fb1b0394
+ 00b921c8 bytes fe1b0394
- 00b91f64 ["INT_ADD", "register:40f0:8", ["const:b91f64:8", "const:4:8"]]
- 00b91f64 ["CALL", null, ["callee:00c59330:8"]]
+ 00b921e8 ["INT_ADD", "register:40f0:8", ["const:b921e8:8", "const:4:8"]]
+ 00b921e8 ["CALL", null, ["callee:00c59330:8"]]
- 00b91f64 bytes 4f1c0394
+ 00b921e8 bytes 521c0394
- 00b91f94 ["INT_ADD", "register:40f0:8", ["const:b91f94:8", "const:4:8"]]
- 00b91f94 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b92218 ["INT_ADD", "register:40f0:8", ["const:b92218:8", "const:4:8"]]
+ 00b92218 ["CALL", null, ["callee:00c591e0:8"]]
- 00b91f94 bytes ef1b0394
+ 00b92218 bytes f21b0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f192c49c663f68d22353f75d58946530"></a>

### [`00b941e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b94/00b941e0.md) → [`00b94464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b94464.md) FUN_00b94464

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 8件 [`00b918a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b91/00b918a0.md) [`00b91eb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b91/00b91eb4.md) [`00b91ebc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b91/00b91ebc.md) [`00b92d18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b92/00b92d18.md) [`00b9316c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b93/00b9316c.md) · 呼出先 8件 [`006398ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00639/006398ac.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 8件 [`00b91b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b91/00b91b24.md) [`00b92138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b92/00b92138.md) [`00b92140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b92/00b92140.md) [`00b92f9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b92/00b92f9c.md) [`00b933f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b93/00b933f0.md) · 呼出先 8件 [`006398bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/006398bc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.58% / 新版 99.58%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b9451c",
      "incomplete_value": false,
      "site": "00b94520",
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
            "const:f6:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b94298",
      "incomplete_value": false,
      "site": "00b9429c",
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
            "const:18a:8"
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
      "00b9451c",
      "PARAM",
      [
        "storage",
        "002b818a",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b9451c",
      "PARAM",
      [
        "storage",
        "002b80f6",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b9429c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b94/00b941e0.md#insn-00b9429c) · [`00b94278`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b94/00b941e0.md#insn-00b94278) · [`00b94298`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b94/00b941e0.md#insn-00b94298)
- 新版 [`00b94520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b94464.md#insn-00b94520) · [`00b944fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b94464.md#insn-00b944fc) · [`00b9451c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b94464.md#insn-00b9451c)

~~~diff
- 00b9429c ["INT_ADD", "register:40f0:8", ["const:b9429c:8", "const:4:8"]]
- 00b9429c ["CALL", null, ["callee:00c5c8f0:8"]]
+ 00b94520 ["INT_ADD", "register:40f0:8", ["const:b94520:8", "const:4:8"]]
+ 00b94520 ["CALL", null, ["callee:00c5c8f0:8"]]
- 00b9429c bytes f1200394
+ 00b94520 bytes f4200394
- 00b94278 ["INT_ADD", "register:40f0:8", ["const:b94278:8", "const:4:8"]]
- 00b94278 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b944fc ["INT_ADD", "register:40f0:8", ["const:b944fc:8", "const:4:8"]]
+ 00b944fc ["CALL", null, ["callee:00c591c0:8"]]
- 00b94278 bytes 2e130394
+ 00b944fc bytes 31130394
- 00b94298 ["COPY", "tmp:0:8", ["const:18a:8"]]
- 00b94298 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 00b94298 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 00b94298 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 00b9451c ["COPY", "tmp:0:8", ["const:f6:8"]]
+ 00b9451c ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 00b9451c ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 00b9451c ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 00b94298 bytes 21280691
+ 00b9451c bytes 21d80391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a9d2bb76741591ae38bcdb8c59439eab"></a>

### [`00b948c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b94/00b948c8.md) → [`00b94b4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b94b4c.md) _ZN11flatbuffers6Parser11DeserializeEPKhm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 5件 [`00b949d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b94/00b949d8.md) [`00b94a74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b94/00b94a74.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5d540`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d540.md) [`00c5e1d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e1d0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00b94c5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b94c5c.md) [`00b94cf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b94cf8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5d7d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d7d0.md) [`00c5e460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e460.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.06% / 新版 97.06%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b94b94",
      "incomplete_value": false,
      "site": "00b94bb8",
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
            "const:eef:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b94910",
      "incomplete_value": false,
      "site": "00b94934",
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
            "const:f7a:8"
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
      "definition_site": "00b94bc8",
      "incomplete_value": false,
      "site": "00b94bd0",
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
            "const:eef:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b94944",
      "incomplete_value": false,
      "site": "00b9494c",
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
            "const:f7a:8"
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
      "00b94b94",
      "PARAM",
      [
        "storage",
        "002a4f7a",
        null,
        null
      ]
    ],
    [
      "00b94bc8",
      "PARAM",
      [
        "storage",
        "002a4f7a",
        null,
        null
      ]
    ],
    [
      "00b94bdc",
      "READ",
      [
        "storage",
        "00c9c8c8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b94b94",
      "PARAM",
      [
        "storage",
        "002a4eef",
        null,
        null
      ]
    ],
    [
      "00b94bc8",
      "PARAM",
      [
        "storage",
        "002a4eef",
        null,
        null
      ]
    ],
    [
      "00b94bdc",
      "READ",
      [
        "storage",
        "00c9cb58",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b94934`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b94/00b948c8.md#insn-00b94934) · [`00b9494c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b94/00b948c8.md#insn-00b9494c) · [`00b94910`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b94/00b948c8.md#insn-00b94910)
- 新版 [`00b94bb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b94b4c.md#insn-00b94bb8) · [`00b94bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b94b4c.md#insn-00b94bd0) · [`00b94b94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b94b4c.md#insn-00b94b94)

~~~diff
- 00b94934 ["INT_ADD", "register:40f0:8", ["const:b94934:8", "const:4:8"]]
- 00b94934 ["CALL", null, ["callee:00c5e460:8"]]
+ 00b94bb8 ["INT_ADD", "register:40f0:8", ["const:b94bb8:8", "const:4:8"]]
+ 00b94bb8 ["CALL", null, ["callee:00c5e460:8"]]
- 00b94934 bytes 27260394
+ 00b94bb8 bytes 2a260394
- 00b9494c ["INT_ADD", "register:40f0:8", ["const:b9494c:8", "const:4:8"]]
- 00b9494c ["CALL", null, ["callee:00c5e460:8"]]
+ 00b94bd0 ["INT_ADD", "register:40f0:8", ["const:b94bd0:8", "const:4:8"]]
+ 00b94bd0 ["CALL", null, ["callee:00c5e460:8"]]
- 00b9494c bytes 21260394
+ 00b94bd0 bytes 24260394
- 00b94910 ["COPY", "tmp:0:8", ["const:f7a:8"]]
- 00b94910 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 00b94910 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 00b94910 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 00b94b94 ["COPY", "tmp:0:8", ["const:eef:8"]]
+ 00b94b94 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 00b94b94 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 00b94b94 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 00b94910 bytes 21e83d91
+ 00b94b94 bytes 21bc3b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fdb8463e43973e60c8422fdf1a78fb4d"></a>

### [`00b949d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b94/00b949d8.md) → [`00b94c5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b94c5c.md) _ZN10reflection30VerifySizePrefixedSchemaBufferERN11flatbuffers16VerifierTemplateILb0EEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00b948c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b94/00b948c8.md) · 呼出先 2件 [`00c5da10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5da10.md) [`00c5e1d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e1d0.md)
- 新版 呼出元 1件 [`00b94b4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b94b4c.md) · 呼出先 2件 [`00c5dca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dca0.md) [`00c5e460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e460.md)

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
      "definition_site": "00b94ca0",
      "incomplete_value": false,
      "site": "00b94ca8",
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
            "const:eef:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b94a1c",
      "incomplete_value": false,
      "site": "00b94a24",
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
            "const:f7a:8"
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
      "00b94ca0",
      "PARAM",
      [
        "storage",
        "002a4f7a",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b94ca0",
      "PARAM",
      [
        "storage",
        "002a4eef",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b94a24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b94/00b949d8.md#insn-00b94a24) · [`00b94a1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b94/00b949d8.md#insn-00b94a1c)
- 新版 [`00b94ca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b94c5c.md#insn-00b94ca8) · [`00b94ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b94c5c.md#insn-00b94ca0)

~~~diff
- 00b94a24 ["INT_ADD", "register:40f0:8", ["const:b94a24:8", "const:4:8"]]
- 00b94a24 ["CALL", null, ["callee:00c5e460:8"]]
+ 00b94ca8 ["INT_ADD", "register:40f0:8", ["const:b94ca8:8", "const:4:8"]]
+ 00b94ca8 ["CALL", null, ["callee:00c5e460:8"]]
- 00b94a24 bytes eb250394
+ 00b94ca8 bytes ee250394
- 00b94a1c ["COPY", "tmp:0:8", ["const:f7a:8"]]
- 00b94a1c ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 00b94a1c ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 00b94a1c ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 00b94ca0 ["COPY", "tmp:0:8", ["const:eef:8"]]
+ 00b94ca0 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 00b94ca0 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 00b94ca0 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 00b94a1c bytes 21e83d91
+ 00b94ca0 bytes 21bc3b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d19fd5c1b9e11567a3bffe876e5d6776"></a>

### [`00b94a74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b94/00b94a74.md) → [`00b94cf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b94cf8.md) _ZN10reflection18VerifySchemaBufferERN11flatbuffers16VerifierTemplateILb0EEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00b948c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b94/00b948c8.md) · 呼出先 2件 [`00c5da10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5da10.md) [`00c5e1d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e1d0.md)
- 新版 呼出元 1件 [`00b94b4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b94b4c.md) · 呼出先 2件 [`00c5dca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dca0.md) [`00c5e460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e460.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.88% / 新版 96.88%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b94d20",
      "incomplete_value": false,
      "site": "00b94d2c",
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
            "const:eef:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b94a9c",
      "incomplete_value": false,
      "site": "00b94aa8",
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
            "const:f7a:8"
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
      "00b94d20",
      "PARAM",
      [
        "storage",
        "002a4f7a",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b94d20",
      "PARAM",
      [
        "storage",
        "002a4eef",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b94aa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b94/00b94a74.md#insn-00b94aa8) · [`00b94a9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b94/00b94a74.md#insn-00b94a9c)
- 新版 [`00b94d2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b94cf8.md#insn-00b94d2c) · [`00b94d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b94cf8.md#insn-00b94d20)

~~~diff
- 00b94aa8 ["INT_ADD", "register:40f0:8", ["const:b94aa8:8", "const:4:8"]]
- 00b94aa8 ["CALL", null, ["callee:00c5e460:8"]]
+ 00b94d2c ["INT_ADD", "register:40f0:8", ["const:b94d2c:8", "const:4:8"]]
+ 00b94d2c ["CALL", null, ["callee:00c5e460:8"]]
- 00b94aa8 bytes ca250394
+ 00b94d2c bytes cd250394
- 00b94a9c ["COPY", "tmp:0:8", ["const:f7a:8"]]
- 00b94a9c ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 00b94a9c ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 00b94a9c ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 00b94d20 ["COPY", "tmp:0:8", ["const:eef:8"]]
+ 00b94d20 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 00b94d20 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 00b94d20 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 00b94a9c bytes 21e83d91
+ 00b94d20 bytes 21bc3b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7ba2f6d8ff56d6c844d8194650771192"></a>

### [`00b96140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b96/00b96140.md) → [`00b963c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b96/00b963c4.md) _ZN11flatbuffers6Parser9ConformToERKS0_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 18件 [`00b5bc44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5b/00b5bc44.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md)
- 新版 呼出元 0件  · 呼出先 18件 [`00b5bec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5bec8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.88% / 新版 96.88%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b96774",
      "incomplete_value": false,
      "site": "00b96778",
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
      "definition_site": "00b964f0",
      "incomplete_value": false,
      "site": "00b964f4",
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
    "ordinal": 13,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b967d0",
      "incomplete_value": false,
      "site": "00b967d4",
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
            "const:688:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b9654c",
      "incomplete_value": false,
      "site": "00b96550",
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
            "const:713:8"
          ]
        ]
      ]
    },
    "ordinal": 16,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b967e4",
      "incomplete_value": false,
      "site": "00b967e8",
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
            "const:7f7:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b96560",
      "incomplete_value": false,
      "site": "00b96564",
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
            "const:882:8"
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
      "00b964c8",
      "PARAM",
      [
        "storage",
        "002a64e7",
        null,
        null
      ]
    ],
    [
      "00b965f0",
      "PARAM",
      [
        "storage",
        "002a2c79",
        null,
        "string"
      ]
    ],
    [
      "00b96658",
      "PARAM",
      [
        "storage",
        "002a622d",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b964c8",
      "PARAM",
      [
        "storage",
        "002a63cf",
        null,
        null
      ]
    ],
    [
      "00b965f0",
      "PARAM",
      [
        "storage",
        "002a2bee",
        null,
        "string"
      ]
    ],
    [
      "00b96658",
      "PARAM",
      [
        "storage",
        "002a6115",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b964f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b96/00b96140.md#insn-00b964f4) · [`00b96550`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b96/00b96140.md#insn-00b96550) · [`00b96564`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b96/00b96140.md#insn-00b96564)
- 新版 [`00b96778`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b96/00b963c4.md#insn-00b96778) · [`00b967d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b96/00b963c4.md#insn-00b967d4) · [`00b967e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b96/00b963c4.md#insn-00b967e8)

~~~diff
- 00b964f4 ["INT_ADD", "register:40f0:8", ["const:b964f4:8", "const:4:8"]]
- 00b964f4 ["CALL", null, ["callee:00b5bec8:8"]]
+ 00b96778 ["INT_ADD", "register:40f0:8", ["const:b96778:8", "const:4:8"]]
+ 00b96778 ["CALL", null, ["callee:00b5bec8:8"]]
- 00b964f4 bytes d415ff97
+ 00b96778 bytes d415ff97
- 00b96550 ["INT_ADD", "register:40f0:8", ["const:b96550:8", "const:4:8"]]
- 00b96550 ["CALL", null, ["callee:00c593e0:8"]]
+ 00b967d4 ["INT_ADD", "register:40f0:8", ["const:b967d4:8", "const:4:8"]]
+ 00b967d4 ["CALL", null, ["callee:00c593e0:8"]]
- 00b96550 bytes 000b0394
+ 00b967d4 bytes 030b0394
- 00b96564 ["INT_ADD", "register:40f0:8", ["const:b96564:8", "const:4:8"]]
- 00b96564 ["CALL", null, ["callee:00c592b0:8"]]
+ 00b967e8 ["INT_ADD", "register:40f0:8", ["const:b967e8:8", "const:4:8"]]
+ 00b967e8 ["CALL", null, ["callee:00c592b0:8"]]
- 00b96564 bytes af0a0394
+ 00b967e8 bytes b20a0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b37673a6d8df88582b0c4abbfc2b9cf3"></a>

### [`00b977e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b97/00b977e8.md) → [`00b97a6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b97/00b97a6c.md) _ZN11flatbuffers14EnumValBuilder13ValidateValueEPlb

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5d210`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d210.md) · 呼出先 15件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59150.md) [`00c5d170`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d170.md)
- 新版 呼出元 1件 [`00c5d4a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4a0.md) · 呼出先 15件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md) [`00c5d400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d400.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.09% / 新版 97.09%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b97b40",
      "incomplete_value": true,
      "site": "00b97b58",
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
                "const:73d:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b978bc",
      "incomplete_value": true,
      "site": "00b978d4",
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
                "const:7c8:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "00b97b40",
      "incomplete_value": true,
      "site": "00b97b58",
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
      "definition_site": "00b978bc",
      "incomplete_value": true,
      "site": "00b978d4",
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
      "00b97ab0",
      "DATA",
      [
        "storage",
        "0030e23d",
        "switchD_00b97834::switchdataD_0030e23d",
        "byte"
      ]
    ],
    [
      "00b97b40",
      "READ",
      [
        "storage",
        "002b07c8",
        null,
        "string"
      ]
    ],
    [
      "00b97b40",
      "READ",
      [
        "storage",
        "002b07d8",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b97ab0",
      "DATA",
      [
        "storage",
        "0030e23d",
        "switchD_00b97ab8::switchdataD_0030e23d",
        "byte"
      ]
    ],
    [
      "00b97b40",
      "READ",
      [
        "storage",
        "002b073d",
        null,
        "string"
      ]
    ],
    [
      "00b97b40",
      "READ",
      [
        "storage",
        "002b074d",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b97828`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b97/00b977e8.md#insn-00b97828) · [`00b97840`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b97/00b977e8.md#insn-00b97840) · [`00b97850`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b97/00b977e8.md#insn-00b97850)
- 新版 [`00b97aac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b97/00b97a6c.md#insn-00b97aac) · [`00b97ac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b97/00b97a6c.md#insn-00b97ac4) · [`00b97ad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b97/00b97a6c.md#insn-00b97ad4)

~~~diff
- 00b97828 ["COPY", "register:4050:8", ["const:b97838:8"]]
+ 00b97aac ["COPY", "register:4050:8", ["const:b97abc:8"]]
- 00b97828 bytes 8a000010
+ 00b97aac bytes 8a000010
- 00b97840 ["INT_ADD", "register:40f0:8", ["const:b97840:8", "const:4:8"]]
- 00b97840 ["CALL", null, ["callee:00c5d410:8"]]
+ 00b97ac4 ["INT_ADD", "register:40f0:8", ["const:b97ac4:8", "const:4:8"]]
+ 00b97ac4 ["CALL", null, ["callee:00c5d410:8"]]
- 00b97840 bytes 50160394
+ 00b97ac4 bytes 53160394
- 00b97850 ["INT_ADD", "register:40f0:8", ["const:b97850:8", "const:4:8"]]
- 00b97850 ["CALL", null, ["callee:00c5d450:8"]]
+ 00b97ad4 ["INT_ADD", "register:40f0:8", ["const:b97ad4:8", "const:4:8"]]
+ 00b97ad4 ["CALL", null, ["callee:00c5d450:8"]]
- 00b97850 bytes 5c160394
+ 00b97ad4 bytes 5f160394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9e0e02a46d533f8d2e0cbf155735c48d"></a>

### [`00b97bb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b97/00b97bb8.md) → [`00b97e3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b97/00b97e3c.md) _ZN11flatbuffers14EnumValBuilder12ValidateImplILNS_8BaseTypeE2EhEENS_12CheckedErrorEPli

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5d190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d190.md) · 呼出先 8件 [`00b98f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b98/00b98f90.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md) [`00c59150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59150.md)
- 新版 呼出元 1件 [`00c5d420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d420.md) · 呼出先 8件 [`00b99214`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b99214.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md)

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
      "definition_site": "00b97ef4",
      "incomplete_value": false,
      "site": "00b97f10",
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
            "const:b4f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b97c70",
      "incomplete_value": false,
      "site": "00b97c8c",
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
            "const:c6e:8"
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
      "00b97ec8",
      "PARAM",
      [
        "storage",
        "002b5f9c",
        null,
        null
      ]
    ],
    [
      "00b97ef4",
      "PARAM",
      [
        "storage",
        "002b5c6e",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b97ec8",
      "PARAM",
      [
        "storage",
        "002b5e7d",
        null,
        null
      ]
    ],
    [
      "00b97ef4",
      "PARAM",
      [
        "storage",
        "002b5b4f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b97c8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b97/00b97bb8.md#insn-00b97c8c) · [`00b97c08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b97/00b97bb8.md#insn-00b97c08) · [`00b97c20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b97/00b97bb8.md#insn-00b97c20)
- 新版 [`00b97f10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b97/00b97e3c.md#insn-00b97f10) · [`00b97e8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b97/00b97e3c.md#insn-00b97e8c) · [`00b97ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b97/00b97e3c.md#insn-00b97ea4)

~~~diff
- 00b97c8c ["INT_ADD", "register:40f0:8", ["const:b97c8c:8", "const:4:8"]]
- 00b97c8c ["CALL", null, ["callee:00c592b0:8"]]
+ 00b97f10 ["INT_ADD", "register:40f0:8", ["const:b97f10:8", "const:4:8"]]
+ 00b97f10 ["CALL", null, ["callee:00c592b0:8"]]
- 00b97c8c bytes e5040394
+ 00b97f10 bytes e8040394
- 00b97c08 ["INT_ADD", "register:40f0:8", ["const:b97c08:8", "const:4:8"]]
- 00b97c08 ["CALL", null, ["callee:00c5d330:8"]]
+ 00b97e8c ["INT_ADD", "register:40f0:8", ["const:b97e8c:8", "const:4:8"]]
+ 00b97e8c ["CALL", null, ["callee:00c5d330:8"]]
- 00b97c08 bytes 26150394
+ 00b97e8c bytes 29150394
- 00b97c20 ["INT_ADD", "register:40f0:8", ["const:b97c20:8", "const:4:8"]]
- 00b97c20 ["CALL", null, ["callee:00c5a300:8"]]
+ 00b97ea4 ["INT_ADD", "register:40f0:8", ["const:b97ea4:8", "const:4:8"]]
+ 00b97ea4 ["CALL", null, ["callee:00c5a300:8"]]
- 00b97c20 bytes 14090394
+ 00b97ea4 bytes 17090394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-008fa4906854eb38ed8c46ee2b354d23"></a>

### [`00b97dec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b97/00b97dec.md) → [`00b98070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b98/00b98070.md) _ZN11flatbuffers14EnumValBuilder12ValidateImplILNS_8BaseTypeE3EaEENS_12CheckedErrorEPli

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5d1a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d1a0.md) · 呼出先 8件 [`00b99130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99130.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md) [`00c59150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59150.md)
- 新版 呼出元 1件 [`00c5d430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d430.md) · 呼出先 8件 [`00b993b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b993b4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.89% / 新版 97.89%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b9812c",
      "incomplete_value": false,
      "site": "00b98148",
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
            "const:b4f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b97ea8",
      "incomplete_value": false,
      "site": "00b97ec4",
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
            "const:c6e:8"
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
      "00b98100",
      "PARAM",
      [
        "storage",
        "002b5f9c",
        null,
        null
      ]
    ],
    [
      "00b9812c",
      "PARAM",
      [
        "storage",
        "002b5c6e",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b98100",
      "PARAM",
      [
        "storage",
        "002b5e7d",
        null,
        null
      ]
    ],
    [
      "00b9812c",
      "PARAM",
      [
        "storage",
        "002b5b4f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b97ec4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b97/00b97dec.md#insn-00b97ec4) · [`00b97e40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b97/00b97dec.md#insn-00b97e40) · [`00b97e58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b97/00b97dec.md#insn-00b97e58)
- 新版 [`00b98148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b98/00b98070.md#insn-00b98148) · [`00b980c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b98/00b98070.md#insn-00b980c4) · [`00b980dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b98/00b98070.md#insn-00b980dc)

~~~diff
- 00b97ec4 ["INT_ADD", "register:40f0:8", ["const:b97ec4:8", "const:4:8"]]
- 00b97ec4 ["CALL", null, ["callee:00c592b0:8"]]
+ 00b98148 ["INT_ADD", "register:40f0:8", ["const:b98148:8", "const:4:8"]]
+ 00b98148 ["CALL", null, ["callee:00c592b0:8"]]
- 00b97ec4 bytes 57040394
+ 00b98148 bytes 5a040394
- 00b97e40 ["INT_ADD", "register:40f0:8", ["const:b97e40:8", "const:4:8"]]
- 00b97e40 ["CALL", null, ["callee:00c5d330:8"]]
+ 00b980c4 ["INT_ADD", "register:40f0:8", ["const:b980c4:8", "const:4:8"]]
+ 00b980c4 ["CALL", null, ["callee:00c5d330:8"]]
- 00b97e40 bytes 98140394
+ 00b980c4 bytes 9b140394
- 00b97e58 ["INT_ADD", "register:40f0:8", ["const:b97e58:8", "const:4:8"]]
- 00b97e58 ["CALL", null, ["callee:00c5a300:8"]]
+ 00b980dc ["INT_ADD", "register:40f0:8", ["const:b980dc:8", "const:4:8"]]
+ 00b980dc ["CALL", null, ["callee:00c5a300:8"]]
- 00b97e58 bytes 86080394
+ 00b980dc bytes 89080394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-32c244f8c3419f1b8742e7d3285173fc"></a>

### [`00b98024`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b98/00b98024.md) → [`00b982a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b98/00b982a8.md) _ZN11flatbuffers14EnumValBuilder12ValidateImplILNS_8BaseTypeE4EhEENS_12CheckedErrorEPli

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5d1b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d1b0.md) · 呼出先 8件 [`00b98f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b98/00b98f90.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md) [`00c59150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59150.md)
- 新版 呼出元 1件 [`00c5d440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d440.md) · 呼出先 8件 [`00b99214`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b99214.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md)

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
      "definition_site": "00b98360",
      "incomplete_value": false,
      "site": "00b9837c",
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
            "const:b4f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b980dc",
      "incomplete_value": false,
      "site": "00b980f8",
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
            "const:c6e:8"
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
      "00b98334",
      "PARAM",
      [
        "storage",
        "002b5f9c",
        null,
        null
      ]
    ],
    [
      "00b98360",
      "PARAM",
      [
        "storage",
        "002b5c6e",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b98334",
      "PARAM",
      [
        "storage",
        "002b5e7d",
        null,
        null
      ]
    ],
    [
      "00b98360",
      "PARAM",
      [
        "storage",
        "002b5b4f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b980f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b98/00b98024.md#insn-00b980f8) · [`00b98074`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b98/00b98024.md#insn-00b98074) · [`00b9808c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b98/00b98024.md#insn-00b9808c)
- 新版 [`00b9837c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b98/00b982a8.md#insn-00b9837c) · [`00b982f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b98/00b982a8.md#insn-00b982f8) · [`00b98310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b98/00b982a8.md#insn-00b98310)

~~~diff
- 00b980f8 ["INT_ADD", "register:40f0:8", ["const:b980f8:8", "const:4:8"]]
- 00b980f8 ["CALL", null, ["callee:00c592b0:8"]]
+ 00b9837c ["INT_ADD", "register:40f0:8", ["const:b9837c:8", "const:4:8"]]
+ 00b9837c ["CALL", null, ["callee:00c592b0:8"]]
- 00b980f8 bytes ca030394
+ 00b9837c bytes cd030394
- 00b98074 ["INT_ADD", "register:40f0:8", ["const:b98074:8", "const:4:8"]]
- 00b98074 ["CALL", null, ["callee:00c5d330:8"]]
+ 00b982f8 ["INT_ADD", "register:40f0:8", ["const:b982f8:8", "const:4:8"]]
+ 00b982f8 ["CALL", null, ["callee:00c5d330:8"]]
- 00b98074 bytes 0b140394
+ 00b982f8 bytes 0e140394
- 00b9808c ["INT_ADD", "register:40f0:8", ["const:b9808c:8", "const:4:8"]]
- 00b9808c ["CALL", null, ["callee:00c5a300:8"]]
+ 00b98310 ["INT_ADD", "register:40f0:8", ["const:b98310:8", "const:4:8"]]
+ 00b98310 ["CALL", null, ["callee:00c5a300:8"]]
- 00b9808c bytes f9070394
+ 00b98310 bytes fc070394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9190954e95072966eec425309c4c103b"></a>

### [`00b98258`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b98/00b98258.md) → [`00b984dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b98/00b984dc.md) _ZN11flatbuffers14EnumValBuilder12ValidateImplILNS_8BaseTypeE5EsEENS_12CheckedErrorEPli

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5d1c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d1c0.md) · 呼出先 8件 [`00b992d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b992d0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md) [`00c59150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59150.md)
- 新版 呼出元 1件 [`00c5d450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d450.md) · 呼出先 8件 [`00b99554`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b99554.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.89% / 新版 97.89%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b98598",
      "incomplete_value": false,
      "site": "00b985b4",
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
            "const:b4f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b98314",
      "incomplete_value": false,
      "site": "00b98330",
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
            "const:c6e:8"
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
      "00b9856c",
      "PARAM",
      [
        "storage",
        "002b5f9c",
        null,
        null
      ]
    ],
    [
      "00b98598",
      "PARAM",
      [
        "storage",
        "002b5c6e",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b9856c",
      "PARAM",
      [
        "storage",
        "002b5e7d",
        null,
        null
      ]
    ],
    [
      "00b98598",
      "PARAM",
      [
        "storage",
        "002b5b4f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b98330`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b98/00b98258.md#insn-00b98330) · [`00b982ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b98/00b98258.md#insn-00b982ac) · [`00b982c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b98/00b98258.md#insn-00b982c4)
- 新版 [`00b985b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b98/00b984dc.md#insn-00b985b4) · [`00b98530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b98/00b984dc.md#insn-00b98530) · [`00b98548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b98/00b984dc.md#insn-00b98548)

~~~diff
- 00b98330 ["INT_ADD", "register:40f0:8", ["const:b98330:8", "const:4:8"]]
- 00b98330 ["CALL", null, ["callee:00c592b0:8"]]
+ 00b985b4 ["INT_ADD", "register:40f0:8", ["const:b985b4:8", "const:4:8"]]
+ 00b985b4 ["CALL", null, ["callee:00c592b0:8"]]
- 00b98330 bytes 3c030394
+ 00b985b4 bytes 3f030394
- 00b982ac ["INT_ADD", "register:40f0:8", ["const:b982ac:8", "const:4:8"]]
- 00b982ac ["CALL", null, ["callee:00c5d330:8"]]
+ 00b98530 ["INT_ADD", "register:40f0:8", ["const:b98530:8", "const:4:8"]]
+ 00b98530 ["CALL", null, ["callee:00c5d330:8"]]
- 00b982ac bytes 7d130394
+ 00b98530 bytes 80130394
- 00b982c4 ["INT_ADD", "register:40f0:8", ["const:b982c4:8", "const:4:8"]]
- 00b982c4 ["CALL", null, ["callee:00c5a300:8"]]
+ 00b98548 ["INT_ADD", "register:40f0:8", ["const:b98548:8", "const:4:8"]]
+ 00b98548 ["CALL", null, ["callee:00c5a300:8"]]
- 00b982c4 bytes 6b070394
+ 00b98548 bytes 6e070394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-62cc6576674fff9a45f4caaa1e921fd4"></a>

### [`00b98490`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b98/00b98490.md) → [`00b98714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b98/00b98714.md) _ZN11flatbuffers14EnumValBuilder12ValidateImplILNS_8BaseTypeE6EtEENS_12CheckedErrorEPli

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5d1d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d1d0.md) · 呼出先 8件 [`00b99470`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99470.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md) [`00c59150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59150.md)
- 新版 呼出元 1件 [`00c5d460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d460.md) · 呼出先 8件 [`00b996f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b996f4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.58% / 新版 98.58%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b987cc",
      "incomplete_value": false,
      "site": "00b987e8",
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
            "const:b4f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b98548",
      "incomplete_value": false,
      "site": "00b98564",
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
            "const:c6e:8"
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
      "00b987a0",
      "PARAM",
      [
        "storage",
        "002b5f9c",
        null,
        null
      ]
    ],
    [
      "00b987cc",
      "PARAM",
      [
        "storage",
        "002b5c6e",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b987a0",
      "PARAM",
      [
        "storage",
        "002b5e7d",
        null,
        null
      ]
    ],
    [
      "00b987cc",
      "PARAM",
      [
        "storage",
        "002b5b4f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b98564`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b98/00b98490.md#insn-00b98564) · [`00b984e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b98/00b98490.md#insn-00b984e0) · [`00b984f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b98/00b98490.md#insn-00b984f8)
- 新版 [`00b987e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b98/00b98714.md#insn-00b987e8) · [`00b98764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b98/00b98714.md#insn-00b98764) · [`00b9877c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b98/00b98714.md#insn-00b9877c)

~~~diff
- 00b98564 ["INT_ADD", "register:40f0:8", ["const:b98564:8", "const:4:8"]]
- 00b98564 ["CALL", null, ["callee:00c592b0:8"]]
+ 00b987e8 ["INT_ADD", "register:40f0:8", ["const:b987e8:8", "const:4:8"]]
+ 00b987e8 ["CALL", null, ["callee:00c592b0:8"]]
- 00b98564 bytes af020394
+ 00b987e8 bytes b2020394
- 00b984e0 ["INT_ADD", "register:40f0:8", ["const:b984e0:8", "const:4:8"]]
- 00b984e0 ["CALL", null, ["callee:00c5d330:8"]]
+ 00b98764 ["INT_ADD", "register:40f0:8", ["const:b98764:8", "const:4:8"]]
+ 00b98764 ["CALL", null, ["callee:00c5d330:8"]]
- 00b984e0 bytes f0120394
+ 00b98764 bytes f3120394
- 00b984f8 ["INT_ADD", "register:40f0:8", ["const:b984f8:8", "const:4:8"]]
- 00b984f8 ["CALL", null, ["callee:00c5a300:8"]]
+ 00b9877c ["INT_ADD", "register:40f0:8", ["const:b9877c:8", "const:4:8"]]
+ 00b9877c ["CALL", null, ["callee:00c5a300:8"]]
- 00b984f8 bytes de060394
+ 00b9877c bytes e1060394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ca370e74667bed1c8f05e23f4222fe13"></a>

### [`00b98900`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b98/00b98900.md) → [`00b98b84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b98/00b98b84.md) _ZN11flatbuffers14EnumValBuilder12ValidateImplILNS_8BaseTypeE8EjEENS_12CheckedErrorEPli

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5d1f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d1f0.md) · 呼出先 8件 [`00b997b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b997b0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md) [`00c59150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59150.md)
- 新版 呼出元 1件 [`00c5d480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d480.md) · 呼出先 8件 [`00b99a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b99a34.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md)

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
      "definition_site": "00b98c3c",
      "incomplete_value": false,
      "site": "00b98c58",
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
            "const:b4f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b989b8",
      "incomplete_value": false,
      "site": "00b989d4",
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
            "const:c6e:8"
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
      "00b98c10",
      "PARAM",
      [
        "storage",
        "002b5f9c",
        null,
        null
      ]
    ],
    [
      "00b98c3c",
      "PARAM",
      [
        "storage",
        "002b5c6e",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b98c10",
      "PARAM",
      [
        "storage",
        "002b5e7d",
        null,
        null
      ]
    ],
    [
      "00b98c3c",
      "PARAM",
      [
        "storage",
        "002b5b4f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b989d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b98/00b98900.md#insn-00b989d4) · [`00b98950`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b98/00b98900.md#insn-00b98950) · [`00b98968`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b98/00b98900.md#insn-00b98968)
- 新版 [`00b98c58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b98/00b98b84.md#insn-00b98c58) · [`00b98bd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b98/00b98b84.md#insn-00b98bd4) · [`00b98bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b98/00b98b84.md#insn-00b98bec)

~~~diff
- 00b989d4 ["INT_ADD", "register:40f0:8", ["const:b989d4:8", "const:4:8"]]
- 00b989d4 ["CALL", null, ["callee:00c592b0:8"]]
+ 00b98c58 ["INT_ADD", "register:40f0:8", ["const:b98c58:8", "const:4:8"]]
+ 00b98c58 ["CALL", null, ["callee:00c592b0:8"]]
- 00b989d4 bytes 93010394
+ 00b98c58 bytes 96010394
- 00b98950 ["INT_ADD", "register:40f0:8", ["const:b98950:8", "const:4:8"]]
- 00b98950 ["CALL", null, ["callee:00c5d330:8"]]
+ 00b98bd4 ["INT_ADD", "register:40f0:8", ["const:b98bd4:8", "const:4:8"]]
+ 00b98bd4 ["CALL", null, ["callee:00c5d330:8"]]
- 00b98950 bytes d4110394
+ 00b98bd4 bytes d7110394
- 00b98968 ["INT_ADD", "register:40f0:8", ["const:b98968:8", "const:4:8"]]
- 00b98968 ["CALL", null, ["callee:00c5a300:8"]]
+ 00b98bec ["INT_ADD", "register:40f0:8", ["const:b98bec:8", "const:4:8"]]
+ 00b98bec ["CALL", null, ["callee:00c5a300:8"]]
- 00b98968 bytes c2050394
+ 00b98bec bytes c5050394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6b80a5c8400cbd65bd78d6641e3605ee"></a>

### [`00b98b34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b98/00b98b34.md) → [`00b98db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b98/00b98db8.md) _ZN11flatbuffers14EnumValBuilder12ValidateImplILNS_8BaseTypeE9ElEENS_12CheckedErrorEPli

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5d200`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d200.md) · 呼出先 8件 [`00b99950`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99950.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md) [`00c59150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59150.md)
- 新版 呼出元 1件 [`00c5d490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d490.md) · 呼出先 8件 [`00b99bd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b99bd4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.86% / 新版 97.86%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b98e6c",
      "incomplete_value": false,
      "site": "00b98e88",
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
            "const:b4f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b98be8",
      "incomplete_value": false,
      "site": "00b98c04",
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
            "const:c6e:8"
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
      "00b98e40",
      "PARAM",
      [
        "storage",
        "002b5f9c",
        null,
        null
      ]
    ],
    [
      "00b98e6c",
      "PARAM",
      [
        "storage",
        "002b5c6e",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b98e40",
      "PARAM",
      [
        "storage",
        "002b5e7d",
        null,
        null
      ]
    ],
    [
      "00b98e6c",
      "PARAM",
      [
        "storage",
        "002b5b4f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b98c04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b98/00b98b34.md#insn-00b98c04) · [`00b98b80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b98/00b98b34.md#insn-00b98b80) · [`00b98b98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b98/00b98b34.md#insn-00b98b98)
- 新版 [`00b98e88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b98/00b98db8.md#insn-00b98e88) · [`00b98e04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b98/00b98db8.md#insn-00b98e04) · [`00b98e1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b98/00b98db8.md#insn-00b98e1c)

~~~diff
- 00b98c04 ["INT_ADD", "register:40f0:8", ["const:b98c04:8", "const:4:8"]]
- 00b98c04 ["CALL", null, ["callee:00c592b0:8"]]
+ 00b98e88 ["INT_ADD", "register:40f0:8", ["const:b98e88:8", "const:4:8"]]
+ 00b98e88 ["CALL", null, ["callee:00c592b0:8"]]
- 00b98c04 bytes 07010394
+ 00b98e88 bytes 0a010394
- 00b98b80 ["INT_ADD", "register:40f0:8", ["const:b98b80:8", "const:4:8"]]
- 00b98b80 ["CALL", null, ["callee:00c5d330:8"]]
+ 00b98e04 ["INT_ADD", "register:40f0:8", ["const:b98e04:8", "const:4:8"]]
+ 00b98e04 ["CALL", null, ["callee:00c5d330:8"]]
- 00b98b80 bytes 48110394
+ 00b98e04 bytes 4b110394
- 00b98b98 ["INT_ADD", "register:40f0:8", ["const:b98b98:8", "const:4:8"]]
- 00b98b98 ["CALL", null, ["callee:00c5a300:8"]]
+ 00b98e1c ["INT_ADD", "register:40f0:8", ["const:b98e1c:8", "const:4:8"]]
+ 00b98e1c ["CALL", null, ["callee:00c5a300:8"]]
- 00b98b98 bytes 36050394
+ 00b98e1c bytes 39050394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-57bd52234ac7e1ffb4981dbb4bc0efe8"></a>

### [`00b98d64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b98/00b98d64.md) → [`00b98fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b98/00b98fe8.md) _ZN11flatbuffers14EnumValBuilder12ValidateImplILNS_8BaseTypeE10EmEENS_12CheckedErrorEPli

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5d170`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d170.md) · 呼出先 8件 [`00b99af0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99af0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md) [`00c59150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59150.md)
- 新版 呼出元 1件 [`00c5d400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d400.md) · 呼出先 8件 [`00b99d74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b99d74.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.84% / 新版 97.84%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b99098",
      "incomplete_value": false,
      "site": "00b990b4",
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
            "const:b4f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b98e14",
      "incomplete_value": false,
      "site": "00b98e30",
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
            "const:c6e:8"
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
      "00b9906c",
      "PARAM",
      [
        "storage",
        "002b5f9c",
        null,
        null
      ]
    ],
    [
      "00b99098",
      "PARAM",
      [
        "storage",
        "002b5c6e",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b9906c",
      "PARAM",
      [
        "storage",
        "002b5e7d",
        null,
        null
      ]
    ],
    [
      "00b99098",
      "PARAM",
      [
        "storage",
        "002b5b4f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b98e30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b98/00b98d64.md#insn-00b98e30) · [`00b98dac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b98/00b98d64.md#insn-00b98dac) · [`00b98dc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b98/00b98d64.md#insn-00b98dc4)
- 新版 [`00b990b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b98/00b98fe8.md#insn-00b990b4) · [`00b99030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b98/00b98fe8.md#insn-00b99030) · [`00b99048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b98/00b98fe8.md#insn-00b99048)

~~~diff
- 00b98e30 ["INT_ADD", "register:40f0:8", ["const:b98e30:8", "const:4:8"]]
- 00b98e30 ["CALL", null, ["callee:00c592b0:8"]]
+ 00b990b4 ["INT_ADD", "register:40f0:8", ["const:b990b4:8", "const:4:8"]]
+ 00b990b4 ["CALL", null, ["callee:00c592b0:8"]]
- 00b98e30 bytes 7c000394
+ 00b990b4 bytes 7f000394
- 00b98dac ["INT_ADD", "register:40f0:8", ["const:b98dac:8", "const:4:8"]]
- 00b98dac ["CALL", null, ["callee:00c5d340:8"]]
+ 00b99030 ["INT_ADD", "register:40f0:8", ["const:b99030:8", "const:4:8"]]
+ 00b99030 ["CALL", null, ["callee:00c5d340:8"]]
- 00b98dac bytes c1100394
+ 00b99030 bytes c4100394
- 00b98dc4 ["INT_ADD", "register:40f0:8", ["const:b98dc4:8", "const:4:8"]]
- 00b98dc4 ["CALL", null, ["callee:00c5a300:8"]]
+ 00b99048 ["INT_ADD", "register:40f0:8", ["const:b99048:8", "const:4:8"]]
+ 00b99048 ["CALL", null, ["callee:00c5a300:8"]]
- 00b98dc4 bytes ab040394
+ 00b99048 bytes ae040394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eb847b7d7214bcdb2a6b36ed042b2a96"></a>

### [`00b98f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b98/00b98f90.md) → [`00b99214`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b99214.md) FUN_00b99214

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 4件 [`00b799f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b79/00b799f0.md) [`00b97984`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b97/00b97984.md) [`00b97bb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b97/00b97bb8.md) [`00b98024`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b98/00b98024.md) · 呼出先 5件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md) [`00c5a070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a070.md) [`00c5d080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d080.md)
- 新版 呼出元 4件 [`00b79c74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b79/00b79c74.md) [`00b97c08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b97/00b97c08.md) [`00b97e3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b97/00b97e3c.md) [`00b982a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b98/00b982a8.md) · 呼出先 5件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md) [`00c5a300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a300.md) [`00c5d310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d310.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.12% / 新版 97.12%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b992e0",
      "incomplete_value": false,
      "site": "00b992fc",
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
            "const:92b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b9905c",
      "incomplete_value": false,
      "site": "00b99078",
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
            "const:9b6:8"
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
      "00b99248",
      "PARAM",
      [
        "storage",
        "002a9b56",
        null,
        null
      ]
    ],
    [
      "00b99268",
      "PARAM",
      [
        "storage",
        "002b07ec",
        null,
        null
      ]
    ],
    [
      "00b992e0",
      "PARAM",
      [
        "storage",
        "002b39b6",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b99248",
      "PARAM",
      [
        "storage",
        "002a9acb",
        null,
        null
      ]
    ],
    [
      "00b99268",
      "PARAM",
      [
        "storage",
        "002b0761",
        null,
        null
      ]
    ],
    [
      "00b992e0",
      "PARAM",
      [
        "storage",
        "002b392b",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b99078`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b98/00b98f90.md#insn-00b99078) · [`00b98fbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b98/00b98f90.md#insn-00b98fbc) · [`00b98fc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b98/00b98f90.md#insn-00b98fc4)
- 新版 [`00b992fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b99214.md#insn-00b992fc) · [`00b99240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b99214.md#insn-00b99240) · [`00b99248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b99214.md#insn-00b99248)

~~~diff
- 00b99078 ["INT_ADD", "register:40f0:8", ["const:b99078:8", "const:4:8"]]
- 00b99078 ["CALL", null, ["callee:00c592b0:8"]]
+ 00b992fc ["INT_ADD", "register:40f0:8", ["const:b992fc:8", "const:4:8"]]
+ 00b992fc ["CALL", null, ["callee:00c592b0:8"]]
- 00b99078 bytes eaff0294
+ 00b992fc bytes edff0294
- 00b98fbc ["INT_ADD", "register:40f0:8", ["const:b98fbc:8", "const:4:8"]]
- 00b98fbc ["CALL", null, ["callee:00c5d310:8"]]
+ 00b99240 ["INT_ADD", "register:40f0:8", ["const:b99240:8", "const:4:8"]]
+ 00b99240 ["CALL", null, ["callee:00c5d310:8"]]
- 00b98fbc bytes 31100394
+ 00b99240 bytes 34100394
- 00b98fc4 ["COPY", "tmp:0:8", ["const:b56:8"]]
- 00b98fc4 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
- 00b98fc4 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
- 00b98fc4 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
+ 00b99248 ["COPY", "tmp:0:8", ["const:acb:8"]]
+ 00b99248 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
+ 00b99248 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
+ 00b99248 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
- 00b98fc4 bytes 42582d91
+ 00b99248 bytes 422c2b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f5e9307925dd39a34ec8ee62a8e63a6e"></a>

### [`00b992d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b992d0.md) → [`00b99554`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b99554.md) FUN_00b99554

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00b7e718`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7e/00b7e718.md) [`00b98258`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b98/00b98258.md) · 呼出先 5件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md) [`00c5a070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a070.md) [`00c5d0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d0c0.md)
- 新版 呼出元 2件 [`00b7e99c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7e/00b7e99c.md) [`00b984dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b98/00b984dc.md) · 呼出先 5件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md) [`00c5a300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a300.md) [`00c5d350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d350.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.12% / 新版 97.12%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b99588",
      "incomplete_value": false,
      "site": "00b99598",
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
            "const:acb:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b99304",
      "incomplete_value": false,
      "site": "00b99314",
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
            "const:b56:8"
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
      "definition_site": "00b995a8",
      "incomplete_value": false,
      "site": "00b995c4",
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
            "const:761:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b99324",
      "incomplete_value": false,
      "site": "00b99340",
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
            "const:7ec:8"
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
      "definition_site": "00b99620",
      "incomplete_value": false,
      "site": "00b9963c",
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
            "const:92b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b9939c",
      "incomplete_value": false,
      "site": "00b993b8",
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
            "const:9b6:8"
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
      "00b99588",
      "PARAM",
      [
        "storage",
        "002a9b56",
        null,
        null
      ]
    ],
    [
      "00b995a8",
      "PARAM",
      [
        "storage",
        "002b07ec",
        null,
        null
      ]
    ],
    [
      "00b99620",
      "PARAM",
      [
        "storage",
        "002b39b6",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b99588",
      "PARAM",
      [
        "storage",
        "002a9acb",
        null,
        null
      ]
    ],
    [
      "00b995a8",
      "PARAM",
      [
        "storage",
        "002b0761",
        null,
        null
      ]
    ],
    [
      "00b99620",
      "PARAM",
      [
        "storage",
        "002b392b",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b99314`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b992d0.md#insn-00b99314) · [`00b99340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b992d0.md#insn-00b99340) · [`00b993b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b992d0.md#insn-00b993b8)
- 新版 [`00b99598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b99554.md#insn-00b99598) · [`00b995c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b99554.md#insn-00b995c4) · [`00b9963c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b99554.md#insn-00b9963c)

~~~diff
- 00b99314 ["INT_ADD", "register:40f0:8", ["const:b99314:8", "const:4:8"]]
- 00b99314 ["CALL", null, ["callee:00c5a300:8"]]
+ 00b99598 ["INT_ADD", "register:40f0:8", ["const:b99598:8", "const:4:8"]]
+ 00b99598 ["CALL", null, ["callee:00c5a300:8"]]
- 00b99314 bytes 57030394
+ 00b99598 bytes 5a030394
- 00b99340 ["INT_ADD", "register:40f0:8", ["const:b99340:8", "const:4:8"]]
- 00b99340 ["CALL", null, ["callee:00c592b0:8"]]
+ 00b995c4 ["INT_ADD", "register:40f0:8", ["const:b995c4:8", "const:4:8"]]
+ 00b995c4 ["CALL", null, ["callee:00c592b0:8"]]
- 00b99340 bytes 38ff0294
+ 00b995c4 bytes 3bff0294
- 00b993b8 ["INT_ADD", "register:40f0:8", ["const:b993b8:8", "const:4:8"]]
- 00b993b8 ["CALL", null, ["callee:00c592b0:8"]]
+ 00b9963c ["INT_ADD", "register:40f0:8", ["const:b9963c:8", "const:4:8"]]
+ 00b9963c ["CALL", null, ["callee:00c592b0:8"]]
- 00b993b8 bytes 1aff0294
+ 00b9963c bytes 1dff0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-80f688835c8f8ef264c16c5d13e703f6"></a>

### [`00b99470`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99470.md) → [`00b996f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b996f4.md) FUN_00b996f4

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00b77dbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b77/00b77dbc.md) [`00b98490`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b98/00b98490.md) · 呼出先 5件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md) [`00c5a070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a070.md) [`00c5d0d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d0d0.md)
- 新版 呼出元 2件 [`00b78040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b78/00b78040.md) [`00b98714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b98/00b98714.md) · 呼出先 5件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md) [`00c5a300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a300.md) [`00c5d360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d360.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.12% / 新版 97.12%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b99728",
      "incomplete_value": false,
      "site": "00b99738",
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
            "const:acb:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b994a4",
      "incomplete_value": false,
      "site": "00b994b4",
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
            "const:b56:8"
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
      "definition_site": "00b997c0",
      "incomplete_value": false,
      "site": "00b997dc",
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
            "const:92b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b9953c",
      "incomplete_value": false,
      "site": "00b99558",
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
            "const:9b6:8"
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
      "00b99728",
      "PARAM",
      [
        "storage",
        "002a9b56",
        null,
        null
      ]
    ],
    [
      "00b99748",
      "PARAM",
      [
        "storage",
        "002b07ec",
        null,
        null
      ]
    ],
    [
      "00b997c0",
      "PARAM",
      [
        "storage",
        "002b39b6",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b99728",
      "PARAM",
      [
        "storage",
        "002a9acb",
        null,
        null
      ]
    ],
    [
      "00b99748",
      "PARAM",
      [
        "storage",
        "002b0761",
        null,
        null
      ]
    ],
    [
      "00b997c0",
      "PARAM",
      [
        "storage",
        "002b392b",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b994b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99470.md#insn-00b994b4) · [`00b99558`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99470.md#insn-00b99558) · [`00b9949c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99470.md#insn-00b9949c)
- 新版 [`00b99738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b996f4.md#insn-00b99738) · [`00b997dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b996f4.md#insn-00b997dc) · [`00b99720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b996f4.md#insn-00b99720)

~~~diff
- 00b994b4 ["INT_ADD", "register:40f0:8", ["const:b994b4:8", "const:4:8"]]
- 00b994b4 ["CALL", null, ["callee:00c5a300:8"]]
+ 00b99738 ["INT_ADD", "register:40f0:8", ["const:b99738:8", "const:4:8"]]
+ 00b99738 ["CALL", null, ["callee:00c5a300:8"]]
- 00b994b4 bytes ef020394
+ 00b99738 bytes f2020394
- 00b99558 ["INT_ADD", "register:40f0:8", ["const:b99558:8", "const:4:8"]]
- 00b99558 ["CALL", null, ["callee:00c592b0:8"]]
+ 00b997dc ["INT_ADD", "register:40f0:8", ["const:b997dc:8", "const:4:8"]]
+ 00b997dc ["CALL", null, ["callee:00c592b0:8"]]
- 00b99558 bytes b2fe0294
+ 00b997dc bytes b5fe0294
- 00b9949c ["INT_ADD", "register:40f0:8", ["const:b9949c:8", "const:4:8"]]
- 00b9949c ["CALL", null, ["callee:00c5d360:8"]]
+ 00b99720 ["INT_ADD", "register:40f0:8", ["const:b99720:8", "const:4:8"]]
+ 00b99720 ["CALL", null, ["callee:00c5d360:8"]]
- 00b9949c bytes 0d0f0394
+ 00b99720 bytes 100f0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-758eada3a6b0fc74f2e765c003ed6079"></a>

### [`00b99610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99610.md) → [`00b99894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b99894.md) FUN_00b99894

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00b7eedc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7e/00b7eedc.md) [`00b986c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b98/00b986c4.md) · 呼出先 5件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md) [`00c5a070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a070.md) [`00c5d080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d080.md)
- 新版 呼出元 2件 [`00b7f160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7f/00b7f160.md) [`00b98948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b98/00b98948.md) · 呼出先 5件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md) [`00c5a300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a300.md) [`00c5d310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d310.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.12% / 新版 97.12%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b998c8",
      "incomplete_value": false,
      "site": "00b998d8",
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
            "const:acb:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b99644",
      "incomplete_value": false,
      "site": "00b99654",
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
            "const:b56:8"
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
      "definition_site": "00b998e8",
      "incomplete_value": false,
      "site": "00b99904",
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
            "const:761:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b99664",
      "incomplete_value": false,
      "site": "00b99680",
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
            "const:7ec:8"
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
      "definition_site": "00b99960",
      "incomplete_value": false,
      "site": "00b9997c",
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
            "const:92b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b996dc",
      "incomplete_value": false,
      "site": "00b996f8",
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
            "const:9b6:8"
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
      "00b998c8",
      "PARAM",
      [
        "storage",
        "002a9b56",
        null,
        null
      ]
    ],
    [
      "00b998e8",
      "PARAM",
      [
        "storage",
        "002b07ec",
        null,
        null
      ]
    ],
    [
      "00b99960",
      "PARAM",
      [
        "storage",
        "002b39b6",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b998c8",
      "PARAM",
      [
        "storage",
        "002a9acb",
        null,
        null
      ]
    ],
    [
      "00b998e8",
      "PARAM",
      [
        "storage",
        "002b0761",
        null,
        null
      ]
    ],
    [
      "00b99960",
      "PARAM",
      [
        "storage",
        "002b392b",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b99654`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99610.md#insn-00b99654) · [`00b99680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99610.md#insn-00b99680) · [`00b996f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99610.md#insn-00b996f8)
- 新版 [`00b998d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b99894.md#insn-00b998d8) · [`00b99904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b99894.md#insn-00b99904) · [`00b9997c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b99894.md#insn-00b9997c)

~~~diff
- 00b99654 ["INT_ADD", "register:40f0:8", ["const:b99654:8", "const:4:8"]]
- 00b99654 ["CALL", null, ["callee:00c5a300:8"]]
+ 00b998d8 ["INT_ADD", "register:40f0:8", ["const:b998d8:8", "const:4:8"]]
+ 00b998d8 ["CALL", null, ["callee:00c5a300:8"]]
- 00b99654 bytes 87020394
+ 00b998d8 bytes 8a020394
- 00b99680 ["INT_ADD", "register:40f0:8", ["const:b99680:8", "const:4:8"]]
- 00b99680 ["CALL", null, ["callee:00c592b0:8"]]
+ 00b99904 ["INT_ADD", "register:40f0:8", ["const:b99904:8", "const:4:8"]]
+ 00b99904 ["CALL", null, ["callee:00c592b0:8"]]
- 00b99680 bytes 68fe0294
+ 00b99904 bytes 6bfe0294
- 00b996f8 ["INT_ADD", "register:40f0:8", ["const:b996f8:8", "const:4:8"]]
- 00b996f8 ["CALL", null, ["callee:00c592b0:8"]]
+ 00b9997c ["INT_ADD", "register:40f0:8", ["const:b9997c:8", "const:4:8"]]
+ 00b9997c ["CALL", null, ["callee:00c592b0:8"]]
- 00b996f8 bytes 4afe0294
+ 00b9997c bytes 4dfe0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f6fe36aa00f34baf22da45ab0f9e4eda"></a>

### [`00b997b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b997b0.md) → [`00b99a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b99a34.md) FUN_00b99a34

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00b7914c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b79/00b7914c.md) [`00b98900`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b98/00b98900.md) · 呼出先 5件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md) [`00c5a070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a070.md) [`00c5d090`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d090.md)
- 新版 呼出元 2件 [`00b793d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b79/00b793d0.md) [`00b98b84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b98/00b98b84.md) · 呼出先 5件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md) [`00c5a300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a300.md) [`00c5d320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d320.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.12% / 新版 97.12%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b99a68",
      "incomplete_value": false,
      "site": "00b99a78",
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
            "const:acb:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b997e4",
      "incomplete_value": false,
      "site": "00b997f4",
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
            "const:b56:8"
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
      "definition_site": "00b99a88",
      "incomplete_value": false,
      "site": "00b99aa4",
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
            "const:761:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b99804",
      "incomplete_value": false,
      "site": "00b99820",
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
            "const:7ec:8"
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
      "00b99a68",
      "PARAM",
      [
        "storage",
        "002a9b56",
        null,
        null
      ]
    ],
    [
      "00b99a88",
      "PARAM",
      [
        "storage",
        "002b07ec",
        null,
        null
      ]
    ],
    [
      "00b99b00",
      "PARAM",
      [
        "storage",
        "002b39b6",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b99a68",
      "PARAM",
      [
        "storage",
        "002a9acb",
        null,
        null
      ]
    ],
    [
      "00b99a88",
      "PARAM",
      [
        "storage",
        "002b0761",
        null,
        null
      ]
    ],
    [
      "00b99b00",
      "PARAM",
      [
        "storage",
        "002b392b",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b997f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b997b0.md#insn-00b997f4) · [`00b99820`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b997b0.md#insn-00b99820) · [`00b997dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b997b0.md#insn-00b997dc)
- 新版 [`00b99a78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b99a34.md#insn-00b99a78) · [`00b99aa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b99a34.md#insn-00b99aa4) · [`00b99a60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b99a34.md#insn-00b99a60)

~~~diff
- 00b997f4 ["INT_ADD", "register:40f0:8", ["const:b997f4:8", "const:4:8"]]
- 00b997f4 ["CALL", null, ["callee:00c5a300:8"]]
+ 00b99a78 ["INT_ADD", "register:40f0:8", ["const:b99a78:8", "const:4:8"]]
+ 00b99a78 ["CALL", null, ["callee:00c5a300:8"]]
- 00b997f4 bytes 1f020394
+ 00b99a78 bytes 22020394
- 00b99820 ["INT_ADD", "register:40f0:8", ["const:b99820:8", "const:4:8"]]
- 00b99820 ["CALL", null, ["callee:00c592b0:8"]]
+ 00b99aa4 ["INT_ADD", "register:40f0:8", ["const:b99aa4:8", "const:4:8"]]
+ 00b99aa4 ["CALL", null, ["callee:00c592b0:8"]]
- 00b99820 bytes 00fe0294
+ 00b99aa4 bytes 03fe0294
- 00b997dc ["INT_ADD", "register:40f0:8", ["const:b997dc:8", "const:4:8"]]
- 00b997dc ["CALL", null, ["callee:00c5d320:8"]]
+ 00b99a60 ["INT_ADD", "register:40f0:8", ["const:b99a60:8", "const:4:8"]]
+ 00b99a60 ["CALL", null, ["callee:00c5d320:8"]]
- 00b997dc bytes 2d0e0394
+ 00b99a60 bytes 300e0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

