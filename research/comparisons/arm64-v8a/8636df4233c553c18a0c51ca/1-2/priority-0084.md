# v16.0.3 → v16.0.4 · 最優先の変更候補 (84)

[一覧の目次](README.md)

<a id="compare-5fe45d61714dc26b4253280542aa0002"></a>

### [`00bdec8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdec8c.md) → [`00bdef10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdef10.md) _ZN8firebase4auth18userprofilebuilder10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bdef40",
      "incomplete_value": true,
      "site": "00bdef40",
      "value": [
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
      "definition_site": "00bdecbc",
      "incomplete_value": true,
      "site": "00bdecbc",
      "value": [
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
      "definition_site": "00bdef24",
      "incomplete_value": true,
      "site": "00bdef24",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdeca0",
      "incomplete_value": true,
      "site": "00bdeca0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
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
      "definition_site": "00bdef2c",
      "incomplete_value": false,
      "site": "00bdef38",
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
      "definition_site": "00bdeca8",
      "incomplete_value": false,
      "site": "00bdecb4",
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
      "00bdef20",
      "READ",
      [
        "storage",
        "01127ee8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdef2c",
      "PARAM",
      [
        "storage",
        "002ad4f9",
        null,
        "string"
      ]
    ],
    [
      "00bdef40",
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
      "00bdef20",
      "READ",
      [
        "storage",
        "01128168",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdef2c",
      "PARAM",
      [
        "storage",
        "002ad46e",
        null,
        "string"
      ]
    ],
    [
      "00bdef40",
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

- 旧版 [`00bdecb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdec8c.md#insn-00bdecb4) · [`00bdecbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdec8c.md#insn-00bdecbc) · [`00bdec98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdec8c.md#insn-00bdec98)
- 新版 [`00bdef38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdef10.md#insn-00bdef38) · [`00bdef40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdef10.md#insn-00bdef40) · [`00bdef1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdef10.md#insn-00bdef1c)

~~~diff
- 00bdecb4 ["INT_ADD", "register:40f0:8", ["const:bdecb4:8", "const:4:8"]]
- 00bdecb4 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bdef38 ["INT_ADD", "register:40f0:8", ["const:bdef38:8", "const:4:8"]]
+ 00bdef38 ["CALL", null, ["callee:00c5c240:8"]]
- 00bdecb4 bytes bff40194
+ 00bdef38 bytes c2f40194
- 00bdecbc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ee8:8"]]
- 00bdecbc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bdef40 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:168:8"]]
+ 00bdef40 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bdecbc bytes 607607f9
+ 00bdef40 bytes 60b600f9
- 00bdec98 ["COPY", "register:4098:8", ["const:1127000:8"]]
+ 00bdef1c ["COPY", "register:4098:8", ["const:1128000:8"]]
- 00bdec98 bytes 532a00b0
+ 00bdef1c bytes 532a00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f68444aa652760b496f7f638bd3c3a30"></a>

### [`00bdecdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdecdc.md) → [`00bdef60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdef60.md) _ZN8firebase4auth18userprofilebuilder15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bdefb8",
      "incomplete_value": true,
      "site": "00bdefb8",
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
    "old": {
      "definition_site": "00bded34",
      "incomplete_value": true,
      "site": "00bded34",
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
            "const:ef0:8"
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
      "definition_site": "00bdef94",
      "incomplete_value": true,
      "site": "00bdefa0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:168:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bded10",
      "incomplete_value": true,
      "site": "00bded1c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ee8:8"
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
      "00bdef74",
      "READ",
      [
        "storage",
        "01127ef0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdef94",
      "READ",
      [
        "storage",
        "01127ee8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdefb8",
      "WRITE",
      [
        "storage",
        "01127ef0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bdef74",
      "READ",
      [
        "storage",
        "01128170",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdef94",
      "READ",
      [
        "storage",
        "01128168",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdefb8",
      "WRITE",
      [
        "storage",
        "01128170",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bded1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdecdc.md#insn-00bded1c) · [`00bded34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdecdc.md#insn-00bded34) · [`00bdecec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdecdc.md#insn-00bdecec)
- 新版 [`00bdefa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdef60.md#insn-00bdefa0) · [`00bdefb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdef60.md#insn-00bdefb8) · [`00bdef70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdef60.md#insn-00bdef70)

~~~diff
- 00bded1c ["COPY", "register:0:8", ["register:4040:8"]]
- 00bded1c ["INT_ADD", "register:40f0:8", ["const:bded1c:8", "const:4:8"]]
- 00bded1c ["CALLIND", null, ["register:0:8"]]
+ 00bdefa0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bdefa0 ["INT_ADD", "register:40f0:8", ["const:bdefa0:8", "const:4:8"]]
+ 00bdefa0 ["CALLIND", null, ["register:0:8"]]
- 00bded1c bytes 00013fd6
+ 00bdefa0 bytes 00013fd6
- 00bded34 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bded34 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:ef0:8"]]
- 00bded34 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bdefb8 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bdefb8 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:170:8"]]
+ 00bdefb8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bded34 bytes a0c23b39
+ 00bdefb8 bytes a0c20539
- 00bdecec ["COPY", "register:40a8:8", ["const:1127000:8"]]
+ 00bdef70 ["COPY", "register:40a8:8", ["const:1128000:8"]]
- 00bdecec bytes 552a00b0
+ 00bdef70 bytes 552a00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d2bcc5da88d364f605aaa6ddfac44fe3"></a>

### [`00bded48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bded48.md) → [`00bdefcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdefcc.md) _ZN8firebase4auth18userprofilebuilder12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00bdf008",
      "incomplete_value": true,
      "site": "00bdf008",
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
    "old": {
      "definition_site": "00bded84",
      "incomplete_value": true,
      "site": "00bded84",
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
            "const:ef0:8"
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
      "definition_site": "00bdf028",
      "incomplete_value": true,
      "site": "00bdf028",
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
            "const:168:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdeda4",
      "incomplete_value": true,
      "site": "00bdeda4",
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
            "const:ee8:8"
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
      "definition_site": "00bdefe4",
      "incomplete_value": true,
      "site": "00bdefe4",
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
      "definition_site": "00bded60",
      "incomplete_value": true,
      "site": "00bded60",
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
      "00bdefe0",
      "READ",
      [
        "storage",
        "01127ee8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdefec",
      "READ",
      [
        "storage",
        "01127ef0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdf008",
      "WRITE",
      [
        "storage",
        "01127ef0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bdefe0",
      "READ",
      [
        "storage",
        "01128168",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdefec",
      "READ",
      [
        "storage",
        "01128170",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdf008",
      "WRITE",
      [
        "storage",
        "01128170",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bded84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bded48.md#insn-00bded84) · [`00bdeda0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bded48.md#insn-00bdeda0) · [`00bdeda4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bded48.md#insn-00bdeda4)
- 新版 [`00bdf008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdefcc.md#insn-00bdf008) · [`00bdf024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdefcc.md#insn-00bdf024) · [`00bdf028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bdefcc.md#insn-00bdf028)

~~~diff
- 00bded84 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bded84 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bded84 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:ef0:8"]]
- 00bded84 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bdf008 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bdf008 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bdf008 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:170:8"]]
+ 00bdf008 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bded84 bytes bfc23b39
+ 00bdf008 bytes bfc20539
- 00bdeda0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bdeda0 ["INT_ADD", "register:40f0:8", ["const:bdeda0:8", "const:4:8"]]
- 00bdeda0 ["CALLIND", null, ["register:0:8"]]
+ 00bdf024 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bdf024 ["INT_ADD", "register:40f0:8", ["const:bdf024:8", "const:4:8"]]
+ 00bdf024 ["CALLIND", null, ["register:0:8"]]
- 00bdeda0 bytes 00013fd6
+ 00bdf024 bytes 00013fd6
- 00bdeda4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ee8:8"]]
- 00bdeda4 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bdeda4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bdf028 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:168:8"]]
+ 00bdf028 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bdf028 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bdeda4 bytes 9f7607f9
+ 00bdf028 bytes 9fb600f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f02b482a5235bae798fec56e20e41b1c"></a>

### [`00bdedb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdedb8.md) → [`00bdf03c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf03c.md) _ZN8firebase4auth18userprofilebuilder14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bdf07c",
      "incomplete_value": true,
      "site": "00bdf07c",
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
            "const:168:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdedf8",
      "incomplete_value": true,
      "site": "00bdedf8",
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
            "const:ee8:8"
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
      "definition_site": "00bdf058",
      "incomplete_value": true,
      "site": "00bdf058",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdedd4",
      "incomplete_value": true,
      "site": "00bdedd4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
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
      "definition_site": "00bdf060",
      "incomplete_value": false,
      "site": "00bdf074",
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
      "definition_site": "00bdeddc",
      "incomplete_value": false,
      "site": "00bdedf0",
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
      "00bdf050",
      "READ",
      [
        "storage",
        "01127ee8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdf060",
      "PARAM",
      [
        "storage",
        "002ad4f9",
        null,
        "string"
      ]
    ],
    [
      "00bdf07c",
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
      "00bdf050",
      "READ",
      [
        "storage",
        "01128168",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdf060",
      "PARAM",
      [
        "storage",
        "002ad46e",
        null,
        "string"
      ]
    ],
    [
      "00bdf07c",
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

- 旧版 [`00bdedf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdedb8.md#insn-00bdedf0) · [`00bdedf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdedb8.md#insn-00bdedf8) · [`00bdedc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdedb8.md#insn-00bdedc4)
- 新版 [`00bdf074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf03c.md#insn-00bdf074) · [`00bdf07c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf03c.md#insn-00bdf07c) · [`00bdf048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf03c.md#insn-00bdf048)

~~~diff
- 00bdedf0 ["INT_ADD", "register:40f0:8", ["const:bdedf0:8", "const:4:8"]]
- 00bdedf0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bdf074 ["INT_ADD", "register:40f0:8", ["const:bdf074:8", "const:4:8"]]
+ 00bdf074 ["CALL", null, ["callee:00c5c240:8"]]
- 00bdedf0 bytes 70f40194
+ 00bdf074 bytes 73f40194
- 00bdedf8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ee8:8"]]
- 00bdedf8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bdf07c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:168:8"]]
+ 00bdf07c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bdedf8 bytes 807607f9
+ 00bdf07c bytes 80b600f9
- 00bdedc4 ["COPY", "register:40a0:8", ["const:1127000:8"]]
+ 00bdf048 ["COPY", "register:40a0:8", ["const:1128000:8"]]
- 00bdedc4 bytes 542a00b0
+ 00bdf048 bytes 542a00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-12562b8afa168a842eda4471ae2ce6ee"></a>

### [`00bdee28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdee28.md) → [`00bdf0ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf0ac.md) _ZN8firebase4auth18userprofilebuilder11GetMethodIdENS1_6MethodE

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
      "definition_site": "00bdf0c8",
      "incomplete_value": false,
      "site": "00bdf0cc",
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
      "definition_site": "00bdee44",
      "incomplete_value": false,
      "site": "00bdee48",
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
      "definition_site": "00bdf0d8",
      "incomplete_value": true,
      "site": "00bdf0e4",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "00bdee54",
      "incomplete_value": true,
      "site": "00bdee60",
      "value": [
        "LOAD",
        "8",
        [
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
      "00bdf0c8",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bdf0d8",
      "DATA",
      [
        "storage",
        "01127ef8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bdf0c8",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bdf0d8",
      "DATA",
      [
        "storage",
        "01128178",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdee48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdee28.md#insn-00bdee48) · [`00bdee44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdee28.md#insn-00bdee44) · [`00bdee4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdee28.md#insn-00bdee4c)
- 新版 [`00bdf0cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf0ac.md#insn-00bdf0cc) · [`00bdf0c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf0ac.md#insn-00bdf0c8) · [`00bdf0d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf0ac.md#insn-00bdf0d0)

~~~diff
- 00bdee48 ["INT_ADD", "register:40f0:8", ["const:bdee48:8", "const:4:8"]]
- 00bdee48 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bdf0cc ["INT_ADD", "register:40f0:8", ["const:bdf0cc:8", "const:4:8"]]
+ 00bdf0cc ["CALL", null, ["callee:00c5c330:8"]]
- 00bdee48 bytes 96f40194
+ 00bdf0cc bytes 99f40194
- 00bdee44 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bdee44 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bdee44 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bdee44 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bdf0c8 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bdf0c8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bdf0c8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bdf0c8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bdee44 bytes 008c1191
+ 00bdf0c8 bytes 00600f91
- 00bdee4c ["COPY", "register:4040:8", ["const:1127000:8"]]
+ 00bdf0d0 ["COPY", "register:4040:8", ["const:1128000:8"]]
- 00bdee4c bytes 482a00b0
+ 00bdf0d0 bytes 482a00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b7644d15773838ee23c39b7f4df14a4d"></a>

### [`00bdee64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdee64.md) → [`00bdf0e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf0e8.md) _ZN8firebase4auth18userprofilebuilder13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bdf128",
      "incomplete_value": true,
      "site": "00bdf128",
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
            "const:168:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdeea4",
      "incomplete_value": true,
      "site": "00bdeea4",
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
            "const:ee8:8"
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
      "definition_site": "00bdf104",
      "incomplete_value": true,
      "site": "00bdf104",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdee80",
      "incomplete_value": true,
      "site": "00bdee80",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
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
      "definition_site": "00bdf10c",
      "incomplete_value": false,
      "site": "00bdf120",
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
      "definition_site": "00bdee88",
      "incomplete_value": false,
      "site": "00bdee9c",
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
      "00bdf0fc",
      "READ",
      [
        "storage",
        "01127ee8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdf10c",
      "PARAM",
      [
        "storage",
        "002ad4f9",
        null,
        "string"
      ]
    ],
    [
      "00bdf128",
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
      "00bdf0fc",
      "READ",
      [
        "storage",
        "01128168",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdf10c",
      "PARAM",
      [
        "storage",
        "002ad46e",
        null,
        "string"
      ]
    ],
    [
      "00bdf128",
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

- 旧版 [`00bdee9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdee64.md#insn-00bdee9c) · [`00bdeea4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdee64.md#insn-00bdeea4) · [`00bdee70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdee64.md#insn-00bdee70)
- 新版 [`00bdf120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf0e8.md#insn-00bdf120) · [`00bdf128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf0e8.md#insn-00bdf128) · [`00bdf0f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf0e8.md#insn-00bdf0f4)

~~~diff
- 00bdee9c ["INT_ADD", "register:40f0:8", ["const:bdee9c:8", "const:4:8"]]
- 00bdee9c ["CALL", null, ["callee:00c5c240:8"]]
+ 00bdf120 ["INT_ADD", "register:40f0:8", ["const:bdf120:8", "const:4:8"]]
+ 00bdf120 ["CALL", null, ["callee:00c5c240:8"]]
- 00bdee9c bytes 45f40194
+ 00bdf120 bytes 48f40194
- 00bdeea4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ee8:8"]]
- 00bdeea4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bdf128 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:168:8"]]
+ 00bdf128 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bdeea4 bytes 807607f9
+ 00bdf128 bytes 80b600f9
- 00bdee70 ["COPY", "register:40a0:8", ["const:1127000:8"]]
+ 00bdf0f4 ["COPY", "register:40a0:8", ["const:1128000:8"]]
- 00bdee70 bytes 542a00b0
+ 00bdf0f4 bytes 542a00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-833fe222bb92e5d728f15139ba6bf101"></a>

### [`00bdeed4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdeed4.md) → [`00bdf158`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf158.md) _ZN8firebase4auth18userprofilebuilder10GetFieldIdENS1_5FieldE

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
      "definition_site": "00bdf174",
      "incomplete_value": false,
      "site": "00bdf178",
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
      "definition_site": "00bdeef0",
      "incomplete_value": false,
      "site": "00bdeef4",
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
      "definition_site": "00bdf184",
      "incomplete_value": true,
      "site": "00bdf190",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "00bdef00",
      "incomplete_value": true,
      "site": "00bdef0c",
      "value": [
        "LOAD",
        "8",
        [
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
      "00bdf174",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bdf184",
      "DATA",
      [
        "storage",
        "01127f18",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bdf174",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bdf184",
      "DATA",
      [
        "storage",
        "01128198",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdeef4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdeed4.md#insn-00bdeef4) · [`00bdeef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdeed4.md#insn-00bdeef0) · [`00bdeef8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdeed4.md#insn-00bdeef8)
- 新版 [`00bdf178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf158.md#insn-00bdf178) · [`00bdf174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf158.md#insn-00bdf174) · [`00bdf17c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf158.md#insn-00bdf17c)

~~~diff
- 00bdeef4 ["INT_ADD", "register:40f0:8", ["const:bdeef4:8", "const:4:8"]]
- 00bdeef4 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bdf178 ["INT_ADD", "register:40f0:8", ["const:bdf178:8", "const:4:8"]]
+ 00bdf178 ["CALL", null, ["callee:00c5c330:8"]]
- 00bdeef4 bytes 6bf40194
+ 00bdf178 bytes 6ef40194
- 00bdeef0 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bdeef0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bdeef0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bdeef0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bdf174 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bdf174 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bdf174 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bdf174 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bdeef0 bytes 00681891
+ 00bdf174 bytes 003c1691
- 00bdeef8 ["COPY", "register:4040:8", ["const:1127000:8"]]
+ 00bdf17c ["COPY", "register:4040:8", ["const:1128000:8"]]
- 00bdeef8 bytes 482a00b0
+ 00bdf17c bytes 482a00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-427e124fe226444023044946ef446005"></a>

### [`00bdef10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdef10.md) → [`00bdf194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf194.md) _ZN8firebase4auth18CacheUserMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5ecf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ecf0.md) · 呼出先 2件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md) [`00c5bfd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfd0.md)
- 新版 呼出元 1件 [`00c5ef80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ef80.md) · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 79.67% / 新版 79.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 15件, `store_condition` 1件, `store_destination` 5件

アドレスに依存する影響 `branch_value` 4件, `store_condition` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bdf1d8",
      "incomplete_value": true,
      "site": "00bdf1d8",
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
            "const:40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdef54",
      "incomplete_value": true,
      "site": "00bdef54",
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
            "const:dc0:8"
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
      "definition_site": "00bdf230",
      "incomplete_value": true,
      "site": "00bdf230",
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
            "const:60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdefac",
      "incomplete_value": true,
      "site": "00bdefac",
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
    "kind": "store_destination",
    "new": {
      "definition_site": "00bdf288",
      "incomplete_value": true,
      "site": "00bdf288",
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
            "const:f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdf004",
      "incomplete_value": true,
      "site": "00bdf004",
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
      "00bdf1ac",
      "READ",
      [
        "storage",
        "01127dc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdf1bc",
      "PARAM",
      [
        "storage",
        "002bc2da",
        null,
        "string"
      ]
    ],
    [
      "00bdf1d8",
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
      "00bdf1ac",
      "READ",
      [
        "storage",
        "01128040",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdf1bc",
      "PARAM",
      [
        "storage",
        "002bc237",
        null,
        "string"
      ]
    ],
    [
      "00bdf1d8",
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

- 旧版 [`00bdef4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdef10.md#insn-00bdef4c) · [`00bdef54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdef10.md#insn-00bdef54) · [`00bdef78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bde/00bdef10.md#insn-00bdef78)
- 新版 [`00bdf1d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf194.md#insn-00bdf1d0) · [`00bdf1d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf194.md#insn-00bdf1d8) · [`00bdf1fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf194.md#insn-00bdf1fc)

~~~diff
- 00bdef4c ["INT_ADD", "register:40f0:8", ["const:bdef4c:8", "const:4:8"]]
- 00bdef4c ["CALL", null, ["callee:00c5c240:8"]]
+ 00bdf1d0 ["INT_ADD", "register:40f0:8", ["const:bdf1d0:8", "const:4:8"]]
+ 00bdf1d0 ["CALL", null, ["callee:00c5c240:8"]]
- 00bdef4c bytes 19f40194
+ 00bdf1d0 bytes 1cf40194
- 00bdef54 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:dc0:8"]]
- 00bdef54 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bdf1d8 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:40:8"]]
+ 00bdf1d8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bdef54 bytes a0e206f9
+ 00bdf1d8 bytes a02200f9
- 00bdef78 ["INT_ADD", "register:40f0:8", ["const:bdef78:8", "const:4:8"]]
- 00bdef78 ["CALL", null, ["callee:00c5c260:8"]]
+ 00bdf1fc ["INT_ADD", "register:40f0:8", ["const:bdf1fc:8", "const:4:8"]]
+ 00bdf1fc ["CALL", null, ["callee:00c5c260:8"]]
- 00bdef78 bytes 16f40194
+ 00bdf1fc bytes 19f40194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3bc0a71d4e524005ffb80db352064d8e"></a>

### [`00bdf0fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdf/00bdf0fc.md) → [`00bdf380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf380.md) _ZN8firebase4auth18ReleaseUserClassesEP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5ed10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ed10.md) · 呼出先 1件 [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md)
- 新版 呼出元 1件 [`00c5efa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5efa0.md) · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 85.58% / 新版 85.58%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `store_destination` 10件

アドレスに依存する影響 `branch_value` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bdf3bc",
      "incomplete_value": true,
      "site": "00bdf3bc",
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
      "definition_site": "00bdf138",
      "incomplete_value": true,
      "site": "00bdf138",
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
      "definition_site": "00bdf3dc",
      "incomplete_value": true,
      "site": "00bdf3dc",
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
      "definition_site": "00bdf158",
      "incomplete_value": true,
      "site": "00bdf158",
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
    "kind": "store_destination",
    "new": {
      "definition_site": "00bdf408",
      "incomplete_value": true,
      "site": "00bdf408",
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
      "definition_site": "00bdf184",
      "incomplete_value": true,
      "site": "00bdf184",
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
      "00bdf394",
      "READ",
      [
        "storage",
        "01127dc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdf3a4",
      "READ",
      [
        "storage",
        "01127dc8",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdf3bc",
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
      "00bdf394",
      "READ",
      [
        "storage",
        "01128040",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdf3a4",
      "READ",
      [
        "storage",
        "01128048",
        null,
        "undefined1"
      ]
    ],
    [
      "00bdf3bc",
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

- 旧版 [`00bdf138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdf/00bdf0fc.md#insn-00bdf138) · [`00bdf154`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdf/00bdf0fc.md#insn-00bdf154) · [`00bdf158`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdf/00bdf0fc.md#insn-00bdf158)
- 新版 [`00bdf3bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf380.md#insn-00bdf3bc) · [`00bdf3d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf380.md#insn-00bdf3d8) · [`00bdf3dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf380.md#insn-00bdf3dc)

~~~diff
- 00bdf138 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bdf138 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bdf138 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:dc8:8"]]
- 00bdf138 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bdf3bc ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bdf3bc ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bdf3bc ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:48:8"]]
+ 00bdf3bc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bdf138 bytes bf223739
+ 00bdf3bc bytes bf220139
- 00bdf154 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bdf154 ["INT_ADD", "register:40f0:8", ["const:bdf154:8", "const:4:8"]]
- 00bdf154 ["CALLIND", null, ["register:0:8"]]
+ 00bdf3d8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bdf3d8 ["INT_ADD", "register:40f0:8", ["const:bdf3d8:8", "const:4:8"]]
+ 00bdf3d8 ["CALLIND", null, ["register:0:8"]]
- 00bdf154 bytes 00013fd6
+ 00bdf3d8 bytes 00013fd6
- 00bdf158 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:dc0:8"]]
- 00bdf158 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bdf158 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bdf3dc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:40:8"]]
+ 00bdf3dc ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bdf3dc ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bdf158 bytes 9fe206f9
+ 00bdf3dc bytes 9f2200f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7b07a3b745b658a5384a5583d4054fd8"></a>

### [`00bdf734`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdf/00bdf734.md) → [`00bdf9b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf9b8.md) _ZN8firebase4auth15ReadTokenResultEP8_jobjectPNS0_18FutureCallbackDataINSt6__ndk112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00bdf8a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdf/00bdf8a8.md) · 呼出先 9件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md)
- 新版 呼出元 1件 [`00bdfb2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdfb2c.md) · 呼出先 9件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.91% / 新版 98.91%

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
      "definition_site": "00bdfa3c",
      "incomplete_value": false,
      "site": "00bdfa40",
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
            "const:edf:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdf7b8",
      "incomplete_value": false,
      "site": "00bdf7bc",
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
            "const:ffe:8"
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
      "definition_site": "00bdfa48",
      "incomplete_value": true,
      "site": "00bdfa54",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:50:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdf7c4",
      "incomplete_value": true,
      "site": "00bdf7d0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:dd0:8"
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
      "00bdfa3c",
      "PARAM",
      [
        "storage",
        "002b6ffe",
        null,
        "string"
      ]
    ],
    [
      "00bdfa48",
      "READ",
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
      "00bdfa3c",
      "PARAM",
      [
        "storage",
        "002b6edf",
        null,
        "string"
      ]
    ],
    [
      "00bdfa48",
      "READ",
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

- 旧版 [`00bdf7bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdf/00bdf734.md#insn-00bdf7bc) · [`00bdf7d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdf/00bdf734.md#insn-00bdf7d0) · [`00bdf778`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdf/00bdf734.md#insn-00bdf778)
- 新版 [`00bdfa40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf9b8.md#insn-00bdfa40) · [`00bdfa54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf9b8.md#insn-00bdfa54) · [`00bdf9fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdf9b8.md#insn-00bdf9fc)

~~~diff
- 00bdf7bc ["INT_ADD", "register:40f0:8", ["const:bdf7bc:8", "const:4:8"]]
- 00bdf7bc ["CALL", null, ["callee:00c5c330:8"]]
+ 00bdfa40 ["INT_ADD", "register:40f0:8", ["const:bdfa40:8", "const:4:8"]]
+ 00bdfa40 ["CALL", null, ["callee:00c5c330:8"]]
- 00bdf7bc bytes 39f20194
+ 00bdfa40 bytes 3cf20194
- 00bdf7d0 ["INT_ADD", "register:40f0:8", ["const:bdf7d0:8", "const:4:8"]]
- 00bdf7d0 ["CALL", null, ["callee:00497ba4:8"]]
+ 00bdfa54 ["INT_ADD", "register:40f0:8", ["const:bdfa54:8", "const:4:8"]]
+ 00bdfa54 ["CALL", null, ["callee:00497ba4:8"]]
- 00bdf7d0 bytes f1e0e297
+ 00bdfa54 bytes 54e0e297
- 00bdf778 ["INT_ADD", "register:40f0:8", ["const:bdf778:8", "const:4:8"]]
- 00bdf778 ["CALL", null, ["callee:00c5c3b0:8"]]
+ 00bdf9fc ["INT_ADD", "register:40f0:8", ["const:bdf9fc:8", "const:4:8"]]
+ 00bdf9fc ["CALL", null, ["callee:00c5c3b0:8"]]
- 00bdf778 bytes 6af20194
+ 00bdf9fc bytes 6df20194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-03c95bdb6504d64d681adb9e17378895"></a>

### [`00bdfc0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdf/00bdfc0c.md) → [`00bdfe90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdfe90.md) _ZNK8firebase4auth4User13provider_dataEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5bb50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bb50.md) · 呼出先 14件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00576618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/00576618.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md)
- 新版 呼出元 1件 [`00c5bde0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bde0.md) · 呼出先 14件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00576628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576628.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.98% / 新版 98.98%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00be042c",
      "incomplete_value": true,
      "site": "00be0430",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "00be01a8",
      "incomplete_value": true,
      "site": "00be01ac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "ordinal": 102,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bdfef0",
      "incomplete_value": true,
      "site": "00bdff00",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:80:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdfc6c",
      "incomplete_value": true,
      "site": "00bdfc7c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e00:8"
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
      "definition_site": "00be00dc",
      "incomplete_value": true,
      "site": "00be00e8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:128:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bdfe58",
      "incomplete_value": true,
      "site": "00bdfe64",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ea8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 16,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bdfef0",
      "READ",
      [
        "storage",
        "01127e00",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdff40",
      "READ",
      [
        "storage",
        "00c9cb00",
        null,
        "pointer"
      ]
    ],
    [
      "00bdff48",
      "READ",
      [
        "storage",
        "00c9ca68",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00bdfef0",
      "READ",
      [
        "storage",
        "01128080",
        null,
        "undefined8"
      ]
    ],
    [
      "00bdff40",
      "READ",
      [
        "storage",
        "00c9cd90",
        null,
        "pointer"
      ]
    ],
    [
      "00bdff48",
      "READ",
      [
        "storage",
        "00c9ccf8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bdfc7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdf/00bdfc0c.md#insn-00bdfc7c) · [`00bdfdc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdf/00bdfc0c.md#insn-00bdfdc4) · [`00bdfe64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdf/00bdfc0c.md#insn-00bdfe64)
- 新版 [`00bdff00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdfe90.md#insn-00bdff00) · [`00be0048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdfe90.md#insn-00be0048) · [`00be00e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdfe90.md#insn-00be00e8)

~~~diff
- 00bdfc7c ["INT_ADD", "register:40f0:8", ["const:bdfc7c:8", "const:4:8"]]
- 00bdfc7c ["CALL", null, ["callee:00497ba4:8"]]
+ 00bdff00 ["INT_ADD", "register:40f0:8", ["const:bdff00:8", "const:4:8"]]
+ 00bdff00 ["CALL", null, ["callee:00497ba4:8"]]
- 00bdfc7c bytes c6dfe297
+ 00bdff00 bytes 29dfe297
- 00bdfdc4 ["INT_ADD", "register:40f0:8", ["const:bdfdc4:8", "const:4:8"]]
- 00bdfdc4 ["CALL", null, ["callee:00497ba4:8"]]
+ 00be0048 ["INT_ADD", "register:40f0:8", ["const:be0048:8", "const:4:8"]]
+ 00be0048 ["CALL", null, ["callee:00497ba4:8"]]
- 00bdfdc4 bytes 74dfe297
+ 00be0048 bytes d7dee297
- 00bdfe64 ["INT_ADD", "register:40f0:8", ["const:bdfe64:8", "const:4:8"]]
- 00bdfe64 ["CALL", null, ["callee:00497ba4:8"]]
+ 00be00e8 ["INT_ADD", "register:40f0:8", ["const:be00e8:8", "const:4:8"]]
+ 00be00e8 ["CALL", null, ["callee:00497ba4:8"]]
- 00bdfe64 bytes 4cdfe297
+ 00be00e8 bytes afdee297
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-afce53664945dcbd25d815c127ebf2f3"></a>

### [`00be0318`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be0/00be0318.md) → [`00be059c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be059c.md) _ZNSt6__ndk16vectorIN8firebase4auth17UserInfoInterfaceENS_9allocatorIS3_EEE7reserveEm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5ef70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ef70.md) · 呼出先 4件 [`00b41350`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b41/00b41350.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5ef40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ef40.md)
- 新版 呼出元 1件 [`00c5f200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f200.md) · 呼出先 4件 [`00b415d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b415d4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5f1d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f1d0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.57% / 新版 98.57%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00be06ac",
      "incomplete_value": false,
      "site": "00be06b0",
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
            "const:6ec:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00be0428",
      "incomplete_value": false,
      "site": "00be042c",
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
            "const:777:8"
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
      "00be06ac",
      "PARAM",
      [
        "storage",
        "002a8777",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00be06ac",
      "PARAM",
      [
        "storage",
        "002a86ec",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00be042c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be0/00be0318.md#insn-00be042c) · [`00be0388`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be0/00be0318.md#insn-00be0388) · [`00be03ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be0/00be0318.md#insn-00be03ac)
- 新版 [`00be06b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be059c.md#insn-00be06b0) · [`00be060c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be059c.md#insn-00be060c) · [`00be0630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be059c.md#insn-00be0630)

~~~diff
- 00be042c ["INT_ADD", "register:40f0:8", ["const:be042c:8", "const:4:8"]]
- 00be042c ["CALL", null, ["callee:00b415d4:8"]]
+ 00be06b0 ["INT_ADD", "register:40f0:8", ["const:be06b0:8", "const:4:8"]]
+ 00be06b0 ["CALL", null, ["callee:00b415d4:8"]]
- 00be042c bytes c983fd97
+ 00be06b0 bytes c983fd97
- 00be0388 ["INT_ADD", "register:40f0:8", ["const:be0388:8", "const:4:8"]]
- 00be0388 ["CALL", null, ["callee:00c591c0:8"]]
+ 00be060c ["INT_ADD", "register:40f0:8", ["const:be060c:8", "const:4:8"]]
+ 00be060c ["CALL", null, ["callee:00c591c0:8"]]
- 00be0388 bytes eae20194
+ 00be060c bytes ede20194
- 00be03ac ["INT_ADD", "register:40f0:8", ["const:be03ac:8", "const:4:8"]]
- 00be03ac ["CALL", null, ["callee:00c5f1d0:8"]]
+ 00be0630 ["INT_ADD", "register:40f0:8", ["const:be0630:8", "const:4:8"]]
+ 00be0630 ["CALL", null, ["callee:00c5f1d0:8"]]
- 00be03ac bytes e5fa0194
+ 00be0630 bytes e8fa0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fdbe37b39407e2072078ebea805bf324"></a>

### [`00be056c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be0/00be056c.md) → [`00be07f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be07f0.md) _ZNK8firebase4auth22AndroidWrappedUserInfo12display_nameEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md) [`00c5c120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c120.md) [`00c5c430`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c430.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md) [`00c5c6c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c6c0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.97% / 新版 96.97%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00be081c",
      "incomplete_value": true,
      "site": "00be0828",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:4040:8"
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
    "old": {
      "definition_site": "00be0598",
      "incomplete_value": true,
      "site": "00be05a4",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:4040:8"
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
      "00be081c",
      "READ",
      [
        "storage",
        "01127e90",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00be081c",
      "READ",
      [
        "storage",
        "01128110",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00be05a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be0/00be056c.md#insn-00be05a4) · [`00be0588`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be0/00be056c.md#insn-00be0588) · [`00be0594`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be0/00be056c.md#insn-00be0594)
- 新版 [`00be0828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be07f0.md#insn-00be0828) · [`00be080c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be07f0.md#insn-00be080c) · [`00be0818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be07f0.md#insn-00be0818)

~~~diff
- 00be05a4 ["INT_ADD", "register:40f0:8", ["const:be05a4:8", "const:4:8"]]
- 00be05a4 ["CALL", null, ["callee:00497ba4:8"]]
+ 00be0828 ["INT_ADD", "register:40f0:8", ["const:be0828:8", "const:4:8"]]
+ 00be0828 ["CALL", null, ["callee:00497ba4:8"]]
- 00be05a4 bytes 7cdde297
+ 00be0828 bytes dfdce297
- 00be0588 ["INT_ADD", "register:40f0:8", ["const:be0588:8", "const:4:8"]]
- 00be0588 ["CALL", null, ["callee:00c5c3b0:8"]]
+ 00be080c ["INT_ADD", "register:40f0:8", ["const:be080c:8", "const:4:8"]]
+ 00be080c ["CALL", null, ["callee:00c5c3b0:8"]]
- 00be0588 bytes e6ee0194
+ 00be080c bytes e9ee0194
- 00be0594 ["COPY", "register:4040:8", ["const:1127000:8"]]
+ 00be0818 ["COPY", "register:4040:8", ["const:1128000:8"]]
- 00be0594 bytes 282a00f0
+ 00be0818 bytes 482a0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ebf38d3cfe6b696d795fc6c22e8aeff5"></a>

### [`00be05f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be0/00be05f0.md) → [`00be0874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be0874.md) _ZNK8firebase4auth22AndroidWrappedUserInfo9photo_urlEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md) [`00c5c120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c120.md) [`00c5c390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c390.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md) [`00c5c620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c620.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.97% / 新版 96.97%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00be08a0",
      "incomplete_value": true,
      "site": "00be08ac",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:4040:8"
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
      "definition_site": "00be061c",
      "incomplete_value": true,
      "site": "00be0628",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:4040:8"
              ],
              [
                "leaf",
                "const:ea0:8"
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
      "00be08a0",
      "READ",
      [
        "storage",
        "01127ea0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00be08a0",
      "READ",
      [
        "storage",
        "01128120",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00be0628`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be0/00be05f0.md#insn-00be0628) · [`00be060c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be0/00be05f0.md#insn-00be060c) · [`00be0618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be0/00be05f0.md#insn-00be0618)
- 新版 [`00be08ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be0874.md#insn-00be08ac) · [`00be0890`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be0874.md#insn-00be0890) · [`00be089c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be0874.md#insn-00be089c)

~~~diff
- 00be0628 ["INT_ADD", "register:40f0:8", ["const:be0628:8", "const:4:8"]]
- 00be0628 ["CALL", null, ["callee:00497ba4:8"]]
+ 00be08ac ["INT_ADD", "register:40f0:8", ["const:be08ac:8", "const:4:8"]]
+ 00be08ac ["CALL", null, ["callee:00497ba4:8"]]
- 00be0628 bytes 5bdde297
+ 00be08ac bytes bedce297
- 00be060c ["INT_ADD", "register:40f0:8", ["const:be060c:8", "const:4:8"]]
- 00be060c ["CALL", null, ["callee:00c5c3b0:8"]]
+ 00be0890 ["INT_ADD", "register:40f0:8", ["const:be0890:8", "const:4:8"]]
+ 00be0890 ["CALL", null, ["callee:00c5c3b0:8"]]
- 00be060c bytes c5ee0194
+ 00be0890 bytes c8ee0194
- 00be0618 ["COPY", "register:4040:8", ["const:1127000:8"]]
+ 00be089c ["COPY", "register:4040:8", ["const:1128000:8"]]
- 00be0618 bytes 282a00f0
+ 00be089c bytes 482a0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dcfb2785896dd93de1fece6c01df8d49"></a>

### [`00be077c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be0/00be077c.md) → [`00be0a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be0a00.md) _ZN8firebase4auth22AndroidWrappedUserInfoD2Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c120.md) [`00c5ec20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ec20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md) [`00c5eeb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eeb0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 85.00% / 新版 85.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00be0a1c",
      "incomplete_value": true,
      "site": "00be0a20",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "00be0798",
      "incomplete_value": true,
      "site": "00be079c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "00be0a14",
      "READ",
      [
        "storage",
        "00c9cb00",
        null,
        "pointer"
      ]
    ],
    [
      "00be0a20",
      "DATA",
      [
        "storage",
        "00c939b0",
        null,
        "undefined1[80]"
      ]
    ]
  ],
  "added": [
    [
      "00be0a14",
      "READ",
      [
        "storage",
        "00c9cd90",
        null,
        "pointer"
      ]
    ],
    [
      "00be0a20",
      "DATA",
      [
        "storage",
        "00c93c40",
        null,
        "undefined1[80]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00be0790`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be0/00be077c.md#insn-00be0790) · [`00be07a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be0/00be077c.md#insn-00be07a4) · [`00be07b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be0/00be077c.md#insn-00be07b4)
- 新版 [`00be0a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be0a00.md#insn-00be0a14) · [`00be0a28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be0a00.md#insn-00be0a28) · [`00be0a38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be0a00.md#insn-00be0a38)

~~~diff
- 00be0790 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:b00:8"]]
- 00be0790 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 00be0a14 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:d90:8"]]
+ 00be0a14 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 00be0790 bytes 298145f9
+ 00be0a14 bytes 29c946f9
- 00be07a4 ["INT_ADD", "register:40f0:8", ["const:be07a4:8", "const:4:8"]]
- 00be07a4 ["CALL", null, ["callee:00c5c3b0:8"]]
+ 00be0a28 ["INT_ADD", "register:40f0:8", ["const:be0a28:8", "const:4:8"]]
+ 00be0a28 ["CALL", null, ["callee:00c5c3b0:8"]]
- 00be07a4 bytes 5fee0194
+ 00be0a28 bytes 62ee0194
- 00be07b4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00be07b4 ["INT_ADD", "register:40f0:8", ["const:be07b4:8", "const:4:8"]]
- 00be07b4 ["CALLIND", null, ["register:0:8"]]
+ 00be0a38 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00be0a38 ["INT_ADD", "register:40f0:8", ["const:be0a38:8", "const:4:8"]]
+ 00be0a38 ["CALLIND", null, ["register:0:8"]]
- 00be07b4 bytes 00013fd6
+ 00be0a38 bytes 00013fd6
~~~


<a id="compare-9001b0e0aeb3bd7466dc88756f73c1cc"></a>

### [`00be0a08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be0/00be0a08.md) → [`00be0c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be0c8c.md) _ZN8firebase4auth4User17UpdateUserProfileERKNS1_11UserProfileE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 19件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00589a54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589a54.md) [`00bd1550`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1550.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 19件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00589a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589a64.md) [`00bd17d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd17d4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.25% / 新版 98.25%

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
      "definition_site": "00be0d1c",
      "incomplete_value": true,
      "site": "00be0d2c",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:178:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00be0a98",
      "incomplete_value": true,
      "site": "00be0aa8",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:ef8:8"
              ]
            ]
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
      "definition_site": "00be0fd4",
      "incomplete_value": true,
      "site": "00be0fe4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:d48:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00be0d50",
      "incomplete_value": true,
      "site": "00be0d60",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ab8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 34,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00be0d18",
      "READ",
      [
        "storage",
        "01127ee8",
        null,
        "undefined8"
      ]
    ],
    [
      "00be0d1c",
      "READ",
      [
        "storage",
        "01127ef8",
        null,
        "undefined8"
      ]
    ],
    [
      "00be0d50",
      "READ",
      [
        "storage",
        "01127f00",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00be0d18",
      "READ",
      [
        "storage",
        "01128168",
        null,
        "undefined8"
      ]
    ],
    [
      "00be0d1c",
      "READ",
      [
        "storage",
        "01128178",
        null,
        "undefined8"
      ]
    ],
    [
      "00be0d50",
      "READ",
      [
        "storage",
        "01128180",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00be0aa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be0/00be0a08.md#insn-00be0aa8) · [`00be0d2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be0/00be0a08.md#insn-00be0d2c) · [`00be0d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be0/00be0a08.md#insn-00be0d60)
- 新版 [`00be0d2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be0c8c.md#insn-00be0d2c) · [`00be0fb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be0c8c.md#insn-00be0fb0) · [`00be0fe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be0c8c.md#insn-00be0fe4)

~~~diff
- 00be0aa8 ["INT_ADD", "register:40f0:8", ["const:be0aa8:8", "const:4:8"]]
- 00be0aa8 ["CALL", null, ["callee:00589a64:8"]]
+ 00be0d2c ["INT_ADD", "register:40f0:8", ["const:be0d2c:8", "const:4:8"]]
+ 00be0d2c ["CALL", null, ["callee:00589a64:8"]]
- 00be0aa8 bytes eba3e697
+ 00be0d2c bytes 4ea3e697
- 00be0d2c ["INT_ADD", "register:40f0:8", ["const:be0d2c:8", "const:4:8"]]
- 00be0d2c ["CALL", null, ["callee:00c5c130:8"]]
+ 00be0fb0 ["INT_ADD", "register:40f0:8", ["const:be0fb0:8", "const:4:8"]]
+ 00be0fb0 ["CALL", null, ["callee:00c5c130:8"]]
- 00be0d2c bytes 5dec0194
+ 00be0fb0 bytes 60ec0194
- 00be0d60 ["INT_ADD", "register:40f0:8", ["const:be0d60:8", "const:4:8"]]
- 00be0d60 ["CALL", null, ["callee:00c5c270:8"]]
+ 00be0fe4 ["INT_ADD", "register:40f0:8", ["const:be0fe4:8", "const:4:8"]]
+ 00be0fe4 ["CALL", null, ["callee:00c5c270:8"]]
- 00be0d60 bytes a0ec0194
+ 00be0fe4 bytes a3ec0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7224eb8f1dde5615b054e35bde6dcde1"></a>

### [`00be1008`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be1/00be1008.md) → [`00be128c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be1/00be128c.md) _ZNK8firebase4auth4User16LinkWithProviderEPNS0_21FederatedAuthProviderE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c5bc80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bc80.md) [`00c5bd10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd10.md) [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5bf10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf10.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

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
      "definition_site": "00be12c8",
      "incomplete_value": false,
      "site": "00be12cc",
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
            "const:bb2:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00be1044",
      "incomplete_value": false,
      "site": "00be1048",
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
            "const:cd1:8"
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
      "00be12c8",
      "PARAM",
      [
        "storage",
        "002b5cd1",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00be12c8",
      "PARAM",
      [
        "storage",
        "002b5bb2",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00be1048`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be1/00be1008.md#insn-00be1048) · [`00be1044`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be1/00be1008.md#insn-00be1044) · [`00be1054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be1/00be1008.md#insn-00be1054)
- 新版 [`00be12cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be1/00be128c.md#insn-00be12cc) · [`00be12c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be1/00be128c.md#insn-00be12c8) · [`00be12d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be1/00be128c.md#insn-00be12d8)

~~~diff
- 00be1048 ["INT_ADD", "register:40f0:8", ["const:be1048:8", "const:4:8"]]
- 00be1048 ["CALL", null, ["callee:00c5c330:8"]]
+ 00be12cc ["INT_ADD", "register:40f0:8", ["const:be12cc:8", "const:4:8"]]
+ 00be12cc ["CALL", null, ["callee:00c5c330:8"]]
- 00be1048 bytes 16ec0194
+ 00be12cc bytes 19ec0194
- 00be1044 ["COPY", "tmp:0:8", ["const:cd1:8"]]
- 00be1044 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00be1044 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00be1044 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00be12c8 ["COPY", "tmp:0:8", ["const:bb2:8"]]
+ 00be12c8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00be12c8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00be12c8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00be1044 bytes 00443391
+ 00be12c8 bytes 00c82e91
- 00be1054 ["INT_ADD", "register:40f0:8", ["const:be1054:8", "const:4:8"]]
- 00be1054 ["CALL", null, ["callee:00c5bfa0:8"]]
+ 00be12d8 ["INT_ADD", "register:40f0:8", ["const:be12d8:8", "const:4:8"]]
+ 00be12d8 ["CALL", null, ["callee:00c5bfa0:8"]]
- 00be1054 bytes 2feb0194
+ 00be12d8 bytes 32eb0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b8b3c88757710e65c7abf8fc6ba14802"></a>

### [`00be1294`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be1/00be1294.md) → [`00be1518`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be1/00be1518.md) _ZN8firebase4auth4User27UpdatePhoneNumberCredentialERKNS0_19PhoneAuthCredentialE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 16件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00bd119c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd119c.md) [`00bd5ccc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd5/00bd5ccc.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 16件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00bd1420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1420.md) [`00bd5f50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd5f50.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 99.19% / 新版 99.19%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

アドレスに依存する影響 `call_argument_candidate` 2件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00be1614",
      "incomplete_value": true,
      "site": "00be1614",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:d58:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00be1390",
      "incomplete_value": true,
      "site": "00be1390",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ac8:8"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00be15b0",
      "incomplete_value": true,
      "site": "00be15c0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00be132c",
      "incomplete_value": true,
      "site": "00be133c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e30:8"
              ]
            ]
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
      "definition_site": "00be1660",
      "incomplete_value": false,
      "site": "00be1674",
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
            "const:878:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00be13dc",
      "incomplete_value": false,
      "site": "00be13f0",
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
            "const:903:8"
          ]
        ]
      ]
    },
    "ordinal": 13,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00be15b0",
      "READ",
      [
        "storage",
        "01127e30",
        null,
        "undefined8"
      ]
    ],
    [
      "00be1610",
      "READ",
      [
        "storage",
        "00c9cac8",
        null,
        "pointer"
      ]
    ],
    [
      "00be1614",
      "DATA",
      [
        "storage",
        "00bd5ccc",
        "_ZN8firebase4auth22ReadUserFromAuthResultEP8_jobjectPNS0_18FutureCallbackDataINS0_4UserEEEbPv",
        null
      ]
    ]
  ],
  "added": [
    [
      "00be15b0",
      "READ",
      [
        "storage",
        "011280b0",
        null,
        "undefined8"
      ]
    ],
    [
      "00be1610",
      "READ",
      [
        "storage",
        "00c9cd58",
        null,
        "pointer"
      ]
    ],
    [
      "00be1614",
      "DATA",
      [
        "storage",
        "00bd5f50",
        "_ZN8firebase4auth22ReadUserFromAuthResultEP8_jobjectPNS0_18FutureCallbackDataINS0_4UserEEEbPv",
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00be133c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be1/00be1294.md#insn-00be133c) · [`00be13f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be1/00be1294.md#insn-00be13f0) · [`00be1418`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be1/00be1294.md#insn-00be1418)
- 新版 [`00be15c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be1/00be1518.md#insn-00be15c0) · [`00be1674`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be1/00be1518.md#insn-00be1674) · [`00be169c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be1/00be1518.md#insn-00be169c)

~~~diff
- 00be133c ["INT_ADD", "register:40f0:8", ["const:be133c:8", "const:4:8"]]
- 00be133c ["CALL", null, ["callee:00497ba4:8"]]
+ 00be15c0 ["INT_ADD", "register:40f0:8", ["const:be15c0:8", "const:4:8"]]
+ 00be15c0 ["CALL", null, ["callee:00497ba4:8"]]
- 00be133c bytes 16dae297
+ 00be15c0 bytes 79d9e297
- 00be13f0 ["INT_ADD", "register:40f0:8", ["const:be13f0:8", "const:4:8"]]
- 00be13f0 ["CALL", null, ["callee:00c5ef10:8"]]
+ 00be1674 ["INT_ADD", "register:40f0:8", ["const:be1674:8", "const:4:8"]]
+ 00be1674 ["CALL", null, ["callee:00c5ef10:8"]]
- 00be13f0 bytes 24f60194
+ 00be1674 bytes 27f60194
- 00be1418 ["INT_ADD", "register:40f0:8", ["const:be1418:8", "const:4:8"]]
- 00be1418 ["CALL", null, ["callee:00c5c270:8"]]
+ 00be169c ["INT_ADD", "register:40f0:8", ["const:be169c:8", "const:4:8"]]
+ 00be169c ["CALL", null, ["callee:00c5c270:8"]]
- 00be1418 bytes f2ea0194
+ 00be169c bytes f5ea0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9187cc9e52e750e5c15607927f50260a"></a>

### [`00be1aa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be1/00be1aa0.md) → [`00be1d24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be1/00be1d24.md) _ZNK8firebase4auth4User26ReauthenticateWithProviderEPNS0_21FederatedAuthProviderE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c5bc80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bc80.md) [`00c5bd10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd10.md) [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5bf10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf10.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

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
      "definition_site": "00be1d60",
      "incomplete_value": false,
      "site": "00be1d64",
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
            "const:bb2:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00be1adc",
      "incomplete_value": false,
      "site": "00be1ae0",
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
            "const:cd1:8"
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
      "00be1d60",
      "PARAM",
      [
        "storage",
        "002b5cd1",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00be1d60",
      "PARAM",
      [
        "storage",
        "002b5bb2",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00be1ae0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be1/00be1aa0.md#insn-00be1ae0) · [`00be1adc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be1/00be1aa0.md#insn-00be1adc) · [`00be1aec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be1/00be1aa0.md#insn-00be1aec)
- 新版 [`00be1d64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be1/00be1d24.md#insn-00be1d64) · [`00be1d60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be1/00be1d24.md#insn-00be1d60) · [`00be1d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be1/00be1d24.md#insn-00be1d70)

~~~diff
- 00be1ae0 ["INT_ADD", "register:40f0:8", ["const:be1ae0:8", "const:4:8"]]
- 00be1ae0 ["CALL", null, ["callee:00c5c330:8"]]
+ 00be1d64 ["INT_ADD", "register:40f0:8", ["const:be1d64:8", "const:4:8"]]
+ 00be1d64 ["CALL", null, ["callee:00c5c330:8"]]
- 00be1ae0 bytes 70e90194
+ 00be1d64 bytes 73e90194
- 00be1adc ["COPY", "tmp:0:8", ["const:cd1:8"]]
- 00be1adc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00be1adc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00be1adc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00be1d60 ["COPY", "tmp:0:8", ["const:bb2:8"]]
+ 00be1d60 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00be1d60 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00be1d60 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00be1adc bytes 00443391
+ 00be1d60 bytes 00c82e91
- 00be1aec ["INT_ADD", "register:40f0:8", ["const:be1aec:8", "const:4:8"]]
- 00be1aec ["CALL", null, ["callee:00c5bfa0:8"]]
+ 00be1d70 ["INT_ADD", "register:40f0:8", ["const:be1d70:8", "const:4:8"]]
+ 00be1d70 ["CALL", null, ["callee:00c5bfa0:8"]]
- 00be1aec bytes 89e80194
+ 00be1d70 bytes 8ce80194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f8b9d1495e51f8fa15326aab1c3802ce"></a>

### [`00be2134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2134.md) → [`00be23b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be23b8.md) _ZNK8firebase4auth4User8metadataEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`0058f8fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058f8fc.md) [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md) [`00c5c120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c120.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`0058f90c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f90c.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.74% / 新版 95.74%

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
      "definition_site": "00be23ec",
      "incomplete_value": true,
      "site": "00be23f8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00be2168",
      "incomplete_value": true,
      "site": "00be2174",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e60:8"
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
      "definition_site": "00be2414",
      "incomplete_value": true,
      "site": "00be2420",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:150:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00be2190",
      "incomplete_value": true,
      "site": "00be219c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ed0:8"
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
      "00be23ec",
      "READ",
      [
        "storage",
        "01127e60",
        null,
        "undefined8"
      ]
    ],
    [
      "00be2414",
      "READ",
      [
        "storage",
        "01127ed0",
        null,
        "undefined8"
      ]
    ],
    [
      "00be2424",
      "READ",
      [
        "storage",
        "01127ed8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00be23ec",
      "READ",
      [
        "storage",
        "011280e0",
        null,
        "undefined8"
      ]
    ],
    [
      "00be2414",
      "READ",
      [
        "storage",
        "01128150",
        null,
        "undefined8"
      ]
    ],
    [
      "00be2424",
      "READ",
      [
        "storage",
        "01128158",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00be2174`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2134.md#insn-00be2174) · [`00be219c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2134.md#insn-00be219c) · [`00be215c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2134.md#insn-00be215c)
- 新版 [`00be23f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be23b8.md#insn-00be23f8) · [`00be2420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be23b8.md#insn-00be2420) · [`00be23e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be23b8.md#insn-00be23e0)

~~~diff
- 00be2174 ["INT_ADD", "register:40f0:8", ["const:be2174:8", "const:4:8"]]
- 00be2174 ["CALL", null, ["callee:00497ba4:8"]]
+ 00be23f8 ["INT_ADD", "register:40f0:8", ["const:be23f8:8", "const:4:8"]]
+ 00be23f8 ["CALL", null, ["callee:00497ba4:8"]]
- 00be2174 bytes 88d6e297
+ 00be23f8 bytes ebd5e297
- 00be219c ["INT_ADD", "register:40f0:8", ["const:be219c:8", "const:4:8"]]
- 00be219c ["CALL", null, ["callee:0058f90c:8"]]
+ 00be2420 ["INT_ADD", "register:40f0:8", ["const:be2420:8", "const:4:8"]]
+ 00be2420 ["CALL", null, ["callee:0058f90c:8"]]
- 00be219c bytes d8b5e697
+ 00be2420 bytes 3bb5e697
- 00be215c ["INT_ADD", "register:40f0:8", ["const:be215c:8", "const:4:8"]]
- 00be215c ["CALL", null, ["callee:00c5c3b0:8"]]
+ 00be23e0 ["INT_ADD", "register:40f0:8", ["const:be23e0:8", "const:4:8"]]
+ 00be23e0 ["CALL", null, ["callee:00c5c3b0:8"]]
- 00be215c bytes f1e70194
+ 00be23e0 bytes f4e70194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-36ae39a1df9e547c04241e67e3e3ba31"></a>

### [`00be22c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be22c0.md) → [`00be2544`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2544.md) _ZN8firebase4auth22AndroidWrappedUserInfoD0Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5c120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c120.md) [`00c5ec20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ec20.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md) [`00c5eeb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eeb0.md)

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
      "definition_site": "00be2560",
      "incomplete_value": true,
      "site": "00be2564",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "00be22dc",
      "incomplete_value": true,
      "site": "00be22e0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "00be2558",
      "READ",
      [
        "storage",
        "00c9cb00",
        null,
        "pointer"
      ]
    ],
    [
      "00be2564",
      "DATA",
      [
        "storage",
        "00c939b0",
        null,
        "undefined1[80]"
      ]
    ]
  ],
  "added": [
    [
      "00be2558",
      "READ",
      [
        "storage",
        "00c9cd90",
        null,
        "pointer"
      ]
    ],
    [
      "00be2564",
      "DATA",
      [
        "storage",
        "00c93c40",
        null,
        "undefined1[80]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00be22d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be22c0.md#insn-00be22d4) · [`00be22e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be22c0.md#insn-00be22e8) · [`00be22f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be22c0.md#insn-00be22f8)
- 新版 [`00be2558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2544.md#insn-00be2558) · [`00be256c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2544.md#insn-00be256c) · [`00be257c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2544.md#insn-00be257c)

~~~diff
- 00be22d4 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:b00:8"]]
- 00be22d4 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 00be2558 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:d90:8"]]
+ 00be2558 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 00be22d4 bytes 298145f9
+ 00be2558 bytes 29c946f9
- 00be22e8 ["INT_ADD", "register:40f0:8", ["const:be22e8:8", "const:4:8"]]
- 00be22e8 ["CALL", null, ["callee:00c5c3b0:8"]]
+ 00be256c ["INT_ADD", "register:40f0:8", ["const:be256c:8", "const:4:8"]]
+ 00be256c ["CALL", null, ["callee:00c5c3b0:8"]]
- 00be22e8 bytes 8ee70194
+ 00be256c bytes 91e70194
- 00be22f8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00be22f8 ["INT_ADD", "register:40f0:8", ["const:be22f8:8", "const:4:8"]]
- 00be22f8 ["CALLIND", null, ["register:0:8"]]
+ 00be257c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00be257c ["INT_ADD", "register:40f0:8", ["const:be257c:8", "const:4:8"]]
+ 00be257c ["CALLIND", null, ["register:0:8"]]
- 00be22f8 bytes 00013fd6
+ 00be257c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-09b84f752f5316960ea31bfcec0f612b"></a>

### [`00be233c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be233c.md) → [`00be25c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be25c0.md) _ZN8firebase26ReferenceCountedFutureImpl16CompleteInternalIvZNS0_16CompleteInternalINSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9allo

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5ef30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ef30.md) · 呼出先 10件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bed0.md) [`00c5bef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bef0.md) [`00c5bf00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bf00.md)
- 新版 呼出元 1件 [`00c5f1c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f1c0.md) · 呼出先 10件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c160.md) [`00c5c180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c180.md) [`00c5c190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c190.md)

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
      "definition_site": "00be2624",
      "incomplete_value": false,
      "site": "00be2628",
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
      "definition_site": "00be23a0",
      "incomplete_value": false,
      "site": "00be23a4",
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
      "00be2624",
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
      "00be2624",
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

- 旧版 [`00be23a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be233c.md#insn-00be23a4) · [`00be2368`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be233c.md#insn-00be2368) · [`00be2374`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be233c.md#insn-00be2374)
- 新版 [`00be2628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be25c0.md#insn-00be2628) · [`00be25ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be25c0.md#insn-00be25ec) · [`00be25f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be25c0.md#insn-00be25f8)

~~~diff
- 00be23a4 ["INT_ADD", "register:40f0:8", ["const:be23a4:8", "const:4:8"]]
- 00be23a4 ["CALL", null, ["callee:00c5c330:8"]]
+ 00be2628 ["INT_ADD", "register:40f0:8", ["const:be2628:8", "const:4:8"]]
+ 00be2628 ["CALL", null, ["callee:00c5c330:8"]]
- 00be23a4 bytes 3fe70194
+ 00be2628 bytes 42e70194
- 00be2368 ["INT_ADD", "register:40f0:8", ["const:be2368:8", "const:4:8"]]
- 00be2368 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00be25ec ["INT_ADD", "register:40f0:8", ["const:be25ec:8", "const:4:8"]]
+ 00be25ec ["CALL", null, ["callee:00c5bd30:8"]]
- 00be2368 bytes cee50194
+ 00be25ec bytes d1e50194
- 00be2374 ["INT_ADD", "register:40f0:8", ["const:be2374:8", "const:4:8"]]
- 00be2374 ["CALL", null, ["callee:00c5c1b0:8"]]
+ 00be25f8 ["INT_ADD", "register:40f0:8", ["const:be25f8:8", "const:4:8"]]
+ 00be25f8 ["CALL", null, ["callee:00c5c1b0:8"]]
- 00be2374 bytes ebe60194
+ 00be25f8 bytes eee60194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d3eda7b45cb20f4671ea2e16551f91ac"></a>

### [`00be2518`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2518.md) → [`00be279c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be279c.md) _ZN8firebase26ReferenceCountedFutureImpl16CompleteInternalINSt6__ndk112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEZNS_4auth14Fut

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5ef20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ef20.md) · 呼出先 10件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bed0.md) [`00c5bef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bef0.md) [`00c5bf00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bf00.md)
- 新版 呼出元 1件 [`00c5f1b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f1b0.md) · 呼出先 10件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c160.md) [`00c5c180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c180.md) [`00c5c190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c190.md)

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
      "definition_site": "00be2808",
      "incomplete_value": false,
      "site": "00be280c",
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
      "definition_site": "00be2584",
      "incomplete_value": false,
      "site": "00be2588",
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
      "00be2808",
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
      "00be2808",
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

- 旧版 [`00be2588`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2518.md#insn-00be2588) · [`00be254c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2518.md#insn-00be254c) · [`00be2558`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2518.md#insn-00be2558)
- 新版 [`00be280c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be279c.md#insn-00be280c) · [`00be27d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be279c.md#insn-00be27d0) · [`00be27dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be279c.md#insn-00be27dc)

~~~diff
- 00be2588 ["INT_ADD", "register:40f0:8", ["const:be2588:8", "const:4:8"]]
- 00be2588 ["CALL", null, ["callee:00c5c330:8"]]
+ 00be280c ["INT_ADD", "register:40f0:8", ["const:be280c:8", "const:4:8"]]
+ 00be280c ["CALL", null, ["callee:00c5c330:8"]]
- 00be2588 bytes c6e60194
+ 00be280c bytes c9e60194
- 00be254c ["INT_ADD", "register:40f0:8", ["const:be254c:8", "const:4:8"]]
- 00be254c ["CALL", null, ["callee:00c5bd30:8"]]
+ 00be27d0 ["INT_ADD", "register:40f0:8", ["const:be27d0:8", "const:4:8"]]
+ 00be27d0 ["CALL", null, ["callee:00c5bd30:8"]]
- 00be254c bytes 55e50194
+ 00be27d0 bytes 58e50194
- 00be2558 ["INT_ADD", "register:40f0:8", ["const:be2558:8", "const:4:8"]]
- 00be2558 ["CALL", null, ["callee:00c5c1b0:8"]]
+ 00be27dc ["INT_ADD", "register:40f0:8", ["const:be27dc:8", "const:4:8"]]
+ 00be27dc ["CALL", null, ["callee:00c5c1b0:8"]]
- 00be2558 bytes 72e60194
+ 00be27dc bytes 75e60194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d03fe25d164258397d6d70b6d6406c33"></a>

### [`00be31b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be3/00be31b4.md) → [`00be3438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be3/00be3438.md) _ZN8firebase4auth17UserInfoInterfaceD2Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00c5ec10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ec10.md) [`00c5ec20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ec20.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`00c5eea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eea0.md) [`00c5eeb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eeb0.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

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
      "definition_site": "00be3454",
      "incomplete_value": true,
      "site": "00be3458",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "00be31d0",
      "incomplete_value": true,
      "site": "00be31d4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "00be344c",
      "READ",
      [
        "storage",
        "00c9ca68",
        null,
        "pointer"
      ]
    ],
    [
      "00be3458",
      "DATA",
      [
        "storage",
        "00c93a18",
        null,
        "undefined1[80]"
      ]
    ]
  ],
  "added": [
    [
      "00be344c",
      "READ",
      [
        "storage",
        "00c9ccf8",
        null,
        "pointer"
      ]
    ],
    [
      "00be3458",
      "DATA",
      [
        "storage",
        "00c93ca8",
        null,
        "undefined1[80]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00be31c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be3/00be31b4.md#insn-00be31c8) · [`00be3214`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be3/00be31b4.md#insn-00be3214) · [`00be3224`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be3/00be31b4.md#insn-00be3224)
- 新版 [`00be344c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be3/00be3438.md#insn-00be344c) · [`00be3498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be3/00be3438.md#insn-00be3498) · [`00be34a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be3/00be3438.md#insn-00be34a8)

~~~diff
- 00be31c8 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:a68:8"]]
- 00be31c8 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 00be344c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:cf8:8"]]
+ 00be344c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 00be31c8 bytes 293545f9
+ 00be344c bytes 297d46f9
- 00be3214 ["INT_ADD", "register:40f0:8", ["const:be3214:8", "const:4:8"]]
- 00be3214 ["CALL", null, ["callee:00c591e0:8"]]
+ 00be3498 ["INT_ADD", "register:40f0:8", ["const:be3498:8", "const:4:8"]]
+ 00be3498 ["CALL", null, ["callee:00c591e0:8"]]
- 00be3214 bytes 4fd70194
+ 00be3498 bytes 52d70194
- 00be3224 ["INT_ADD", "register:40f0:8", ["const:be3224:8", "const:4:8"]]
- 00be3224 ["CALL", null, ["callee:00c591e0:8"]]
+ 00be34a8 ["INT_ADD", "register:40f0:8", ["const:be34a8:8", "const:4:8"]]
+ 00be34a8 ["CALL", null, ["callee:00c591e0:8"]]
- 00be3224 bytes 4bd70194
+ 00be34a8 bytes 4ed70194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-324494e3732f1313b330aaca4ec6bab3"></a>

### [`00be4144`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be4/00be4144.md) → [`00be43c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be4/00be43c8.md) FUN_00be43c8

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00be4128`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be4/00be4128.md) [`00be4144`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be4/00be4144.md) · 呼出先 4件 [`00be4144`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be4/00be4144.md) [`00beae58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bea/00beae58.md) [`00beb118`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00beb/00beb118.md) [`00beb240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00beb/00beb240.md)
- 新版 呼出元 2件 [`00be43ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be4/00be43ac.md) [`00be43c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be4/00be43c8.md) · 呼出先 4件 [`00be43c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be4/00be43c8.md) [`00beb0dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00beb/00beb0dc.md) [`00beb39c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00beb/00beb39c.md) [`00beb4c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00beb/00beb4c4.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 99.56% / 新版 99.56%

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
      "site": "00be4754",
      "value": [
        "leaf",
        "ram:beb0dc:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00be44d0",
      "value": [
        "leaf",
        "ram:beae58:8"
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
      "site": "00be4768",
      "value": [
        "leaf",
        "ram:beb0dc:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00be44e4",
      "value": [
        "leaf",
        "ram:beae58:8"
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
      "00be4754",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00beae58"
      ]
    ],
    [
      "00be4768",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00beae58"
      ]
    ]
  ],
  "added": [
    [
      "00be4754",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00beb0dc"
      ]
    ],
    [
      "00be4768",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00beb0dc"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00be44d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be4/00be4144.md#insn-00be44d0) · [`00be44e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be4/00be4144.md#insn-00be44e4) · [`00be4500`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be4/00be4144.md#insn-00be4500)
- 新版 [`00be4754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be4/00be43c8.md#insn-00be4754) · [`00be4768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be4/00be43c8.md#insn-00be4768) · [`00be4784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be4/00be43c8.md#insn-00be4784)

~~~diff
- 00be44d0 ["INT_ADD", "register:40f0:8", ["const:be44d0:8", "const:4:8"]]
- 00be44d0 ["CALL", null, ["ram:beae58:8"]]
+ 00be4754 ["INT_ADD", "register:40f0:8", ["const:be4754:8", "const:4:8"]]
+ 00be4754 ["CALL", null, ["ram:beb0dc:8"]]
- 00be44d0 bytes 621a0094
+ 00be4754 bytes 621a0094
- 00be44e4 ["INT_ADD", "register:40f0:8", ["const:be44e4:8", "const:4:8"]]
- 00be44e4 ["CALL", null, ["ram:beae58:8"]]
+ 00be4768 ["INT_ADD", "register:40f0:8", ["const:be4768:8", "const:4:8"]]
+ 00be4768 ["CALL", null, ["ram:beb0dc:8"]]
- 00be44e4 bytes 5d1a0094
+ 00be4768 bytes 5d1a0094
- 00be4500 ["INT_ADD", "register:40f0:8", ["const:be4500:8", "const:4:8"]]
- 00be4500 ["CALL", null, ["local:b0:8"]]
+ 00be4784 ["INT_ADD", "register:40f0:8", ["const:be4784:8", "const:4:8"]]
+ 00be4784 ["CALL", null, ["local:b0:8"]]
- 00be4500 bytes 11ffff97
+ 00be4784 bytes 11ffff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8bf220c49cba554f88e42a752d3ef9f0"></a>

### [`00be4fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be4/00be4fb0.md) → [`00be5234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be5/00be5234.md) FUN_00be5234

採用 · 移動量 `+0x284` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00be4f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be4/00be4f90.md) [`00be4fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be4/00be4fb0.md) · 呼出先 4件 [`00be4fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be4/00be4fb0.md) [`00bebc10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00beb/00bebc10.md) [`00bebed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00beb/00bebed0.md) [`00bebff8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00beb/00bebff8.md)
- 新版 呼出元 2件 [`00be5214`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be5/00be5214.md) [`00be5234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be5/00be5234.md) · 呼出先 4件 [`00be5234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be5/00be5234.md) [`00bebe94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00beb/00bebe94.md) [`00bec154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bec/00bec154.md) [`00bec27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bec/00bec27c.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 99.56% / 新版 99.56%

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
      "site": "00be55c4",
      "value": [
        "leaf",
        "ram:bebe94:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00be5340",
      "value": [
        "leaf",
        "ram:bebc10:8"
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
      "site": "00be55d8",
      "value": [
        "leaf",
        "ram:bebe94:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00be5354",
      "value": [
        "leaf",
        "ram:bebc10:8"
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
      "00be55c4",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00bebc10"
      ]
    ],
    [
      "00be55d8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00bebc10"
      ]
    ]
  ],
  "added": [
    [
      "00be55c4",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00bebe94"
      ]
    ],
    [
      "00be55d8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00bebe94"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00be5340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be4/00be4fb0.md#insn-00be5340) · [`00be5354`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be4/00be4fb0.md#insn-00be5354) · [`00be5370`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be4/00be4fb0.md#insn-00be5370)
- 新版 [`00be55c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be5/00be5234.md#insn-00be55c4) · [`00be55d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be5/00be5234.md#insn-00be55d8) · [`00be55f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be5/00be5234.md#insn-00be55f4)

~~~diff
- 00be5340 ["INT_ADD", "register:40f0:8", ["const:be5340:8", "const:4:8"]]
- 00be5340 ["CALL", null, ["ram:bebc10:8"]]
+ 00be55c4 ["INT_ADD", "register:40f0:8", ["const:be55c4:8", "const:4:8"]]
+ 00be55c4 ["CALL", null, ["ram:bebe94:8"]]
- 00be5340 bytes 341a0094
+ 00be55c4 bytes 341a0094
- 00be5354 ["INT_ADD", "register:40f0:8", ["const:be5354:8", "const:4:8"]]
- 00be5354 ["CALL", null, ["ram:bebc10:8"]]
+ 00be55d8 ["INT_ADD", "register:40f0:8", ["const:be55d8:8", "const:4:8"]]
+ 00be55d8 ["CALL", null, ["ram:bebe94:8"]]
- 00be5354 bytes 2f1a0094
+ 00be55d8 bytes 2f1a0094
- 00be5370 ["INT_ADD", "register:40f0:8", ["const:be5370:8", "const:4:8"]]
- 00be5370 ["CALL", null, ["local:b0:8"]]
+ 00be55f4 ["INT_ADD", "register:40f0:8", ["const:be55f4:8", "const:4:8"]]
+ 00be55f4 ["CALL", null, ["local:b0:8"]]
- 00be5370 bytes 10ffff97
+ 00be55f4 bytes 10ffff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-524b33c8b51b4bed45c1cde9aed96eaa"></a>

### [`00be56ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be5/00be56ec.md) → [`00be5970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be5/00be5970.md) FUN_00be5970

採用 · 移動量 `+0x284` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00be56cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be5/00be56cc.md) [`00be56ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be5/00be56ec.md) · 呼出先 4件 [`00be56ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be5/00be56ec.md) [`00bec2f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bec/00bec2f4.md) [`00bec5b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bec/00bec5b4.md) [`00bec6dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bec/00bec6dc.md)
- 新版 呼出元 2件 [`00be5950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be5/00be5950.md) [`00be5970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be5/00be5970.md) · 呼出先 4件 [`00be5970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be5/00be5970.md) [`00bec578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bec/00bec578.md) [`00bec838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bec/00bec838.md) [`00bec960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bec/00bec960.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 99.56% / 新版 99.56%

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
      "site": "00be5d00",
      "value": [
        "leaf",
        "ram:bec578:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00be5a7c",
      "value": [
        "leaf",
        "ram:bec2f4:8"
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
      "site": "00be5d14",
      "value": [
        "leaf",
        "ram:bec578:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00be5a90",
      "value": [
        "leaf",
        "ram:bec2f4:8"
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
      "00be5d00",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00bec2f4"
      ]
    ],
    [
      "00be5d14",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00bec2f4"
      ]
    ]
  ],
  "added": [
    [
      "00be5d00",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00bec578"
      ]
    ],
    [
      "00be5d14",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00bec578"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00be5a7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be5/00be56ec.md#insn-00be5a7c) · [`00be5a90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be5/00be56ec.md#insn-00be5a90) · [`00be5aac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be5/00be56ec.md#insn-00be5aac)
- 新版 [`00be5d00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be5/00be5970.md#insn-00be5d00) · [`00be5d14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be5/00be5970.md#insn-00be5d14) · [`00be5d30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be5/00be5970.md#insn-00be5d30)

~~~diff
- 00be5a7c ["INT_ADD", "register:40f0:8", ["const:be5a7c:8", "const:4:8"]]
- 00be5a7c ["CALL", null, ["ram:bec2f4:8"]]
+ 00be5d00 ["INT_ADD", "register:40f0:8", ["const:be5d00:8", "const:4:8"]]
+ 00be5d00 ["CALL", null, ["ram:bec578:8"]]
- 00be5a7c bytes 1e1a0094
+ 00be5d00 bytes 1e1a0094
- 00be5a90 ["INT_ADD", "register:40f0:8", ["const:be5a90:8", "const:4:8"]]
- 00be5a90 ["CALL", null, ["ram:bec2f4:8"]]
+ 00be5d14 ["INT_ADD", "register:40f0:8", ["const:be5d14:8", "const:4:8"]]
+ 00be5d14 ["CALL", null, ["ram:bec578:8"]]
- 00be5a90 bytes 191a0094
+ 00be5d14 bytes 191a0094
- 00be5aac ["INT_ADD", "register:40f0:8", ["const:be5aac:8", "const:4:8"]]
- 00be5aac ["CALL", null, ["local:b0:8"]]
+ 00be5d30 ["INT_ADD", "register:40f0:8", ["const:be5d30:8", "const:4:8"]]
+ 00be5d30 ["CALL", null, ["local:b0:8"]]
- 00be5aac bytes 10ffff97
+ 00be5d30 bytes 10ffff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e1ae8a4775106668e5d0fa814b23a049"></a>

### [`00be5e28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be5/00be5e28.md) → [`00be60ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be6/00be60ac.md) FUN_00be60ac

採用 · 移動量 `+0x284` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00be5e08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be5/00be5e08.md) [`00be5e28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be5/00be5e28.md) · 呼出先 4件 [`00be5e28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be5/00be5e28.md) [`00bec9d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bec/00bec9d8.md) [`00becc78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bec/00becc78.md) [`00becda0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bec/00becda0.md)
- 新版 呼出元 2件 [`00be608c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be6/00be608c.md) [`00be60ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be6/00be60ac.md) · 呼出先 4件 [`00be60ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be6/00be60ac.md) [`00becc5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bec/00becc5c.md) [`00becefc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bec/00becefc.md) [`00bed024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bed/00bed024.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 99.55% / 新版 99.55%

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
      "site": "00be643c",
      "value": [
        "leaf",
        "ram:becc5c:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00be61b8",
      "value": [
        "leaf",
        "ram:bec9d8:8"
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
      "site": "00be6450",
      "value": [
        "leaf",
        "ram:becc5c:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00be61cc",
      "value": [
        "leaf",
        "ram:bec9d8:8"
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
      "00be643c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00bec9d8"
      ]
    ],
    [
      "00be6450",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00bec9d8"
      ]
    ]
  ],
  "added": [
    [
      "00be643c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00becc5c"
      ]
    ],
    [
      "00be6450",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00becc5c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00be61b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be5/00be5e28.md#insn-00be61b8) · [`00be61cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be5/00be5e28.md#insn-00be61cc) · [`00be61e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be5/00be5e28.md#insn-00be61e8)
- 新版 [`00be643c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be6/00be60ac.md#insn-00be643c) · [`00be6450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be6/00be60ac.md#insn-00be6450) · [`00be646c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be6/00be60ac.md#insn-00be646c)

~~~diff
- 00be61b8 ["INT_ADD", "register:40f0:8", ["const:be61b8:8", "const:4:8"]]
- 00be61b8 ["CALL", null, ["ram:bec9d8:8"]]
+ 00be643c ["INT_ADD", "register:40f0:8", ["const:be643c:8", "const:4:8"]]
+ 00be643c ["CALL", null, ["ram:becc5c:8"]]
- 00be61b8 bytes 081a0094
+ 00be643c bytes 081a0094
- 00be61cc ["INT_ADD", "register:40f0:8", ["const:be61cc:8", "const:4:8"]]
- 00be61cc ["CALL", null, ["ram:bec9d8:8"]]
+ 00be6450 ["INT_ADD", "register:40f0:8", ["const:be6450:8", "const:4:8"]]
+ 00be6450 ["CALL", null, ["ram:becc5c:8"]]
- 00be61cc bytes 031a0094
+ 00be6450 bytes 031a0094
- 00be61e8 ["INT_ADD", "register:40f0:8", ["const:be61e8:8", "const:4:8"]]
- 00be61e8 ["CALL", null, ["local:b0:8"]]
+ 00be646c ["INT_ADD", "register:40f0:8", ["const:be646c:8", "const:4:8"]]
+ 00be646c ["CALL", null, ["local:b0:8"]]
- 00be61e8 bytes 10ffff97
+ 00be646c bytes 10ffff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-480ce525cff814b16a7bcfcf127989c7"></a>

### [`00be88b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be8/00be88b8.md) → [`00be8b3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be8/00be8b3c.md) FUN_00be8b3c

採用 · 移動量 `+0x284` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00be8898`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be8/00be8898.md) [`00be88b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be8/00be88b8.md) · 呼出先 4件 [`00be88b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be8/00be88b8.md) [`00bef270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bef/00bef270.md) [`00bef510`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bef/00bef510.md) [`00bef638`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bef/00bef638.md)
- 新版 呼出元 2件 [`00be8b1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be8/00be8b1c.md) [`00be8b3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be8/00be8b3c.md) · 呼出先 4件 [`00be8b3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be8/00be8b3c.md) [`00bef4f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bef/00bef4f4.md) [`00bef794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bef/00bef794.md) [`00bef8bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bef/00bef8bc.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 99.55% / 新版 99.55%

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
      "site": "00be8ecc",
      "value": [
        "leaf",
        "ram:bef4f4:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00be8c48",
      "value": [
        "leaf",
        "ram:bef270:8"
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
      "site": "00be8ee0",
      "value": [
        "leaf",
        "ram:bef4f4:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00be8c5c",
      "value": [
        "leaf",
        "ram:bef270:8"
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
      "00be8ecc",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00bef270"
      ]
    ],
    [
      "00be8ee0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00bef270"
      ]
    ]
  ],
  "added": [
    [
      "00be8ecc",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00bef4f4"
      ]
    ],
    [
      "00be8ee0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00bef4f4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00be8c48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be8/00be88b8.md#insn-00be8c48) · [`00be8c5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be8/00be88b8.md#insn-00be8c5c) · [`00be8c78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be8/00be88b8.md#insn-00be8c78)
- 新版 [`00be8ecc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be8/00be8b3c.md#insn-00be8ecc) · [`00be8ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be8/00be8b3c.md#insn-00be8ee0) · [`00be8efc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be8/00be8b3c.md#insn-00be8efc)

~~~diff
- 00be8c48 ["INT_ADD", "register:40f0:8", ["const:be8c48:8", "const:4:8"]]
- 00be8c48 ["CALL", null, ["ram:bef270:8"]]
+ 00be8ecc ["INT_ADD", "register:40f0:8", ["const:be8ecc:8", "const:4:8"]]
+ 00be8ecc ["CALL", null, ["ram:bef4f4:8"]]
- 00be8c48 bytes 8a190094
+ 00be8ecc bytes 8a190094
- 00be8c5c ["INT_ADD", "register:40f0:8", ["const:be8c5c:8", "const:4:8"]]
- 00be8c5c ["CALL", null, ["ram:bef270:8"]]
+ 00be8ee0 ["INT_ADD", "register:40f0:8", ["const:be8ee0:8", "const:4:8"]]
+ 00be8ee0 ["CALL", null, ["ram:bef4f4:8"]]
- 00be8c5c bytes 85190094
+ 00be8ee0 bytes 85190094
- 00be8c78 ["INT_ADD", "register:40f0:8", ["const:be8c78:8", "const:4:8"]]
- 00be8c78 ["CALL", null, ["local:b0:8"]]
+ 00be8efc ["INT_ADD", "register:40f0:8", ["const:be8efc:8", "const:4:8"]]
+ 00be8efc ["CALL", null, ["local:b0:8"]]
- 00be8c78 bytes 10ffff97
+ 00be8efc bytes 10ffff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3c08663c0928124764a3d06d60307ff2"></a>

### [`00be8fd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be8/00be8fd0.md) → [`00be9254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be9/00be9254.md) FUN_00be9254

採用 · 移動量 `+0x284` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00be8fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be8/00be8fb0.md) [`00be8fd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be8/00be8fd0.md) · 呼出先 4件 [`00be8fd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be8/00be8fd0.md) [`00bef910`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bef/00bef910.md) [`00befbb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bef/00befbb0.md) [`00befcd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bef/00befcd8.md)
- 新版 呼出元 2件 [`00be9234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be9/00be9234.md) [`00be9254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be9/00be9254.md) · 呼出先 4件 [`00be9254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be9/00be9254.md) [`00befb94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bef/00befb94.md) [`00befe34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bef/00befe34.md) [`00beff5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bef/00beff5c.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 99.55% / 新版 99.55%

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
      "site": "00be95e4",
      "value": [
        "leaf",
        "ram:befb94:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00be9360",
      "value": [
        "leaf",
        "ram:bef910:8"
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
      "site": "00be95f8",
      "value": [
        "leaf",
        "ram:befb94:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00be9374",
      "value": [
        "leaf",
        "ram:bef910:8"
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
      "00be95e4",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00bef910"
      ]
    ],
    [
      "00be95f8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00bef910"
      ]
    ]
  ],
  "added": [
    [
      "00be95e4",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00befb94"
      ]
    ],
    [
      "00be95f8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00befb94"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00be9360`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be8/00be8fd0.md#insn-00be9360) · [`00be9374`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be8/00be8fd0.md#insn-00be9374) · [`00be9390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be8/00be8fd0.md#insn-00be9390)
- 新版 [`00be95e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be9/00be9254.md#insn-00be95e4) · [`00be95f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be9/00be9254.md#insn-00be95f8) · [`00be9614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be9/00be9254.md#insn-00be9614)

~~~diff
- 00be9360 ["INT_ADD", "register:40f0:8", ["const:be9360:8", "const:4:8"]]
- 00be9360 ["CALL", null, ["ram:bef910:8"]]
+ 00be95e4 ["INT_ADD", "register:40f0:8", ["const:be95e4:8", "const:4:8"]]
+ 00be95e4 ["CALL", null, ["ram:befb94:8"]]
- 00be9360 bytes 6c190094
+ 00be95e4 bytes 6c190094
- 00be9374 ["INT_ADD", "register:40f0:8", ["const:be9374:8", "const:4:8"]]
- 00be9374 ["CALL", null, ["ram:bef910:8"]]
+ 00be95f8 ["INT_ADD", "register:40f0:8", ["const:be95f8:8", "const:4:8"]]
+ 00be95f8 ["CALL", null, ["ram:befb94:8"]]
- 00be9374 bytes 67190094
+ 00be95f8 bytes 67190094
- 00be9390 ["INT_ADD", "register:40f0:8", ["const:be9390:8", "const:4:8"]]
- 00be9390 ["CALL", null, ["local:b0:8"]]
+ 00be9614 ["INT_ADD", "register:40f0:8", ["const:be9614:8", "const:4:8"]]
+ 00be9614 ["CALL", null, ["local:b0:8"]]
- 00be9390 bytes 10ffff97
+ 00be9614 bytes 10ffff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9f6699aa4518d061fff8998fc95f6a6b"></a>

### [`00bf09e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf0/00bf09e4.md) → [`00bf0c68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0c68.md) _ZNSt6__ndk16chrono12system_clock3nowEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c59620`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59620.md) · 呼出先 3件 [`00c59160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59160.md) [`00c591c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591c0.md) [`00c5a7a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a7a0.md)
- 新版 呼出元 1件 [`00c598b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c598b0.md) · 呼出先 3件 [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c59450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59450.md) [`00c5aa30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aa30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.55% / 新版 96.55%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bf0cd4",
      "incomplete_value": false,
      "site": "00bf0cd8",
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
            "const:9cd:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf0a50",
      "incomplete_value": false,
      "site": "00bf0a54",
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
            "const:aec:8"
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
      "00bf0cd4",
      "PARAM",
      [
        "storage",
        "002b4aec",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bf0cd4",
      "PARAM",
      [
        "storage",
        "002b49cd",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf0a54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf0/00bf09e4.md#insn-00bf0a54) · [`00bf09fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf0/00bf09e4.md#insn-00bf09fc) · [`00bf0a44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf0/00bf09e4.md#insn-00bf0a44)
- 新版 [`00bf0cd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0c68.md#insn-00bf0cd8) · [`00bf0c80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0c68.md#insn-00bf0c80) · [`00bf0cc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0c68.md#insn-00bf0cc8)

~~~diff
- 00bf0a54 ["INT_ADD", "register:40f0:8", ["const:bf0a54:8", "const:4:8"]]
- 00bf0a54 ["CALL", null, ["callee:00c59450:8"]]
+ 00bf0cd8 ["INT_ADD", "register:40f0:8", ["const:bf0cd8:8", "const:4:8"]]
+ 00bf0cd8 ["CALL", null, ["callee:00c59450:8"]]
- 00bf0a54 bytes dba10194
+ 00bf0cd8 bytes dea10194
- 00bf09fc ["INT_ADD", "register:40f0:8", ["const:bf09fc:8", "const:4:8"]]
- 00bf09fc ["CALL", null, ["callee:00c5aa30:8"]]
+ 00bf0c80 ["INT_ADD", "register:40f0:8", ["const:bf0c80:8", "const:4:8"]]
+ 00bf0c80 ["CALL", null, ["callee:00c5aa30:8"]]
- 00bf09fc bytes 69a70194
+ 00bf0c80 bytes 6ca70194
- 00bf0a44 ["INT_ADD", "register:40f0:8", ["const:bf0a44:8", "const:4:8"]]
- 00bf0a44 ["CALL", null, ["callee:00c593f0:8"]]
+ 00bf0cc8 ["INT_ADD", "register:40f0:8", ["const:bf0cc8:8", "const:4:8"]]
+ 00bf0cc8 ["CALL", null, ["callee:00c593f0:8"]]
- 00bf0a44 bytes c7a10194
+ 00bf0cc8 bytes caa10194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cb364a367358fdad84cc1773cff44f99"></a>

### [`00bf0a98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf0/00bf0a98.md) → [`00bf0d1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0d1c.md) _ZNSt6__ndk16chrono12steady_clock3nowEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c58f60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f60.md) · 呼出先 3件 [`00c59160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59160.md) [`00c591c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591c0.md) [`00c5a7a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a7a0.md)
- 新版 呼出元 1件 [`00c591f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591f0.md) · 呼出先 3件 [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c59450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59450.md) [`00c5aa30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aa30.md)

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
      "definition_site": "00bf0d68",
      "incomplete_value": false,
      "site": "00bf0d6c",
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
            "const:183:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf0ae4",
      "incomplete_value": false,
      "site": "00bf0ae8",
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
            "const:20e:8"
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
      "00bf0d68",
      "PARAM",
      [
        "storage",
        "002a520e",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bf0d68",
      "PARAM",
      [
        "storage",
        "002a5183",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf0ae8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf0/00bf0a98.md#insn-00bf0ae8) · [`00bf0ab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf0/00bf0a98.md#insn-00bf0ab0) · [`00bf0ad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf0/00bf0a98.md#insn-00bf0ad8)
- 新版 [`00bf0d6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0d1c.md#insn-00bf0d6c) · [`00bf0d34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0d1c.md#insn-00bf0d34) · [`00bf0d5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0d1c.md#insn-00bf0d5c)

~~~diff
- 00bf0ae8 ["INT_ADD", "register:40f0:8", ["const:bf0ae8:8", "const:4:8"]]
- 00bf0ae8 ["CALL", null, ["callee:00c59450:8"]]
+ 00bf0d6c ["INT_ADD", "register:40f0:8", ["const:bf0d6c:8", "const:4:8"]]
+ 00bf0d6c ["CALL", null, ["callee:00c59450:8"]]
- 00bf0ae8 bytes b6a10194
+ 00bf0d6c bytes b9a10194
- 00bf0ab0 ["INT_ADD", "register:40f0:8", ["const:bf0ab0:8", "const:4:8"]]
- 00bf0ab0 ["CALL", null, ["callee:00c5aa30:8"]]
+ 00bf0d34 ["INT_ADD", "register:40f0:8", ["const:bf0d34:8", "const:4:8"]]
+ 00bf0d34 ["CALL", null, ["callee:00c5aa30:8"]]
- 00bf0ab0 bytes 3ca70194
+ 00bf0d34 bytes 3fa70194
- 00bf0ad8 ["INT_ADD", "register:40f0:8", ["const:bf0ad8:8", "const:4:8"]]
- 00bf0ad8 ["CALL", null, ["callee:00c593f0:8"]]
+ 00bf0d5c ["INT_ADD", "register:40f0:8", ["const:bf0d5c:8", "const:4:8"]]
+ 00bf0d5c ["CALL", null, ["callee:00c593f0:8"]]
- 00bf0ad8 bytes a2a10194
+ 00bf0d5c bytes a5a10194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2beeacba208955634d70ded379bfdca4"></a>

### [`00bf0b9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf0/00bf0b9c.md) → [`00bf0e20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0e20.md) _ZNSt16nested_exceptionC2Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5efe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5efe0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5f270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f270.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bf0e3c",
      "incomplete_value": true,
      "site": "00bf0e40",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "00bf0bb8",
      "incomplete_value": true,
      "site": "00bf0bbc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "00bf0e38",
      "READ",
      [
        "storage",
        "00c9cb10",
        null,
        "pointer"
      ]
    ],
    [
      "00bf0e40",
      "DATA",
      [
        "storage",
        "00c93a78",
        null,
        "undefined1[32]"
      ]
    ]
  ],
  "added": [
    [
      "00bf0e38",
      "READ",
      [
        "storage",
        "00c9cda0",
        null,
        "pointer"
      ]
    ],
    [
      "00bf0e40",
      "DATA",
      [
        "storage",
        "00c93d08",
        null,
        "undefined1[32]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf0bb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf0/00bf0b9c.md#insn-00bf0bb4) · [`00bf0bc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf0/00bf0b9c.md#insn-00bf0bc0)
- 新版 [`00bf0e38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0e20.md#insn-00bf0e38) · [`00bf0e44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0e20.md#insn-00bf0e44)

~~~diff
- 00bf0bb4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:b10:8"]]
- 00bf0bb4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bf0e38 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:da0:8"]]
+ 00bf0e38 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bf0bb4 bytes 088945f9
+ 00bf0e38 bytes 08d146f9
- 00bf0bc0 ["INT_ADD", "register:40f0:8", ["const:bf0bc0:8", "const:4:8"]]
- 00bf0bc0 ["CALL", null, ["callee:00c5f270:8"]]
+ 00bf0e44 ["INT_ADD", "register:40f0:8", ["const:bf0e44:8", "const:4:8"]]
+ 00bf0e44 ["CALL", null, ["callee:00c5f270:8"]]
- 00bf0bc0 bytes 08b90194
+ 00bf0e44 bytes 0bb90194
~~~


<a id="compare-8fdfc42bb29de6985825d3d86b741392"></a>

### [`00bf0cb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf0/00bf0cb8.md) → [`00bf0f3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0f3c.md) _ZNSt6__ndk112__next_primeEm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5b8c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b8c0.md) · 呼出先 1件 [`00bf13d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf13d8.md)
- 新版 呼出元 1件 [`00c5bb50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb50.md) · 呼出先 1件 [`00bf165c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf165c.md)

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
      "definition_site": "00bf1654",
      "incomplete_value": false,
      "site": "00bf1658",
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
            "const:277:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf13d0",
      "incomplete_value": false,
      "site": "00bf13d4",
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
            "const:31a:8"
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
      "00bf1654",
      "PARAM",
      [
        "storage",
        "002bc31a",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bf1654",
      "PARAM",
      [
        "storage",
        "002bc277",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf13d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf0/00bf0cb8.md#insn-00bf13d4) · [`00bf13d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf0/00bf0cb8.md#insn-00bf13d0)
- 新版 [`00bf1658`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0f3c.md#insn-00bf1658) · [`00bf1654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0f3c.md#insn-00bf1654)

~~~diff
- 00bf13d4 ["INT_ADD", "register:40f0:8", ["const:bf13d4:8", "const:4:8"]]
- 00bf13d4 ["CALL", null, ["callee:00bf165c:8"]]
+ 00bf1658 ["INT_ADD", "register:40f0:8", ["const:bf1658:8", "const:4:8"]]
+ 00bf1658 ["CALL", null, ["callee:00bf165c:8"]]
- 00bf13d4 bytes 01000094
+ 00bf1658 bytes 01000094
- 00bf13d0 ["COPY", "tmp:0:8", ["const:31a:8"]]
- 00bf13d0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bf13d0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bf13d0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bf1654 ["COPY", "tmp:0:8", ["const:277:8"]]
+ 00bf1654 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bf1654 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bf1654 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bf13d0 bytes 00680c91
+ 00bf1654 bytes 00dc0991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0af294d0ae58d548a57d4d83a5927522"></a>

### [`00bf13d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf13d8.md) → [`00bf165c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf165c.md) FUN_00bf165c

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00bf0cb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf0/00bf0cb8.md) · 呼出先 4件 [`00bf142c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf142c.md) [`00c38dec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38dec.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 1件 [`00bf0f3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0f3c.md) · 呼出先 4件 [`00bf16b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf16b0.md) [`00c39070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39070.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bf1690",
      "incomplete_value": true,
      "site": "00bf1698",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:da8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf140c",
      "incomplete_value": true,
      "site": "00bf1414",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b18:8"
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
      "definition_site": "00bf1694",
      "incomplete_value": true,
      "site": "00bf1698",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:db0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf1410",
      "incomplete_value": true,
      "site": "00bf1414",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b20:8"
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
      "00bf1690",
      "READ",
      [
        "storage",
        "00c9cb18",
        null,
        "pointer"
      ]
    ],
    [
      "00bf1690",
      "PARAM",
      [
        "storage",
        "00c97950",
        "_ZTISt14overflow_error",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00bf1694",
      "READ",
      [
        "storage",
        "00c9cb20",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00bf1690",
      "READ",
      [
        "storage",
        "00c9cda8",
        null,
        "pointer"
      ]
    ],
    [
      "00bf1690",
      "PARAM",
      [
        "storage",
        "00c97be0",
        "_ZTISt14overflow_error",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00bf1694",
      "READ",
      [
        "storage",
        "00c9cdb0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf1414`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf13d8.md#insn-00bf1414) · [`00bf13f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf13d8.md#insn-00bf13f0) · [`00bf13fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf13d8.md#insn-00bf13fc)
- 新版 [`00bf1698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf165c.md#insn-00bf1698) · [`00bf1674`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf165c.md#insn-00bf1674) · [`00bf1680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf165c.md#insn-00bf1680)

~~~diff
- 00bf1414 ["INT_ADD", "register:40f0:8", ["const:bf1414:8", "const:4:8"]]
- 00bf1414 ["CALL", null, ["callee:00c59240:8"]]
+ 00bf1698 ["INT_ADD", "register:40f0:8", ["const:bf1698:8", "const:4:8"]]
+ 00bf1698 ["CALL", null, ["callee:00c59240:8"]]
- 00bf1414 bytes e79e0194
+ 00bf1698 bytes ea9e0194
- 00bf13f0 ["INT_ADD", "register:40f0:8", ["const:bf13f0:8", "const:4:8"]]
- 00bf13f0 ["CALL", null, ["callee:00c59220:8"]]
+ 00bf1674 ["INT_ADD", "register:40f0:8", ["const:bf1674:8", "const:4:8"]]
+ 00bf1674 ["CALL", null, ["callee:00c59220:8"]]
- 00bf13f0 bytes e89e0194
+ 00bf1674 bytes eb9e0194
- 00bf13fc ["INT_ADD", "register:40f0:8", ["const:bf13fc:8", "const:4:8"]]
- 00bf13fc ["CALL", null, ["callee:00bf16b0:8"]]
+ 00bf1680 ["INT_ADD", "register:40f0:8", ["const:bf1680:8", "const:4:8"]]
+ 00bf1680 ["CALL", null, ["callee:00bf16b0:8"]]
- 00bf13fc bytes 0c000094
+ 00bf1680 bytes 0c000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d45c7f5cac519947ce6893731918dce3"></a>

### [`00bf1498`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf1498.md) → [`00bf171c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf171c.md) _ZNKSt6__ndk112bad_weak_ptr4whatEv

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
      "definition_site": "00bf1724",
      "incomplete_value": false,
      "site": "00bf1728",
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
            "const:f2:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf14a0",
      "incomplete_value": false,
      "site": "00bf14a4",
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
            "const:195:8"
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
      "00bf1724",
      "DATA",
      [
        "storage",
        "002bb195",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bf1724",
      "DATA",
      [
        "storage",
        "002bb0f2",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf14a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf1498.md#insn-00bf14a0)
- 新版 [`00bf1724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf171c.md#insn-00bf1724)

~~~diff
- 00bf14a0 ["COPY", "tmp:0:8", ["const:195:8"]]
- 00bf14a0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bf14a0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bf14a0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bf1724 ["COPY", "tmp:0:8", ["const:f2:8"]]
+ 00bf1724 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bf1724 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bf1724 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bf14a0 bytes 00540691
+ 00bf1724 bytes 00c80391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a69a527ae3c33c9aa28864bee21f0d11"></a>

### [`00bf17a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf17a8.md) → [`00bf1a2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1a2c.md) _ZSt17__throw_bad_allocv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5f020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f020.md) · 呼出先 4件 [`00c38c34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38c34.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md) [`00c59ae0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59ae0.md)
- 新版 呼出元 1件 [`00c5f2b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f2b0.md) · 呼出先 4件 [`00c38eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38eb8.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c59d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59d70.md)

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
      "definition_site": "00bf1a58",
      "incomplete_value": true,
      "site": "00bf1a60",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00bf17d4",
      "incomplete_value": true,
      "site": "00bf17dc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 2,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bf1a5c",
      "incomplete_value": true,
      "site": "00bf1a60",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00bf17d8",
      "incomplete_value": true,
      "site": "00bf17dc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "00bf1a58",
      "READ",
      [
        "storage",
        "00c9be88",
        null,
        "pointer"
      ]
    ],
    [
      "00bf1a58",
      "PARAM",
      [
        "storage",
        "00c97738",
        "_ZTISt9bad_alloc",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00bf1a5c",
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
      "00bf1a58",
      "READ",
      [
        "storage",
        "00c9c118",
        null,
        "pointer"
      ]
    ],
    [
      "00bf1a58",
      "PARAM",
      [
        "storage",
        "00c979c8",
        "_ZTISt9bad_alloc",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00bf1a5c",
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

- 旧版 [`00bf17dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf17a8.md#insn-00bf17dc) · [`00bf17bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf17a8.md#insn-00bf17bc) · [`00bf17c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf17a8.md#insn-00bf17c4)
- 新版 [`00bf1a60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1a2c.md#insn-00bf1a60) · [`00bf1a40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1a2c.md#insn-00bf1a40) · [`00bf1a48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1a2c.md#insn-00bf1a48)

~~~diff
- 00bf17dc ["INT_ADD", "register:40f0:8", ["const:bf17dc:8", "const:4:8"]]
- 00bf17dc ["CALL", null, ["callee:00c59240:8"]]
+ 00bf1a60 ["INT_ADD", "register:40f0:8", ["const:bf1a60:8", "const:4:8"]]
+ 00bf1a60 ["CALL", null, ["callee:00c59240:8"]]
- 00bf17dc bytes f59d0194
+ 00bf1a60 bytes f89d0194
- 00bf17bc ["INT_ADD", "register:40f0:8", ["const:bf17bc:8", "const:4:8"]]
- 00bf17bc ["CALL", null, ["callee:00c59220:8"]]
+ 00bf1a40 ["INT_ADD", "register:40f0:8", ["const:bf1a40:8", "const:4:8"]]
+ 00bf1a40 ["CALL", null, ["callee:00c59220:8"]]
- 00bf17bc bytes f59d0194
+ 00bf1a40 bytes f89d0194
- 00bf17c4 ["INT_ADD", "register:40f0:8", ["const:bf17c4:8", "const:4:8"]]
- 00bf17c4 ["CALL", null, ["callee:00c59d70:8"]]
+ 00bf1a48 ["INT_ADD", "register:40f0:8", ["const:bf1a48:8", "const:4:8"]]
+ 00bf1a48 ["CALL", null, ["callee:00c59d70:8"]]
- 00bf17c4 bytes c7a00194
+ 00bf1a48 bytes caa00194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d5d211f2079f830a37cd6509b83e6797"></a>

### [`00bf17e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf17e0.md) → [`00bf1a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1a64.md) _ZNSt11logic_errorC2ERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5f030`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f030.md) · 呼出先 3件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`00c5f2c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f2c0.md) · 呼出先 3件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.62% / 新版 90.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bf1a84",
      "incomplete_value": true,
      "site": "00bf1a88",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "00bf1800",
      "incomplete_value": true,
      "site": "00bf1804",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "00bf1a80",
      "READ",
      [
        "storage",
        "00c9cb30",
        null,
        "pointer"
      ]
    ],
    [
      "00bf1a88",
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
      "00bf1a80",
      "READ",
      [
        "storage",
        "00c9cdc0",
        null,
        "pointer"
      ]
    ],
    [
      "00bf1a88",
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

- 旧版 [`00bf17fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf17e0.md#insn-00bf17fc) · [`00bf181c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf17e0.md#insn-00bf181c) · [`00bf1828`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf17e0.md#insn-00bf1828)
- 新版 [`00bf1a80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1a64.md#insn-00bf1a80) · [`00bf1aa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1a64.md#insn-00bf1aa0) · [`00bf1aac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1a64.md#insn-00bf1aac)

~~~diff
- 00bf17fc ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:b30:8"]]
- 00bf17fc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bf1a80 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:dc0:8"]]
+ 00bf1a80 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bf17fc bytes 089945f9
+ 00bf1a80 bytes 08e146f9
- 00bf181c ["INT_ADD", "register:40f0:8", ["const:bf181c:8", "const:4:8"]]
- 00bf181c ["CALL", null, ["callee:00c59310:8"]]
+ 00bf1aa0 ["INT_ADD", "register:40f0:8", ["const:bf1aa0:8", "const:4:8"]]
+ 00bf1aa0 ["CALL", null, ["callee:00c59310:8"]]
- 00bf181c bytes 199e0194
+ 00bf1aa0 bytes 1c9e0194
- 00bf1828 ["INT_ADD", "register:40f0:8", ["const:bf1828:8", "const:4:8"]]
- 00bf1828 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bf1aac ["INT_ADD", "register:40f0:8", ["const:bf1aac:8", "const:4:8"]]
+ 00bf1aac ["CALL", null, ["callee:00c591c0:8"]]
- 00bf1828 bytes c29d0194
+ 00bf1aac bytes c59d0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a97d8b0ae2438eb87b9697ef14447b06"></a>

### [`00bf1874`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf1874.md) → [`00bf1af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1af8.md) _ZNSt11logic_errorC1EPKc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c58fd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fd0.md) · 呼出先 3件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`00c59260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59260.md) · 呼出先 3件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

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
      "definition_site": "00bf1b1c",
      "incomplete_value": true,
      "site": "00bf1b20",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "00bf1898",
      "incomplete_value": true,
      "site": "00bf189c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "00bf1b18",
      "READ",
      [
        "storage",
        "00c9cb30",
        null,
        "pointer"
      ]
    ],
    [
      "00bf1b20",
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
      "00bf1b18",
      "READ",
      [
        "storage",
        "00c9cdc0",
        null,
        "pointer"
      ]
    ],
    [
      "00bf1b20",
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

- 旧版 [`00bf1894`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf1874.md#insn-00bf1894) · [`00bf18a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf1874.md#insn-00bf18a4) · [`00bf18b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf1874.md#insn-00bf18b0)
- 新版 [`00bf1b18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1af8.md#insn-00bf1b18) · [`00bf1b28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1af8.md#insn-00bf1b28) · [`00bf1b34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1af8.md#insn-00bf1b34)

~~~diff
- 00bf1894 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:b30:8"]]
- 00bf1894 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bf1b18 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:dc0:8"]]
+ 00bf1b18 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bf1894 bytes 089945f9
+ 00bf1b18 bytes 08e146f9
- 00bf18a4 ["INT_ADD", "register:40f0:8", ["const:bf18a4:8", "const:4:8"]]
- 00bf18a4 ["CALL", null, ["callee:00c59310:8"]]
+ 00bf1b28 ["INT_ADD", "register:40f0:8", ["const:bf1b28:8", "const:4:8"]]
+ 00bf1b28 ["CALL", null, ["callee:00c59310:8"]]
- 00bf18a4 bytes f79d0194
+ 00bf1b28 bytes fa9d0194
- 00bf18b0 ["INT_ADD", "register:40f0:8", ["const:bf18b0:8", "const:4:8"]]
- 00bf18b0 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bf1b34 ["INT_ADD", "register:40f0:8", ["const:bf1b34:8", "const:4:8"]]
+ 00bf1b34 ["CALL", null, ["callee:00c591c0:8"]]
- 00bf18b0 bytes a09d0194
+ 00bf1b34 bytes a39d0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3c7a1628356360afc769ec021c75e112"></a>

### [`00bf1990`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf1990.md) → [`00bf1c14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1c14.md) _ZNSt13runtime_errorC1ERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5f040`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f040.md) · 呼出先 3件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`00c5f2d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f2d0.md) · 呼出先 3件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.62% / 新版 90.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bf1c34",
      "incomplete_value": true,
      "site": "00bf1c38",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "00bf19b0",
      "incomplete_value": true,
      "site": "00bf19b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "00bf1c30",
      "READ",
      [
        "storage",
        "00c9cb38",
        null,
        "pointer"
      ]
    ],
    [
      "00bf1c38",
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
      "00bf1c30",
      "READ",
      [
        "storage",
        "00c9cdc8",
        null,
        "pointer"
      ]
    ],
    [
      "00bf1c38",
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

- 旧版 [`00bf19ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf1990.md#insn-00bf19ac) · [`00bf19cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf1990.md#insn-00bf19cc) · [`00bf19d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf1990.md#insn-00bf19d8)
- 新版 [`00bf1c30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1c14.md#insn-00bf1c30) · [`00bf1c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1c14.md#insn-00bf1c50) · [`00bf1c5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1c14.md#insn-00bf1c5c)

~~~diff
- 00bf19ac ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:b38:8"]]
- 00bf19ac ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bf1c30 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:dc8:8"]]
+ 00bf1c30 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bf19ac bytes 089d45f9
+ 00bf1c30 bytes 08e546f9
- 00bf19cc ["INT_ADD", "register:40f0:8", ["const:bf19cc:8", "const:4:8"]]
- 00bf19cc ["CALL", null, ["callee:00c59310:8"]]
+ 00bf1c50 ["INT_ADD", "register:40f0:8", ["const:bf1c50:8", "const:4:8"]]
+ 00bf1c50 ["CALL", null, ["callee:00c59310:8"]]
- 00bf19cc bytes ad9d0194
+ 00bf1c50 bytes b09d0194
- 00bf19d8 ["INT_ADD", "register:40f0:8", ["const:bf19d8:8", "const:4:8"]]
- 00bf19d8 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bf1c5c ["INT_ADD", "register:40f0:8", ["const:bf1c5c:8", "const:4:8"]]
+ 00bf1c5c ["CALL", null, ["callee:00c591c0:8"]]
- 00bf19d8 bytes 569d0194
+ 00bf1c5c bytes 599d0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-43f3be33b38542c996743e58ba893b59"></a>

### [`00bf1a24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf1a24.md) → [`00bf1ca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1ca8.md) _ZNSt13runtime_errorC1EPKc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00c5b970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b970.md) [`00c5f060`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f060.md) · 呼出先 3件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 2件 [`00c5bc00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bc00.md) [`00c5f2f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f2f0.md) · 呼出先 3件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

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
      "definition_site": "00bf1ccc",
      "incomplete_value": true,
      "site": "00bf1cd0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "00bf1a48",
      "incomplete_value": true,
      "site": "00bf1a4c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "00bf1cc8",
      "READ",
      [
        "storage",
        "00c9cb38",
        null,
        "pointer"
      ]
    ],
    [
      "00bf1cd0",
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
      "00bf1cc8",
      "READ",
      [
        "storage",
        "00c9cdc8",
        null,
        "pointer"
      ]
    ],
    [
      "00bf1cd0",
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

- 旧版 [`00bf1a44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf1a24.md#insn-00bf1a44) · [`00bf1a54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf1a24.md#insn-00bf1a54) · [`00bf1a60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf1a24.md#insn-00bf1a60)
- 新版 [`00bf1cc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1ca8.md#insn-00bf1cc8) · [`00bf1cd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1ca8.md#insn-00bf1cd8) · [`00bf1ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1ca8.md#insn-00bf1ce4)

~~~diff
- 00bf1a44 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:b38:8"]]
- 00bf1a44 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bf1cc8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:dc8:8"]]
+ 00bf1cc8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bf1a44 bytes 089d45f9
+ 00bf1cc8 bytes 08e546f9
- 00bf1a54 ["INT_ADD", "register:40f0:8", ["const:bf1a54:8", "const:4:8"]]
- 00bf1a54 ["CALL", null, ["callee:00c59310:8"]]
+ 00bf1cd8 ["INT_ADD", "register:40f0:8", ["const:bf1cd8:8", "const:4:8"]]
+ 00bf1cd8 ["CALL", null, ["callee:00c59310:8"]]
- 00bf1a54 bytes 8b9d0194
+ 00bf1cd8 bytes 8e9d0194
- 00bf1a60 ["INT_ADD", "register:40f0:8", ["const:bf1a60:8", "const:4:8"]]
- 00bf1a60 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bf1ce4 ["INT_ADD", "register:40f0:8", ["const:bf1ce4:8", "const:4:8"]]
+ 00bf1ce4 ["CALL", null, ["callee:00c591c0:8"]]
- 00bf1a60 bytes 349d0194
+ 00bf1ce4 bytes 379d0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-820b2d74da2a1381aa9ef29484dcf3e1"></a>

### [`00bf1b40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf1b40.md) → [`00bf1dc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1dc4.md) _ZNSt6__ndk121__throw_runtime_errorEPKc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5f050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f050.md) · 呼出先 4件 [`00c38dec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38dec.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md) [`00c5f060`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f060.md)
- 新版 呼出元 1件 [`00c5f2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f2e0.md) · 呼出先 4件 [`00c39070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39070.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c5f2f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f2f0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bf1df8",
      "incomplete_value": true,
      "site": "00bf1e00",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:dd0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf1b74",
      "incomplete_value": true,
      "site": "00bf1b7c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b40:8"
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
      "definition_site": "00bf1dfc",
      "incomplete_value": true,
      "site": "00bf1e00",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:dd8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf1b78",
      "incomplete_value": true,
      "site": "00bf1b7c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b48:8"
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
      "00bf1df8",
      "READ",
      [
        "storage",
        "00c9cb40",
        null,
        "pointer"
      ]
    ],
    [
      "00bf1df8",
      "PARAM",
      [
        "storage",
        "00c978f8",
        "_ZTISt13runtime_error",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00bf1dfc",
      "READ",
      [
        "storage",
        "00c9cb48",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00bf1df8",
      "READ",
      [
        "storage",
        "00c9cdd0",
        null,
        "pointer"
      ]
    ],
    [
      "00bf1df8",
      "PARAM",
      [
        "storage",
        "00c97b88",
        "_ZTISt13runtime_error",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00bf1dfc",
      "READ",
      [
        "storage",
        "00c9cdd8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf1b7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf1b40.md#insn-00bf1b7c) · [`00bf1b58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf1b40.md#insn-00bf1b58) · [`00bf1b64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf1b40.md#insn-00bf1b64)
- 新版 [`00bf1e00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1dc4.md#insn-00bf1e00) · [`00bf1ddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1dc4.md#insn-00bf1ddc) · [`00bf1de8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1dc4.md#insn-00bf1de8)

~~~diff
- 00bf1b7c ["INT_ADD", "register:40f0:8", ["const:bf1b7c:8", "const:4:8"]]
- 00bf1b7c ["CALL", null, ["callee:00c59240:8"]]
+ 00bf1e00 ["INT_ADD", "register:40f0:8", ["const:bf1e00:8", "const:4:8"]]
+ 00bf1e00 ["CALL", null, ["callee:00c59240:8"]]
- 00bf1b7c bytes 0d9d0194
+ 00bf1e00 bytes 109d0194
- 00bf1b58 ["INT_ADD", "register:40f0:8", ["const:bf1b58:8", "const:4:8"]]
- 00bf1b58 ["CALL", null, ["callee:00c59220:8"]]
+ 00bf1ddc ["INT_ADD", "register:40f0:8", ["const:bf1ddc:8", "const:4:8"]]
+ 00bf1ddc ["CALL", null, ["callee:00c59220:8"]]
- 00bf1b58 bytes 0e9d0194
+ 00bf1ddc bytes 119d0194
- 00bf1b64 ["INT_ADD", "register:40f0:8", ["const:bf1b64:8", "const:4:8"]]
- 00bf1b64 ["CALL", null, ["callee:00c5f2f0:8"]]
+ 00bf1de8 ["INT_ADD", "register:40f0:8", ["const:bf1de8:8", "const:4:8"]]
+ 00bf1de8 ["CALL", null, ["callee:00c5f2f0:8"]]
- 00bf1b64 bytes 3fb50194
+ 00bf1de8 bytes 42b50194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3bd5bd129d94066d531b05df7762482f"></a>

### [`00bf3134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3134.md) → [`00bf33b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf33b8.md) _ZNKSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE7compareEmmRKS5_mm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00442c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c90.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.73% / 新版 97.73%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bf3460",
      "incomplete_value": false,
      "site": "00bf3464",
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
            "const:704:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf31dc",
      "incomplete_value": false,
      "site": "00bf31e0",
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
            "const:78f:8"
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
      "00bf3460",
      "PARAM",
      [
        "storage",
        "002af78f",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bf3460",
      "PARAM",
      [
        "storage",
        "002af704",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf31e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3134.md#insn-00bf31e0) · [`00bf31ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3134.md#insn-00bf31ac) · [`00bf31dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3134.md#insn-00bf31dc)
- 新版 [`00bf3464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf33b8.md#insn-00bf3464) · [`00bf3430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf33b8.md#insn-00bf3430) · [`00bf3460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf33b8.md#insn-00bf3460)

~~~diff
- 00bf31e0 ["INT_ADD", "register:40f0:8", ["const:bf31e0:8", "const:4:8"]]
- 00bf31e0 ["CALL", null, ["callee:00442ca0:8"]]
+ 00bf3464 ["INT_ADD", "register:40f0:8", ["const:bf3464:8", "const:4:8"]]
+ 00bf3464 ["CALL", null, ["callee:00442ca0:8"]]
- 00bf31e0 bytes ac3ee197
+ 00bf3464 bytes 0f3ee197
- 00bf31ac ["INT_ADD", "register:40f0:8", ["const:bf31ac:8", "const:4:8"]]
- 00bf31ac ["CALL", null, ["callee:00c59380:8"]]
+ 00bf3430 ["INT_ADD", "register:40f0:8", ["const:bf3430:8", "const:4:8"]]
+ 00bf3430 ["CALL", null, ["callee:00c59380:8"]]
- 00bf31ac bytes d1970194
+ 00bf3430 bytes d4970194
- 00bf31dc ["COPY", "tmp:0:8", ["const:78f:8"]]
- 00bf31dc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bf31dc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bf31dc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bf3460 ["COPY", "tmp:0:8", ["const:704:8"]]
+ 00bf3460 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bf3460 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bf3460 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bf31dc bytes 003c1e91
+ 00bf3460 bytes 00101c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-57f40b8e59e15a1a1f7cb46e7f9ac073"></a>

### [`00bf3968`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3968.md) → [`00bf3bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3bec.md) FUN_00bf3bec

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 17件 [`00bf3790`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3790.md) [`00bf3e6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3e6c.md) [`00bf40ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf40ac.md) [`00bf40f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf40f4.md) [`00bf42a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf42a0.md) · 呼出先 1件 [`00442c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c90.md)
- 新版 呼出元 17件 [`00bf3a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3a14.md) [`00bf40f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf40f0.md) [`00bf4330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4330.md) [`00bf4378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4378.md) [`00bf4524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4524.md) · 呼出先 1件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md)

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
      "definition_site": "00bf3bfc",
      "incomplete_value": false,
      "site": "00bf3c00",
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
            "const:f0a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf3978",
      "incomplete_value": false,
      "site": "00bf397c",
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
            "const:fad:8"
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
      "00bf3bfc",
      "PARAM",
      [
        "storage",
        "002b9fad",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bf3bfc",
      "PARAM",
      [
        "storage",
        "002b9f0a",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf397c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3968.md#insn-00bf397c) · [`00bf3978`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3968.md#insn-00bf3978)
- 新版 [`00bf3c00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3bec.md#insn-00bf3c00) · [`00bf3bfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3bec.md#insn-00bf3bfc)

~~~diff
- 00bf397c ["INT_ADD", "register:40f0:8", ["const:bf397c:8", "const:4:8"]]
- 00bf397c ["CALL", null, ["callee:00442ca0:8"]]
+ 00bf3c00 ["INT_ADD", "register:40f0:8", ["const:bf3c00:8", "const:4:8"]]
+ 00bf3c00 ["CALL", null, ["callee:00442ca0:8"]]
- 00bf397c bytes c53ce197
+ 00bf3c00 bytes 283ce197
- 00bf3978 ["COPY", "tmp:0:8", ["const:fad:8"]]
- 00bf3978 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bf3978 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bf3978 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bf3bfc ["COPY", "tmp:0:8", ["const:f0a:8"]]
+ 00bf3bfc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bf3bfc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bf3bfc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bf3978 bytes 00b43e91
+ 00bf3bfc bytes 00283c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-300e4f403fdb0398d7381e3617f194cb"></a>

### [`00bf55a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf55a0.md) → [`00bf5824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5824.md) _ZNKSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE7compareEmmRKS5_mm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00442c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c90.md) [`00c5f0e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f0e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`00c5f370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f370.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.83% / 新版 97.83%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bf58d4",
      "incomplete_value": false,
      "site": "00bf58d8",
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
            "const:704:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf5650",
      "incomplete_value": false,
      "site": "00bf5654",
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
            "const:78f:8"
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
      "00bf58d4",
      "PARAM",
      [
        "storage",
        "002af78f",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bf58d4",
      "PARAM",
      [
        "storage",
        "002af704",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf5654`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf55a0.md#insn-00bf5654) · [`00bf5624`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf55a0.md#insn-00bf5624) · [`00bf5650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf55a0.md#insn-00bf5650)
- 新版 [`00bf58d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5824.md#insn-00bf58d8) · [`00bf58a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5824.md#insn-00bf58a8) · [`00bf58d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5824.md#insn-00bf58d4)

~~~diff
- 00bf5654 ["INT_ADD", "register:40f0:8", ["const:bf5654:8", "const:4:8"]]
- 00bf5654 ["CALL", null, ["callee:00442ca0:8"]]
+ 00bf58d8 ["INT_ADD", "register:40f0:8", ["const:bf58d8:8", "const:4:8"]]
+ 00bf58d8 ["CALL", null, ["callee:00442ca0:8"]]
- 00bf5654 bytes 8f35e197
+ 00bf58d8 bytes f234e197
- 00bf5624 ["INT_ADD", "register:40f0:8", ["const:bf5624:8", "const:4:8"]]
- 00bf5624 ["CALL", null, ["callee:00c5f370:8"]]
+ 00bf58a8 ["INT_ADD", "register:40f0:8", ["const:bf58a8:8", "const:4:8"]]
+ 00bf58a8 ["CALL", null, ["callee:00c5f370:8"]]
- 00bf5624 bytes afa60194
+ 00bf58a8 bytes b2a60194
- 00bf5650 ["COPY", "tmp:0:8", ["const:78f:8"]]
- 00bf5650 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bf5650 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bf5650 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bf58d4 ["COPY", "tmp:0:8", ["const:704:8"]]
+ 00bf58d4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bf58d4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bf58d4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bf5650 bytes 003c1e91
+ 00bf58d4 bytes 00101c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2b28a8a49c755093453139ba66939fed"></a>

### [`00bf5c00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf5c00.md) → [`00bf5e84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5e84.md) _ZNKSt6__ndk121__basic_string_commonILb1EE20__throw_length_errorEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5c130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c130.md) · 呼出先 1件 [`0043bad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bad8.md)
- 新版 呼出元 1件 [`00c5c3c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3c0.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)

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
      "definition_site": "00bf5e94",
      "incomplete_value": false,
      "site": "00bf5e98",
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
            "const:f0a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf5c10",
      "incomplete_value": false,
      "site": "00bf5c14",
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
            "const:fad:8"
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
      "00bf5e94",
      "PARAM",
      [
        "storage",
        "002b9fad",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bf5e94",
      "PARAM",
      [
        "storage",
        "002b9f0a",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf5c14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf5c00.md#insn-00bf5c14) · [`00bf5c10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf5c00.md#insn-00bf5c10)
- 新版 [`00bf5e98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5e84.md#insn-00bf5e98) · [`00bf5e94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5e84.md#insn-00bf5e94)

~~~diff
- 00bf5c14 ["INT_ADD", "register:40f0:8", ["const:bf5c14:8", "const:4:8"]]
- 00bf5c14 ["CALL", null, ["callee:0043bae8:8"]]
+ 00bf5e98 ["INT_ADD", "register:40f0:8", ["const:bf5e98:8", "const:4:8"]]
+ 00bf5e98 ["CALL", null, ["callee:0043bae8:8"]]
- 00bf5c14 bytes b117e197
+ 00bf5e98 bytes 1417e197
- 00bf5c10 ["COPY", "tmp:0:8", ["const:fad:8"]]
- 00bf5c10 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bf5c10 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bf5c10 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bf5e94 ["COPY", "tmp:0:8", ["const:f0a:8"]]
+ 00bf5e94 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bf5e94 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bf5e94 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bf5c10 bytes 00b43e91
+ 00bf5e94 bytes 00283c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f1905b48b8fb325ebd6015dea5f8573d"></a>

### [`00bf5c18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf5c18.md) → [`00bf5e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5e9c.md) _ZNKSt6__ndk121__basic_string_commonILb1EE20__throw_out_of_rangeEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5e4f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e4f0.md) · 呼出先 1件 [`00442c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c90.md)
- 新版 呼出元 1件 [`00c5e780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e780.md) · 呼出先 1件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md)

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
      "definition_site": "00bf5eac",
      "incomplete_value": false,
      "site": "00bf5eb0",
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
            "const:f0a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf5c28",
      "incomplete_value": false,
      "site": "00bf5c2c",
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
            "const:fad:8"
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
      "00bf5eac",
      "PARAM",
      [
        "storage",
        "002b9fad",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bf5eac",
      "PARAM",
      [
        "storage",
        "002b9f0a",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf5c2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf5c18.md#insn-00bf5c2c) · [`00bf5c28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf5c18.md#insn-00bf5c28)
- 新版 [`00bf5eb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5e9c.md#insn-00bf5eb0) · [`00bf5eac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5e9c.md#insn-00bf5eac)

~~~diff
- 00bf5c2c ["INT_ADD", "register:40f0:8", ["const:bf5c2c:8", "const:4:8"]]
- 00bf5c2c ["CALL", null, ["callee:00442ca0:8"]]
+ 00bf5eb0 ["INT_ADD", "register:40f0:8", ["const:bf5eb0:8", "const:4:8"]]
+ 00bf5eb0 ["CALL", null, ["callee:00442ca0:8"]]
- 00bf5c2c bytes 1934e197
+ 00bf5eb0 bytes 7c33e197
- 00bf5c28 ["COPY", "tmp:0:8", ["const:fad:8"]]
- 00bf5c28 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bf5c28 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bf5c28 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bf5eac ["COPY", "tmp:0:8", ["const:f0a:8"]]
+ 00bf5eac ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bf5eac ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bf5eac ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bf5c28 bytes 00b43e91
+ 00bf5eac bytes 00283c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c80e29571af642ff020c64fa1939e9de"></a>

### [`00bf5c30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf5c30.md) → [`00bf5eb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5eb4.md) _ZNSt6__ndk14stoiERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPmi

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c59100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59100.md) · 呼出先 6件 [`00442c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c90.md) [`004821e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00482/004821e0.md) [`00bf920c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf920c.md) [`00c59160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59160.md) [`00c59630`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59630.md)
- 新版 呼出元 1件 [`00c59390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59390.md) · 呼出先 6件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`004821f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00482/004821f0.md) [`00bf9490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9490.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c598c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c598c0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.21% / 新版 92.21%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bf5fd4",
      "incomplete_value": true,
      "site": "00bf5fd4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:dad:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf5d50",
      "incomplete_value": true,
      "site": "00bf5d50",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e50:8"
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
      "definition_site": "00bf5fdc",
      "incomplete_value": true,
      "site": "00bf5fdc",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "00bf5d58",
      "incomplete_value": true,
      "site": "00bf5d58",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 18,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bf5f80",
      "incomplete_value": false,
      "site": "00bf5f90",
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
            "const:dad:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf5cfc",
      "incomplete_value": false,
      "site": "00bf5d0c",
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
            "const:e50:8"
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
      "00bf5f80",
      "PARAM",
      [
        "storage",
        "002b9e50",
        null,
        "string"
      ]
    ],
    [
      "00bf5fc4",
      "READ",
      [
        "storage",
        "002b9e50",
        null,
        "string"
      ]
    ],
    [
      "00bf5fc8",
      "READ",
      [
        "storage",
        "002b9e56",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bf5f80",
      "PARAM",
      [
        "storage",
        "002b9dad",
        null,
        "string"
      ]
    ],
    [
      "00bf5fc4",
      "READ",
      [
        "storage",
        "002b9dad",
        null,
        "string"
      ]
    ],
    [
      "00bf5fc8",
      "READ",
      [
        "storage",
        "002b9db3",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf5d0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf5c30.md#insn-00bf5d0c) · [`00bf5c80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf5c30.md#insn-00bf5c80) · [`00bf5c9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf5c30.md#insn-00bf5c9c)
- 新版 [`00bf5f90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5eb4.md#insn-00bf5f90) · [`00bf5f04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5eb4.md#insn-00bf5f04) · [`00bf5f20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5eb4.md#insn-00bf5f20)

~~~diff
- 00bf5d0c ["INT_ADD", "register:40f0:8", ["const:bf5d0c:8", "const:4:8"]]
- 00bf5d0c ["CALL", null, ["callee:004821f0:8"]]
+ 00bf5f90 ["INT_ADD", "register:40f0:8", ["const:bf5f90:8", "const:4:8"]]
+ 00bf5f90 ["CALL", null, ["callee:004821f0:8"]]
- 00bf5d0c bytes 3531e297
+ 00bf5f90 bytes 9830e297
- 00bf5c80 ["INT_ADD", "register:40f0:8", ["const:bf5c80:8", "const:4:8"]]
- 00bf5c80 ["CALL", null, ["callee:00c593f0:8"]]
+ 00bf5f04 ["INT_ADD", "register:40f0:8", ["const:bf5f04:8", "const:4:8"]]
+ 00bf5f04 ["CALL", null, ["callee:00c593f0:8"]]
- 00bf5c80 bytes 388d0194
+ 00bf5f04 bytes 3b8d0194
- 00bf5c9c ["INT_ADD", "register:40f0:8", ["const:bf5c9c:8", "const:4:8"]]
- 00bf5c9c ["CALL", null, ["callee:00c598c0:8"]]
+ 00bf5f20 ["INT_ADD", "register:40f0:8", ["const:bf5f20:8", "const:4:8"]]
+ 00bf5f20 ["CALL", null, ["callee:00c598c0:8"]]
- 00bf5c9c bytes 658e0194
+ 00bf5f20 bytes 688e0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-513cc8d31c9dd6714aa1edace017cecb"></a>

### [`00bf5d8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf5d8c.md) → [`00bf6010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6010.md) _ZNSt6__ndk14stolERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPmi

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 7件 [`00442c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c90.md) [`004821e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00482/004821e0.md) [`00bf920c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf920c.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c59160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59160.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`004821f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00482/004821f0.md) [`00bf9490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9490.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.55% / 新版 98.55%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bf60d4",
      "incomplete_value": false,
      "site": "00bf60e4",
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
            "const:dad:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf5e50",
      "incomplete_value": false,
      "site": "00bf5e60",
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
            "const:e50:8"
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
      "00bf60d4",
      "PARAM",
      [
        "storage",
        "002b9e50",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bf60d4",
      "PARAM",
      [
        "storage",
        "002b9dad",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf5e60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf5d8c.md#insn-00bf5e60) · [`00bf5ddc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf5d8c.md#insn-00bf5ddc) · [`00bf5df8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf5d8c.md#insn-00bf5df8)
- 新版 [`00bf60e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6010.md#insn-00bf60e4) · [`00bf6060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6010.md#insn-00bf6060) · [`00bf607c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6010.md#insn-00bf607c)

~~~diff
- 00bf5e60 ["INT_ADD", "register:40f0:8", ["const:bf5e60:8", "const:4:8"]]
- 00bf5e60 ["CALL", null, ["callee:004821f0:8"]]
+ 00bf60e4 ["INT_ADD", "register:40f0:8", ["const:bf60e4:8", "const:4:8"]]
+ 00bf60e4 ["CALL", null, ["callee:004821f0:8"]]
- 00bf5e60 bytes e030e297
+ 00bf60e4 bytes 4330e297
- 00bf5ddc ["INT_ADD", "register:40f0:8", ["const:bf5ddc:8", "const:4:8"]]
- 00bf5ddc ["CALL", null, ["callee:00c593f0:8"]]
+ 00bf6060 ["INT_ADD", "register:40f0:8", ["const:bf6060:8", "const:4:8"]]
+ 00bf6060 ["CALL", null, ["callee:00c593f0:8"]]
- 00bf5ddc bytes e18c0194
+ 00bf6060 bytes e48c0194
- 00bf5df8 ["INT_ADD", "register:40f0:8", ["const:bf5df8:8", "const:4:8"]]
- 00bf5df8 ["CALL", null, ["callee:00c598c0:8"]]
+ 00bf607c ["INT_ADD", "register:40f0:8", ["const:bf607c:8", "const:4:8"]]
+ 00bf607c ["CALL", null, ["callee:00c598c0:8"]]
- 00bf5df8 bytes 0e8e0194
+ 00bf607c bytes 118e0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-89f7cf428715f68f4c452b1ab2b0f858"></a>

### [`00bf5ea4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf5ea4.md) → [`00bf6128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6128.md) _ZNSt6__ndk15stoulERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPmi

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c59a90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59a90.md) · 呼出先 6件 [`00442c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c90.md) [`00bf925c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf925c.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c59160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59160.md) [`00c5f0f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f0f0.md)
- 新版 呼出元 1件 [`00c59d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59d20.md) · 呼出先 6件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`00bf94e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf94e0.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c5f380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f380.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 89.01% / 新版 89.01%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bf6224",
      "incomplete_value": true,
      "site": "00bf6224",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:dad:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf5fa0",
      "incomplete_value": true,
      "site": "00bf5fa0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e50:8"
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
      "definition_site": "00bf6228",
      "incomplete_value": true,
      "site": "00bf6228",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "00bf5fa4",
      "incomplete_value": true,
      "site": "00bf5fa4",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 20,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bf6264",
      "incomplete_value": true,
      "site": "00bf6264",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:4ee:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf5fe0",
      "incomplete_value": true,
      "site": "00bf5fe0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:606:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 25,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bf620c",
      "READ",
      [
        "storage",
        "002b9e50",
        null,
        "string"
      ]
    ],
    [
      "00bf6210",
      "READ",
      [
        "storage",
        "002b9e56",
        null,
        "string"
      ]
    ],
    [
      "00bf624c",
      "READ",
      [
        "storage",
        "002a7606",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bf620c",
      "READ",
      [
        "storage",
        "002b9dad",
        null,
        "string"
      ]
    ],
    [
      "00bf6210",
      "READ",
      [
        "storage",
        "002b9db3",
        null,
        "string"
      ]
    ],
    [
      "00bf624c",
      "READ",
      [
        "storage",
        "002a74ee",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf5f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf5ea4.md#insn-00bf5f00) · [`00bf5f1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf5ea4.md#insn-00bf5f1c) · [`00bf5f4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf5ea4.md#insn-00bf5f4c)
- 新版 [`00bf6184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6128.md#insn-00bf6184) · [`00bf61a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6128.md#insn-00bf61a0) · [`00bf61d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6128.md#insn-00bf61d0)

~~~diff
- 00bf5f00 ["INT_ADD", "register:40f0:8", ["const:bf5f00:8", "const:4:8"]]
- 00bf5f00 ["CALL", null, ["callee:00c593f0:8"]]
+ 00bf6184 ["INT_ADD", "register:40f0:8", ["const:bf6184:8", "const:4:8"]]
+ 00bf6184 ["CALL", null, ["callee:00c593f0:8"]]
- 00bf5f00 bytes 988c0194
+ 00bf6184 bytes 9b8c0194
- 00bf5f1c ["INT_ADD", "register:40f0:8", ["const:bf5f1c:8", "const:4:8"]]
- 00bf5f1c ["CALL", null, ["callee:00c5f390:8"]]
+ 00bf61a0 ["INT_ADD", "register:40f0:8", ["const:bf61a0:8", "const:4:8"]]
+ 00bf61a0 ["CALL", null, ["callee:00c5f390:8"]]
- 00bf5f1c bytes 79a40194
+ 00bf61a0 bytes 7ca40194
- 00bf5f4c ["INT_ADD", "register:40f0:8", ["const:bf5f4c:8", "const:4:8"]]
- 00bf5f4c ["CALL", null, ["callee:00c5f380:8"]]
+ 00bf61d0 ["INT_ADD", "register:40f0:8", ["const:bf61d0:8", "const:4:8"]]
+ 00bf61d0 ["CALL", null, ["callee:00c5f380:8"]]
- 00bf5f4c bytes 69a40194
+ 00bf61d0 bytes 6ca40194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a55e73f1f8a1ccc08b6e8f47573b836a"></a>

### [`00bf6010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf6010.md) → [`00bf6294`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6294.md) _ZNSt6__ndk15stollERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPmi

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c592d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c592d0.md) · 呼出先 6件 [`00442c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c90.md) [`00bf925c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf925c.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c59160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59160.md) [`00c59640`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59640.md)
- 新版 呼出元 1件 [`00c59560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59560.md) · 呼出先 6件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`00bf94e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf94e0.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c598d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c598d0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 89.01% / 新版 89.01%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bf6390",
      "incomplete_value": true,
      "site": "00bf6390",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:dad:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf610c",
      "incomplete_value": true,
      "site": "00bf610c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e50:8"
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
      "definition_site": "00bf6394",
      "incomplete_value": true,
      "site": "00bf6394",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "00bf6110",
      "incomplete_value": true,
      "site": "00bf6110",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 20,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bf63d0",
      "incomplete_value": true,
      "site": "00bf63d0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:4ee:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf614c",
      "incomplete_value": true,
      "site": "00bf614c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:606:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 25,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bf6378",
      "READ",
      [
        "storage",
        "002b9e50",
        null,
        "string"
      ]
    ],
    [
      "00bf637c",
      "READ",
      [
        "storage",
        "002b9e56",
        null,
        "string"
      ]
    ],
    [
      "00bf63b8",
      "READ",
      [
        "storage",
        "002a7606",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bf6378",
      "READ",
      [
        "storage",
        "002b9dad",
        null,
        "string"
      ]
    ],
    [
      "00bf637c",
      "READ",
      [
        "storage",
        "002b9db3",
        null,
        "string"
      ]
    ],
    [
      "00bf63b8",
      "READ",
      [
        "storage",
        "002a74ee",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf606c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf6010.md#insn-00bf606c) · [`00bf6088`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf6010.md#insn-00bf6088) · [`00bf60b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf6010.md#insn-00bf60b8)
- 新版 [`00bf62f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6294.md#insn-00bf62f0) · [`00bf630c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6294.md#insn-00bf630c) · [`00bf633c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6294.md#insn-00bf633c)

~~~diff
- 00bf606c ["INT_ADD", "register:40f0:8", ["const:bf606c:8", "const:4:8"]]
- 00bf606c ["CALL", null, ["callee:00c593f0:8"]]
+ 00bf62f0 ["INT_ADD", "register:40f0:8", ["const:bf62f0:8", "const:4:8"]]
+ 00bf62f0 ["CALL", null, ["callee:00c593f0:8"]]
- 00bf606c bytes 3d8c0194
+ 00bf62f0 bytes 408c0194
- 00bf6088 ["INT_ADD", "register:40f0:8", ["const:bf6088:8", "const:4:8"]]
- 00bf6088 ["CALL", null, ["callee:00c598d0:8"]]
+ 00bf630c ["INT_ADD", "register:40f0:8", ["const:bf630c:8", "const:4:8"]]
+ 00bf630c ["CALL", null, ["callee:00c598d0:8"]]
- 00bf6088 bytes 6e8d0194
+ 00bf630c bytes 718d0194
- 00bf60b8 ["INT_ADD", "register:40f0:8", ["const:bf60b8:8", "const:4:8"]]
- 00bf60b8 ["CALL", null, ["callee:00c5f380:8"]]
+ 00bf633c ["INT_ADD", "register:40f0:8", ["const:bf633c:8", "const:4:8"]]
+ 00bf633c ["CALL", null, ["callee:00c5f380:8"]]
- 00bf60b8 bytes 0ea40194
+ 00bf633c bytes 11a40194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b38e22355cb7896a535dd20f8f4dd9ca"></a>

### [`00bf617c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf617c.md) → [`00bf6400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6400.md) _ZNSt6__ndk16stoullERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPmi

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c592e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c592e0.md) · 呼出先 6件 [`00442c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c90.md) [`00bf925c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf925c.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c59160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59160.md) [`00c5f0f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f0f0.md)
- 新版 呼出元 1件 [`00c59570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59570.md) · 呼出先 6件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`00bf94e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf94e0.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c5f380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f380.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 89.13% / 新版 89.13%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bf6500",
      "incomplete_value": true,
      "site": "00bf6500",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:dad:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf627c",
      "incomplete_value": true,
      "site": "00bf627c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e50:8"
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
      "definition_site": "00bf6504",
      "incomplete_value": true,
      "site": "00bf6504",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "00bf6280",
      "incomplete_value": true,
      "site": "00bf6280",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 21,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bf6540",
      "incomplete_value": true,
      "site": "00bf6540",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:4ee:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf62bc",
      "incomplete_value": true,
      "site": "00bf62bc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:606:8"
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
      "00bf64e8",
      "READ",
      [
        "storage",
        "002b9e50",
        null,
        "string"
      ]
    ],
    [
      "00bf64ec",
      "READ",
      [
        "storage",
        "002b9e56",
        null,
        "string"
      ]
    ],
    [
      "00bf6528",
      "READ",
      [
        "storage",
        "002a7606",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bf64e8",
      "READ",
      [
        "storage",
        "002b9dad",
        null,
        "string"
      ]
    ],
    [
      "00bf64ec",
      "READ",
      [
        "storage",
        "002b9db3",
        null,
        "string"
      ]
    ],
    [
      "00bf6528",
      "READ",
      [
        "storage",
        "002a74ee",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf61dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf617c.md#insn-00bf61dc) · [`00bf61f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf617c.md#insn-00bf61f8) · [`00bf6228`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf617c.md#insn-00bf6228)
- 新版 [`00bf6460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6400.md#insn-00bf6460) · [`00bf647c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6400.md#insn-00bf647c) · [`00bf64ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6400.md#insn-00bf64ac)

~~~diff
- 00bf61dc ["INT_ADD", "register:40f0:8", ["const:bf61dc:8", "const:4:8"]]
- 00bf61dc ["CALL", null, ["callee:00c593f0:8"]]
+ 00bf6460 ["INT_ADD", "register:40f0:8", ["const:bf6460:8", "const:4:8"]]
+ 00bf6460 ["CALL", null, ["callee:00c593f0:8"]]
- 00bf61dc bytes e18b0194
+ 00bf6460 bytes e48b0194
- 00bf61f8 ["INT_ADD", "register:40f0:8", ["const:bf61f8:8", "const:4:8"]]
- 00bf61f8 ["CALL", null, ["callee:00c5f3a0:8"]]
+ 00bf647c ["INT_ADD", "register:40f0:8", ["const:bf647c:8", "const:4:8"]]
+ 00bf647c ["CALL", null, ["callee:00c5f3a0:8"]]
- 00bf61f8 bytes c6a30194
+ 00bf647c bytes c9a30194
- 00bf6228 ["INT_ADD", "register:40f0:8", ["const:bf6228:8", "const:4:8"]]
- 00bf6228 ["CALL", null, ["callee:00c5f380:8"]]
+ 00bf64ac ["INT_ADD", "register:40f0:8", ["const:bf64ac:8", "const:4:8"]]
+ 00bf64ac ["CALL", null, ["callee:00c5f380:8"]]
- 00bf6228 bytes b2a30194
+ 00bf64ac bytes b5a30194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-70d14acfb770c3b9e65a4d524819930e"></a>

### [`00bf62ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf62ec.md) → [`00bf6570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6570.md) _ZNSt6__ndk14stofERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c59680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59680.md) · 呼出先 6件 [`00442c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c90.md) [`00bf925c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf925c.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c59160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59160.md) [`00c59650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59650.md)
- 新版 呼出元 1件 [`00c59910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59910.md) · 呼出先 6件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`00bf94e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf94e0.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c598e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c598e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.80% / 新版 87.80%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bf664c",
      "incomplete_value": true,
      "site": "00bf664c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:dad:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf63c8",
      "incomplete_value": true,
      "site": "00bf63c8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e50:8"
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
      "definition_site": "00bf6654",
      "incomplete_value": true,
      "site": "00bf6654",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "00bf63d0",
      "incomplete_value": true,
      "site": "00bf63d0",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 18,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bf6684",
      "incomplete_value": true,
      "site": "00bf6684",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:4ee:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf6400",
      "incomplete_value": true,
      "site": "00bf6400",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:606:8"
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
      "00bf663c",
      "READ",
      [
        "storage",
        "002b9e50",
        null,
        "string"
      ]
    ],
    [
      "00bf6640",
      "READ",
      [
        "storage",
        "002b9e56",
        null,
        "string"
      ]
    ],
    [
      "00bf6674",
      "READ",
      [
        "storage",
        "002a7606",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bf663c",
      "READ",
      [
        "storage",
        "002b9dad",
        null,
        "string"
      ]
    ],
    [
      "00bf6640",
      "READ",
      [
        "storage",
        "002b9db3",
        null,
        "string"
      ]
    ],
    [
      "00bf6674",
      "READ",
      [
        "storage",
        "002a74ee",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf6338`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf62ec.md#insn-00bf6338) · [`00bf6350`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf62ec.md#insn-00bf6350) · [`00bf6380`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf62ec.md#insn-00bf6380)
- 新版 [`00bf65bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6570.md#insn-00bf65bc) · [`00bf65d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6570.md#insn-00bf65d4) · [`00bf6604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6570.md#insn-00bf6604)

~~~diff
- 00bf6338 ["INT_ADD", "register:40f0:8", ["const:bf6338:8", "const:4:8"]]
- 00bf6338 ["CALL", null, ["callee:00c593f0:8"]]
+ 00bf65bc ["INT_ADD", "register:40f0:8", ["const:bf65bc:8", "const:4:8"]]
+ 00bf65bc ["CALL", null, ["callee:00c593f0:8"]]
- 00bf6338 bytes 8a8b0194
+ 00bf65bc bytes 8d8b0194
- 00bf6350 ["INT_ADD", "register:40f0:8", ["const:bf6350:8", "const:4:8"]]
- 00bf6350 ["CALL", null, ["callee:00c598e0:8"]]
+ 00bf65d4 ["INT_ADD", "register:40f0:8", ["const:bf65d4:8", "const:4:8"]]
+ 00bf65d4 ["CALL", null, ["callee:00c598e0:8"]]
- 00bf6350 bytes c08c0194
+ 00bf65d4 bytes c38c0194
- 00bf6380 ["INT_ADD", "register:40f0:8", ["const:bf6380:8", "const:4:8"]]
- 00bf6380 ["CALL", null, ["callee:00c5f380:8"]]
+ 00bf6604 ["INT_ADD", "register:40f0:8", ["const:bf6604:8", "const:4:8"]]
+ 00bf6604 ["CALL", null, ["callee:00c5f380:8"]]
- 00bf6380 bytes 5ca30194
+ 00bf6604 bytes 5fa30194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f89306a34ed9cb3cc9d8cc72edce1cf8"></a>

### [`00bf6434`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf6434.md) → [`00bf66b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf66b8.md) _ZNSt6__ndk14stodERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c592f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c592f0.md) · 呼出先 6件 [`00442c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c90.md) [`00bf925c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf925c.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c59160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59160.md) [`00c59660`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59660.md)
- 新版 呼出元 1件 [`00c59580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59580.md) · 呼出先 6件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`00bf94e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf94e0.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c598f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c598f0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.80% / 新版 87.80%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bf6794",
      "incomplete_value": true,
      "site": "00bf6794",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:dad:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf6510",
      "incomplete_value": true,
      "site": "00bf6510",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e50:8"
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
      "definition_site": "00bf679c",
      "incomplete_value": true,
      "site": "00bf679c",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "00bf6518",
      "incomplete_value": true,
      "site": "00bf6518",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 18,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bf67cc",
      "incomplete_value": true,
      "site": "00bf67cc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:4ee:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf6548",
      "incomplete_value": true,
      "site": "00bf6548",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:606:8"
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
      "00bf6784",
      "READ",
      [
        "storage",
        "002b9e50",
        null,
        "string"
      ]
    ],
    [
      "00bf6788",
      "READ",
      [
        "storage",
        "002b9e56",
        null,
        "string"
      ]
    ],
    [
      "00bf67bc",
      "READ",
      [
        "storage",
        "002a7606",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bf6784",
      "READ",
      [
        "storage",
        "002b9dad",
        null,
        "string"
      ]
    ],
    [
      "00bf6788",
      "READ",
      [
        "storage",
        "002b9db3",
        null,
        "string"
      ]
    ],
    [
      "00bf67bc",
      "READ",
      [
        "storage",
        "002a74ee",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf6480`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf6434.md#insn-00bf6480) · [`00bf6498`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf6434.md#insn-00bf6498) · [`00bf64c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf6434.md#insn-00bf64c8)
- 新版 [`00bf6704`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf66b8.md#insn-00bf6704) · [`00bf671c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf66b8.md#insn-00bf671c) · [`00bf674c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf66b8.md#insn-00bf674c)

~~~diff
- 00bf6480 ["INT_ADD", "register:40f0:8", ["const:bf6480:8", "const:4:8"]]
- 00bf6480 ["CALL", null, ["callee:00c593f0:8"]]
+ 00bf6704 ["INT_ADD", "register:40f0:8", ["const:bf6704:8", "const:4:8"]]
+ 00bf6704 ["CALL", null, ["callee:00c593f0:8"]]
- 00bf6480 bytes 388b0194
+ 00bf6704 bytes 3b8b0194
- 00bf6498 ["INT_ADD", "register:40f0:8", ["const:bf6498:8", "const:4:8"]]
- 00bf6498 ["CALL", null, ["callee:00c598f0:8"]]
+ 00bf671c ["INT_ADD", "register:40f0:8", ["const:bf671c:8", "const:4:8"]]
+ 00bf671c ["CALL", null, ["callee:00c598f0:8"]]
- 00bf6498 bytes 728c0194
+ 00bf671c bytes 758c0194
- 00bf64c8 ["INT_ADD", "register:40f0:8", ["const:bf64c8:8", "const:4:8"]]
- 00bf64c8 ["CALL", null, ["callee:00c5f380:8"]]
+ 00bf674c ["INT_ADD", "register:40f0:8", ["const:bf674c:8", "const:4:8"]]
+ 00bf674c ["CALL", null, ["callee:00c5f380:8"]]
- 00bf64c8 bytes 0aa30194
+ 00bf674c bytes 0da30194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2089090d00febc0f2022276490c3b0e1"></a>

### [`00bf657c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf657c.md) → [`00bf6800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6800.md) _ZNSt6__ndk15stoldERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 6件 [`00442c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c90.md) [`00bf925c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf925c.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c59160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59160.md) [`00c5f0f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f0f0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`00bf94e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf94e0.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c5f380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f380.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.76% / 新版 88.76%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bf68f4",
      "incomplete_value": true,
      "site": "00bf68f4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:dad:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf6670",
      "incomplete_value": true,
      "site": "00bf6670",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e50:8"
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
      "definition_site": "00bf68f8",
      "incomplete_value": true,
      "site": "00bf68f8",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "00bf6674",
      "incomplete_value": true,
      "site": "00bf6674",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 20,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bf6934",
      "incomplete_value": true,
      "site": "00bf6934",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:4ee:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf66b0",
      "incomplete_value": true,
      "site": "00bf66b0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:606:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 25,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bf68dc",
      "READ",
      [
        "storage",
        "002b9e50",
        null,
        "string"
      ]
    ],
    [
      "00bf68e0",
      "READ",
      [
        "storage",
        "002b9e56",
        null,
        "string"
      ]
    ],
    [
      "00bf691c",
      "READ",
      [
        "storage",
        "002a7606",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bf68dc",
      "READ",
      [
        "storage",
        "002b9dad",
        null,
        "string"
      ]
    ],
    [
      "00bf68e0",
      "READ",
      [
        "storage",
        "002b9db3",
        null,
        "string"
      ]
    ],
    [
      "00bf691c",
      "READ",
      [
        "storage",
        "002a74ee",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf65d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf657c.md#insn-00bf65d4) · [`00bf65ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf657c.md#insn-00bf65ec) · [`00bf661c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf657c.md#insn-00bf661c)
- 新版 [`00bf6858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6800.md#insn-00bf6858) · [`00bf6870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6800.md#insn-00bf6870) · [`00bf68a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6800.md#insn-00bf68a0)

~~~diff
- 00bf65d4 ["INT_ADD", "register:40f0:8", ["const:bf65d4:8", "const:4:8"]]
- 00bf65d4 ["CALL", null, ["callee:00c593f0:8"]]
+ 00bf6858 ["INT_ADD", "register:40f0:8", ["const:bf6858:8", "const:4:8"]]
+ 00bf6858 ["CALL", null, ["callee:00c593f0:8"]]
- 00bf65d4 bytes e38a0194
+ 00bf6858 bytes e68a0194
- 00bf65ec ["INT_ADD", "register:40f0:8", ["const:bf65ec:8", "const:4:8"]]
- 00bf65ec ["CALL", null, ["callee:00c5f3b0:8"]]
+ 00bf6870 ["INT_ADD", "register:40f0:8", ["const:bf6870:8", "const:4:8"]]
+ 00bf6870 ["CALL", null, ["callee:00c5f3b0:8"]]
- 00bf65ec bytes cda20194
+ 00bf6870 bytes d0a20194
- 00bf661c ["INT_ADD", "register:40f0:8", ["const:bf661c:8", "const:4:8"]]
- 00bf661c ["CALL", null, ["callee:00c5f380:8"]]
+ 00bf68a0 ["INT_ADD", "register:40f0:8", ["const:bf68a0:8", "const:4:8"]]
+ 00bf68a0 ["CALL", null, ["callee:00c5f380:8"]]
- 00bf661c bytes b5a20194
+ 00bf68a0 bytes b8a20194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9eb15d55dfd3e42ff131d8d0ce989181"></a>

### [`00bf66e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf66e0.md) → [`00bf6964`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6964.md) _ZNSt6__ndk14stoiERKNS_12basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEEEPmi

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 6件 [`00442c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c90.md) [`004821e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00482/004821e0.md) [`00bf920c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf920c.md) [`00c59160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59160.md) [`00c5f0f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f0f0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`004821f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00482/004821f0.md) [`00bf9490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9490.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c5f380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f380.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.41% / 新版 92.41%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bf6a8c",
      "incomplete_value": true,
      "site": "00bf6a8c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:dad:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf6808",
      "incomplete_value": true,
      "site": "00bf6808",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e50:8"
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
      "definition_site": "00bf6a94",
      "incomplete_value": true,
      "site": "00bf6a94",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "00bf6810",
      "incomplete_value": true,
      "site": "00bf6810",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 18,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bf6a38",
      "incomplete_value": false,
      "site": "00bf6a48",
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
            "const:dad:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf67b4",
      "incomplete_value": false,
      "site": "00bf67c4",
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
            "const:e50:8"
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
      "00bf6a38",
      "PARAM",
      [
        "storage",
        "002b9e50",
        null,
        "string"
      ]
    ],
    [
      "00bf6a7c",
      "READ",
      [
        "storage",
        "002b9e50",
        null,
        "string"
      ]
    ],
    [
      "00bf6a80",
      "READ",
      [
        "storage",
        "002b9e56",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bf6a38",
      "PARAM",
      [
        "storage",
        "002b9dad",
        null,
        "string"
      ]
    ],
    [
      "00bf6a7c",
      "READ",
      [
        "storage",
        "002b9dad",
        null,
        "string"
      ]
    ],
    [
      "00bf6a80",
      "READ",
      [
        "storage",
        "002b9db3",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf67c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf66e0.md#insn-00bf67c4) · [`00bf6734`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf66e0.md#insn-00bf6734) · [`00bf6750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf66e0.md#insn-00bf6750)
- 新版 [`00bf6a48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6964.md#insn-00bf6a48) · [`00bf69b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6964.md#insn-00bf69b8) · [`00bf69d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6964.md#insn-00bf69d4)

~~~diff
- 00bf67c4 ["INT_ADD", "register:40f0:8", ["const:bf67c4:8", "const:4:8"]]
- 00bf67c4 ["CALL", null, ["callee:004821f0:8"]]
+ 00bf6a48 ["INT_ADD", "register:40f0:8", ["const:bf6a48:8", "const:4:8"]]
+ 00bf6a48 ["CALL", null, ["callee:004821f0:8"]]
- 00bf67c4 bytes 872ee297
+ 00bf6a48 bytes ea2de297
- 00bf6734 ["INT_ADD", "register:40f0:8", ["const:bf6734:8", "const:4:8"]]
- 00bf6734 ["CALL", null, ["callee:00c593f0:8"]]
+ 00bf69b8 ["INT_ADD", "register:40f0:8", ["const:bf69b8:8", "const:4:8"]]
+ 00bf69b8 ["CALL", null, ["callee:00c593f0:8"]]
- 00bf6734 bytes 8b8a0194
+ 00bf69b8 bytes 8e8a0194
- 00bf6750 ["INT_ADD", "register:40f0:8", ["const:bf6750:8", "const:4:8"]]
- 00bf6750 ["CALL", null, ["callee:00c5f3c0:8"]]
+ 00bf69d4 ["INT_ADD", "register:40f0:8", ["const:bf69d4:8", "const:4:8"]]
+ 00bf69d4 ["CALL", null, ["callee:00c5f3c0:8"]]
- 00bf6750 bytes 78a20194
+ 00bf69d4 bytes 7ba20194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1f32e4dc26c827ac1898e991922f24c1"></a>

### [`00bf6844`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf6844.md) → [`00bf6ac8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6ac8.md) _ZNSt6__ndk14stolERKNS_12basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEEEPmi

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 7件 [`00442c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c90.md) [`004821e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00482/004821e0.md) [`00bf920c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf920c.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c59160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59160.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`004821f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00482/004821f0.md) [`00bf9490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9490.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.59% / 新版 98.59%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bf6b94",
      "incomplete_value": false,
      "site": "00bf6ba4",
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
            "const:dad:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf6910",
      "incomplete_value": false,
      "site": "00bf6920",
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
            "const:e50:8"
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
      "00bf6b94",
      "PARAM",
      [
        "storage",
        "002b9e50",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bf6b94",
      "PARAM",
      [
        "storage",
        "002b9dad",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf6920`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf6844.md#insn-00bf6920) · [`00bf6898`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf6844.md#insn-00bf6898) · [`00bf68b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf6844.md#insn-00bf68b4)
- 新版 [`00bf6ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6ac8.md#insn-00bf6ba4) · [`00bf6b1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6ac8.md#insn-00bf6b1c) · [`00bf6b38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6ac8.md#insn-00bf6b38)

~~~diff
- 00bf6920 ["INT_ADD", "register:40f0:8", ["const:bf6920:8", "const:4:8"]]
- 00bf6920 ["CALL", null, ["callee:004821f0:8"]]
+ 00bf6ba4 ["INT_ADD", "register:40f0:8", ["const:bf6ba4:8", "const:4:8"]]
+ 00bf6ba4 ["CALL", null, ["callee:004821f0:8"]]
- 00bf6920 bytes 302ee297
+ 00bf6ba4 bytes 932de297
- 00bf6898 ["INT_ADD", "register:40f0:8", ["const:bf6898:8", "const:4:8"]]
- 00bf6898 ["CALL", null, ["callee:00c593f0:8"]]
+ 00bf6b1c ["INT_ADD", "register:40f0:8", ["const:bf6b1c:8", "const:4:8"]]
+ 00bf6b1c ["CALL", null, ["callee:00c593f0:8"]]
- 00bf6898 bytes 328a0194
+ 00bf6b1c bytes 358a0194
- 00bf68b4 ["INT_ADD", "register:40f0:8", ["const:bf68b4:8", "const:4:8"]]
- 00bf68b4 ["CALL", null, ["callee:00c5f3c0:8"]]
+ 00bf6b38 ["INT_ADD", "register:40f0:8", ["const:bf6b38:8", "const:4:8"]]
+ 00bf6b38 ["CALL", null, ["callee:00c5f3c0:8"]]
- 00bf68b4 bytes 1fa20194
+ 00bf6b38 bytes 22a20194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2097d531aaf2c80a195639c051a974dc"></a>

### [`00bf6964`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf6964.md) → [`00bf6be8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6be8.md) _ZNSt6__ndk15stoulERKNS_12basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEEEPmi

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 6件 [`00442c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c90.md) [`00bf925c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf925c.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c59160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59160.md) [`00c5f0f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f0f0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`00bf94e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf94e0.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c5f380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f380.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 89.36% / 新版 89.36%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bf6cec",
      "incomplete_value": true,
      "site": "00bf6cec",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:dad:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf6a68",
      "incomplete_value": true,
      "site": "00bf6a68",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e50:8"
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
      "definition_site": "00bf6cf0",
      "incomplete_value": true,
      "site": "00bf6cf0",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "00bf6a6c",
      "incomplete_value": true,
      "site": "00bf6a6c",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 19,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bf6d2c",
      "incomplete_value": true,
      "site": "00bf6d2c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:4ee:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf6aa8",
      "incomplete_value": true,
      "site": "00bf6aa8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:606:8"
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
      "00bf6cd4",
      "READ",
      [
        "storage",
        "002b9e50",
        null,
        "string"
      ]
    ],
    [
      "00bf6cdc",
      "READ",
      [
        "storage",
        "002b9e56",
        null,
        "string"
      ]
    ],
    [
      "00bf6d14",
      "READ",
      [
        "storage",
        "002a7606",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bf6cd4",
      "READ",
      [
        "storage",
        "002b9dad",
        null,
        "string"
      ]
    ],
    [
      "00bf6cdc",
      "READ",
      [
        "storage",
        "002b9db3",
        null,
        "string"
      ]
    ],
    [
      "00bf6d14",
      "READ",
      [
        "storage",
        "002a74ee",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf69bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf6964.md#insn-00bf69bc) · [`00bf69d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf6964.md#insn-00bf69d8) · [`00bf6a14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf6964.md#insn-00bf6a14)
- 新版 [`00bf6c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6be8.md#insn-00bf6c40) · [`00bf6c5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6be8.md#insn-00bf6c5c) · [`00bf6c98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6be8.md#insn-00bf6c98)

~~~diff
- 00bf69bc ["INT_ADD", "register:40f0:8", ["const:bf69bc:8", "const:4:8"]]
- 00bf69bc ["CALL", null, ["callee:00c593f0:8"]]
+ 00bf6c40 ["INT_ADD", "register:40f0:8", ["const:bf6c40:8", "const:4:8"]]
+ 00bf6c40 ["CALL", null, ["callee:00c593f0:8"]]
- 00bf69bc bytes e9890194
+ 00bf6c40 bytes ec890194
- 00bf69d8 ["INT_ADD", "register:40f0:8", ["const:bf69d8:8", "const:4:8"]]
- 00bf69d8 ["CALL", null, ["callee:00c5f3d0:8"]]
+ 00bf6c5c ["INT_ADD", "register:40f0:8", ["const:bf6c5c:8", "const:4:8"]]
+ 00bf6c5c ["CALL", null, ["callee:00c5f3d0:8"]]
- 00bf69d8 bytes daa10194
+ 00bf6c5c bytes dda10194
- 00bf6a14 ["INT_ADD", "register:40f0:8", ["const:bf6a14:8", "const:4:8"]]
- 00bf6a14 ["CALL", null, ["callee:00c5f380:8"]]
+ 00bf6c98 ["INT_ADD", "register:40f0:8", ["const:bf6c98:8", "const:4:8"]]
+ 00bf6c98 ["CALL", null, ["callee:00c5f380:8"]]
- 00bf6a14 bytes b7a10194
+ 00bf6c98 bytes baa10194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7f067dd61fc9b7ef3bac4a826d0cdc93"></a>

### [`00bf6ae0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf6ae0.md) → [`00bf6d64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6d64.md) _ZNSt6__ndk15stollERKNS_12basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEEEPmi

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 6件 [`00442c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c90.md) [`00bf925c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf925c.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c59160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59160.md) [`00c5f0f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f0f0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`00bf94e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf94e0.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c5f380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f380.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 89.36% / 新版 89.36%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bf6e68",
      "incomplete_value": true,
      "site": "00bf6e68",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:dad:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf6be4",
      "incomplete_value": true,
      "site": "00bf6be4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e50:8"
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
      "definition_site": "00bf6e6c",
      "incomplete_value": true,
      "site": "00bf6e6c",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "00bf6be8",
      "incomplete_value": true,
      "site": "00bf6be8",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 19,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bf6ea8",
      "incomplete_value": true,
      "site": "00bf6ea8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:4ee:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf6c24",
      "incomplete_value": true,
      "site": "00bf6c24",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:606:8"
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
      "00bf6e50",
      "READ",
      [
        "storage",
        "002b9e50",
        null,
        "string"
      ]
    ],
    [
      "00bf6e58",
      "READ",
      [
        "storage",
        "002b9e56",
        null,
        "string"
      ]
    ],
    [
      "00bf6e90",
      "READ",
      [
        "storage",
        "002a7606",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bf6e50",
      "READ",
      [
        "storage",
        "002b9dad",
        null,
        "string"
      ]
    ],
    [
      "00bf6e58",
      "READ",
      [
        "storage",
        "002b9db3",
        null,
        "string"
      ]
    ],
    [
      "00bf6e90",
      "READ",
      [
        "storage",
        "002a74ee",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf6b38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf6ae0.md#insn-00bf6b38) · [`00bf6b54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf6ae0.md#insn-00bf6b54) · [`00bf6b90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf6ae0.md#insn-00bf6b90)
- 新版 [`00bf6dbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6d64.md#insn-00bf6dbc) · [`00bf6dd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6d64.md#insn-00bf6dd8) · [`00bf6e14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6d64.md#insn-00bf6e14)

~~~diff
- 00bf6b38 ["INT_ADD", "register:40f0:8", ["const:bf6b38:8", "const:4:8"]]
- 00bf6b38 ["CALL", null, ["callee:00c593f0:8"]]
+ 00bf6dbc ["INT_ADD", "register:40f0:8", ["const:bf6dbc:8", "const:4:8"]]
+ 00bf6dbc ["CALL", null, ["callee:00c593f0:8"]]
- 00bf6b38 bytes 8a890194
+ 00bf6dbc bytes 8d890194
- 00bf6b54 ["INT_ADD", "register:40f0:8", ["const:bf6b54:8", "const:4:8"]]
- 00bf6b54 ["CALL", null, ["callee:00c5f3e0:8"]]
+ 00bf6dd8 ["INT_ADD", "register:40f0:8", ["const:bf6dd8:8", "const:4:8"]]
+ 00bf6dd8 ["CALL", null, ["callee:00c5f3e0:8"]]
- 00bf6b54 bytes 7fa10194
+ 00bf6dd8 bytes 82a10194
- 00bf6b90 ["INT_ADD", "register:40f0:8", ["const:bf6b90:8", "const:4:8"]]
- 00bf6b90 ["CALL", null, ["callee:00c5f380:8"]]
+ 00bf6e14 ["INT_ADD", "register:40f0:8", ["const:bf6e14:8", "const:4:8"]]
+ 00bf6e14 ["CALL", null, ["callee:00c5f380:8"]]
- 00bf6b90 bytes 58a10194
+ 00bf6e14 bytes 5ba10194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2e6b1ed02ea8a788aa3d72adc88fa64a"></a>

### [`00bf6c5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf6c5c.md) → [`00bf6ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6ee0.md) _ZNSt6__ndk16stoullERKNS_12basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEEEPmi

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 6件 [`00442c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c90.md) [`00bf925c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf925c.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c59160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59160.md) [`00c5f0f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f0f0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`00bf94e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf94e0.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c5f380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f380.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 89.47% / 新版 89.47%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bf6fe8",
      "incomplete_value": true,
      "site": "00bf6fe8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:dad:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf6d64",
      "incomplete_value": true,
      "site": "00bf6d64",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e50:8"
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
      "definition_site": "00bf6fec",
      "incomplete_value": true,
      "site": "00bf6fec",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "00bf6d68",
      "incomplete_value": true,
      "site": "00bf6d68",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 20,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bf7028",
      "incomplete_value": true,
      "site": "00bf7028",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:4ee:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf6da4",
      "incomplete_value": true,
      "site": "00bf6da4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:606:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 25,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bf6fd0",
      "READ",
      [
        "storage",
        "002b9e50",
        null,
        "string"
      ]
    ],
    [
      "00bf6fd8",
      "READ",
      [
        "storage",
        "002b9e56",
        null,
        "string"
      ]
    ],
    [
      "00bf7010",
      "READ",
      [
        "storage",
        "002a7606",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bf6fd0",
      "READ",
      [
        "storage",
        "002b9dad",
        null,
        "string"
      ]
    ],
    [
      "00bf6fd8",
      "READ",
      [
        "storage",
        "002b9db3",
        null,
        "string"
      ]
    ],
    [
      "00bf7010",
      "READ",
      [
        "storage",
        "002a74ee",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf6cb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf6c5c.md#insn-00bf6cb8) · [`00bf6cd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf6c5c.md#insn-00bf6cd4) · [`00bf6d10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf6c5c.md#insn-00bf6d10)
- 新版 [`00bf6f3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6ee0.md#insn-00bf6f3c) · [`00bf6f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6ee0.md#insn-00bf6f58) · [`00bf6f94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6ee0.md#insn-00bf6f94)

~~~diff
- 00bf6cb8 ["INT_ADD", "register:40f0:8", ["const:bf6cb8:8", "const:4:8"]]
- 00bf6cb8 ["CALL", null, ["callee:00c593f0:8"]]
+ 00bf6f3c ["INT_ADD", "register:40f0:8", ["const:bf6f3c:8", "const:4:8"]]
+ 00bf6f3c ["CALL", null, ["callee:00c593f0:8"]]
- 00bf6cb8 bytes 2a890194
+ 00bf6f3c bytes 2d890194
- 00bf6cd4 ["INT_ADD", "register:40f0:8", ["const:bf6cd4:8", "const:4:8"]]
- 00bf6cd4 ["CALL", null, ["callee:00c5f3f0:8"]]
+ 00bf6f58 ["INT_ADD", "register:40f0:8", ["const:bf6f58:8", "const:4:8"]]
+ 00bf6f58 ["CALL", null, ["callee:00c5f3f0:8"]]
- 00bf6cd4 bytes 23a10194
+ 00bf6f58 bytes 26a10194
- 00bf6d10 ["INT_ADD", "register:40f0:8", ["const:bf6d10:8", "const:4:8"]]
- 00bf6d10 ["CALL", null, ["callee:00c5f380:8"]]
+ 00bf6f94 ["INT_ADD", "register:40f0:8", ["const:bf6f94:8", "const:4:8"]]
+ 00bf6f94 ["CALL", null, ["callee:00c5f380:8"]]
- 00bf6d10 bytes f8a00194
+ 00bf6f94 bytes fba00194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dc6cbcb97e9d17771ebb1b5da2c89e33"></a>

### [`00bf6ddc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf6ddc.md) → [`00bf7060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf7060.md) _ZNSt6__ndk14stofERKNS_12basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEEEPm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 6件 [`00442c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c90.md) [`00bf925c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf925c.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c59160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59160.md) [`00c5f0f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f0f0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`00bf94e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf94e0.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c5f380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f380.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bf7144",
      "incomplete_value": true,
      "site": "00bf7144",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:dad:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf6ec0",
      "incomplete_value": true,
      "site": "00bf6ec0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e50:8"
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
      "definition_site": "00bf714c",
      "incomplete_value": true,
      "site": "00bf714c",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "00bf6ec8",
      "incomplete_value": true,
      "site": "00bf6ec8",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 18,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bf717c",
      "incomplete_value": true,
      "site": "00bf717c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:4ee:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf6ef8",
      "incomplete_value": true,
      "site": "00bf6ef8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:606:8"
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
      "00bf7134",
      "READ",
      [
        "storage",
        "002b9e50",
        null,
        "string"
      ]
    ],
    [
      "00bf7138",
      "READ",
      [
        "storage",
        "002b9e56",
        null,
        "string"
      ]
    ],
    [
      "00bf716c",
      "READ",
      [
        "storage",
        "002a7606",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bf7134",
      "READ",
      [
        "storage",
        "002b9dad",
        null,
        "string"
      ]
    ],
    [
      "00bf7138",
      "READ",
      [
        "storage",
        "002b9db3",
        null,
        "string"
      ]
    ],
    [
      "00bf716c",
      "READ",
      [
        "storage",
        "002a74ee",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf6e2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf6ddc.md#insn-00bf6e2c) · [`00bf6e44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf6ddc.md#insn-00bf6e44) · [`00bf6e78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf6ddc.md#insn-00bf6e78)
- 新版 [`00bf70b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf7060.md#insn-00bf70b0) · [`00bf70c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf7060.md#insn-00bf70c8) · [`00bf70fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf7060.md#insn-00bf70fc)

~~~diff
- 00bf6e2c ["INT_ADD", "register:40f0:8", ["const:bf6e2c:8", "const:4:8"]]
- 00bf6e2c ["CALL", null, ["callee:00c593f0:8"]]
+ 00bf70b0 ["INT_ADD", "register:40f0:8", ["const:bf70b0:8", "const:4:8"]]
+ 00bf70b0 ["CALL", null, ["callee:00c593f0:8"]]
- 00bf6e2c bytes cd880194
+ 00bf70b0 bytes d0880194
- 00bf6e44 ["INT_ADD", "register:40f0:8", ["const:bf6e44:8", "const:4:8"]]
- 00bf6e44 ["CALL", null, ["callee:00c5f400:8"]]
+ 00bf70c8 ["INT_ADD", "register:40f0:8", ["const:bf70c8:8", "const:4:8"]]
+ 00bf70c8 ["CALL", null, ["callee:00c5f400:8"]]
- 00bf6e44 bytes cba00194
+ 00bf70c8 bytes cea00194
- 00bf6e78 ["INT_ADD", "register:40f0:8", ["const:bf6e78:8", "const:4:8"]]
- 00bf6e78 ["CALL", null, ["callee:00c5f380:8"]]
+ 00bf70fc ["INT_ADD", "register:40f0:8", ["const:bf70fc:8", "const:4:8"]]
+ 00bf70fc ["CALL", null, ["callee:00c5f380:8"]]
- 00bf6e78 bytes 9ea00194
+ 00bf70fc bytes a1a00194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4345b1c407a171c06b113fbec147dddf"></a>

### [`00bf6f34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf6f34.md) → [`00bf71b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf71b8.md) _ZNSt6__ndk14stodERKNS_12basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEEEPm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 6件 [`00442c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c90.md) [`00bf925c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf925c.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c59160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59160.md) [`00c5f0f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f0f0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`00bf94e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf94e0.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c5f380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f380.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bf729c",
      "incomplete_value": true,
      "site": "00bf729c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:dad:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf7018",
      "incomplete_value": true,
      "site": "00bf7018",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e50:8"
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
      "definition_site": "00bf72a4",
      "incomplete_value": true,
      "site": "00bf72a4",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "00bf7020",
      "incomplete_value": true,
      "site": "00bf7020",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 18,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bf72d4",
      "incomplete_value": true,
      "site": "00bf72d4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:4ee:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf7050",
      "incomplete_value": true,
      "site": "00bf7050",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:606:8"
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
      "00bf728c",
      "READ",
      [
        "storage",
        "002b9e50",
        null,
        "string"
      ]
    ],
    [
      "00bf7290",
      "READ",
      [
        "storage",
        "002b9e56",
        null,
        "string"
      ]
    ],
    [
      "00bf72c4",
      "READ",
      [
        "storage",
        "002a7606",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bf728c",
      "READ",
      [
        "storage",
        "002b9dad",
        null,
        "string"
      ]
    ],
    [
      "00bf7290",
      "READ",
      [
        "storage",
        "002b9db3",
        null,
        "string"
      ]
    ],
    [
      "00bf72c4",
      "READ",
      [
        "storage",
        "002a74ee",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf6f84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf6f34.md#insn-00bf6f84) · [`00bf6f9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf6f34.md#insn-00bf6f9c) · [`00bf6fd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf6f34.md#insn-00bf6fd0)
- 新版 [`00bf7208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf71b8.md#insn-00bf7208) · [`00bf7220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf71b8.md#insn-00bf7220) · [`00bf7254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf71b8.md#insn-00bf7254)

~~~diff
- 00bf6f84 ["INT_ADD", "register:40f0:8", ["const:bf6f84:8", "const:4:8"]]
- 00bf6f84 ["CALL", null, ["callee:00c593f0:8"]]
+ 00bf7208 ["INT_ADD", "register:40f0:8", ["const:bf7208:8", "const:4:8"]]
+ 00bf7208 ["CALL", null, ["callee:00c593f0:8"]]
- 00bf6f84 bytes 77880194
+ 00bf7208 bytes 7a880194
- 00bf6f9c ["INT_ADD", "register:40f0:8", ["const:bf6f9c:8", "const:4:8"]]
- 00bf6f9c ["CALL", null, ["callee:00c5f410:8"]]
+ 00bf7220 ["INT_ADD", "register:40f0:8", ["const:bf7220:8", "const:4:8"]]
+ 00bf7220 ["CALL", null, ["callee:00c5f410:8"]]
- 00bf6f9c bytes 79a00194
+ 00bf7220 bytes 7ca00194
- 00bf6fd0 ["INT_ADD", "register:40f0:8", ["const:bf6fd0:8", "const:4:8"]]
- 00bf6fd0 ["CALL", null, ["callee:00c5f380:8"]]
+ 00bf7254 ["INT_ADD", "register:40f0:8", ["const:bf7254:8", "const:4:8"]]
+ 00bf7254 ["CALL", null, ["callee:00c5f380:8"]]
- 00bf6fd0 bytes 48a00194
+ 00bf7254 bytes 4ba00194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-801d21b9fefd74bf2f9d2436ab5ed1a2"></a>

### [`00bf708c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf7/00bf708c.md) → [`00bf7310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf7310.md) _ZNSt6__ndk15stoldERKNS_12basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEEEPm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 6件 [`00442c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c90.md) [`00bf925c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf925c.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c59160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59160.md) [`00c5f0f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f0f0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`00bf94e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf94e0.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c5f380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f380.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.89% / 新版 88.89%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bf7404",
      "incomplete_value": true,
      "site": "00bf7404",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:dad:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf7180",
      "incomplete_value": true,
      "site": "00bf7180",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e50:8"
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
      "definition_site": "00bf7408",
      "incomplete_value": true,
      "site": "00bf7408",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "00bf7184",
      "incomplete_value": true,
      "site": "00bf7184",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 19,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bf7444",
      "incomplete_value": true,
      "site": "00bf7444",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:4ee:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf71c0",
      "incomplete_value": true,
      "site": "00bf71c0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:606:8"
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
      "00bf73ec",
      "READ",
      [
        "storage",
        "002b9e50",
        null,
        "string"
      ]
    ],
    [
      "00bf73f4",
      "READ",
      [
        "storage",
        "002b9e56",
        null,
        "string"
      ]
    ],
    [
      "00bf742c",
      "READ",
      [
        "storage",
        "002a7606",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bf73ec",
      "READ",
      [
        "storage",
        "002b9dad",
        null,
        "string"
      ]
    ],
    [
      "00bf73f4",
      "READ",
      [
        "storage",
        "002b9db3",
        null,
        "string"
      ]
    ],
    [
      "00bf742c",
      "READ",
      [
        "storage",
        "002a74ee",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf70dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf7/00bf708c.md#insn-00bf70dc) · [`00bf70f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf7/00bf708c.md#insn-00bf70f4) · [`00bf7130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf7/00bf708c.md#insn-00bf7130)
- 新版 [`00bf7360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf7310.md#insn-00bf7360) · [`00bf7378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf7310.md#insn-00bf7378) · [`00bf73b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf7310.md#insn-00bf73b4)

~~~diff
- 00bf70dc ["INT_ADD", "register:40f0:8", ["const:bf70dc:8", "const:4:8"]]
- 00bf70dc ["CALL", null, ["callee:00c593f0:8"]]
+ 00bf7360 ["INT_ADD", "register:40f0:8", ["const:bf7360:8", "const:4:8"]]
+ 00bf7360 ["CALL", null, ["callee:00c593f0:8"]]
- 00bf70dc bytes 21880194
+ 00bf7360 bytes 24880194
- 00bf70f4 ["INT_ADD", "register:40f0:8", ["const:bf70f4:8", "const:4:8"]]
- 00bf70f4 ["CALL", null, ["callee:00c5f420:8"]]
+ 00bf7378 ["INT_ADD", "register:40f0:8", ["const:bf7378:8", "const:4:8"]]
+ 00bf7378 ["CALL", null, ["callee:00c5f420:8"]]
- 00bf70f4 bytes 27a00194
+ 00bf7378 bytes 2aa00194
- 00bf7130 ["INT_ADD", "register:40f0:8", ["const:bf7130:8", "const:4:8"]]
- 00bf7130 ["CALL", null, ["callee:00c5f380:8"]]
+ 00bf73b4 ["INT_ADD", "register:40f0:8", ["const:bf73b4:8", "const:4:8"]]
+ 00bf73b4 ["CALL", null, ["callee:00c5f380:8"]]
- 00bf7130 bytes f09f0194
+ 00bf73b4 bytes f39f0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6a231f2026291c1a1ecd07f3184a5f01"></a>

### [`00bf920c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf920c.md) → [`00bf9490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9490.md) FUN_00bf9490

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 4件 [`00bf5c30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf5c30.md) [`00bf5d8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf5d8c.md) [`00bf66e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf66e0.md) [`00bf6844`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf6844.md) · 呼出先 4件 [`004821e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00482/004821e0.md) [`00bf925c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf925c.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c5f0f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f0f0.md)
- 新版 呼出元 4件 [`00bf5eb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5eb4.md) [`00bf6010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6010.md) [`00bf6964`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6964.md) [`00bf6ac8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6ac8.md) · 呼出先 4件 [`004821f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00482/004821f0.md) [`00bf94e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf94e0.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c5f380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f380.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.00% / 新版 95.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bf94a8",
      "incomplete_value": false,
      "site": "00bf94b4",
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
            "const:4ee:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf9224",
      "incomplete_value": false,
      "site": "00bf9230",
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
            "const:606:8"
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
      "00bf94a8",
      "PARAM",
      [
        "storage",
        "002a7606",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bf94a8",
      "PARAM",
      [
        "storage",
        "002a74ee",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf9230`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf920c.md#insn-00bf9230) · [`00bf9224`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf920c.md#insn-00bf9224) · [`00bf9244`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf920c.md#insn-00bf9244)
- 新版 [`00bf94b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9490.md#insn-00bf94b4) · [`00bf94a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9490.md#insn-00bf94a8) · [`00bf94c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9490.md#insn-00bf94c8)

~~~diff
- 00bf9230 ["INT_ADD", "register:40f0:8", ["const:bf9230:8", "const:4:8"]]
- 00bf9230 ["CALL", null, ["callee:004821f0:8"]]
+ 00bf94b4 ["INT_ADD", "register:40f0:8", ["const:bf94b4:8", "const:4:8"]]
+ 00bf94b4 ["CALL", null, ["callee:004821f0:8"]]
- 00bf9230 bytes ec23e297
+ 00bf94b4 bytes 4f23e297
- 00bf9224 ["COPY", "tmp:0:8", ["const:606:8"]]
- 00bf9224 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 00bf9224 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 00bf9224 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 00bf94a8 ["COPY", "tmp:0:8", ["const:4ee:8"]]
+ 00bf94a8 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 00bf94a8 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 00bf94a8 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 00bf9224 bytes 21181891
+ 00bf94a8 bytes 21b81391
- 00bf9244 ["INT_ADD", "register:40f0:8", ["const:bf9244:8", "const:4:8"]]
- 00bf9244 ["CALL", null, ["callee:00bf94e0:8"]]
+ 00bf94c8 ["INT_ADD", "register:40f0:8", ["const:bf94c8:8", "const:4:8"]]
+ 00bf94c8 ["CALL", null, ["callee:00bf94e0:8"]]
- 00bf9244 bytes 06000094
+ 00bf94c8 bytes 06000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-80e3e41ecaaddd113b9c96e939c84092"></a>

### [`00bf925c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf925c.md) → [`00bf94e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf94e0.md) FUN_00bf94e0

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 13件 [`00bf5ea4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf5ea4.md) [`00bf6010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf6010.md) [`00bf617c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf617c.md) [`00bf62ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf62ec.md) [`00bf6434`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf6/00bf6434.md) · 呼出先 4件 [`00bf92b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf92b0.md) [`00c38d5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38d5c.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 13件 [`00bf6128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6128.md) [`00bf6294`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6294.md) [`00bf6400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6400.md) [`00bf6570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf6570.md) [`00bf66b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf6/00bf66b8.md) · 呼出先 4件 [`00bf9534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9534.md) [`00c38fe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38fe0.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bf9514",
      "incomplete_value": true,
      "site": "00bf951c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:de8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf9290",
      "incomplete_value": true,
      "site": "00bf9298",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b58:8"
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
      "definition_site": "00bf9518",
      "incomplete_value": true,
      "site": "00bf951c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:df0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf9294",
      "incomplete_value": true,
      "site": "00bf9298",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b60:8"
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
      "00bf9514",
      "READ",
      [
        "storage",
        "00c9cb58",
        null,
        "pointer"
      ]
    ],
    [
      "00bf9514",
      "PARAM",
      [
        "storage",
        "00c97838",
        "_ZTISt16invalid_argument",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00bf9518",
      "READ",
      [
        "storage",
        "00c9cb60",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00bf9514",
      "READ",
      [
        "storage",
        "00c9cde8",
        null,
        "pointer"
      ]
    ],
    [
      "00bf9514",
      "PARAM",
      [
        "storage",
        "00c97ac8",
        "_ZTISt16invalid_argument",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00bf9518",
      "READ",
      [
        "storage",
        "00c9cdf0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf9298`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf925c.md#insn-00bf9298) · [`00bf9274`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf925c.md#insn-00bf9274) · [`00bf9280`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf925c.md#insn-00bf9280)
- 新版 [`00bf951c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf94e0.md#insn-00bf951c) · [`00bf94f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf94e0.md#insn-00bf94f8) · [`00bf9504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf94e0.md#insn-00bf9504)

~~~diff
- 00bf9298 ["INT_ADD", "register:40f0:8", ["const:bf9298:8", "const:4:8"]]
- 00bf9298 ["CALL", null, ["callee:00c59240:8"]]
+ 00bf951c ["INT_ADD", "register:40f0:8", ["const:bf951c:8", "const:4:8"]]
+ 00bf951c ["CALL", null, ["callee:00c59240:8"]]
- 00bf9298 bytes 467f0194
+ 00bf951c bytes 497f0194
- 00bf9274 ["INT_ADD", "register:40f0:8", ["const:bf9274:8", "const:4:8"]]
- 00bf9274 ["CALL", null, ["callee:00c59220:8"]]
+ 00bf94f8 ["INT_ADD", "register:40f0:8", ["const:bf94f8:8", "const:4:8"]]
+ 00bf94f8 ["CALL", null, ["callee:00c59220:8"]]
- 00bf9274 bytes 477f0194
+ 00bf94f8 bytes 4a7f0194
- 00bf9280 ["INT_ADD", "register:40f0:8", ["const:bf9280:8", "const:4:8"]]
- 00bf9280 ["CALL", null, ["callee:00bf9534:8"]]
+ 00bf9504 ["INT_ADD", "register:40f0:8", ["const:bf9504:8", "const:4:8"]]
+ 00bf9504 ["CALL", null, ["callee:00bf9534:8"]]
- 00bf9280 bytes 0c000094
+ 00bf9504 bytes 0c000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0411676c8e1e6e989e57182582bdd901"></a>

### [`00bf96a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf96a0.md) → [`00bf9924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9924.md) FUN_00bf9924

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 3件 [`00bf97d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf97d4.md) [`00bf989c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf989c.md) [`00bfbf08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfbf08.md) · 呼出先 8件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md) [`00c59160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59160.md)
- 新版 呼出元 3件 [`00bf9a58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9a58.md) [`00bf9b20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9b20.md) [`00bfc18c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc18c.md) · 呼出先 8件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.26% / 新版 97.26%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bf9994",
      "incomplete_value": false,
      "site": "00bf99a8",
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
            "const:ed6:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf9710",
      "incomplete_value": false,
      "site": "00bf9724",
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
            "const:f6a:8"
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
      "00bf9988",
      "READ",
      [
        "storage",
        "002a64e6",
        null,
        "undefined1"
      ]
    ],
    [
      "00bf9994",
      "PARAM",
      [
        "storage",
        "002b7f6a",
        null,
        "string"
      ]
    ],
    [
      "00bf99ac",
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
      "00bf9988",
      "READ",
      [
        "storage",
        "002a63ce",
        null,
        "undefined1"
      ]
    ],
    [
      "00bf9994",
      "PARAM",
      [
        "storage",
        "002b7ed6",
        null,
        "string"
      ]
    ],
    [
      "00bf99ac",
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

- 旧版 [`00bf9724`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf96a0.md#insn-00bf9724) · [`00bf96c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf96a0.md#insn-00bf96c4) · [`00bf96e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf96a0.md#insn-00bf96e0)
- 新版 [`00bf99a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9924.md#insn-00bf99a8) · [`00bf9948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9924.md#insn-00bf9948) · [`00bf9964`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9924.md#insn-00bf9964)

~~~diff
- 00bf9724 ["INT_ADD", "register:40f0:8", ["const:bf9724:8", "const:4:8"]]
- 00bf9724 ["CALL", null, ["callee:00c5f430:8"]]
+ 00bf99a8 ["INT_ADD", "register:40f0:8", ["const:bf99a8:8", "const:4:8"]]
+ 00bf99a8 ["CALL", null, ["callee:00c5f430:8"]]
- 00bf9724 bytes 9f960194
+ 00bf99a8 bytes a2960194
- 00bf96c4 ["INT_ADD", "register:40f0:8", ["const:bf96c4:8", "const:4:8"]]
- 00bf96c4 ["CALL", null, ["callee:00c593f0:8"]]
+ 00bf9948 ["INT_ADD", "register:40f0:8", ["const:bf9948:8", "const:4:8"]]
+ 00bf9948 ["CALL", null, ["callee:00c593f0:8"]]
- 00bf96c4 bytes a77e0194
+ 00bf9948 bytes aa7e0194
- 00bf96e0 ["INT_ADD", "register:40f0:8", ["const:bf96e0:8", "const:4:8"]]
- 00bf96e0 ["CALL", null, ["callee:00c5f4c0:8"]]
+ 00bf9964 ["INT_ADD", "register:40f0:8", ["const:bf9964:8", "const:4:8"]]
+ 00bf9964 ["CALL", null, ["callee:00c5f4c0:8"]]
- 00bf96e0 bytes d4960194
+ 00bf9964 bytes d7960194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e9996d6d691fa2c8a46db4c2cbad7e97"></a>

### [`00bf97d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf97d4.md) → [`00bf9a58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9a58.md) FUN_00bf9a58

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00bf96a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf96a0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00bf9924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9924.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.46% / 新版 88.46%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bf9a98",
      "incomplete_value": true,
      "site": "00bf9aa4",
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
                "const:2a8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf9814",
      "incomplete_value": true,
      "site": "00bf9820",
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
                "const:3c0:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "00bf9a98",
      "incomplete_value": true,
      "site": "00bf9aa4",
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
      "definition_site": "00bf9814",
      "incomplete_value": true,
      "site": "00bf9820",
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
      "00bf9a98",
      "READ",
      [
        "storage",
        "002a63c0",
        null,
        "string"
      ]
    ],
    [
      "00bf9a98",
      "READ",
      [
        "storage",
        "002a63d0",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bf9a98",
      "READ",
      [
        "storage",
        "002a62a8",
        null,
        "string"
      ]
    ],
    [
      "00bf9a98",
      "READ",
      [
        "storage",
        "002a62b8",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf97f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf97d4.md#insn-00bf97f8) · [`00bf9810`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf97d4.md#insn-00bf9810)
- 新版 [`00bf9a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9a58.md#insn-00bf9a7c) · [`00bf9a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9a58.md#insn-00bf9a94)

~~~diff
- 00bf97f8 ["INT_ADD", "register:40f0:8", ["const:bf97f8:8", "const:4:8"]]
- 00bf97f8 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bf9a7c ["INT_ADD", "register:40f0:8", ["const:bf9a7c:8", "const:4:8"]]
+ 00bf9a7c ["CALL", null, ["callee:00c591c0:8"]]
- 00bf97f8 bytes ce7d0194
+ 00bf9a7c bytes d17d0194
- 00bf9810 ["COPY", "tmp:0:8", ["const:3c0:8"]]
- 00bf9810 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bf9810 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bf9810 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bf9a94 ["COPY", "tmp:0:8", ["const:2a8:8"]]
+ 00bf9a94 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bf9a94 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bf9a94 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bf9810 bytes 08010f91
+ 00bf9a94 bytes 08a10a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dd6a8055efa9ce4cd2852f66c3d80ec6"></a>

### [`00bf983c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf983c.md) → [`00bf9ac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9ac0.md) _ZNSt6__ndk116generic_categoryEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ef0.md) [`00c58f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f10.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bf9af4",
      "incomplete_value": false,
      "site": "00bf9af8",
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
            "const:6a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf9870",
      "incomplete_value": false,
      "site": "00bf9874",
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
            "const:420:8"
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
      "definition_site": "00bf9b04",
      "incomplete_value": false,
      "site": "00bf9b08",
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
            "const:6a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf9880",
      "incomplete_value": false,
      "site": "00bf9884",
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
            "const:420:8"
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00bf9ae0",
      "incomplete_value": false,
      "site": "00bf9aec",
      "value": [
        "leaf",
        "const:ca5b18:8"
      ]
    },
    "old": {
      "definition_site": "00bf985c",
      "incomplete_value": false,
      "site": "00bf9868",
      "value": [
        "leaf",
        "const:ca5888:8"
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
      "00bf9ad4",
      "READ",
      [
        "storage",
        "01128420",
        null,
        "undefined1"
      ]
    ],
    [
      "00bf9ae0",
      "DATA",
      [
        "storage",
        "00ca5888",
        null,
        "pointer"
      ]
    ],
    [
      "00bf9af4",
      "PARAM",
      [
        "storage",
        "01128420",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bf9ad4",
      "READ",
      [
        "storage",
        "011286a0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bf9ae0",
      "DATA",
      [
        "storage",
        "00ca5b18",
        null,
        "pointer"
      ]
    ],
    [
      "00bf9af4",
      "PARAM",
      [
        "storage",
        "011286a0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf9874`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf983c.md#insn-00bf9874) · [`00bf9884`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf983c.md#insn-00bf9884) · [`00bf984c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf983c.md#insn-00bf984c)
- 新版 [`00bf9af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9ac0.md#insn-00bf9af8) · [`00bf9b08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9ac0.md#insn-00bf9b08) · [`00bf9ad0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9ac0.md#insn-00bf9ad0)

~~~diff
- 00bf9874 ["INT_ADD", "register:40f0:8", ["const:bf9874:8", "const:4:8"]]
- 00bf9874 ["CALL", null, ["callee:00c59180:8"]]
+ 00bf9af8 ["INT_ADD", "register:40f0:8", ["const:bf9af8:8", "const:4:8"]]
+ 00bf9af8 ["CALL", null, ["callee:00c59180:8"]]
- 00bf9874 bytes 9f7d0194
+ 00bf9af8 bytes a27d0194
- 00bf9884 ["INT_ADD", "register:40f0:8", ["const:bf9884:8", "const:4:8"]]
- 00bf9884 ["CALL", null, ["callee:00c591a0:8"]]
+ 00bf9b08 ["INT_ADD", "register:40f0:8", ["const:bf9b08:8", "const:4:8"]]
+ 00bf9b08 ["CALL", null, ["callee:00c591a0:8"]]
- 00bf9884 bytes a37d0194
+ 00bf9b08 bytes a67d0194
- 00bf984c ["COPY", "tmp:0:8", ["const:420:8"]]
- 00bf984c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bf984c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bf984c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bf9ad0 ["COPY", "tmp:0:8", ["const:6a0:8"]]
+ 00bf9ad0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bf9ad0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bf9ad0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bf984c bytes 08811091
+ 00bf9ad0 bytes 08811a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-48fb76924d8c82a326167a209c079c35"></a>

### [`00bf9924`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf9924.md) → [`00bf9ba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9ba8.md) _ZNSt6__ndk115system_categoryEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ef0.md) [`00c58f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f10.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bf9bdc",
      "incomplete_value": false,
      "site": "00bf9be0",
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
            "const:6a8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf9958",
      "incomplete_value": false,
      "site": "00bf995c",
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
            "const:428:8"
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
      "definition_site": "00bf9bec",
      "incomplete_value": false,
      "site": "00bf9bf0",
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
            "const:6a8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf9968",
      "incomplete_value": false,
      "site": "00bf996c",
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
            "const:428:8"
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00bf9bc8",
      "incomplete_value": false,
      "site": "00bf9bd4",
      "value": [
        "leaf",
        "const:ca5b20:8"
      ]
    },
    "old": {
      "definition_site": "00bf9944",
      "incomplete_value": false,
      "site": "00bf9950",
      "value": [
        "leaf",
        "const:ca5890:8"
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
      "00bf9bbc",
      "READ",
      [
        "storage",
        "01128428",
        null,
        "undefined1"
      ]
    ],
    [
      "00bf9bc8",
      "DATA",
      [
        "storage",
        "00ca5890",
        null,
        "pointer"
      ]
    ],
    [
      "00bf9bdc",
      "PARAM",
      [
        "storage",
        "01128428",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bf9bbc",
      "READ",
      [
        "storage",
        "011286a8",
        null,
        "undefined1"
      ]
    ],
    [
      "00bf9bc8",
      "DATA",
      [
        "storage",
        "00ca5b20",
        null,
        "pointer"
      ]
    ],
    [
      "00bf9bdc",
      "PARAM",
      [
        "storage",
        "011286a8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bf995c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf9924.md#insn-00bf995c) · [`00bf996c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf9924.md#insn-00bf996c) · [`00bf9934`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf9924.md#insn-00bf9934)
- 新版 [`00bf9be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9ba8.md#insn-00bf9be0) · [`00bf9bf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9ba8.md#insn-00bf9bf0) · [`00bf9bb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9ba8.md#insn-00bf9bb8)

~~~diff
- 00bf995c ["INT_ADD", "register:40f0:8", ["const:bf995c:8", "const:4:8"]]
- 00bf995c ["CALL", null, ["callee:00c59180:8"]]
+ 00bf9be0 ["INT_ADD", "register:40f0:8", ["const:bf9be0:8", "const:4:8"]]
+ 00bf9be0 ["CALL", null, ["callee:00c59180:8"]]
- 00bf995c bytes 657d0194
+ 00bf9be0 bytes 687d0194
- 00bf996c ["INT_ADD", "register:40f0:8", ["const:bf996c:8", "const:4:8"]]
- 00bf996c ["CALL", null, ["callee:00c591a0:8"]]
+ 00bf9bf0 ["INT_ADD", "register:40f0:8", ["const:bf9bf0:8", "const:4:8"]]
+ 00bf9bf0 ["CALL", null, ["callee:00c591a0:8"]]
- 00bf996c bytes 697d0194
+ 00bf9bf0 bytes 6c7d0194
- 00bf9934 ["COPY", "tmp:0:8", ["const:428:8"]]
- 00bf9934 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bf9934 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bf9934 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bf9bb8 ["COPY", "tmp:0:8", ["const:6a8:8"]]
+ 00bf9bb8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bf9bb8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bf9bb8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bf9934 bytes 08a11091
+ 00bf9bb8 bytes 08a11a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-70940c1a8e4c6cebe87474f78bc38eea"></a>

### [`00bf9aa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf9aa4.md) → [`00bf9d28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9d28.md) FUN_00bf9d28

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 4件 [`00bf99ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf99ac.md) [`00bf9b78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf9b78.md) [`00bf9d8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf9d8c.md) [`00bf9e98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf9e98.md) · 呼出先 3件 [`007dded8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007dd/007dded8.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c59010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59010.md)
- 新版 呼出元 4件 [`00bf9c30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9c30.md) [`00bf9dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9dfc.md) [`00bfa010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa010.md) [`00bfa11c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa11c.md) · 呼出先 3件 [`007de018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007de/007de018.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.83% / 新版 97.83%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bf9d70",
      "incomplete_value": false,
      "site": "00bf9d78",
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
      "definition_site": "00bf9aec",
      "incomplete_value": false,
      "site": "00bf9af4",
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
      "00bf9d70",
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
      "00bf9d70",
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

- 旧版 [`00bf9af4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf9aa4.md#insn-00bf9af4) · [`00bf9aec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf9aa4.md#insn-00bf9aec) · [`00bf9b0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf9aa4.md#insn-00bf9b0c)
- 新版 [`00bf9d78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9d28.md#insn-00bf9d78) · [`00bf9d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9d28.md#insn-00bf9d70) · [`00bf9d90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9d28.md#insn-00bf9d90)

~~~diff
- 00bf9af4 ["INT_ADD", "register:40f0:8", ["const:bf9af4:8", "const:4:8"]]
- 00bf9af4 ["CALL", null, ["callee:00c592a0:8"]]
+ 00bf9d78 ["INT_ADD", "register:40f0:8", ["const:bf9d78:8", "const:4:8"]]
+ 00bf9d78 ["CALL", null, ["callee:00c592a0:8"]]
- 00bf9af4 bytes 477d0194
+ 00bf9d78 bytes 4a7d0194
- 00bf9aec ["COPY", "tmp:0:8", ["const:7f8:8"]]
- 00bf9aec ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 00bf9aec ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 00bf9aec ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 00bf9d70 ["COPY", "tmp:0:8", ["const:764:8"]]
+ 00bf9d70 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 00bf9d70 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 00bf9d70 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 00bf9aec bytes 21e01f91
+ 00bf9d70 bytes 21901d91
- 00bf9b0c ["COPY", "register:0:8", ["register:4048:8"]]
- 00bf9b0c ["INT_ADD", "register:40f0:8", ["const:bf9b0c:8", "const:4:8"]]
- 00bf9b0c ["CALLIND", null, ["register:0:8"]]
+ 00bf9d90 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00bf9d90 ["INT_ADD", "register:40f0:8", ["const:bf9d90:8", "const:4:8"]]
+ 00bf9d90 ["CALLIND", null, ["register:0:8"]]
- 00bf9b0c bytes 20013fd6
+ 00bf9d90 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-72f7c958cd903611de6ad8effd9bd1f7"></a>

### [`00bfa118`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa118.md) → [`00bfa39c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa39c.md) FUN_00bfa39c

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00bfa0f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa0f8.md) · 呼出先 4件 [`00bfa0c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa0c4.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md) [`00c5f250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f250.md)
- 新版 呼出元 1件 [`00bfa37c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa37c.md) · 呼出先 4件 [`00bfa348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa348.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c5f4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f4e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 90.48% / 新版 90.48%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bfa3e4",
      "incomplete_value": true,
      "site": "00bfa3ec",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e10:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfa160",
      "incomplete_value": true,
      "site": "00bfa168",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b80:8"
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
      "definition_site": "00bfa3e8",
      "incomplete_value": true,
      "site": "00bfa3ec",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e08:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfa164",
      "incomplete_value": true,
      "site": "00bfa168",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b78:8"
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
      "00bfa3e4",
      "READ",
      [
        "storage",
        "00c9cb80",
        null,
        "pointer"
      ]
    ],
    [
      "00bfa3e4",
      "PARAM",
      [
        "storage",
        "00c93c40",
        "_ZTINSt6__ndk112system_errorE",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00bfa3e8",
      "READ",
      [
        "storage",
        "00c9cb78",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00bfa3e4",
      "READ",
      [
        "storage",
        "00c9ce10",
        null,
        "pointer"
      ]
    ],
    [
      "00bfa3e4",
      "PARAM",
      [
        "storage",
        "00c93ed0",
        "_ZTINSt6__ndk112system_errorE",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00bfa3e8",
      "READ",
      [
        "storage",
        "00c9ce08",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfa168`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa118.md#insn-00bfa168) · [`00bfa13c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa118.md#insn-00bfa13c) · [`00bfa150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa118.md#insn-00bfa150)
- 新版 [`00bfa3ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa39c.md#insn-00bfa3ec) · [`00bfa3c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa39c.md#insn-00bfa3c0) · [`00bfa3d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa39c.md#insn-00bfa3d4)

~~~diff
- 00bfa168 ["INT_ADD", "register:40f0:8", ["const:bfa168:8", "const:4:8"]]
- 00bfa168 ["CALL", null, ["callee:00c59240:8"]]
+ 00bfa3ec ["INT_ADD", "register:40f0:8", ["const:bfa3ec:8", "const:4:8"]]
+ 00bfa3ec ["CALL", null, ["callee:00c59240:8"]]
- 00bfa168 bytes 927b0194
+ 00bfa3ec bytes 957b0194
- 00bfa13c ["INT_ADD", "register:40f0:8", ["const:bfa13c:8", "const:4:8"]]
- 00bfa13c ["CALL", null, ["callee:00c59220:8"]]
+ 00bfa3c0 ["INT_ADD", "register:40f0:8", ["const:bfa3c0:8", "const:4:8"]]
+ 00bfa3c0 ["CALL", null, ["callee:00c59220:8"]]
- 00bfa13c bytes 957b0194
+ 00bfa3c0 bytes 987b0194
- 00bfa150 ["INT_ADD", "register:40f0:8", ["const:bfa150:8", "const:4:8"]]
- 00bfa150 ["CALL", null, ["callee:00c5f4e0:8"]]
+ 00bfa3d4 ["INT_ADD", "register:40f0:8", ["const:bfa3d4:8", "const:4:8"]]
+ 00bfa3d4 ["CALL", null, ["callee:00c5f4e0:8"]]
- 00bfa150 bytes 40940194
+ 00bfa3d4 bytes 43940194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f86ff28b230d75527df037a9c0b68326"></a>

### [`00bfa460`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa460.md) → [`00bfa6e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa6e4.md) FUN_00bfa6e4

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 68.69% / 新版 68.69%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 18件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bfa744",
      "incomplete_value": true,
      "site": "00bfa750",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "00bfa4c0",
      "incomplete_value": true,
      "site": "00bfa4cc",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bfa74c",
      "incomplete_value": true,
      "site": "00bfa754",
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
      "definition_site": "00bfa4c8",
      "incomplete_value": true,
      "site": "00bfa4d0",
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
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bfa74c",
      "incomplete_value": true,
      "site": "00bfa754",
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
      "definition_site": "00bfa4c8",
      "incomplete_value": true,
      "site": "00bfa4d0",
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
      "00bfa744",
      "READ",
      [
        "storage",
        "002a3dfa",
        null,
        "string"
      ]
    ],
    [
      "00bfa74c",
      "READ",
      [
        "storage",
        "002a3dda",
        null,
        "string"
      ]
    ],
    [
      "00bfa74c",
      "READ",
      [
        "storage",
        "002a3dea",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bfa744",
      "READ",
      [
        "storage",
        "002a3d6f",
        null,
        "string"
      ]
    ],
    [
      "00bfa74c",
      "READ",
      [
        "storage",
        "002a3d4f",
        null,
        "string"
      ]
    ],
    [
      "00bfa74c",
      "READ",
      [
        "storage",
        "002a3d5f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfa4a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa460.md#insn-00bfa4a8) · [`00bfa4bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa460.md#insn-00bfa4bc) · [`00bfa4e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa460.md#insn-00bfa4e8)
- 新版 [`00bfa72c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa6e4.md#insn-00bfa72c) · [`00bfa740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa6e4.md#insn-00bfa740) · [`00bfa76c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa6e4.md#insn-00bfa76c)

~~~diff
- 00bfa4a8 ["INT_ADD", "register:40f0:8", ["const:bfa4a8:8", "const:4:8"]]
- 00bfa4a8 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bfa72c ["INT_ADD", "register:40f0:8", ["const:bfa72c:8", "const:4:8"]]
+ 00bfa72c ["CALL", null, ["callee:00c591c0:8"]]
- 00bfa4a8 bytes a27a0194
+ 00bfa72c bytes a57a0194
- 00bfa4bc ["COPY", "tmp:0:8", ["const:dba:8"]]
- 00bfa4bc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bfa4bc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bfa4bc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bfa740 ["COPY", "tmp:0:8", ["const:d2f:8"]]
+ 00bfa740 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bfa740 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bfa740 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bfa4bc bytes 08e93691
+ 00bfa740 bytes 08bd3491
- 00bfa4e8 ["INT_ADD", "register:40f0:8", ["const:bfa4e8:8", "const:4:8"]]
- 00bfa4e8 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bfa76c ["INT_ADD", "register:40f0:8", ["const:bfa76c:8", "const:4:8"]]
+ 00bfa76c ["CALL", null, ["callee:00c591c0:8"]]
- 00bfa4e8 bytes 927a0194
+ 00bfa76c bytes 957a0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-09a20e26ddf1d2929fcf446d72e8f11d"></a>

### [`00bfa5ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa5ec.md) → [`00bfa870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa870.md) _ZNSt6__ndk115future_categoryEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c593b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c593b0.md) · 呼出先 2件 [`00c58ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ef0.md) [`00c58f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f10.md)
- 新版 呼出元 1件 [`00c59640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59640.md) · 呼出先 2件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bfa8a4",
      "incomplete_value": false,
      "site": "00bfa8a8",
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
            "const:6b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfa620",
      "incomplete_value": false,
      "site": "00bfa624",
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
            "const:430:8"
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
      "definition_site": "00bfa8b4",
      "incomplete_value": false,
      "site": "00bfa8b8",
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
            "const:6b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfa630",
      "incomplete_value": false,
      "site": "00bfa634",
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
            "const:430:8"
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00bfa890",
      "incomplete_value": false,
      "site": "00bfa89c",
      "value": [
        "leaf",
        "const:ca5b28:8"
      ]
    },
    "old": {
      "definition_site": "00bfa60c",
      "incomplete_value": false,
      "site": "00bfa618",
      "value": [
        "leaf",
        "const:ca5898:8"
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
      "00bfa884",
      "READ",
      [
        "storage",
        "01128430",
        null,
        "undefined1"
      ]
    ],
    [
      "00bfa890",
      "DATA",
      [
        "storage",
        "00ca5898",
        null,
        null
      ]
    ],
    [
      "00bfa8a4",
      "PARAM",
      [
        "storage",
        "01128430",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bfa884",
      "READ",
      [
        "storage",
        "011286b0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bfa890",
      "DATA",
      [
        "storage",
        "00ca5b28",
        null,
        null
      ]
    ],
    [
      "00bfa8a4",
      "PARAM",
      [
        "storage",
        "011286b0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfa624`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa5ec.md#insn-00bfa624) · [`00bfa634`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa5ec.md#insn-00bfa634) · [`00bfa5fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa5ec.md#insn-00bfa5fc)
- 新版 [`00bfa8a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa870.md#insn-00bfa8a8) · [`00bfa8b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa870.md#insn-00bfa8b8) · [`00bfa880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa870.md#insn-00bfa880)

~~~diff
- 00bfa624 ["INT_ADD", "register:40f0:8", ["const:bfa624:8", "const:4:8"]]
- 00bfa624 ["CALL", null, ["callee:00c59180:8"]]
+ 00bfa8a8 ["INT_ADD", "register:40f0:8", ["const:bfa8a8:8", "const:4:8"]]
+ 00bfa8a8 ["CALL", null, ["callee:00c59180:8"]]
- 00bfa624 bytes 337a0194
+ 00bfa8a8 bytes 367a0194
- 00bfa634 ["INT_ADD", "register:40f0:8", ["const:bfa634:8", "const:4:8"]]
- 00bfa634 ["CALL", null, ["callee:00c591a0:8"]]
+ 00bfa8b8 ["INT_ADD", "register:40f0:8", ["const:bfa8b8:8", "const:4:8"]]
+ 00bfa8b8 ["CALL", null, ["callee:00c591a0:8"]]
- 00bfa634 bytes 377a0194
+ 00bfa8b8 bytes 3a7a0194
- 00bfa5fc ["COPY", "tmp:0:8", ["const:430:8"]]
- 00bfa5fc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bfa5fc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bfa5fc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bfa880 ["COPY", "tmp:0:8", ["const:6b0:8"]]
+ 00bfa880 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bfa880 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bfa880 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bfa5fc bytes 08c11091
+ 00bfa880 bytes 08c11a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ceb00367e0e1e4c7bd18220479b1d5a3"></a>

### [`00bfad34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfad34.md) → [`00bfafb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfafb8.md) _ZNSt6__ndk17promiseIvEC1Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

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
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bfafe8",
      "incomplete_value": true,
      "site": "00bfafe8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "00bfad64",
      "incomplete_value": true,
      "site": "00bfad64",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "00bfafdc",
      "READ",
      [
        "storage",
        "00c9bcf0",
        null,
        "pointer"
      ]
    ],
    [
      "00bfafe8",
      "DATA",
      [
        "storage",
        "00c93d78",
        null,
        "undefined1[48]"
      ]
    ]
  ],
  "added": [
    [
      "00bfafdc",
      "READ",
      [
        "storage",
        "00c9bf80",
        null,
        "pointer"
      ]
    ],
    [
      "00bfafe8",
      "DATA",
      [
        "storage",
        "00c94008",
        null,
        "undefined1[48]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfad4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfad34.md#insn-00bfad4c) · [`00bfad58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfad34.md#insn-00bfad58)
- 新版 [`00bfafd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfafb8.md#insn-00bfafd0) · [`00bfafdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfafb8.md#insn-00bfafdc)

~~~diff
- 00bfad4c ["INT_ADD", "register:40f0:8", ["const:bfad4c:8", "const:4:8"]]
- 00bfad4c ["CALL", null, ["callee:00c591c0:8"]]
+ 00bfafd0 ["INT_ADD", "register:40f0:8", ["const:bfafd0:8", "const:4:8"]]
+ 00bfafd0 ["CALL", null, ["callee:00c591c0:8"]]
- 00bfad4c bytes 79780194
+ 00bfafd0 bytes 7c780194
- 00bfad58 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:cf0:8"]]
- 00bfad58 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bfafdc ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:f80:8"]]
+ 00bfafdc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bfad58 bytes 087946f9
+ 00bfafdc bytes 08c147f9
~~~


<a id="compare-8489f024fc354d526b88d3147090c205"></a>

### [`00bfad88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfad88.md) → [`00bfb00c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb00c.md) _ZNSt6__ndk17promiseIvED1Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 14件 [`0045aa28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045aa28.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ef0.md) [`00c58f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f10.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 14件 [`0045aa38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aa38.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.11% / 新版 90.11%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_value` 1件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00bfb078",
      "incomplete_value": false,
      "site": "00bfb078",
      "value": [
        "leaf",
        "const:ca5b28:8"
      ]
    },
    "old": {
      "definition_site": "00bfadf4",
      "incomplete_value": false,
      "site": "00bfadf4",
      "value": [
        "leaf",
        "const:ca5898:8"
      ]
    },
    "ordinal": 8,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bfb0b4",
      "incomplete_value": true,
      "site": "00bfb0bc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "00bfae30",
      "incomplete_value": true,
      "site": "00bfae38",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bfb0d0",
      "incomplete_value": true,
      "site": "00bfb0d8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f88:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfae4c",
      "incomplete_value": true,
      "site": "00bfae54",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:cf8:8"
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
      "00bfb064",
      "READ",
      [
        "storage",
        "01128430",
        null,
        "undefined1"
      ]
    ],
    [
      "00bfb078",
      "DATA",
      [
        "storage",
        "00ca5898",
        null,
        null
      ]
    ],
    [
      "00bfb0ac",
      "READ",
      [
        "storage",
        "00c9bd00",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00bfb064",
      "READ",
      [
        "storage",
        "011286b0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bfb078",
      "DATA",
      [
        "storage",
        "00ca5b28",
        null,
        null
      ]
    ],
    [
      "00bfb0ac",
      "READ",
      [
        "storage",
        "00c9bf90",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfae54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfad88.md#insn-00bfae54) · [`00bfaedc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfad88.md#insn-00bfaedc) · [`00bfaeec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfad88.md#insn-00bfaeec)
- 新版 [`00bfb0d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb00c.md#insn-00bfb0d8) · [`00bfb160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb00c.md#insn-00bfb160) · [`00bfb170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb00c.md#insn-00bfb170)

~~~diff
- 00bfae54 ["INT_ADD", "register:40f0:8", ["const:bfae54:8", "const:4:8"]]
- 00bfae54 ["CALL", null, ["callee:00c59660:8"]]
+ 00bfb0d8 ["INT_ADD", "register:40f0:8", ["const:bfb0d8:8", "const:4:8"]]
+ 00bfb0d8 ["CALL", null, ["callee:00c59660:8"]]
- 00bfae54 bytes 5f790194
+ 00bfb0d8 bytes 62790194
- 00bfaedc ["INT_ADD", "register:40f0:8", ["const:bfaedc:8", "const:4:8"]]
- 00bfaedc ["CALL", null, ["callee:00c59180:8"]]
+ 00bfb160 ["INT_ADD", "register:40f0:8", ["const:bfb160:8", "const:4:8"]]
+ 00bfb160 ["CALL", null, ["callee:00c59180:8"]]
- 00bfaedc bytes 05780194
+ 00bfb160 bytes 08780194
- 00bfaeec ["INT_ADD", "register:40f0:8", ["const:bfaeec:8", "const:4:8"]]
- 00bfaeec ["CALL", null, ["callee:00c591a0:8"]]
+ 00bfb170 ["INT_ADD", "register:40f0:8", ["const:bfb170:8", "const:4:8"]]
+ 00bfb170 ["CALL", null, ["callee:00c591a0:8"]]
- 00bfaeec bytes 09780194
+ 00bfb170 bytes 0c780194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-06cb61c6653755400cfb98be6a6fb3d2"></a>

### [`00bfb118`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb118.md) → [`00bfb39c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb39c.md) FUN_00bfb39c

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c58f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f00.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c59170`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59170.md) [`00c59390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59390.md) [`00c593a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c593a0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c59190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59190.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59400.md) [`00c59620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59620.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md)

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
      "definition_site": "00bfb3c4",
      "incomplete_value": true,
      "site": "00bfb3c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "00bfb140",
      "incomplete_value": true,
      "site": "00bfb140",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "00bfb3b8",
      "READ",
      [
        "storage",
        "00c9bcf0",
        null,
        "pointer"
      ]
    ],
    [
      "00bfb3c4",
      "DATA",
      [
        "storage",
        "00c93d78",
        null,
        "undefined1[48]"
      ]
    ]
  ],
  "added": [
    [
      "00bfb3b8",
      "READ",
      [
        "storage",
        "00c9bf80",
        null,
        "pointer"
      ]
    ],
    [
      "00bfb3c4",
      "DATA",
      [
        "storage",
        "00c94008",
        null,
        "undefined1[48]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfb134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb118.md#insn-00bfb134) · [`00bfb144`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb118.md#insn-00bfb144) · [`00bfb14c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb118.md#insn-00bfb14c)
- 新版 [`00bfb3b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb39c.md#insn-00bfb3b8) · [`00bfb3c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb39c.md#insn-00bfb3c8) · [`00bfb3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb39c.md#insn-00bfb3d0)

~~~diff
- 00bfb134 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:cf0:8"]]
- 00bfb134 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bfb3b8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:f80:8"]]
+ 00bfb3b8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bfb134 bytes 087946f9
+ 00bfb3b8 bytes 08c147f9
- 00bfb144 ["INT_ADD", "register:40f0:8", ["const:bfb144:8", "const:4:8"]]
- 00bfb144 ["CALL", null, ["callee:00c59400:8"]]
+ 00bfb3c8 ["INT_ADD", "register:40f0:8", ["const:bfb3c8:8", "const:4:8"]]
+ 00bfb3c8 ["CALL", null, ["callee:00c59400:8"]]
- 00bfb144 bytes 0b780194
+ 00bfb3c8 bytes 0e780194
- 00bfb14c ["INT_ADD", "register:40f0:8", ["const:bfb14c:8", "const:4:8"]]
- 00bfb14c ["CALL", null, ["callee:00c59190:8"]]
+ 00bfb3d0 ["INT_ADD", "register:40f0:8", ["const:bfb3d0:8", "const:4:8"]]
+ 00bfb3d0 ["CALL", null, ["callee:00c59190:8"]]
- 00bfb14c bytes 6d770194
+ 00bfb3d0 bytes 70770194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7c1aede06103223c47c11cbbfe77a4d3"></a>

### [`00bfb1c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb1c0.md) → [`00bfb444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb444.md) _ZNSt6__ndk15mutex4lockEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c59180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59180.md) · 呼出先 2件 [`00c591c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591c0.md) [`00c5c740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c740.md)
- 新版 呼出元 1件 [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) · 呼出先 2件 [`00c59450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59450.md) [`00c5c9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9d0.md)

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
      "definition_site": "00bfb468",
      "incomplete_value": false,
      "site": "00bfb46c",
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
            "const:78e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfb1e4",
      "incomplete_value": false,
      "site": "00bfb1e8",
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
            "const:819:8"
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
      "00bfb468",
      "PARAM",
      [
        "storage",
        "002b1819",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bfb468",
      "PARAM",
      [
        "storage",
        "002b178e",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfb1e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb1c0.md#insn-00bfb1e8) · [`00bfb1cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb1c0.md#insn-00bfb1cc) · [`00bfb1e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb1c0.md#insn-00bfb1e4)
- 新版 [`00bfb46c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb444.md#insn-00bfb46c) · [`00bfb450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb444.md#insn-00bfb450) · [`00bfb468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb444.md#insn-00bfb468)

~~~diff
- 00bfb1e8 ["INT_ADD", "register:40f0:8", ["const:bfb1e8:8", "const:4:8"]]
- 00bfb1e8 ["CALL", null, ["callee:00c59450:8"]]
+ 00bfb46c ["INT_ADD", "register:40f0:8", ["const:bfb46c:8", "const:4:8"]]
+ 00bfb46c ["CALL", null, ["callee:00c59450:8"]]
- 00bfb1e8 bytes f6770194
+ 00bfb46c bytes f9770194
- 00bfb1cc ["INT_ADD", "register:40f0:8", ["const:bfb1cc:8", "const:4:8"]]
- 00bfb1cc ["CALL", null, ["callee:00c5c9d0:8"]]
+ 00bfb450 ["INT_ADD", "register:40f0:8", ["const:bfb450:8", "const:4:8"]]
+ 00bfb450 ["CALL", null, ["callee:00c5c9d0:8"]]
- 00bfb1cc bytes 5d850194
+ 00bfb450 bytes 60850194
- 00bfb1e4 ["COPY", "tmp:0:8", ["const:819:8"]]
- 00bfb1e4 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 00bfb1e4 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 00bfb1e4 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 00bfb468 ["COPY", "tmp:0:8", ["const:78e:8"]]
+ 00bfb468 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 00bfb468 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 00bfb468 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 00bfb1e4 bytes 21642091
+ 00bfb468 bytes 21381e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bc933ce53955d9bd196966efe8a51e9f"></a>

### [`00bfb234`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb234.md) → [`00bfb4b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb4b8.md) _ZNSt6__ndk115recursive_mutexC1Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5b160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b160.md) · 呼出先 6件 [`00c591c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591c0.md) [`00c5c730`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c730.md) [`00c5cf20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cf20.md) [`00c5cf30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cf30.md) [`00c5cf40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cf40.md)
- 新版 呼出元 1件 [`00c5b3f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3f0.md) · 呼出先 6件 [`00c59450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59450.md) [`00c5c9c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9c0.md) [`00c5d1b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1b0.md) [`00c5d1c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1c0.md) [`00c5d1d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1d0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.56% / 新版 97.56%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bfb554",
      "incomplete_value": false,
      "site": "00bfb558",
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
            "const:934:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfb2d0",
      "incomplete_value": false,
      "site": "00bfb2d4",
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
            "const:9bf:8"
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
      "00bfb554",
      "PARAM",
      [
        "storage",
        "002a89bf",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bfb554",
      "PARAM",
      [
        "storage",
        "002a8934",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfb2d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb234.md#insn-00bfb2d4) · [`00bfb250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb234.md#insn-00bfb250) · [`00bfb260`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb234.md#insn-00bfb260)
- 新版 [`00bfb558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb4b8.md#insn-00bfb558) · [`00bfb4d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb4b8.md#insn-00bfb4d4) · [`00bfb4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb4b8.md#insn-00bfb4e4)

~~~diff
- 00bfb2d4 ["INT_ADD", "register:40f0:8", ["const:bfb2d4:8", "const:4:8"]]
- 00bfb2d4 ["CALL", null, ["callee:00c59450:8"]]
+ 00bfb558 ["INT_ADD", "register:40f0:8", ["const:bfb558:8", "const:4:8"]]
+ 00bfb558 ["CALL", null, ["callee:00c59450:8"]]
- 00bfb2d4 bytes bb770194
+ 00bfb558 bytes be770194
- 00bfb250 ["INT_ADD", "register:40f0:8", ["const:bfb250:8", "const:4:8"]]
- 00bfb250 ["CALL", null, ["callee:00c5d1d0:8"]]
+ 00bfb4d4 ["INT_ADD", "register:40f0:8", ["const:bfb4d4:8", "const:4:8"]]
+ 00bfb4d4 ["CALL", null, ["callee:00c5d1d0:8"]]
- 00bfb250 bytes 3c870194
+ 00bfb4d4 bytes 3f870194
- 00bfb260 ["INT_ADD", "register:40f0:8", ["const:bfb260:8", "const:4:8"]]
- 00bfb260 ["CALL", null, ["callee:00c5d1e0:8"]]
+ 00bfb4e4 ["INT_ADD", "register:40f0:8", ["const:bfb4e4:8", "const:4:8"]]
+ 00bfb4e4 ["CALL", null, ["callee:00c5d1e0:8"]]
- 00bfb260 bytes 3c870194
+ 00bfb4e4 bytes 3f870194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1c3b430c6731e65f0974144f05efbdcf"></a>

### [`00bfb2f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb2f8.md) → [`00bfb57c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb57c.md) _ZNSt6__ndk115recursive_mutex4lockEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5b180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b180.md) · 呼出先 2件 [`00c591c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591c0.md) [`00c5c740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c740.md)
- 新版 呼出元 1件 [`00c5b410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b410.md) · 呼出先 2件 [`00c59450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59450.md) [`00c5c9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9d0.md)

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
      "definition_site": "00bfb5a0",
      "incomplete_value": false,
      "site": "00bfb5a4",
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
            "const:4fe:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfb31c",
      "incomplete_value": false,
      "site": "00bfb320",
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
            "const:616:8"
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
      "00bfb5a0",
      "PARAM",
      [
        "storage",
        "002a7616",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bfb5a0",
      "PARAM",
      [
        "storage",
        "002a74fe",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfb320`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb2f8.md#insn-00bfb320) · [`00bfb304`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb2f8.md#insn-00bfb304) · [`00bfb31c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb2f8.md#insn-00bfb31c)
- 新版 [`00bfb5a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb57c.md#insn-00bfb5a4) · [`00bfb588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb57c.md#insn-00bfb588) · [`00bfb5a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb57c.md#insn-00bfb5a0)

~~~diff
- 00bfb320 ["INT_ADD", "register:40f0:8", ["const:bfb320:8", "const:4:8"]]
- 00bfb320 ["CALL", null, ["callee:00c59450:8"]]
+ 00bfb5a4 ["INT_ADD", "register:40f0:8", ["const:bfb5a4:8", "const:4:8"]]
+ 00bfb5a4 ["CALL", null, ["callee:00c59450:8"]]
- 00bfb320 bytes a8770194
+ 00bfb5a4 bytes ab770194
- 00bfb304 ["INT_ADD", "register:40f0:8", ["const:bfb304:8", "const:4:8"]]
- 00bfb304 ["CALL", null, ["callee:00c5c9d0:8"]]
+ 00bfb588 ["INT_ADD", "register:40f0:8", ["const:bfb588:8", "const:4:8"]]
+ 00bfb588 ["CALL", null, ["callee:00c5c9d0:8"]]
- 00bfb304 bytes 0f850194
+ 00bfb588 bytes 12850194
- 00bfb31c ["COPY", "tmp:0:8", ["const:616:8"]]
- 00bfb31c ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 00bfb31c ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 00bfb31c ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 00bfb5a0 ["COPY", "tmp:0:8", ["const:4fe:8"]]
+ 00bfb5a0 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 00bfb5a0 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 00bfb5a0 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 00bfb31c bytes 21581891
+ 00bfb5a0 bytes 21f81391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-87ce96b4172bf93055bbbcf635a9ab77"></a>

### [`00bfb388`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb388.md) → [`00bfb60c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb60c.md) _ZNSt6__ndk111timed_mutexD1Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c58f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f00.md) [`00c59170`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59170.md) [`00c591c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591c0.md) [`00c5c740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c740.md) [`00c5c750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c750.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c59190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59190.md) [`00c59400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59400.md) [`00c59450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59450.md) [`00c5c9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9d0.md) [`00c5c9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 94.74% / 新版 94.74%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bfb650",
      "incomplete_value": false,
      "site": "00bfb654",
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
            "const:78e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfb3cc",
      "incomplete_value": false,
      "site": "00bfb3d0",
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
            "const:819:8"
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
      "00bfb650",
      "PARAM",
      [
        "storage",
        "002b1819",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bfb650",
      "PARAM",
      [
        "storage",
        "002b178e",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfb3d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb388.md#insn-00bfb3d0) · [`00bfb39c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb388.md#insn-00bfb39c) · [`00bfb3a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb388.md#insn-00bfb3a8)
- 新版 [`00bfb654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb60c.md#insn-00bfb654) · [`00bfb620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb60c.md#insn-00bfb620) · [`00bfb62c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb60c.md#insn-00bfb62c)

~~~diff
- 00bfb3d0 ["INT_ADD", "register:40f0:8", ["const:bfb3d0:8", "const:4:8"]]
- 00bfb3d0 ["CALL", null, ["callee:00c59450:8"]]
+ 00bfb654 ["INT_ADD", "register:40f0:8", ["const:bfb654:8", "const:4:8"]]
+ 00bfb654 ["CALL", null, ["callee:00c59450:8"]]
- 00bfb3d0 bytes 7c770194
+ 00bfb654 bytes 7f770194
- 00bfb39c ["INT_ADD", "register:40f0:8", ["const:bfb39c:8", "const:4:8"]]
- 00bfb39c ["CALL", null, ["callee:00c5c9d0:8"]]
+ 00bfb620 ["INT_ADD", "register:40f0:8", ["const:bfb620:8", "const:4:8"]]
+ 00bfb620 ["CALL", null, ["callee:00c5c9d0:8"]]
- 00bfb39c bytes e9840194
+ 00bfb620 bytes ec840194
- 00bfb3a8 ["INT_ADD", "register:40f0:8", ["const:bfb3a8:8", "const:4:8"]]
- 00bfb3a8 ["CALL", null, ["callee:00c5c9e0:8"]]
+ 00bfb62c ["INT_ADD", "register:40f0:8", ["const:bfb62c:8", "const:4:8"]]
+ 00bfb62c ["CALL", null, ["callee:00c5c9e0:8"]]
- 00bfb3a8 bytes ea840194
+ 00bfb62c bytes ed840194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-48f7ebcf6c122099689c4425e7109ad7"></a>

### [`00bfb3dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb3dc.md) → [`00bfb660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb660.md) _ZNSt6__ndk111timed_mutex4lockEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c591c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591c0.md) [`00c59520`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59520.md) [`00c5c740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c740.md) [`00c5c750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c750.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c59450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59450.md) [`00c597b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c597b0.md) [`00c5c9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9d0.md) [`00c5c9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.14% / 新版 97.14%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bfb6e4",
      "incomplete_value": false,
      "site": "00bfb6e8",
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
            "const:78e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfb460",
      "incomplete_value": false,
      "site": "00bfb464",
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
            "const:819:8"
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
      "00bfb6e4",
      "PARAM",
      [
        "storage",
        "002b1819",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bfb6e4",
      "PARAM",
      [
        "storage",
        "002b178e",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfb464`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb3dc.md#insn-00bfb464) · [`00bfb400`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb3dc.md#insn-00bfb400) · [`00bfb418`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb3dc.md#insn-00bfb418)
- 新版 [`00bfb6e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb660.md#insn-00bfb6e8) · [`00bfb684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb660.md#insn-00bfb684) · [`00bfb69c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb660.md#insn-00bfb69c)

~~~diff
- 00bfb464 ["INT_ADD", "register:40f0:8", ["const:bfb464:8", "const:4:8"]]
- 00bfb464 ["CALL", null, ["callee:00c59450:8"]]
+ 00bfb6e8 ["INT_ADD", "register:40f0:8", ["const:bfb6e8:8", "const:4:8"]]
+ 00bfb6e8 ["CALL", null, ["callee:00c59450:8"]]
- 00bfb464 bytes 57770194
+ 00bfb6e8 bytes 5a770194
- 00bfb400 ["INT_ADD", "register:40f0:8", ["const:bfb400:8", "const:4:8"]]
- 00bfb400 ["CALL", null, ["callee:00c5c9d0:8"]]
+ 00bfb684 ["INT_ADD", "register:40f0:8", ["const:bfb684:8", "const:4:8"]]
+ 00bfb684 ["CALL", null, ["callee:00c5c9d0:8"]]
- 00bfb400 bytes d0840194
+ 00bfb684 bytes d3840194
- 00bfb418 ["INT_ADD", "register:40f0:8", ["const:bfb418:8", "const:4:8"]]
- 00bfb418 ["CALL", null, ["callee:00c597b0:8"]]
+ 00bfb69c ["INT_ADD", "register:40f0:8", ["const:bfb69c:8", "const:4:8"]]
+ 00bfb69c ["CALL", null, ["callee:00c597b0:8"]]
- 00bfb418 bytes 42780194
+ 00bfb69c bytes 45780194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3bf08e37d77a385e28a4957bf2f38de7"></a>

### [`00bfb4cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb4cc.md) → [`00bfb750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb750.md) _ZNSt6__ndk111timed_mutex6unlockEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c591c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591c0.md) [`00c5a1b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a1b0.md) [`00c5c740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c740.md) [`00c5c750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c750.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c59450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59450.md) [`00c5a440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a440.md) [`00c5c9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9d0.md) [`00c5c9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 94.74% / 新版 94.74%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bfb794",
      "incomplete_value": false,
      "site": "00bfb798",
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
            "const:78e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfb510",
      "incomplete_value": false,
      "site": "00bfb514",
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
            "const:819:8"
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
      "00bfb794",
      "PARAM",
      [
        "storage",
        "002b1819",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bfb794",
      "PARAM",
      [
        "storage",
        "002b178e",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfb514`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb4cc.md#insn-00bfb514) · [`00bfb4e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb4cc.md#insn-00bfb4e0) · [`00bfb4f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb4cc.md#insn-00bfb4f0)
- 新版 [`00bfb798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb750.md#insn-00bfb798) · [`00bfb764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb750.md#insn-00bfb764) · [`00bfb774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb750.md#insn-00bfb774)

~~~diff
- 00bfb514 ["INT_ADD", "register:40f0:8", ["const:bfb514:8", "const:4:8"]]
- 00bfb514 ["CALL", null, ["callee:00c59450:8"]]
+ 00bfb798 ["INT_ADD", "register:40f0:8", ["const:bfb798:8", "const:4:8"]]
+ 00bfb798 ["CALL", null, ["callee:00c59450:8"]]
- 00bfb514 bytes 2b770194
+ 00bfb798 bytes 2e770194
- 00bfb4e0 ["INT_ADD", "register:40f0:8", ["const:bfb4e0:8", "const:4:8"]]
- 00bfb4e0 ["CALL", null, ["callee:00c5c9d0:8"]]
+ 00bfb764 ["INT_ADD", "register:40f0:8", ["const:bfb764:8", "const:4:8"]]
+ 00bfb764 ["CALL", null, ["callee:00c5c9d0:8"]]
- 00bfb4e0 bytes 98840194
+ 00bfb764 bytes 9b840194
- 00bfb4f0 ["INT_ADD", "register:40f0:8", ["const:bfb4f0:8", "const:4:8"]]
- 00bfb4f0 ["CALL", null, ["callee:00c5a440:8"]]
+ 00bfb774 ["INT_ADD", "register:40f0:8", ["const:bfb774:8", "const:4:8"]]
+ 00bfb774 ["CALL", null, ["callee:00c5a440:8"]]
- 00bfb4f0 bytes 307b0194
+ 00bfb774 bytes 337b0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-31451b69145494d92c1b5daf9936952a"></a>

### [`00bfb53c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb53c.md) → [`00bfb7c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb7c0.md) _ZNSt6__ndk121recursive_timed_mutexD1Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c58f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f00.md) [`00c59170`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59170.md) [`00c591c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591c0.md) [`00c5c740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c740.md) [`00c5c750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c750.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c59190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59190.md) [`00c59400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59400.md) [`00c59450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59450.md) [`00c5c9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9d0.md) [`00c5c9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 94.74% / 新版 94.74%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bfb804",
      "incomplete_value": false,
      "site": "00bfb808",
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
            "const:78e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfb580",
      "incomplete_value": false,
      "site": "00bfb584",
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
            "const:819:8"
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
      "00bfb804",
      "PARAM",
      [
        "storage",
        "002b1819",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bfb804",
      "PARAM",
      [
        "storage",
        "002b178e",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfb584`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb53c.md#insn-00bfb584) · [`00bfb550`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb53c.md#insn-00bfb550) · [`00bfb55c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb53c.md#insn-00bfb55c)
- 新版 [`00bfb808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb7c0.md#insn-00bfb808) · [`00bfb7d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb7c0.md#insn-00bfb7d4) · [`00bfb7e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb7c0.md#insn-00bfb7e0)

~~~diff
- 00bfb584 ["INT_ADD", "register:40f0:8", ["const:bfb584:8", "const:4:8"]]
- 00bfb584 ["CALL", null, ["callee:00c59450:8"]]
+ 00bfb808 ["INT_ADD", "register:40f0:8", ["const:bfb808:8", "const:4:8"]]
+ 00bfb808 ["CALL", null, ["callee:00c59450:8"]]
- 00bfb584 bytes 0f770194
+ 00bfb808 bytes 12770194
- 00bfb550 ["INT_ADD", "register:40f0:8", ["const:bfb550:8", "const:4:8"]]
- 00bfb550 ["CALL", null, ["callee:00c5c9d0:8"]]
+ 00bfb7d4 ["INT_ADD", "register:40f0:8", ["const:bfb7d4:8", "const:4:8"]]
+ 00bfb7d4 ["CALL", null, ["callee:00c5c9d0:8"]]
- 00bfb550 bytes 7c840194
+ 00bfb7d4 bytes 7f840194
- 00bfb55c ["INT_ADD", "register:40f0:8", ["const:bfb55c:8", "const:4:8"]]
- 00bfb55c ["CALL", null, ["callee:00c5c9e0:8"]]
+ 00bfb7e0 ["INT_ADD", "register:40f0:8", ["const:bfb7e0:8", "const:4:8"]]
+ 00bfb7e0 ["CALL", null, ["callee:00c5c9e0:8"]]
- 00bfb55c bytes 7d840194
+ 00bfb7e0 bytes 80840194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-94bc5a6e0918194aaa04598b50cd1092"></a>

### [`00bfb590`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb590.md) → [`00bfb814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb814.md) _ZNSt6__ndk121recursive_timed_mutex4lockEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591c0.md) [`00c59520`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59520.md) [`00c596c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c596c0.md) [`00c5c740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c740.md) [`00c5c750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c750.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c59450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59450.md) [`00c597b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c597b0.md) [`00c59950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59950.md) [`00c5c9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9d0.md) [`00c5c9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.92% / 新版 95.92%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bfb8c0",
      "incomplete_value": false,
      "site": "00bfb8c4",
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
            "const:78e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfb63c",
      "incomplete_value": false,
      "site": "00bfb640",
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
            "const:819:8"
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
      "definition_site": "00bfb8cc",
      "incomplete_value": false,
      "site": "00bfb8d4",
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
            "const:dba:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfb648",
      "incomplete_value": false,
      "site": "00bfb650",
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
            "const:e45:8"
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
      "00bfb8c0",
      "PARAM",
      [
        "storage",
        "002b1819",
        null,
        "string"
      ]
    ],
    [
      "00bfb8cc",
      "PARAM",
      [
        "storage",
        "002a3e45",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bfb8c0",
      "PARAM",
      [
        "storage",
        "002b178e",
        null,
        "string"
      ]
    ],
    [
      "00bfb8cc",
      "PARAM",
      [
        "storage",
        "002a3dba",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfb640`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb590.md#insn-00bfb640) · [`00bfb650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb590.md#insn-00bfb650) · [`00bfb5a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb590.md#insn-00bfb5a8)
- 新版 [`00bfb8c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb814.md#insn-00bfb8c4) · [`00bfb8d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb814.md#insn-00bfb8d4) · [`00bfb82c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb814.md#insn-00bfb82c)

~~~diff
- 00bfb640 ["INT_ADD", "register:40f0:8", ["const:bfb640:8", "const:4:8"]]
- 00bfb640 ["CALL", null, ["callee:00c59450:8"]]
+ 00bfb8c4 ["INT_ADD", "register:40f0:8", ["const:bfb8c4:8", "const:4:8"]]
+ 00bfb8c4 ["CALL", null, ["callee:00c59450:8"]]
- 00bfb640 bytes e0760194
+ 00bfb8c4 bytes e3760194
- 00bfb650 ["INT_ADD", "register:40f0:8", ["const:bfb650:8", "const:4:8"]]
- 00bfb650 ["CALL", null, ["callee:00c59450:8"]]
+ 00bfb8d4 ["INT_ADD", "register:40f0:8", ["const:bfb8d4:8", "const:4:8"]]
+ 00bfb8d4 ["CALL", null, ["callee:00c59450:8"]]
- 00bfb650 bytes dc760194
+ 00bfb8d4 bytes df760194
- 00bfb5a8 ["INT_ADD", "register:40f0:8", ["const:bfb5a8:8", "const:4:8"]]
- 00bfb5a8 ["CALL", null, ["callee:00c59950:8"]]
+ 00bfb82c ["INT_ADD", "register:40f0:8", ["const:bfb82c:8", "const:4:8"]]
+ 00bfb82c ["CALL", null, ["callee:00c59950:8"]]
- 00bfb5a8 bytes 46780194
+ 00bfb82c bytes 49780194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7e2227c6311768b1ff00cbbb95782e5a"></a>

### [`00bfb6f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb6f8.md) → [`00bfb97c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb97c.md) _ZNSt6__ndk121recursive_timed_mutex6unlockEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c591c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591c0.md) [`00c5a1b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a1b0.md) [`00c5c740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c740.md) [`00c5c750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c750.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c59450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59450.md) [`00c5a440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a440.md) [`00c5c9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9d0.md) [`00c5c9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9e0.md)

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
      "definition_site": "00bfb9e4",
      "incomplete_value": false,
      "site": "00bfb9e8",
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
            "const:78e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfb760",
      "incomplete_value": false,
      "site": "00bfb764",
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
            "const:819:8"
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
      "00bfb9e4",
      "PARAM",
      [
        "storage",
        "002b1819",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bfb9e4",
      "PARAM",
      [
        "storage",
        "002b178e",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfb764`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb6f8.md#insn-00bfb764) · [`00bfb70c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb6f8.md#insn-00bfb70c) · [`00bfb728`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb6f8.md#insn-00bfb728)
- 新版 [`00bfb9e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb97c.md#insn-00bfb9e8) · [`00bfb990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb97c.md#insn-00bfb990) · [`00bfb9ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb97c.md#insn-00bfb9ac)

~~~diff
- 00bfb764 ["INT_ADD", "register:40f0:8", ["const:bfb764:8", "const:4:8"]]
- 00bfb764 ["CALL", null, ["callee:00c59450:8"]]
+ 00bfb9e8 ["INT_ADD", "register:40f0:8", ["const:bfb9e8:8", "const:4:8"]]
+ 00bfb9e8 ["CALL", null, ["callee:00c59450:8"]]
- 00bfb764 bytes 97760194
+ 00bfb9e8 bytes 9a760194
- 00bfb70c ["INT_ADD", "register:40f0:8", ["const:bfb70c:8", "const:4:8"]]
- 00bfb70c ["CALL", null, ["callee:00c5c9d0:8"]]
+ 00bfb990 ["INT_ADD", "register:40f0:8", ["const:bfb990:8", "const:4:8"]]
+ 00bfb990 ["CALL", null, ["callee:00c5c9d0:8"]]
- 00bfb70c bytes 0d840194
+ 00bfb990 bytes 10840194
- 00bfb728 ["INT_ADD", "register:40f0:8", ["const:bfb728:8", "const:4:8"]]
- 00bfb728 ["CALL", null, ["callee:00c5c9e0:8"]]
+ 00bfb9ac ["INT_ADD", "register:40f0:8", ["const:bfb9ac:8", "const:4:8"]]
+ 00bfb9ac ["CALL", null, ["callee:00c5c9e0:8"]]
- 00bfb728 bytes 0a840194
+ 00bfb9ac bytes 0d840194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-afe967c2a5cd007d130a5e2edb8ff65c"></a>

### [`00bfb794`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb794.md) → [`00bfba18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfba18.md) _ZNSt6__ndk16thread4joinEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c59210`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59210.md) · 呼出先 2件 [`00c591c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591c0.md) [`00c5e6e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e6e0.md)
- 新版 呼出元 1件 [`00c594a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c594a0.md) · 呼出先 2件 [`00c59450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59450.md) [`00c5e970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e970.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 94.74% / 新版 94.74%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bfba5c",
      "incomplete_value": false,
      "site": "00bfba60",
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
            "const:2cb:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfb7d8",
      "incomplete_value": false,
      "site": "00bfb7dc",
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
            "const:3e3:8"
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
      "00bfba5c",
      "PARAM",
      [
        "storage",
        "002a63e3",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bfba5c",
      "PARAM",
      [
        "storage",
        "002a62cb",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfb7dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb794.md#insn-00bfb7dc) · [`00bfb7b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb794.md#insn-00bfb7b4) · [`00bfb7d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb794.md#insn-00bfb7d8)
- 新版 [`00bfba60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfba18.md#insn-00bfba60) · [`00bfba38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfba18.md#insn-00bfba38) · [`00bfba5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfba18.md#insn-00bfba5c)

~~~diff
- 00bfb7dc ["INT_ADD", "register:40f0:8", ["const:bfb7dc:8", "const:4:8"]]
- 00bfb7dc ["CALL", null, ["callee:00c59450:8"]]
+ 00bfba60 ["INT_ADD", "register:40f0:8", ["const:bfba60:8", "const:4:8"]]
+ 00bfba60 ["CALL", null, ["callee:00c59450:8"]]
- 00bfb7dc bytes 79760194
+ 00bfba60 bytes 7c760194
- 00bfb7b4 ["INT_ADD", "register:40f0:8", ["const:bfb7b4:8", "const:4:8"]]
- 00bfb7b4 ["CALL", null, ["callee:00c5e970:8"]]
+ 00bfba38 ["INT_ADD", "register:40f0:8", ["const:bfba38:8", "const:4:8"]]
+ 00bfba38 ["CALL", null, ["callee:00c5e970:8"]]
- 00bfb7b4 bytes cb8b0194
+ 00bfba38 bytes ce8b0194
- 00bfb7d8 ["COPY", "tmp:0:8", ["const:3e3:8"]]
- 00bfb7d8 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 00bfb7d8 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 00bfb7d8 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 00bfba5c ["COPY", "tmp:0:8", ["const:2cb:8"]]
+ 00bfba5c ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 00bfba5c ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 00bfba5c ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 00bfb7d8 bytes 218c0f91
+ 00bfba5c bytes 212c0b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c7978213c55eff8c7254a1f6c99afc1e"></a>

### [`00bfb7e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb7e0.md) → [`00bfba64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfba64.md) _ZNSt6__ndk16thread6detachEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c595b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c595b0.md) · 呼出先 2件 [`00c591c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591c0.md) [`00c5f320`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f320.md)
- 新版 呼出元 1件 [`00c59840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59840.md) · 呼出先 2件 [`00c59450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59450.md) [`00c5f5b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f5b0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 94.44% / 新版 94.44%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bfbaa4",
      "incomplete_value": false,
      "site": "00bfbaa8",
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
            "const:531:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfb820",
      "incomplete_value": false,
      "site": "00bfb824",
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
            "const:5bc:8"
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
      "00bfbaa4",
      "PARAM",
      [
        "storage",
        "002ae5bc",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bfbaa4",
      "PARAM",
      [
        "storage",
        "002ae531",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfb824`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb7e0.md#insn-00bfb824) · [`00bfb7fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb7e0.md#insn-00bfb7fc) · [`00bfb820`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb7e0.md#insn-00bfb820)
- 新版 [`00bfbaa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfba64.md#insn-00bfbaa8) · [`00bfba80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfba64.md#insn-00bfba80) · [`00bfbaa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfba64.md#insn-00bfbaa4)

~~~diff
- 00bfb824 ["INT_ADD", "register:40f0:8", ["const:bfb824:8", "const:4:8"]]
- 00bfb824 ["CALL", null, ["callee:00c59450:8"]]
+ 00bfbaa8 ["INT_ADD", "register:40f0:8", ["const:bfbaa8:8", "const:4:8"]]
+ 00bfbaa8 ["CALL", null, ["callee:00c59450:8"]]
- 00bfb824 bytes 67760194
+ 00bfbaa8 bytes 6a760194
- 00bfb7fc ["INT_ADD", "register:40f0:8", ["const:bfb7fc:8", "const:4:8"]]
- 00bfb7fc ["CALL", null, ["callee:00c5f5b0:8"]]
+ 00bfba80 ["INT_ADD", "register:40f0:8", ["const:bfba80:8", "const:4:8"]]
+ 00bfba80 ["CALL", null, ["callee:00c5f5b0:8"]]
- 00bfb7fc bytes c98e0194
+ 00bfba80 bytes cc8e0194
- 00bfb820 ["COPY", "tmp:0:8", ["const:5bc:8"]]
- 00bfb820 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 00bfb820 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 00bfb820 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 00bfbaa4 ["COPY", "tmp:0:8", ["const:531:8"]]
+ 00bfbaa4 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 00bfbaa4 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 00bfbaa4 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 00bfb820 bytes 21f01691
+ 00bfbaa4 bytes 21c41491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-134d1e0904a98ecbefd7a38e80f055c9"></a>

### [`00bfb8d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb8d4.md) → [`00bfbb58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbb58.md) _ZNSt6__ndk119__thread_local_dataEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c591d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591d0.md) · 呼出先 3件 [`00bfb958`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb958.md) [`00c58ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ef0.md) [`00c58f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f10.md)
- 新版 呼出元 1件 [`00c59460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59460.md) · 呼出先 3件 [`00bfbbdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbbdc.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, return_value_candidate, store_destination

命令の説明率　旧版 66.67% / 新版 66.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `return_value_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bfbbb8",
      "incomplete_value": true,
      "site": "00bfbbb8",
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
            "const:6c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfb934",
      "incomplete_value": true,
      "site": "00bfb934",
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
            "const:440:8"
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
      "definition_site": "00bfbb94",
      "incomplete_value": false,
      "site": "00bfbb98",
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
            "const:6c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfb910",
      "incomplete_value": false,
      "site": "00bfb914",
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
            "const:448:8"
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
      "definition_site": "00bfbba8",
      "incomplete_value": false,
      "site": "00bfbbac",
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
            "const:6b8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfb924",
      "incomplete_value": false,
      "site": "00bfb928",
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
            "const:438:8"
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
      "00bfbb74",
      "READ",
      [
        "storage",
        "01128448",
        null,
        "undefined1"
      ]
    ],
    [
      "00bfbb7c",
      "READ",
      [
        "storage",
        "01128440",
        null,
        "undefined8"
      ]
    ],
    [
      "00bfbb7c",
      "DATA",
      [
        "storage",
        "01128438",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bfbb74",
      "READ",
      [
        "storage",
        "011286c8",
        null,
        "undefined1"
      ]
    ],
    [
      "00bfbb7c",
      "READ",
      [
        "storage",
        "011286c0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bfbb7c",
      "DATA",
      [
        "storage",
        "011286b8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfb914`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb8d4.md#insn-00bfb914) · [`00bfb928`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb8d4.md#insn-00bfb928) · [`00bfb934`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb8d4.md#insn-00bfb934)
- 新版 [`00bfbb98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbb58.md#insn-00bfbb98) · [`00bfbbac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbb58.md#insn-00bfbbac) · [`00bfbbb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbb58.md#insn-00bfbbb8)

~~~diff
- 00bfb914 ["INT_ADD", "register:40f0:8", ["const:bfb914:8", "const:4:8"]]
- 00bfb914 ["CALL", null, ["callee:00c59180:8"]]
+ 00bfbb98 ["INT_ADD", "register:40f0:8", ["const:bfbb98:8", "const:4:8"]]
+ 00bfbb98 ["CALL", null, ["callee:00c59180:8"]]
- 00bfb914 bytes 77750194
+ 00bfbb98 bytes 7a750194
- 00bfb928 ["INT_ADD", "register:40f0:8", ["const:bfb928:8", "const:4:8"]]
- 00bfb928 ["CALL", null, ["callee:00bfbbdc:8"]]
+ 00bfbbac ["INT_ADD", "register:40f0:8", ["const:bfbbac:8", "const:4:8"]]
+ 00bfbbac ["CALL", null, ["callee:00bfbbdc:8"]]
- 00bfb928 bytes 0c000094
+ 00bfbbac bytes 0c000094
- 00bfb934 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:440:8"]]
- 00bfb934 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4098:8"]]
+ 00bfbbb8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:6c0:8"]]
+ 00bfbbb8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4098:8"]]
- 00bfb934 bytes 932202f9
+ 00bfbbb8 bytes 936203f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8887a38e584b0e8e133363b115e8e05e"></a>

### [`00bfb958`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb958.md) → [`00bfbbdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbbdc.md) FUN_00bfbbdc

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00bfb8d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb8d4.md) · 呼出先 3件 [`00bfbd0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfbd0c.md) [`00c591c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591c0.md) [`00c5b3a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b3a0.md)
- 新版 呼出元 1件 [`00bfbb58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbb58.md) · 呼出先 3件 [`00bfbf90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbf90.md) [`00c59450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59450.md) [`00c5b630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b630.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 92.31% / 新版 92.31%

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
      "definition_site": "00bfbbec",
      "incomplete_value": false,
      "site": "00bfbbf0",
      "value": [
        "leaf",
        "const:bfbf90:8"
      ]
    },
    "old": {
      "definition_site": "00bfb968",
      "incomplete_value": false,
      "site": "00bfb96c",
      "value": [
        "leaf",
        "const:bfbd0c:8"
      ]
    },
    "ordinal": 0,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bfbc08",
      "incomplete_value": false,
      "site": "00bfbc0c",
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
            "const:de3:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfb984",
      "incomplete_value": false,
      "site": "00bfb988",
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
            "const:e6e:8"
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
      "00bfbbec",
      "PARAM",
      [
        "storage",
        "00bfbd0c",
        null,
        null
      ]
    ],
    [
      "00bfbc08",
      "PARAM",
      [
        "storage",
        "002a3e6e",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bfbbec",
      "PARAM",
      [
        "storage",
        "00bfbf90",
        null,
        null
      ]
    ],
    [
      "00bfbc08",
      "PARAM",
      [
        "storage",
        "002a3de3",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfb96c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb958.md#insn-00bfb96c) · [`00bfb988`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb958.md#insn-00bfb988) · [`00bfb968`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb958.md#insn-00bfb968)
- 新版 [`00bfbbf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbbdc.md#insn-00bfbbf0) · [`00bfbc0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbbdc.md#insn-00bfbc0c) · [`00bfbbec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbbdc.md#insn-00bfbbec)

~~~diff
- 00bfb96c ["INT_ADD", "register:40f0:8", ["const:bfb96c:8", "const:4:8"]]
- 00bfb96c ["CALL", null, ["callee:00c5b630:8"]]
+ 00bfbbf0 ["INT_ADD", "register:40f0:8", ["const:bfbbf0:8", "const:4:8"]]
+ 00bfbbf0 ["CALL", null, ["callee:00c5b630:8"]]
- 00bfb96c bytes 8d7e0194
+ 00bfbbf0 bytes 907e0194
- 00bfb988 ["INT_ADD", "register:40f0:8", ["const:bfb988:8", "const:4:8"]]
- 00bfb988 ["CALL", null, ["callee:00c59450:8"]]
+ 00bfbc0c ["INT_ADD", "register:40f0:8", ["const:bfbc0c:8", "const:4:8"]]
+ 00bfbc0c ["CALL", null, ["callee:00c59450:8"]]
- 00bfb988 bytes 0e760194
+ 00bfbc0c bytes 11760194
- 00bfb968 ["COPY", "register:4008:8", ["const:bfbd0c:8"]]
+ 00bfbbec ["COPY", "register:4008:8", ["const:bfbf90:8"]]
- 00bfb968 bytes 211d0010
+ 00bfbbec bytes 211d0010
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f95fa0df64507d15afebe23176649431"></a>

### [`00bfbcdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfbcdc.md) → [`00bfbf60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbf60.md) FUN_00bfbf60

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00bfba58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfba58.md) · 呼出先 1件 [`0043bad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bad8.md)
- 新版 呼出元 1件 [`00bfbcdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbcdc.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)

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
      "definition_site": "00bfbf70",
      "incomplete_value": false,
      "site": "00bfbf74",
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
      "definition_site": "00bfbcec",
      "incomplete_value": false,
      "site": "00bfbcf0",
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
      "00bfbf70",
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
      "00bfbf70",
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

- 旧版 [`00bfbcf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfbcdc.md#insn-00bfbcf0) · [`00bfbce8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfbcdc.md#insn-00bfbce8) · [`00bfbcec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfbcdc.md#insn-00bfbcec)
- 新版 [`00bfbf74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbf60.md#insn-00bfbf74) · [`00bfbf6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbf60.md#insn-00bfbf6c) · [`00bfbf70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbf60.md#insn-00bfbf70)

~~~diff
- 00bfbcf0 ["INT_ADD", "register:40f0:8", ["const:bfbcf0:8", "const:4:8"]]
- 00bfbcf0 ["CALL", null, ["callee:0043bae8:8"]]
+ 00bfbf74 ["INT_ADD", "register:40f0:8", ["const:bfbf74:8", "const:4:8"]]
+ 00bfbf74 ["CALL", null, ["callee:0043bae8:8"]]
- 00bfbcf0 bytes 7affe097
+ 00bfbf74 bytes ddfee097
- 00bfbce8 ["COPY", "register:4000:8", ["const:2b8000:8"]]
+ 00bfbf6c ["COPY", "register:4000:8", ["const:2b7000:8"]]
- 00bfbce8 bytes e0b5ffb0
+ 00bfbf6c bytes e0b5ff90
- 00bfbcec ["COPY", "tmp:0:8", ["const:5b:8"]]
- 00bfbcec ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bfbcec ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bfbcec ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bfbf70 ["COPY", "tmp:0:8", ["const:fc7:8"]]
+ 00bfbf70 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bfbf70 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bfbf70 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bfbcec bytes 006c0191
+ 00bfbf70 bytes 001c3f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a1436173e0b31e4b9db0b5a90179560e"></a>

### [`00bfbcf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfbcf4.md) → [`00bfbf78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbf78.md) FUN_00bfbf78

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00bfbb54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfbb54.md) · 呼出先 1件 [`0043bad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bad8.md)
- 新版 呼出元 1件 [`00bfbdd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbdd8.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)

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
      "definition_site": "00bfbf88",
      "incomplete_value": false,
      "site": "00bfbf8c",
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
      "definition_site": "00bfbd04",
      "incomplete_value": false,
      "site": "00bfbd08",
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
      "00bfbf88",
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
      "00bfbf88",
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

- 旧版 [`00bfbd08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfbcf4.md#insn-00bfbd08) · [`00bfbd00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfbcf4.md#insn-00bfbd00) · [`00bfbd04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfbcf4.md#insn-00bfbd04)
- 新版 [`00bfbf8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbf78.md#insn-00bfbf8c) · [`00bfbf84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbf78.md#insn-00bfbf84) · [`00bfbf88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbf78.md#insn-00bfbf88)

~~~diff
- 00bfbd08 ["INT_ADD", "register:40f0:8", ["const:bfbd08:8", "const:4:8"]]
- 00bfbd08 ["CALL", null, ["callee:0043bae8:8"]]
+ 00bfbf8c ["INT_ADD", "register:40f0:8", ["const:bfbf8c:8", "const:4:8"]]
+ 00bfbf8c ["CALL", null, ["callee:0043bae8:8"]]
- 00bfbd08 bytes 74ffe097
+ 00bfbf8c bytes d7fee097
- 00bfbd00 ["COPY", "register:4000:8", ["const:2b8000:8"]]
+ 00bfbf84 ["COPY", "register:4000:8", ["const:2b7000:8"]]
- 00bfbd00 bytes e0b5ffb0
+ 00bfbf84 bytes e0b5ff90
- 00bfbd04 ["COPY", "tmp:0:8", ["const:5b:8"]]
- 00bfbd04 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bfbd04 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bfbd04 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bfbf88 ["COPY", "tmp:0:8", ["const:fc7:8"]]
+ 00bfbf88 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bfbf88 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bfbf88 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bfbd04 bytes 006c0191
+ 00bfbf88 bytes 001c3f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-62016ed0d0e8f9244bc96428a90fe2b3"></a>

### [`00bfbd44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfbd44.md) → [`00bfbfc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbfc8.md) _ZNSt6__ndk113random_deviceC2ERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c59440`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59440.md) · 呼出先 4件 [`00c59150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59150.md) [`00c59160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59160.md) [`00c591c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591c0.md) [`00c5e6b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e6b0.md)
- 新版 呼出元 1件 [`00c596d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c596d0.md) · 呼出先 4件 [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c59450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59450.md) [`00c5e940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e940.md)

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
      "definition_site": "00bfc024",
      "incomplete_value": false,
      "site": "00bfc034",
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
            "const:9f2:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfbda0",
      "incomplete_value": false,
      "site": "00bfbdb0",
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
            "const:b11:8"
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
      "00bfc024",
      "PARAM",
      [
        "storage",
        "002b4b11",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bfc024",
      "PARAM",
      [
        "storage",
        "002b49f2",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfbdb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfbd44.md#insn-00bfbdb0) · [`00bfbd74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfbd44.md#insn-00bfbd74) · [`00bfbd94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfbd44.md#insn-00bfbd94)
- 新版 [`00bfc034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbfc8.md#insn-00bfc034) · [`00bfbff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbfc8.md#insn-00bfbff8) · [`00bfc018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbfc8.md#insn-00bfc018)

~~~diff
- 00bfbdb0 ["INT_ADD", "register:40f0:8", ["const:bfbdb0:8", "const:4:8"]]
- 00bfbdb0 ["CALL", null, ["callee:00c593e0:8"]]
+ 00bfc034 ["INT_ADD", "register:40f0:8", ["const:bfc034:8", "const:4:8"]]
+ 00bfc034 ["CALL", null, ["callee:00c593e0:8"]]
- 00bfbdb0 bytes e8740194
+ 00bfc034 bytes eb740194
- 00bfbd74 ["INT_ADD", "register:40f0:8", ["const:bfbd74:8", "const:4:8"]]
- 00bfbd74 ["CALL", null, ["callee:00c5e940:8"]]
+ 00bfbff8 ["INT_ADD", "register:40f0:8", ["const:bfbff8:8", "const:4:8"]]
+ 00bfbff8 ["CALL", null, ["callee:00c5e940:8"]]
- 00bfbd74 bytes 4f8a0194
+ 00bfbff8 bytes 528a0194
- 00bfbd94 ["INT_ADD", "register:40f0:8", ["const:bfbd94:8", "const:4:8"]]
- 00bfbd94 ["CALL", null, ["callee:00c593f0:8"]]
+ 00bfc018 ["INT_ADD", "register:40f0:8", ["const:bfc018:8", "const:4:8"]]
+ 00bfc018 ["CALL", null, ["callee:00c593f0:8"]]
- 00bfbd94 bytes f3740194
+ 00bfc018 bytes f6740194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bdc82a864f0e8c1fe3c1b04f41d086d0"></a>

### [`00bfbe0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfbe0c.md) → [`00bfc090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc090.md) _ZNSt6__ndk113random_deviceclEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c59450`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59450.md) · 呼出先 3件 [`00c59160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59160.md) [`00c591c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591c0.md) [`00c5e6f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e6f0.md)
- 新版 呼出元 1件 [`00c596e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c596e0.md) · 呼出先 3件 [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c59450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59450.md) [`00c5e980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e980.md)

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
      "definition_site": "00bfc10c",
      "incomplete_value": false,
      "site": "00bfc110",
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
            "const:d29:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfbe88",
      "incomplete_value": false,
      "site": "00bfbe8c",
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
            "const:dbd:8"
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
      "definition_site": "00bfc118",
      "incomplete_value": false,
      "site": "00bfc120",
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
            "const:491:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfbe94",
      "incomplete_value": false,
      "site": "00bfbe9c",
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
            "const:51c:8"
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
      "00bfc10c",
      "PARAM",
      [
        "storage",
        "002b8dbd",
        null,
        "string"
      ]
    ],
    [
      "00bfc118",
      "PARAM",
      [
        "storage",
        "002ac51c",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bfc10c",
      "PARAM",
      [
        "storage",
        "002b8d29",
        null,
        "string"
      ]
    ],
    [
      "00bfc118",
      "PARAM",
      [
        "storage",
        "002ac491",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfbe8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfbe0c.md#insn-00bfbe8c) · [`00bfbe9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfbe0c.md#insn-00bfbe9c) · [`00bfbe30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfbe0c.md#insn-00bfbe30)
- 新版 [`00bfc110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc090.md#insn-00bfc110) · [`00bfc120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc090.md#insn-00bfc120) · [`00bfc0b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc090.md#insn-00bfc0b4)

~~~diff
- 00bfbe8c ["INT_ADD", "register:40f0:8", ["const:bfbe8c:8", "const:4:8"]]
- 00bfbe8c ["CALL", null, ["callee:00c59450:8"]]
+ 00bfc110 ["INT_ADD", "register:40f0:8", ["const:bfc110:8", "const:4:8"]]
+ 00bfc110 ["CALL", null, ["callee:00c59450:8"]]
- 00bfbe8c bytes cd740194
+ 00bfc110 bytes d0740194
- 00bfbe9c ["INT_ADD", "register:40f0:8", ["const:bfbe9c:8", "const:4:8"]]
- 00bfbe9c ["CALL", null, ["callee:00c59450:8"]]
+ 00bfc120 ["INT_ADD", "register:40f0:8", ["const:bfc120:8", "const:4:8"]]
+ 00bfc120 ["CALL", null, ["callee:00c59450:8"]]
- 00bfbe9c bytes c9740194
+ 00bfc120 bytes cc740194
- 00bfbe30 ["INT_ADD", "register:40f0:8", ["const:bfbe30:8", "const:4:8"]]
- 00bfbe30 ["CALL", null, ["callee:00c593f0:8"]]
+ 00bfc0b4 ["INT_ADD", "register:40f0:8", ["const:bfc0b4:8", "const:4:8"]]
+ 00bfc0b4 ["CALL", null, ["callee:00c593f0:8"]]
- 00bfbe30 bytes cc740194
+ 00bfc0b4 bytes cf740194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c27927fadabd3800fe031884ebd62f68"></a>

### [`00bfbf7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfbf7c.md) → [`00bfc200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc200.md) _ZNSt6__ndk117iostream_categoryEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ef0.md) [`00c58f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f10.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bfc234",
      "incomplete_value": false,
      "site": "00bfc238",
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
            "const:6d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfbfb0",
      "incomplete_value": false,
      "site": "00bfbfb4",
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
            "const:450:8"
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
      "definition_site": "00bfc244",
      "incomplete_value": false,
      "site": "00bfc248",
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
            "const:6d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfbfc0",
      "incomplete_value": false,
      "site": "00bfbfc4",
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
            "const:450:8"
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00bfc220",
      "incomplete_value": false,
      "site": "00bfc22c",
      "value": [
        "leaf",
        "const:ca5b30:8"
      ]
    },
    "old": {
      "definition_site": "00bfbf9c",
      "incomplete_value": false,
      "site": "00bfbfa8",
      "value": [
        "leaf",
        "const:ca58a0:8"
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
      "00bfc214",
      "READ",
      [
        "storage",
        "01128450",
        null,
        "undefined1"
      ]
    ],
    [
      "00bfc220",
      "DATA",
      [
        "storage",
        "00ca58a0",
        null,
        "pointer"
      ]
    ],
    [
      "00bfc234",
      "PARAM",
      [
        "storage",
        "01128450",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bfc214",
      "READ",
      [
        "storage",
        "011286d0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bfc220",
      "DATA",
      [
        "storage",
        "00ca5b30",
        null,
        "pointer"
      ]
    ],
    [
      "00bfc234",
      "PARAM",
      [
        "storage",
        "011286d0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfbfb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfbf7c.md#insn-00bfbfb4) · [`00bfbfc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfbf7c.md#insn-00bfbfc4) · [`00bfbf8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfbf7c.md#insn-00bfbf8c)
- 新版 [`00bfc238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc200.md#insn-00bfc238) · [`00bfc248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc200.md#insn-00bfc248) · [`00bfc210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc200.md#insn-00bfc210)

~~~diff
- 00bfbfb4 ["INT_ADD", "register:40f0:8", ["const:bfbfb4:8", "const:4:8"]]
- 00bfbfb4 ["CALL", null, ["callee:00c59180:8"]]
+ 00bfc238 ["INT_ADD", "register:40f0:8", ["const:bfc238:8", "const:4:8"]]
+ 00bfc238 ["CALL", null, ["callee:00c59180:8"]]
- 00bfbfb4 bytes cf730194
+ 00bfc238 bytes d2730194
- 00bfbfc4 ["INT_ADD", "register:40f0:8", ["const:bfbfc4:8", "const:4:8"]]
- 00bfbfc4 ["CALL", null, ["callee:00c591a0:8"]]
+ 00bfc248 ["INT_ADD", "register:40f0:8", ["const:bfc248:8", "const:4:8"]]
+ 00bfc248 ["CALL", null, ["callee:00c591a0:8"]]
- 00bfbfc4 bytes d3730194
+ 00bfc248 bytes d6730194
- 00bfbf8c ["COPY", "tmp:0:8", ["const:450:8"]]
- 00bfbf8c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bfbf8c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bfbf8c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bfc210 ["COPY", "tmp:0:8", ["const:6d0:8"]]
+ 00bfc210 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bfc210 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bfc210 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bfbf8c bytes 08411191
+ 00bfc210 bytes 08411b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1725700b3535189bfaff60b8e4d76af8"></a>

### [`00bfc184`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfc184.md) → [`00bfc408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc408.md) _ZNSt6__ndk18ios_base6xallocEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c54d30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c54fc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54fc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 90.00% / 新版 90.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bfc41c",
      "incomplete_value": true,
      "site": "00bfc420",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e28:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfc198",
      "incomplete_value": true,
      "site": "00bfc19c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b98:8"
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
      "00bfc41c",
      "READ",
      [
        "storage",
        "00c9cb98",
        null,
        "pointer"
      ]
    ],
    [
      "00bfc41c",
      "PARAM",
      [
        "storage",
        "01128458",
        "_ZNSt6__ndk18ios_base9__xindex_E",
        "undefined4"
      ]
    ]
  ],
  "added": [
    [
      "00bfc41c",
      "READ",
      [
        "storage",
        "00c9ce28",
        null,
        "pointer"
      ]
    ],
    [
      "00bfc41c",
      "PARAM",
      [
        "storage",
        "011286d8",
        "_ZNSt6__ndk18ios_base9__xindex_E",
        "undefined4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfc19c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfc184.md#insn-00bfc19c) · [`00bfc198`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfc184.md#insn-00bfc198)
- 新版 [`00bfc420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc408.md#insn-00bfc420) · [`00bfc41c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc408.md#insn-00bfc41c)

~~~diff
- 00bfc19c ["INT_ADD", "register:40f0:8", ["const:bfc19c:8", "const:4:8"]]
- 00bfc19c ["CALL", null, ["callee:00c54fc0:8"]]
+ 00bfc420 ["INT_ADD", "register:40f0:8", ["const:bfc420:8", "const:4:8"]]
+ 00bfc420 ["CALL", null, ["callee:00c54fc0:8"]]
- 00bfc19c bytes e5620194
+ 00bfc420 bytes e8620194
- 00bfc198 ["INT_ADD", "tmp:0:8", ["register:4008:8", "const:b98:8"]]
- 00bfc198 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bfc41c ["INT_ADD", "tmp:0:8", ["register:4008:8", "const:e28:8"]]
+ 00bfc41c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bfc198 bytes 21cc45f9
+ 00bfc41c bytes 211447f9
~~~


<a id="compare-0fd0f6ab8d25ad4ae9247a4a14cad284"></a>

### [`00bfc1ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfc1ac.md) → [`00bfc430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc430.md) _ZNSt6__ndk18ios_base5iwordEi

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00bfc5d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfc5d4.md) [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00bfc858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc858.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 95.65% / 新版 95.65%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bfc530",
      "incomplete_value": false,
      "site": "00bfc530",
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
            "const:6e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfc2ac",
      "incomplete_value": false,
      "site": "00bfc2ac",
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
            "const:460:8"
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
      "definition_site": "00bfc53c",
      "incomplete_value": false,
      "site": "00bfc540",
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
            "const:51a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfc2b8",
      "incomplete_value": false,
      "site": "00bfc2bc",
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
            "const:632:8"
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
      "00bfc52c",
      "DATA",
      [
        "storage",
        "01128460",
        null,
        "undefined8"
      ]
    ],
    [
      "00bfc530",
      "WRITE",
      [
        "storage",
        "01128460",
        null,
        "undefined8"
      ]
    ],
    [
      "00bfc53c",
      "PARAM",
      [
        "storage",
        "002a7632",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bfc52c",
      "DATA",
      [
        "storage",
        "011286e0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bfc530",
      "WRITE",
      [
        "storage",
        "011286e0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bfc53c",
      "PARAM",
      [
        "storage",
        "002a751a",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfc2bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfc1ac.md#insn-00bfc2bc) · [`00bfc204`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfc1ac.md#insn-00bfc204) · [`00bfc254`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfc1ac.md#insn-00bfc254)
- 新版 [`00bfc540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc430.md#insn-00bfc540) · [`00bfc488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc430.md#insn-00bfc488) · [`00bfc4d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc430.md#insn-00bfc4d8)

~~~diff
- 00bfc2bc ["INT_ADD", "register:40f0:8", ["const:bfc2bc:8", "const:4:8"]]
- 00bfc2bc ["CALL", null, ["callee:00bfc858:8"]]
+ 00bfc540 ["INT_ADD", "register:40f0:8", ["const:bfc540:8", "const:4:8"]]
+ 00bfc540 ["CALL", null, ["callee:00bfc858:8"]]
- 00bfc2bc bytes c6000094
+ 00bfc540 bytes c6000094
- 00bfc204 ["INT_ADD", "register:40f0:8", ["const:bfc204:8", "const:4:8"]]
- 00bfc204 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00bfc488 ["INT_ADD", "register:40f0:8", ["const:bfc488:8", "const:4:8"]]
+ 00bfc488 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00bfc204 bytes cf7b0194
+ 00bfc488 bytes d27b0194
- 00bfc254 ["INT_ADD", "register:40f0:8", ["const:bfc254:8", "const:4:8"]]
- 00bfc254 ["CALL", null, ["callee:00c593c0:8"]]
+ 00bfc4d8 ["INT_ADD", "register:40f0:8", ["const:bfc4d8:8", "const:4:8"]]
+ 00bfc4d8 ["CALL", null, ["callee:00c593c0:8"]]
- 00bfc254 bytes b7730194
+ 00bfc4d8 bytes ba730194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2d3753db562744d639e797c95037df34"></a>

### [`00bfc2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfc2c0.md) → [`00bfc544`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc544.md) _ZNSt6__ndk18ios_base5pwordEi

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00bfc5d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfc5d4.md) [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00bfc858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc858.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 95.65% / 新版 95.65%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bfc644",
      "incomplete_value": false,
      "site": "00bfc644",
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
            "const:6e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfc3c0",
      "incomplete_value": false,
      "site": "00bfc3c0",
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
            "const:468:8"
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
      "definition_site": "00bfc650",
      "incomplete_value": false,
      "site": "00bfc654",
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
            "const:51a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfc3cc",
      "incomplete_value": false,
      "site": "00bfc3d0",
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
            "const:632:8"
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
      "00bfc640",
      "DATA",
      [
        "storage",
        "01128468",
        null,
        "undefined8"
      ]
    ],
    [
      "00bfc644",
      "WRITE",
      [
        "storage",
        "01128468",
        null,
        "undefined8"
      ]
    ],
    [
      "00bfc650",
      "PARAM",
      [
        "storage",
        "002a7632",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bfc640",
      "DATA",
      [
        "storage",
        "011286e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bfc644",
      "WRITE",
      [
        "storage",
        "011286e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bfc650",
      "PARAM",
      [
        "storage",
        "002a751a",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfc3d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfc2c0.md#insn-00bfc3d0) · [`00bfc318`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfc2c0.md#insn-00bfc318) · [`00bfc368`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfc2c0.md#insn-00bfc368)
- 新版 [`00bfc654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc544.md#insn-00bfc654) · [`00bfc59c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc544.md#insn-00bfc59c) · [`00bfc5ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc544.md#insn-00bfc5ec)

~~~diff
- 00bfc3d0 ["INT_ADD", "register:40f0:8", ["const:bfc3d0:8", "const:4:8"]]
- 00bfc3d0 ["CALL", null, ["callee:00bfc858:8"]]
+ 00bfc654 ["INT_ADD", "register:40f0:8", ["const:bfc654:8", "const:4:8"]]
+ 00bfc654 ["CALL", null, ["callee:00bfc858:8"]]
- 00bfc3d0 bytes 81000094
+ 00bfc654 bytes 81000094
- 00bfc318 ["INT_ADD", "register:40f0:8", ["const:bfc318:8", "const:4:8"]]
- 00bfc318 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00bfc59c ["INT_ADD", "register:40f0:8", ["const:bfc59c:8", "const:4:8"]]
+ 00bfc59c ["CALL", null, ["callee:00c5b3d0:8"]]
- 00bfc318 bytes 8a7b0194
+ 00bfc59c bytes 8d7b0194
- 00bfc368 ["INT_ADD", "register:40f0:8", ["const:bfc368:8", "const:4:8"]]
- 00bfc368 ["CALL", null, ["callee:00c593c0:8"]]
+ 00bfc5ec ["INT_ADD", "register:40f0:8", ["const:bfc5ec:8", "const:4:8"]]
+ 00bfc5ec ["CALL", null, ["callee:00c593c0:8"]]
- 00bfc368 bytes 72730194
+ 00bfc5ec bytes 75730194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-44a294df697c46621cbef75b1095c2ad"></a>

### [`00bfc3d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfc3d4.md) → [`00bfc658`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc658.md) _ZNSt6__ndk18ios_base17register_callbackEPFvNS0_5eventERS0_iEi

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00bfc5d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfc5d4.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00bfc858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc858.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.21% / 新版 98.21%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bfc730",
      "incomplete_value": false,
      "site": "00bfc734",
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
            "const:51a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfc4ac",
      "incomplete_value": false,
      "site": "00bfc4b0",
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
            "const:632:8"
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
      "00bfc730",
      "PARAM",
      [
        "storage",
        "002a7632",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bfc730",
      "PARAM",
      [
        "storage",
        "002a751a",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfc4b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfc3d4.md#insn-00bfc4b0) · [`00bfc428`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfc3d4.md#insn-00bfc428) · [`00bfc454`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfc3d4.md#insn-00bfc454)
- 新版 [`00bfc734`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc658.md#insn-00bfc734) · [`00bfc6ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc658.md#insn-00bfc6ac) · [`00bfc6d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc658.md#insn-00bfc6d8)

~~~diff
- 00bfc4b0 ["INT_ADD", "register:40f0:8", ["const:bfc4b0:8", "const:4:8"]]
- 00bfc4b0 ["CALL", null, ["callee:00bfc858:8"]]
+ 00bfc734 ["INT_ADD", "register:40f0:8", ["const:bfc734:8", "const:4:8"]]
+ 00bfc734 ["CALL", null, ["callee:00bfc858:8"]]
- 00bfc4b0 bytes 49000094
+ 00bfc734 bytes 49000094
- 00bfc428 ["INT_ADD", "register:40f0:8", ["const:bfc428:8", "const:4:8"]]
- 00bfc428 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00bfc6ac ["INT_ADD", "register:40f0:8", ["const:bfc6ac:8", "const:4:8"]]
+ 00bfc6ac ["CALL", null, ["callee:00c5b3d0:8"]]
- 00bfc428 bytes 467b0194
+ 00bfc6ac bytes 497b0194
- 00bfc454 ["INT_ADD", "register:40f0:8", ["const:bfc454:8", "const:4:8"]]
- 00bfc454 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00bfc6d8 ["INT_ADD", "register:40f0:8", ["const:bfc6d8:8", "const:4:8"]]
+ 00bfc6d8 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00bfc454 bytes 3b7b0194
+ 00bfc6d8 bytes 3e7b0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-80e280d589f64c3e45f7554fe6409393"></a>

### [`00bfc4b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfc4b4.md) → [`00bfc738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc738.md) _ZNSt6__ndk18ios_baseD1Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00c5e180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e180.md) [`00c5f390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f390.md) · 呼出先 2件 [`00c59330`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59330.md) [`00c59700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59700.md)
- 新版 呼出元 2件 [`00c5e410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e410.md) [`00c5f620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f620.md) · 呼出先 2件 [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.18% / 新版 93.18%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bfc75c",
      "incomplete_value": true,
      "site": "00bfc760",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "00bfc4d8",
      "incomplete_value": true,
      "site": "00bfc4dc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "00bfc754",
      "READ",
      [
        "storage",
        "00c9cba0",
        null,
        "pointer"
      ]
    ],
    [
      "00bfc760",
      "DATA",
      [
        "storage",
        "00c93e48",
        null,
        "undefined1[32]"
      ]
    ]
  ],
  "added": [
    [
      "00bfc754",
      "READ",
      [
        "storage",
        "00c9ce30",
        null,
        "pointer"
      ]
    ],
    [
      "00bfc760",
      "DATA",
      [
        "storage",
        "00c940d8",
        null,
        "undefined1[32]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfc4d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfc4b4.md#insn-00bfc4d0) · [`00bfc508`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfc4b4.md#insn-00bfc508) · [`00bfc51c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfc4b4.md#insn-00bfc51c)
- 新版 [`00bfc754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc738.md#insn-00bfc754) · [`00bfc78c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc738.md#insn-00bfc78c) · [`00bfc7a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc738.md#insn-00bfc7a0)

~~~diff
- 00bfc4d0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:ba0:8"]]
- 00bfc4d0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bfc754 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e30:8"]]
+ 00bfc754 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bfc4d0 bytes 08d145f9
+ 00bfc754 bytes 081947f9
- 00bfc508 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bfc508 ["INT_ADD", "register:40f0:8", ["const:bfc508:8", "const:4:8"]]
- 00bfc508 ["CALLIND", null, ["register:0:8"]]
+ 00bfc78c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bfc78c ["INT_ADD", "register:40f0:8", ["const:bfc78c:8", "const:4:8"]]
+ 00bfc78c ["CALLIND", null, ["register:0:8"]]
- 00bfc508 bytes 00013fd6
+ 00bfc78c bytes 00013fd6
- 00bfc51c ["INT_ADD", "register:40f0:8", ["const:bfc51c:8", "const:4:8"]]
- 00bfc51c ["CALL", null, ["callee:00c595c0:8"]]
+ 00bfc7a0 ["INT_ADD", "register:40f0:8", ["const:bfc7a0:8", "const:4:8"]]
+ 00bfc7a0 ["CALL", null, ["callee:00c595c0:8"]]
- 00bfc51c bytes 85730194
+ 00bfc7a0 bytes 88730194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0b9cb5070de3f91fbcb7361d709823be"></a>

### [`00bfc594`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfc594.md) → [`00bfc818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc818.md) _ZNSt6__ndk18ios_base5clearEj

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) · 呼出先 1件 [`00bfc5d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfc5d4.md)
- 新版 呼出元 1件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) · 呼出先 1件 [`00bfc858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc858.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 93.75% / 新版 93.75%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bfc850",
      "incomplete_value": false,
      "site": "00bfc854",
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
            "const:51a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bfc5cc",
      "incomplete_value": false,
      "site": "00bfc5d0",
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
            "const:632:8"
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
      "00bfc850",
      "PARAM",
      [
        "storage",
        "002a7632",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bfc850",
      "PARAM",
      [
        "storage",
        "002a751a",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bfc5d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfc594.md#insn-00bfc5d0) · [`00bfc5cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfc594.md#insn-00bfc5cc)
- 新版 [`00bfc854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc818.md#insn-00bfc854) · [`00bfc850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc818.md#insn-00bfc850)

~~~diff
- 00bfc5d0 ["INT_ADD", "register:40f0:8", ["const:bfc5d0:8", "const:4:8"]]
- 00bfc5d0 ["CALL", null, ["callee:00bfc858:8"]]
+ 00bfc854 ["INT_ADD", "register:40f0:8", ["const:bfc854:8", "const:4:8"]]
+ 00bfc854 ["CALL", null, ["callee:00bfc858:8"]]
- 00bfc5d0 bytes 01000094
+ 00bfc854 bytes 01000094
- 00bfc5cc ["COPY", "tmp:0:8", ["const:632:8"]]
- 00bfc5cc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bfc5cc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bfc5cc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bfc850 ["COPY", "tmp:0:8", ["const:51a:8"]]
+ 00bfc850 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bfc850 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bfc850 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bfc5cc bytes 00c81891
+ 00bfc850 bytes 00681491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

