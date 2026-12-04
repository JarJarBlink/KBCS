# v16.0.3 → v16.0.4 · 最優先の変更候補 (9)

[一覧の目次](README.md)

<a id="compare-da78ec833b7bfd5bedfe622eabd91993"></a>

### [`004cbc48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cb/004cbc48.md) → [`004cbc58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cbc58.md) FUN_004cbc58

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`004c162c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c1/004c162c.md) [`00530f74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00530/00530f74.md) · 呼出先 6件 [`00c38c34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38c34.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md) [`00c59ad0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59ad0.md)
- 新版 呼出元 2件 [`004c163c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c163c.md) [`00530f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530f84.md) · 呼出先 6件 [`00c38eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38eb8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c59d60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59d60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.47% / 新版 92.47%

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
      "definition_site": "004cbc84",
      "incomplete_value": true,
      "site": "004cbc8c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004cbc74",
      "incomplete_value": true,
      "site": "004cbc7c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004cbcec",
      "incomplete_value": true,
      "site": "004cbcec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004cbcdc",
      "incomplete_value": true,
      "site": "004cbcdc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004cbd80",
      "incomplete_value": true,
      "site": "004cbd88",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004cbd70",
      "incomplete_value": true,
      "site": "004cbd78",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "004cbc78",
      "READ",
      [
        "storage",
        "00c9bfd8",
        null,
        "pointer"
      ]
    ],
    [
      "004cbc8c",
      "DATA",
      [
        "storage",
        "00c67d78",
        null,
        "undefined1[128]"
      ]
    ],
    [
      "004cbcd8",
      "READ",
      [
        "storage",
        "00c9bfe8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004cbc78",
      "READ",
      [
        "storage",
        "00c9c268",
        null,
        "pointer"
      ]
    ],
    [
      "004cbc8c",
      "DATA",
      [
        "storage",
        "00c68008",
        null,
        "undefined1[128]"
      ]
    ],
    [
      "004cbcd8",
      "READ",
      [
        "storage",
        "00c9c278",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004cbd68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cb/004cbc48.md#insn-004cbd68) · [`004cbd78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cb/004cbc48.md#insn-004cbd78) · [`004cbda4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cb/004cbc48.md#insn-004cbda4)
- 新版 [`004cbd78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cbc58.md#insn-004cbd78) · [`004cbd88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cbc58.md#insn-004cbd88) · [`004cbdb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cbc58.md#insn-004cbdb4)

~~~diff
- 004cbd68 ["COPY", "register:4010:8", ["const:c9b000:8"]]
+ 004cbd78 ["COPY", "register:4010:8", ["const:c9c000:8"]]
- 004cbd68 bytes 823e0090
+ 004cbd78 bytes 823e00b0
- 004cbd78 ["INT_ADD", "register:40f0:8", ["const:4cbd78:8", "const:4:8"]]
- 004cbd78 ["CALL", null, ["callee:00c59240:8"]]
+ 004cbd88 ["INT_ADD", "register:40f0:8", ["const:4cbd88:8", "const:4:8"]]
+ 004cbd88 ["CALL", null, ["callee:00c59240:8"]]
- 004cbd78 bytes 8e341e94
+ 004cbd88 bytes 2e351e94
- 004cbda4 ["COPY", "register:4010:8", ["const:c9b000:8"]]
+ 004cbdb4 ["COPY", "register:4010:8", ["const:c9c000:8"]]
- 004cbda4 bytes 823e0090
+ 004cbdb4 bytes 823e00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-37c4f3454d760e95e51c834e583e13b8"></a>

### [`004cbdfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cb/004cbdfc.md) → [`004cbe0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cbe0c.md) FUN_004cbe0c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`004c162c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c1/004c162c.md) [`0053111c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00531/0053111c.md) · 呼出先 6件 [`00c38c34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38c34.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md) [`00c59ad0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59ad0.md)
- 新版 呼出元 2件 [`004c163c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c163c.md) [`0053112c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/0053112c.md) · 呼出先 6件 [`00c38eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38eb8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c59d60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59d60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.47% / 新版 92.47%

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
      "definition_site": "004cbe38",
      "incomplete_value": true,
      "site": "004cbe40",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004cbe28",
      "incomplete_value": true,
      "site": "004cbe30",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004cbea0",
      "incomplete_value": true,
      "site": "004cbea0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004cbe90",
      "incomplete_value": true,
      "site": "004cbe90",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004cbf34",
      "incomplete_value": true,
      "site": "004cbf3c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004cbf24",
      "incomplete_value": true,
      "site": "004cbf2c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "004cbe2c",
      "READ",
      [
        "storage",
        "00c9bfd8",
        null,
        "pointer"
      ]
    ],
    [
      "004cbe40",
      "DATA",
      [
        "storage",
        "00c67d78",
        null,
        "undefined1[128]"
      ]
    ],
    [
      "004cbe8c",
      "READ",
      [
        "storage",
        "00c9bff0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004cbe2c",
      "READ",
      [
        "storage",
        "00c9c268",
        null,
        "pointer"
      ]
    ],
    [
      "004cbe40",
      "DATA",
      [
        "storage",
        "00c68008",
        null,
        "undefined1[128]"
      ]
    ],
    [
      "004cbe8c",
      "READ",
      [
        "storage",
        "00c9c280",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004cbf1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cb/004cbdfc.md#insn-004cbf1c) · [`004cbf2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cb/004cbdfc.md#insn-004cbf2c) · [`004cbf58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cb/004cbdfc.md#insn-004cbf58)
- 新版 [`004cbf2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cbe0c.md#insn-004cbf2c) · [`004cbf3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cbe0c.md#insn-004cbf3c) · [`004cbf68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cbe0c.md#insn-004cbf68)

~~~diff
- 004cbf1c ["COPY", "register:4010:8", ["const:c9b000:8"]]
+ 004cbf2c ["COPY", "register:4010:8", ["const:c9c000:8"]]
- 004cbf1c bytes 823e0090
+ 004cbf2c bytes 823e00b0
- 004cbf2c ["INT_ADD", "register:40f0:8", ["const:4cbf2c:8", "const:4:8"]]
- 004cbf2c ["CALL", null, ["callee:00c59240:8"]]
+ 004cbf3c ["INT_ADD", "register:40f0:8", ["const:4cbf3c:8", "const:4:8"]]
+ 004cbf3c ["CALL", null, ["callee:00c59240:8"]]
- 004cbf2c bytes 21341e94
+ 004cbf3c bytes c1341e94
- 004cbf58 ["COPY", "register:4010:8", ["const:c9b000:8"]]
+ 004cbf68 ["COPY", "register:4010:8", ["const:c9c000:8"]]
- 004cbf58 bytes 823e0090
+ 004cbf68 bytes 823e00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d0cfc3e1e072d946cd1dae0476516931"></a>

### [`004cbfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cb/004cbfb0.md) → [`004cbfc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cbfc0.md) FUN_004cbfc0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`004c162c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c1/004c162c.md) [`00530740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00530/00530740.md) · 呼出先 6件 [`00c38c34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38c34.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md) [`00c59ad0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59ad0.md)
- 新版 呼出元 2件 [`004c163c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c163c.md) [`00530750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530750.md) · 呼出先 6件 [`00c38eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38eb8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c59d60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59d60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.37% / 新版 92.37%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件, `store_value` 1件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004cbfec",
      "incomplete_value": true,
      "site": "004cbff4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004cbfdc",
      "incomplete_value": true,
      "site": "004cbfe4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004cc058",
      "incomplete_value": true,
      "site": "004cc058",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004cc048",
      "incomplete_value": true,
      "site": "004cc048",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004cc110",
      "incomplete_value": true,
      "site": "004cc118",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004cc100",
      "incomplete_value": true,
      "site": "004cc108",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "004cbfe0",
      "READ",
      [
        "storage",
        "00c9bfd8",
        null,
        "pointer"
      ]
    ],
    [
      "004cbff4",
      "DATA",
      [
        "storage",
        "00c67d78",
        null,
        "undefined1[128]"
      ]
    ],
    [
      "004cc044",
      "READ",
      [
        "storage",
        "00c9bff8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004cbfe0",
      "READ",
      [
        "storage",
        "00c9c268",
        null,
        "pointer"
      ]
    ],
    [
      "004cbff4",
      "DATA",
      [
        "storage",
        "00c68008",
        null,
        "undefined1[128]"
      ]
    ],
    [
      "004cc044",
      "READ",
      [
        "storage",
        "00c9c288",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004cc058`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cb/004cbfb0.md#insn-004cc058) · [`004cc0f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cb/004cbfb0.md#insn-004cc0f8) · [`004cc108`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cb/004cbfb0.md#insn-004cc108)
- 新版 [`004cc068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cbfc0.md#insn-004cc068) · [`004cc108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cbfc0.md#insn-004cc108) · [`004cc118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cbfc0.md#insn-004cc118)

~~~diff
- 004cc058 ["INT_ADD", "register:40f0:8", ["const:4cc058:8", "const:4:8"]]
- 004cc058 ["CALL", null, ["callee:00c59d60:8"]]
+ 004cc068 ["INT_ADD", "register:40f0:8", ["const:4cc068:8", "const:4:8"]]
+ 004cc068 ["CALL", null, ["callee:00c59d60:8"]]
- 004cc058 bytes 9e361e94
+ 004cc068 bytes 3e371e94
- 004cc0f8 ["COPY", "register:4010:8", ["const:c9b000:8"]]
+ 004cc108 ["COPY", "register:4010:8", ["const:c9c000:8"]]
- 004cc0f8 bytes 623e00f0
+ 004cc108 bytes 823e0090
- 004cc108 ["INT_ADD", "register:40f0:8", ["const:4cc108:8", "const:4:8"]]
- 004cc108 ["CALL", null, ["callee:00c59240:8"]]
+ 004cc118 ["INT_ADD", "register:40f0:8", ["const:4cc118:8", "const:4:8"]]
+ 004cc118 ["CALL", null, ["callee:00c59240:8"]]
- 004cc108 bytes aa331e94
+ 004cc118 bytes 4a341e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6a99501789fe480b27b70b9b1ace7c9e"></a>

### [`004cc574`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cc/004cc574.md) → [`004cc584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004cc584.md) _ZN5Botan16ieee1363_hash_idERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`004421f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/004421f4.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00442204`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442204.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.97% / 新版 96.97%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004cc67c",
      "incomplete_value": false,
      "site": "004cc684",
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
            "const:2d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004cc66c",
      "incomplete_value": false,
      "site": "004cc674",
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
            "const:373:8"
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
      "definition_site": "004cc698",
      "incomplete_value": false,
      "site": "004cc6a0",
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
            "const:64b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004cc688",
      "incomplete_value": false,
      "site": "004cc690",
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
            "const:6d6:8"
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
      "definition_site": "004cc6dc",
      "incomplete_value": false,
      "site": "004cc6e4",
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
            "const:407:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004cc6cc",
      "incomplete_value": false,
      "site": "004cc6d4",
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
            "const:492:8"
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
      "004cc67c",
      "PARAM",
      [
        "storage",
        "002bb373",
        null,
        "string"
      ]
    ],
    [
      "004cc698",
      "PARAM",
      [
        "storage",
        "002ac6d6",
        null,
        "string"
      ]
    ],
    [
      "004cc6dc",
      "PARAM",
      [
        "storage",
        "002ab492",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004cc67c",
      "PARAM",
      [
        "storage",
        "002bb2d0",
        null,
        "string"
      ]
    ],
    [
      "004cc698",
      "PARAM",
      [
        "storage",
        "002ac64b",
        null,
        "string"
      ]
    ],
    [
      "004cc6dc",
      "PARAM",
      [
        "storage",
        "002ab407",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004cc674`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cc/004cc574.md#insn-004cc674) · [`004cc690`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cc/004cc574.md#insn-004cc690) · [`004cc6d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cc/004cc574.md#insn-004cc6d4)
- 新版 [`004cc684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004cc584.md#insn-004cc684) · [`004cc6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004cc584.md#insn-004cc6a0) · [`004cc6e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004cc584.md#insn-004cc6e4)

~~~diff
- 004cc674 ["INT_ADD", "register:40f0:8", ["const:4cc674:8", "const:4:8"]]
- 004cc674 ["CALL", null, ["callee:00442204:8"]]
+ 004cc684 ["INT_ADD", "register:40f0:8", ["const:4cc684:8", "const:4:8"]]
+ 004cc684 ["CALL", null, ["callee:00442204:8"]]
- 004cc674 bytes e0d6fd97
+ 004cc684 bytes e0d6fd97
- 004cc690 ["INT_ADD", "register:40f0:8", ["const:4cc690:8", "const:4:8"]]
- 004cc690 ["CALL", null, ["callee:00442204:8"]]
+ 004cc6a0 ["INT_ADD", "register:40f0:8", ["const:4cc6a0:8", "const:4:8"]]
+ 004cc6a0 ["CALL", null, ["callee:00442204:8"]]
- 004cc690 bytes d9d6fd97
+ 004cc6a0 bytes d9d6fd97
- 004cc6d4 ["INT_ADD", "register:40f0:8", ["const:4cc6d4:8", "const:4:8"]]
- 004cc6d4 ["CALL", null, ["callee:00442204:8"]]
+ 004cc6e4 ["INT_ADD", "register:40f0:8", ["const:4cc6e4:8", "const:4:8"]]
+ 004cc6e4 ["CALL", null, ["callee:00442204:8"]]
- 004cc6d4 bytes c8d6fd97
+ 004cc6e4 bytes c8d6fd97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-84f4d80aa993d5b5d45d56c29c08f52e"></a>

### [`004cc700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cc/004cc700.md) → [`004cc710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004cc710.md) _ZN5Botan10hex_decodeEPhPKcmRmb

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a1e0.md) · 呼出先 11件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`004421f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/004421f4.md) [`0045001c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00450/0045001c.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00c5a470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a470.md) · 呼出先 11件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00442204`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442204.md) [`0045002c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/0045002c.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.12% / 新版 95.12%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004cc7d8",
      "incomplete_value": false,
      "site": "004cc7ec",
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
            "const:802:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004cc7c8",
      "incomplete_value": false,
      "site": "004cc7dc",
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
            "const:88d:8"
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
      "definition_site": "004cc848",
      "incomplete_value": false,
      "site": "004cc850",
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
      "definition_site": "004cc838",
      "incomplete_value": false,
      "site": "004cc840",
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
    "ordinal": 2,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004cc878",
      "incomplete_value": false,
      "site": "004cc880",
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
            "const:95d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004cc868",
      "incomplete_value": false,
      "site": "004cc870",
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
            "const:9e8:8"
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
      "004cc7d8",
      "PARAM",
      [
        "storage",
        "002ae88d",
        null,
        null
      ]
    ],
    [
      "004cc7f8",
      "PARAM",
      [
        "storage",
        "002bc59f",
        null,
        null
      ]
    ],
    [
      "004cc848",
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
      "004cc7d8",
      "PARAM",
      [
        "storage",
        "002ae802",
        null,
        null
      ]
    ],
    [
      "004cc7f8",
      "PARAM",
      [
        "storage",
        "002bc4fc",
        null,
        null
      ]
    ],
    [
      "004cc848",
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

- 旧版 [`004cc7dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cc/004cc700.md#insn-004cc7dc) · [`004cc840`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cc/004cc700.md#insn-004cc840) · [`004cc870`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cc/004cc700.md#insn-004cc870)
- 新版 [`004cc7ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004cc710.md#insn-004cc7ec) · [`004cc850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004cc710.md#insn-004cc850) · [`004cc880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004cc710.md#insn-004cc880)

~~~diff
- 004cc7dc ["INT_ADD", "register:40f0:8", ["const:4cc7dc:8", "const:4:8"]]
- 004cc7dc ["CALL", null, ["callee:00442204:8"]]
+ 004cc7ec ["INT_ADD", "register:40f0:8", ["const:4cc7ec:8", "const:4:8"]]
+ 004cc7ec ["CALL", null, ["callee:00442204:8"]]
- 004cc7dc bytes 86d6fd97
+ 004cc7ec bytes 86d6fd97
- 004cc840 ["INT_ADD", "register:40f0:8", ["const:4cc840:8", "const:4:8"]]
- 004cc840 ["CALL", null, ["callee:00442204:8"]]
+ 004cc850 ["INT_ADD", "register:40f0:8", ["const:4cc850:8", "const:4:8"]]
+ 004cc850 ["CALL", null, ["callee:00442204:8"]]
- 004cc840 bytes 6dd6fd97
+ 004cc850 bytes 6dd6fd97
- 004cc870 ["INT_ADD", "register:40f0:8", ["const:4cc870:8", "const:4:8"]]
- 004cc870 ["CALL", null, ["callee:0043e148:8"]]
+ 004cc880 ["INT_ADD", "register:40f0:8", ["const:4cc880:8", "const:4:8"]]
+ 004cc880 ["CALL", null, ["callee:0043e148:8"]]
- 004cc870 bytes 32c6fd97
+ 004cc880 bytes 32c6fd97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a4dbc0c1bdf586aff12ca0b3fb056904"></a>

### [`004cc9a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cc/004cc9a8.md) → [`004cc9b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004cc9b8.md) _ZN5Botan10hex_decodeEPhPKcmb

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c59b80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59b80.md) · 呼出先 7件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 1件 [`00c59e10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59e10.md) · 呼出先 7件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.00% / 新版 96.00%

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
      "definition_site": "004cca30",
      "incomplete_value": false,
      "site": "004cca38",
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
            "const:73:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004cca20",
      "incomplete_value": false,
      "site": "004cca28",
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
            "const:192:8"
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
      "definition_site": "004cca6c",
      "incomplete_value": true,
      "site": "004cca78",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004cca5c",
      "incomplete_value": true,
      "site": "004cca68",
      "value": [
        "LOAD",
        "8",
        [
          [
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
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004cca68",
      "incomplete_value": false,
      "site": "004cca78",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004cca58",
      "incomplete_value": false,
      "site": "004cca68",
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
      "004cca30",
      "PARAM",
      [
        "storage",
        "002b6192",
        null,
        "string"
      ]
    ],
    [
      "004cca68",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004cca6c",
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
      "004cca30",
      "PARAM",
      [
        "storage",
        "002b6073",
        null,
        "string"
      ]
    ],
    [
      "004cca68",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004cca6c",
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

- 旧版 [`004cca28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cc/004cc9a8.md#insn-004cca28) · [`004cca38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cc/004cc9a8.md#insn-004cca38) · [`004cca58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cc/004cc9a8.md#insn-004cca58)
- 新版 [`004cca38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004cc9b8.md#insn-004cca38) · [`004cca48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004cc9b8.md#insn-004cca48) · [`004cca68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004cc9b8.md#insn-004cca68)

~~~diff
- 004cca28 ["INT_ADD", "register:40f0:8", ["const:4cca28:8", "const:4:8"]]
- 004cca28 ["CALL", null, ["callee:0043e148:8"]]
+ 004cca38 ["INT_ADD", "register:40f0:8", ["const:4cca38:8", "const:4:8"]]
+ 004cca38 ["CALL", null, ["callee:0043e148:8"]]
- 004cca28 bytes c4c5fd97
+ 004cca38 bytes c4c5fd97
- 004cca38 ["INT_ADD", "register:40f0:8", ["const:4cca38:8", "const:4:8"]]
- 004cca38 ["CALL", null, ["callee:00c599a0:8"]]
+ 004cca48 ["INT_ADD", "register:40f0:8", ["const:4cca48:8", "const:4:8"]]
+ 004cca48 ["CALL", null, ["callee:00c599a0:8"]]
- 004cca38 bytes 36331e94
+ 004cca48 bytes d6331e94
- 004cca58 ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004cca68 ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004cca58 bytes 828b3410
+ 004cca68 bytes 828b3410
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-397ab606bd4274ed8230674875ab6257"></a>

### [`004ccd0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cc/004ccd0c.md) → [`004ccd1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004ccd1c.md) _ZN5Botan4HMAC8add_dataEPKhm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md) [`00c596e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c596e0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c59970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59970.md)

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
      "definition_site": "004ccdd0",
      "incomplete_value": true,
      "site": "004ccddc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004ccdc0",
      "incomplete_value": true,
      "site": "004ccdcc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004ccdcc",
      "incomplete_value": false,
      "site": "004ccddc",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004ccdbc",
      "incomplete_value": false,
      "site": "004ccdcc",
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
      "004ccdcc",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004ccdd0",
      "READ",
      [
        "storage",
        "00c9bdb0",
        null,
        "pointer"
      ]
    ],
    [
      "004ccdd0",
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
      "004ccdcc",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004ccdd0",
      "READ",
      [
        "storage",
        "00c9c040",
        null,
        "pointer"
      ]
    ],
    [
      "004ccdd0",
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

- 旧版 [`004ccdbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cc/004ccd0c.md#insn-004ccdbc) · [`004ccdcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cc/004ccd0c.md#insn-004ccdcc) · [`004ccd74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cc/004ccd0c.md#insn-004ccd74)
- 新版 [`004ccdcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004ccd1c.md#insn-004ccdcc) · [`004ccddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004ccd1c.md#insn-004ccddc) · [`004ccd84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004ccd1c.md#insn-004ccd84)

~~~diff
- 004ccdbc ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004ccdcc ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004ccdbc bytes 62703410
+ 004ccdcc bytes 62703410
- 004ccdcc ["INT_ADD", "register:40f0:8", ["const:4ccdcc:8", "const:4:8"]]
- 004ccdcc ["CALL", null, ["callee:00c59240:8"]]
+ 004ccddc ["INT_ADD", "register:40f0:8", ["const:4ccddc:8", "const:4:8"]]
+ 004ccddc ["CALL", null, ["callee:00c59240:8"]]
- 004ccdcc bytes 79301e94
+ 004ccddc bytes 19311e94
- 004ccd74 ["INT_ADD", "register:40f0:8", ["const:4ccd74:8", "const:4:8"]]
- 004ccd74 ["CALL", null, ["callee:00c59220:8"]]
+ 004ccd84 ["INT_ADD", "register:40f0:8", ["const:4ccd84:8", "const:4:8"]]
+ 004ccd84 ["CALL", null, ["callee:00c59220:8"]]
- 004ccd74 bytes 87301e94
+ 004ccd84 bytes 27311e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-71cfeee5c3fabe1d9b18ef95bb99b6b0"></a>

### [`004cce20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cc/004cce20.md) → [`004cce30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004cce30.md) _ZN5Botan4HMAC12final_resultEPh

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md) [`00c596e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c596e0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c59970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59970.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.70% / 新版 98.70%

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
      "definition_site": "004ccf50",
      "incomplete_value": true,
      "site": "004ccf5c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004ccf40",
      "incomplete_value": true,
      "site": "004ccf4c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 8,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004ccf4c",
      "incomplete_value": false,
      "site": "004ccf5c",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004ccf3c",
      "incomplete_value": false,
      "site": "004ccf4c",
      "value": [
        "leaf",
        "const:535bc8:8"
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
      "004ccf4c",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004ccf50",
      "READ",
      [
        "storage",
        "00c9bdb0",
        null,
        "pointer"
      ]
    ],
    [
      "004ccf50",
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
      "004ccf4c",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004ccf50",
      "READ",
      [
        "storage",
        "00c9c040",
        null,
        "pointer"
      ]
    ],
    [
      "004ccf50",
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

- 旧版 [`004ccf3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cc/004cce20.md#insn-004ccf3c) · [`004ccf4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cc/004cce20.md#insn-004ccf4c) · [`004cce60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cc/004cce20.md#insn-004cce60)
- 新版 [`004ccf4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004cce30.md#insn-004ccf4c) · [`004ccf5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004cce30.md#insn-004ccf5c) · [`004cce70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004cce30.md#insn-004cce70)

~~~diff
- 004ccf3c ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004ccf4c ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004ccf3c bytes 62643410
+ 004ccf4c bytes 62643410
- 004ccf4c ["INT_ADD", "register:40f0:8", ["const:4ccf4c:8", "const:4:8"]]
- 004ccf4c ["CALL", null, ["callee:00c59240:8"]]
+ 004ccf5c ["INT_ADD", "register:40f0:8", ["const:4ccf5c:8", "const:4:8"]]
+ 004ccf5c ["CALL", null, ["callee:00c59240:8"]]
- 004ccf4c bytes 19301e94
+ 004ccf5c bytes b9301e94
- 004cce60 ["COPY", "register:0:8", ["register:4040:8"]]
- 004cce60 ["INT_ADD", "register:40f0:8", ["const:4cce60:8", "const:4:8"]]
- 004cce60 ["CALLIND", null, ["register:0:8"]]
+ 004cce70 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004cce70 ["INT_ADD", "register:40f0:8", ["const:4cce70:8", "const:4:8"]]
+ 004cce70 ["CALLIND", null, ["register:0:8"]]
- 004cce60 bytes 00013fd6
+ 004cce70 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7c254679ce4dfd5cdf687d8969a2b487"></a>

### [`004cd524`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cd/004cd524.md) → [`004cd534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cd534.md) _ZNK5Botan4HMAC4nameEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a230`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a230.md) · 呼出先 4件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59000.md) [`00c59010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59010.md)
- 新版 呼出元 1件 [`00c5a4c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a4c0.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59290.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.08% / 新版 96.08%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004cd56c",
      "incomplete_value": false,
      "site": "004cd578",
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
            "const:8e1:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004cd55c",
      "incomplete_value": false,
      "site": "004cd568",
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
            "const:975:8"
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
      "definition_site": "004cd598",
      "incomplete_value": false,
      "site": "004cd5a0",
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
      "definition_site": "004cd588",
      "incomplete_value": false,
      "site": "004cd590",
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
      "004cd56c",
      "PARAM",
      [
        "storage",
        "002bd975",
        null,
        "string"
      ]
    ],
    [
      "004cd598",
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
      "004cd56c",
      "PARAM",
      [
        "storage",
        "002bd8e1",
        null,
        "string"
      ]
    ],
    [
      "004cd598",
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

- 旧版 [`004cd568`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cd/004cd524.md#insn-004cd568) · [`004cd590`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cd/004cd524.md#insn-004cd590) · [`004cd554`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cd/004cd524.md#insn-004cd554)
- 新版 [`004cd578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cd534.md#insn-004cd578) · [`004cd5a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cd534.md#insn-004cd5a0) · [`004cd564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cd534.md#insn-004cd564)

~~~diff
- 004cd568 ["INT_ADD", "register:40f0:8", ["const:4cd568:8", "const:4:8"]]
- 004cd568 ["CALL", null, ["callee:00c59290:8"]]
+ 004cd578 ["INT_ADD", "register:40f0:8", ["const:4cd578:8", "const:4:8"]]
+ 004cd578 ["CALL", null, ["callee:00c59290:8"]]
- 004cd568 bytes a62e1e94
+ 004cd578 bytes 462f1e94
- 004cd590 ["INT_ADD", "register:40f0:8", ["const:4cd590:8", "const:4:8"]]
- 004cd590 ["CALL", null, ["callee:00c592a0:8"]]
+ 004cd5a0 ["INT_ADD", "register:40f0:8", ["const:4cd5a0:8", "const:4:8"]]
+ 004cd5a0 ["CALL", null, ["callee:00c592a0:8"]]
- 004cd590 bytes a02e1e94
+ 004cd5a0 bytes 402f1e94
- 004cd554 ["COPY", "register:0:8", ["register:4048:8"]]
- 004cd554 ["INT_ADD", "register:40f0:8", ["const:4cd554:8", "const:4:8"]]
- 004cd554 ["CALLIND", null, ["register:0:8"]]
+ 004cd564 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004cd564 ["INT_ADD", "register:40f0:8", ["const:4cd564:8", "const:4:8"]]
+ 004cd564 ["CALLIND", null, ["register:0:8"]]
- 004cd554 bytes 20013fd6
+ 004cd564 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-39fc566f2a02e36531f1a943d6701b23"></a>

### [`004cd69c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cd/004cd69c.md) → [`004cd6ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cd6ac.md) _ZN5Botan4HMACC2EPNS_12HashFunctionE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a240.md) · 呼出先 6件 [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md) [`00c59000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59000.md)
- 新版 呼出元 1件 [`00c5a4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a4d0.md) · 呼出先 6件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c59290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59290.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 91.67% / 新版 91.67%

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
      "definition_site": "004cd6ec",
      "incomplete_value": true,
      "site": "004cd6ec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004cd6dc",
      "incomplete_value": true,
      "site": "004cd6dc",
      "value": [
        "INT_ADD",
        "8",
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
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004cd6ec",
      "incomplete_value": true,
      "site": "004cd6ec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004cd6dc",
      "incomplete_value": true,
      "site": "004cd6dc",
      "value": [
        "INT_ADD",
        "8",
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
            "const:98:8"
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
      "definition_site": "004cd764",
      "incomplete_value": false,
      "site": "004cd770",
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
            "const:23b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004cd754",
      "incomplete_value": false,
      "site": "004cd760",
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
            "const:2de:8"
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
      "004cd6d0",
      "READ",
      [
        "storage",
        "00c9c000",
        null,
        "pointer"
      ]
    ],
    [
      "004cd6ec",
      "DATA",
      [
        "storage",
        "00c67cb0",
        null,
        "undefined1[200]"
      ]
    ],
    [
      "004cd6ec",
      "DATA",
      [
        "storage",
        "00c67d38",
        null,
        "undefined1[200]"
      ]
    ]
  ],
  "added": [
    [
      "004cd6d0",
      "READ",
      [
        "storage",
        "00c9c290",
        null,
        "pointer"
      ]
    ],
    [
      "004cd6ec",
      "DATA",
      [
        "storage",
        "00c67f40",
        null,
        "undefined1[200]"
      ]
    ],
    [
      "004cd6ec",
      "DATA",
      [
        "storage",
        "00c67fc8",
        null,
        "undefined1[200]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004cd760`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cd/004cd69c.md#insn-004cd760) · [`004cd7a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cd/004cd69c.md#insn-004cd7a4) · [`004cd7b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cd/004cd69c.md#insn-004cd7b4)
- 新版 [`004cd770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cd6ac.md#insn-004cd770) · [`004cd7b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cd6ac.md#insn-004cd7b4) · [`004cd7c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cd6ac.md#insn-004cd7c4)

~~~diff
- 004cd760 ["INT_ADD", "register:40f0:8", ["const:4cd760:8", "const:4:8"]]
- 004cd760 ["CALL", null, ["callee:00c59290:8"]]
+ 004cd770 ["INT_ADD", "register:40f0:8", ["const:4cd770:8", "const:4:8"]]
+ 004cd770 ["CALL", null, ["callee:00c59290:8"]]
- 004cd760 bytes 282e1e94
+ 004cd770 bytes c82e1e94
- 004cd7a4 ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004cd7b4 ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004cd7a4 bytes 22213410
+ 004cd7b4 bytes 22213410
- 004cd7b4 ["INT_ADD", "register:40f0:8", ["const:4cd7b4:8", "const:4:8"]]
- 004cd7b4 ["CALL", null, ["callee:00c59240:8"]]
+ 004cd7c4 ["INT_ADD", "register:40f0:8", ["const:4cd7c4:8", "const:4:8"]]
+ 004cd7c4 ["CALL", null, ["callee:00c59240:8"]]
- 004cd7b4 bytes ff2d1e94
+ 004cd7c4 bytes 9f2e1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f0b4ed5a1bd7f457b1e6b71960719648"></a>

### [`004cd9d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cd/004cd9d4.md) → [`004cd9e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cd9e4.md) _ZN5Botan3KDF15create_or_throwERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 7件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 0件  · 呼出先 7件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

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
      "definition_site": "004cda9c",
      "incomplete_value": true,
      "site": "004cdaa8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004cda8c",
      "incomplete_value": true,
      "site": "004cda98",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004cda98",
      "incomplete_value": false,
      "site": "004cdaa8",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004cda88",
      "incomplete_value": false,
      "site": "004cda98",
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
      "004cda98",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004cda9c",
      "READ",
      [
        "storage",
        "00c9bec8",
        null,
        "pointer"
      ]
    ],
    [
      "004cda9c",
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
      "004cda98",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004cda9c",
      "READ",
      [
        "storage",
        "00c9c158",
        null,
        "pointer"
      ]
    ],
    [
      "004cda9c",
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

- 旧版 [`004cda88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cd/004cd9d4.md#insn-004cda88) · [`004cda98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cd/004cd9d4.md#insn-004cda98) · [`004cda08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cd/004cd9d4.md#insn-004cda08)
- 新版 [`004cda98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cd9e4.md#insn-004cda98) · [`004cdaa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cd9e4.md#insn-004cdaa8) · [`004cda18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cd9e4.md#insn-004cda18)

~~~diff
- 004cda88 ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004cda98 ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004cda88 bytes 020a3410
+ 004cda98 bytes 020a3410
- 004cda98 ["INT_ADD", "register:40f0:8", ["const:4cda98:8", "const:4:8"]]
- 004cda98 ["CALL", null, ["callee:00c59240:8"]]
+ 004cdaa8 ["INT_ADD", "register:40f0:8", ["const:4cdaa8:8", "const:4:8"]]
+ 004cdaa8 ["CALL", null, ["callee:00c59240:8"]]
- 004cda98 bytes 462d1e94
+ 004cdaa8 bytes e62d1e94
- 004cda08 ["INT_ADD", "register:40f0:8", ["const:4cda08:8", "const:4:8"]]
- 004cda08 ["CALL", null, ["callee:00c5a4e0:8"]]
+ 004cda18 ["INT_ADD", "register:40f0:8", ["const:4cda18:8", "const:4:8"]]
+ 004cda18 ["CALL", null, ["callee:00c5a4e0:8"]]
- 004cda08 bytes 12321e94
+ 004cda18 bytes b2321e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1689eb95956f30fce9f8225b8f800070"></a>

### [`004cdd44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cd/004cdd44.md) → [`004cdd54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cdd54.md) _ZN5Botan7get_kdfERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a260`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a260.md) · 呼出先 9件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md)
- 新版 呼出元 1件 [`00c5a4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a4f0.md) · 呼出先 9件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.21% / 新版 99.21%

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
      "definition_site": "004cdf3c",
      "incomplete_value": true,
      "site": "004cdf44",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004cdf2c",
      "incomplete_value": true,
      "site": "004cdf34",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 12,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004cdf38",
      "incomplete_value": false,
      "site": "004cdf44",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004cdf28",
      "incomplete_value": false,
      "site": "004cdf34",
      "value": [
        "leaf",
        "const:535bc8:8"
      ]
    },
    "ordinal": 12,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004cdf38",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004cdf3c",
      "READ",
      [
        "storage",
        "00c9bf70",
        null,
        "pointer"
      ]
    ],
    [
      "004cdf3c",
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
      "004cdf38",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004cdf3c",
      "READ",
      [
        "storage",
        "00c9c200",
        null,
        "pointer"
      ]
    ],
    [
      "004cdf3c",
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

- 旧版 [`004cdf34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cd/004cdd44.md#insn-004cdf34) · [`004cdd8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cd/004cdd44.md#insn-004cdd8c) · [`004cdd98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cd/004cdd44.md#insn-004cdd98)
- 新版 [`004cdf44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cdd54.md#insn-004cdf44) · [`004cdd9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cdd54.md#insn-004cdd9c) · [`004cdda8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cdd54.md#insn-004cdda8)

~~~diff
- 004cdf34 ["INT_ADD", "register:40f0:8", ["const:4cdf34:8", "const:4:8"]]
- 004cdf34 ["CALL", null, ["callee:00c59240:8"]]
+ 004cdf44 ["INT_ADD", "register:40f0:8", ["const:4cdf44:8", "const:4:8"]]
+ 004cdf44 ["CALL", null, ["callee:00c59240:8"]]
- 004cdf34 bytes 1f2c1e94
+ 004cdf44 bytes bf2c1e94
- 004cdd8c ["INT_ADD", "register:40f0:8", ["const:4cdd8c:8", "const:4:8"]]
- 004cdd8c ["CALL", null, ["callee:0043be90:8"]]
+ 004cdd9c ["INT_ADD", "register:40f0:8", ["const:4cdd9c:8", "const:4:8"]]
+ 004cdd9c ["CALL", null, ["callee:0043be90:8"]]
- 004cdd8c bytes 3db8fd97
+ 004cdd9c bytes 3db8fd97
- 004cdd98 ["INT_ADD", "register:40f0:8", ["const:4cdd98:8", "const:4:8"]]
- 004cdd98 ["CALL", null, ["callee:00c5a070:8"]]
+ 004cdda8 ["INT_ADD", "register:40f0:8", ["const:4cdda8:8", "const:4:8"]]
+ 004cdda8 ["CALL", null, ["callee:00c5a070:8"]]
- 004cdd98 bytes 12301e94
+ 004cdda8 bytes b2301e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d54ab96d64985669b02eb3177939ee82"></a>

### [`004cdf8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cd/004cdf8c.md) → [`004cdf9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cdf9c.md) _ZN5Botan7KeyPair28encryption_consistency_checkERNS_21RandomNumberGeneratorERKNS_11Private_KeyERKNS_10Public_KeyERKNSt6__ndk112basic_stringI

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 15件 [`0049f78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f78c.md) [`004b3868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b3/004b3868.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 15件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 98.08% / 新版 98.08%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004ce108",
      "incomplete_value": true,
      "site": "004ce108",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004ce0f8",
      "incomplete_value": true,
      "site": "004ce0f8",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 11,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004ce1f0",
      "incomplete_value": true,
      "site": "004ce1f0",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004ce1e0",
      "incomplete_value": true,
      "site": "004ce1e0",
      "value": [
        "LOAD",
        "8",
        [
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
      "004ce0f8",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004ce1e0",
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
      "004ce0f8",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004ce1e0",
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

- 旧版 [`004ce0e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cd/004cdf8c.md#insn-004ce0e8) · [`004ce0f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cd/004cdf8c.md#insn-004ce0f8) · [`004ce1d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cd/004cdf8c.md#insn-004ce1d0)
- 新版 [`004ce0f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cdf9c.md#insn-004ce0f8) · [`004ce108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cdf9c.md#insn-004ce108) · [`004ce1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cdf9c.md#insn-004ce1e0)

~~~diff
- 004ce0e8 ["INT_ADD", "tmp:0:8", ["register:40d0:8", "const:7d8:8"]]
- 004ce0e8 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004ce0f8 ["INT_ADD", "tmp:0:8", ["register:40d0:8", "const:a68:8"]]
+ 004ce0f8 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004ce0e8 bytes 49ef43f9
+ 004ce0f8 bytes 493745f9
- 004ce0f8 ["COPY", "register:0:8", ["register:4048:8"]]
- 004ce0f8 ["INT_ADD", "register:40f0:8", ["const:4ce0f8:8", "const:4:8"]]
- 004ce0f8 ["CALLIND", null, ["register:0:8"]]
+ 004ce108 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004ce108 ["INT_ADD", "register:40f0:8", ["const:4ce108:8", "const:4:8"]]
+ 004ce108 ["CALLIND", null, ["register:0:8"]]
- 004ce0f8 bytes 20013fd6
+ 004ce108 bytes 20013fd6
- 004ce1d0 ["INT_ADD", "tmp:0:8", ["register:40d0:8", "const:7d8:8"]]
- 004ce1d0 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004ce1e0 ["INT_ADD", "tmp:0:8", ["register:40d0:8", "const:a68:8"]]
+ 004ce1e0 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004ce1d0 bytes 49ef43f9
+ 004ce1e0 bytes 493745f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-642e2a63dab884df70d1c853bd6dbc7b"></a>

### [`004cecf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ce/004cecf4.md) → [`004ced04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ce/004ced04.md) _ZNK5Botan3MD510copy_stateEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`0053650c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00536/0053650c.md) [`00540604`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/00540604.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0053651c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/0053651c.md) [`00540614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540614.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 86.36% / 新版 86.36%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004ced38",
      "incomplete_value": true,
      "site": "004ced3c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004ced28",
      "incomplete_value": true,
      "site": "004ced2c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004ced64",
      "incomplete_value": true,
      "site": "004ced6c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004ced54",
      "incomplete_value": true,
      "site": "004ced5c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "004ced2c",
      "READ",
      [
        "storage",
        "00c9bfd8",
        null,
        "pointer"
      ]
    ],
    [
      "004ced3c",
      "DATA",
      [
        "storage",
        "00c67d78",
        null,
        "undefined1[128]"
      ]
    ],
    [
      "004ced54",
      "READ",
      [
        "storage",
        "00c9bff8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004ced2c",
      "READ",
      [
        "storage",
        "00c9c268",
        null,
        "pointer"
      ]
    ],
    [
      "004ced3c",
      "DATA",
      [
        "storage",
        "00c68008",
        null,
        "undefined1[128]"
      ]
    ],
    [
      "004ced54",
      "READ",
      [
        "storage",
        "00c9c288",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004ced1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ce/004cecf4.md#insn-004ced1c) · [`004ced3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ce/004cecf4.md#insn-004ced3c) · [`004ced10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ce/004cecf4.md#insn-004ced10)
- 新版 [`004ced2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ce/004ced04.md#insn-004ced2c) · [`004ced4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ce/004ced04.md#insn-004ced4c) · [`004ced20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ce/004ced04.md#insn-004ced20)

~~~diff
- 004ced1c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:fd8:8"]]
- 004ced1c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004ced2c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:268:8"]]
+ 004ced2c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004ced1c bytes 08ed47f9
+ 004ced2c bytes 083541f9
- 004ced3c ["COPY", "register:4040:8", ["const:c9b000:8"]]
+ 004ced4c ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 004ced3c bytes 683e00b0
+ 004ced4c bytes 683e00d0
- 004ced10 ["INT_ADD", "register:40f0:8", ["const:4ced10:8", "const:4:8"]]
- 004ced10 ["CALL", null, ["callee:00c591c0:8"]]
+ 004ced20 ["INT_ADD", "register:40f0:8", ["const:4ced20:8", "const:4:8"]]
+ 004ced20 ["CALL", null, ["callee:00c591c0:8"]]
- 004ced10 bytes 88281e94
+ 004ced20 bytes 28291e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e877c8060f86a7396023eeee06e31684"></a>

### [`004cf8e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cf/004cf8e8.md) → [`004cf8f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cf/004cf8f8.md) _ZN5Botan16MDx_HashFunctionC2Embbm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`004b3868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b3/004b3868.md)
- 新版 呼出元 0件  · 呼出先 1件 [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md)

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
      "definition_site": "004cf924",
      "incomplete_value": true,
      "site": "004cf924",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004cf914",
      "incomplete_value": true,
      "site": "004cf914",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "004cf914",
      "READ",
      [
        "storage",
        "00c9bfd8",
        null,
        "pointer"
      ]
    ],
    [
      "004cf924",
      "DATA",
      [
        "storage",
        "00c67d78",
        null,
        "undefined1[128]"
      ]
    ]
  ],
  "added": [
    [
      "004cf914",
      "READ",
      [
        "storage",
        "00c9c268",
        null,
        "pointer"
      ]
    ],
    [
      "004cf924",
      "DATA",
      [
        "storage",
        "00c68008",
        null,
        "undefined1[128]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004cf904`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cf/004cf8e8.md#insn-004cf904) · [`004cf8f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cf/004cf8e8.md#insn-004cf8f8) · [`004cf918`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cf/004cf8e8.md#insn-004cf918)
- 新版 [`004cf914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cf/004cf8f8.md#insn-004cf914) · [`004cf908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cf/004cf8f8.md#insn-004cf908) · [`004cf928`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cf/004cf8f8.md#insn-004cf928)

~~~diff
- 004cf904 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:fd8:8"]]
- 004cf904 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004cf914 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:268:8"]]
+ 004cf914 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004cf904 bytes 08ed47f9
+ 004cf914 bytes 083541f9
- 004cf8f8 ["COPY", "register:4040:8", ["const:c9b000:8"]]
+ 004cf908 ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 004cf8f8 bytes 683e0090
+ 004cf908 bytes 683e00b0
- 004cf918 ["INT_ADD", "register:40f0:8", ["const:4cf918:8", "const:4:8"]]
- 004cf918 ["CALL", null, ["callee:004b3878:8"]]
+ 004cf928 ["INT_ADD", "register:40f0:8", ["const:4cf928:8", "const:4:8"]]
+ 004cf928 ["CALL", null, ["callee:004b3878:8"]]
- 004cf918 bytes d48fff97
+ 004cf928 bytes d48fff97
~~~


<a id="compare-bf44cef26670e79e379f9e4581bf17e3"></a>

### [`004cfb68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cf/004cfb68.md) → [`004cfb78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cf/004cfb78.md) _ZN5Botan16MDx_HashFunction11write_countEPh

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 7件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`004aefc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ae/004aefc4.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md)
- 新版 呼出元 0件  · 呼出先 7件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004aefd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ae/004aefd4.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.47% / 新版 96.47%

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
      "definition_site": "004cfc60",
      "incomplete_value": true,
      "site": "004cfc6c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004cfc50",
      "incomplete_value": true,
      "site": "004cfc5c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004cfc5c",
      "incomplete_value": false,
      "site": "004cfc6c",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004cfc4c",
      "incomplete_value": false,
      "site": "004cfc5c",
      "value": [
        "leaf",
        "const:535bc8:8"
      ]
    },
    "ordinal": 4,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004cfc84",
      "incomplete_value": false,
      "site": "004cfc8c",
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
            "const:d5a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004cfc74",
      "incomplete_value": false,
      "site": "004cfc7c",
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
            "const:e79:8"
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
      "004cfc5c",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004cfc60",
      "READ",
      [
        "storage",
        "00c9bdd0",
        null,
        "pointer"
      ]
    ],
    [
      "004cfc60",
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
      "004cfc5c",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004cfc60",
      "READ",
      [
        "storage",
        "00c9c060",
        null,
        "pointer"
      ]
    ],
    [
      "004cfc60",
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

- 旧版 [`004cfc4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cf/004cfb68.md#insn-004cfc4c) · [`004cfc5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cf/004cfb68.md#insn-004cfc5c) · [`004cfc7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cf/004cfb68.md#insn-004cfc7c)
- 新版 [`004cfc5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cf/004cfb78.md#insn-004cfc5c) · [`004cfc6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cf/004cfb78.md#insn-004cfc6c) · [`004cfc8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cf/004cfb78.md#insn-004cfc8c)

~~~diff
- 004cfc4c ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004cfc5c ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004cfc4c bytes e2fb3210
+ 004cfc5c bytes e2fb3210
- 004cfc5c ["INT_ADD", "register:40f0:8", ["const:4cfc5c:8", "const:4:8"]]
- 004cfc5c ["CALL", null, ["callee:00c59240:8"]]
+ 004cfc6c ["INT_ADD", "register:40f0:8", ["const:4cfc6c:8", "const:4:8"]]
+ 004cfc6c ["CALL", null, ["callee:00c59240:8"]]
- 004cfc5c bytes d5241e94
+ 004cfc6c bytes 75251e94
- 004cfc7c ["INT_ADD", "register:40f0:8", ["const:4cfc7c:8", "const:4:8"]]
- 004cfc7c ["CALL", null, ["callee:0043e148:8"]]
+ 004cfc8c ["INT_ADD", "register:40f0:8", ["const:4cfc8c:8", "const:4:8"]]
+ 004cfc8c ["CALL", null, ["callee:0043e148:8"]]
- 004cfc7c bytes 2fb9fd97
+ 004cfc8c bytes 2fb9fd97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c5e0aa656d8aadf1e7467e6a2e4b6811"></a>

### [`004cfd08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cf/004cfd08.md) → [`004cfd18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cf/004cfd18.md) _ZN5Botan9mgf1_maskERNS_12HashFunctionEPKhmPhm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c59ea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59ea0.md) · 呼出先 4件 [`004b3868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b3/004b3868.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59700.md) [`0112b058`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0112b/0112b058.md)
- 新版 呼出元 1件 [`00c5a130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a130.md) · 呼出先 4件 [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`0112b058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b058.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 98.63% / 新版 98.63%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004cfeec",
      "incomplete_value": true,
      "site": "004cfeec",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40d8:8"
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
      "definition_site": "004cfedc",
      "incomplete_value": true,
      "site": "004cfedc",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40d8:8"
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004cfedc",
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
      "004cfedc",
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

- 旧版 [`004cfecc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cf/004cfd08.md#insn-004cfecc) · [`004cfedc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cf/004cfd08.md#insn-004cfedc) · [`004cfd5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cf/004cfd08.md#insn-004cfd5c)
- 新版 [`004cfedc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cf/004cfd18.md#insn-004cfedc) · [`004cfeec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cf/004cfd18.md#insn-004cfeec) · [`004cfd6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cf/004cfd18.md#insn-004cfd6c)

~~~diff
- 004cfecc ["INT_ADD", "tmp:0:8", ["register:40d8:8", "const:7d8:8"]]
- 004cfecc ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004cfedc ["INT_ADD", "tmp:0:8", ["register:40d8:8", "const:a68:8"]]
+ 004cfedc ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004cfecc bytes 69ef43f9
+ 004cfedc bytes 693745f9
- 004cfedc ["COPY", "register:0:8", ["register:4048:8"]]
- 004cfedc ["INT_ADD", "register:40f0:8", ["const:4cfedc:8", "const:4:8"]]
- 004cfedc ["CALLIND", null, ["register:0:8"]]
+ 004cfeec ["COPY", "register:0:8", ["register:4048:8"]]
+ 004cfeec ["INT_ADD", "register:40f0:8", ["const:4cfeec:8", "const:4:8"]]
+ 004cfeec ["CALLIND", null, ["register:0:8"]]
- 004cfedc bytes 20013fd6
+ 004cfeec bytes 20013fd6
- 004cfd5c ["INT_ADD", "register:40f0:8", ["const:4cfd5c:8", "const:4:8"]]
- 004cfd5c ["CALL", null, ["callee:00c59990:8"]]
+ 004cfd6c ["INT_ADD", "register:40f0:8", ["const:4cfd6c:8", "const:4:8"]]
+ 004cfd6c ["CALL", null, ["callee:00c59990:8"]]
- 004cfd5c bytes 69261e94
+ 004cfd6c bytes 09271e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-757549bd69653d8fd6e94c9e67a7d75a"></a>

### [`004d1248`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d1/004d1248.md) → [`004d1258`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d1/004d1258.md) _ZN5Botan8split_onERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEc

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a330`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a330.md) · 呼出先 4件 [`00547ecc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00547/00547ecc.md) [`00547ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00547/00547ed0.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5a050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a050.md)
- 新版 呼出元 1件 [`00c5a5c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a5c0.md) · 呼出先 4件 [`00547edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547edc.md) [`00547ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547ee0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a2e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.29% / 新版 94.29%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004d127c",
      "incomplete_value": false,
      "site": "004d1280",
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
      "definition_site": "004d126c",
      "incomplete_value": false,
      "site": "004d1270",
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
      "004d1280",
      "DATA",
      [
        "storage",
        "00c6b750",
        null,
        "undefined *"
      ]
    ],
    [
      "004d12b8",
      "READ",
      [
        "storage",
        "00c6b770",
        null,
        "pointer"
      ]
    ],
    [
      "004d12b8",
      "READ",
      [
        "storage",
        "00c6b778",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004d1280",
      "DATA",
      [
        "storage",
        "00c6b9e0",
        null,
        "undefined *"
      ]
    ],
    [
      "004d12b8",
      "READ",
      [
        "storage",
        "00c6ba00",
        null,
        "pointer"
      ]
    ],
    [
      "004d12b8",
      "READ",
      [
        "storage",
        "00c6ba08",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004d1280`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d1/004d1248.md#insn-004d1280) · [`004d126c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d1/004d1248.md#insn-004d126c) · [`004d12ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d1/004d1248.md#insn-004d12ac)
- 新版 [`004d1290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d1/004d1258.md#insn-004d1290) · [`004d127c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d1/004d1258.md#insn-004d127c) · [`004d12bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d1/004d1258.md#insn-004d12bc)

~~~diff
- 004d1280 ["INT_ADD", "register:40f0:8", ["const:4d1280:8", "const:4:8"]]
- 004d1280 ["CALL", null, ["callee:00c5a2e0:8"]]
+ 004d1290 ["INT_ADD", "register:40f0:8", ["const:4d1290:8", "const:4:8"]]
+ 004d1290 ["CALL", null, ["callee:00c5a2e0:8"]]
- 004d1280 bytes 74231e94
+ 004d1290 bytes 14241e94
- 004d126c ["COPY", "tmp:0:8", ["const:750:8"]]
- 004d126c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 004d126c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 004d126c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 004d127c ["COPY", "tmp:0:8", ["const:9e0:8"]]
+ 004d127c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 004d127c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 004d127c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 004d126c bytes 29411d91
+ 004d127c bytes 29812791
- 004d12ac ["COPY", "register:0:8", ["register:4040:8"]]
- 004d12ac ["INT_ADD", "register:40f0:8", ["const:4d12ac:8", "const:4:8"]]
- 004d12ac ["CALLIND", null, ["register:0:8"]]
+ 004d12bc ["COPY", "register:0:8", ["register:4040:8"]]
+ 004d12bc ["INT_ADD", "register:40f0:8", ["const:4d12bc:8", "const:4:8"]]
+ 004d12bc ["CALLIND", null, ["register:0:8"]]
- 004d12ac bytes 00013fd6
+ 004d12bc bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-97ece36a1eeaadaabfbe6aa07a1f7e1b"></a>

### [`004d1320`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d1/004d1320.md) → [`004d1330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d1/004d1330.md) _ZN5Botan20parse_algorithm_nameERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a060`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a060.md) · 呼出先 17件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`004412bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004412bc.md) [`00442c7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c7c.md)
- 新版 呼出元 1件 [`00c5a2f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a2f0.md) · 呼出先 17件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`004412cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412cc.md) [`00442c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442c8c.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.70% / 新版 99.70%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004d1c2c",
      "incomplete_value": true,
      "site": "004d1c34",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:2c0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004d1c1c",
      "incomplete_value": true,
      "site": "004d1c24",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:30:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 36,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004d1c28",
      "incomplete_value": false,
      "site": "004d1c34",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004d1c18",
      "incomplete_value": false,
      "site": "004d1c24",
      "value": [
        "leaf",
        "const:535bc8:8"
      ]
    },
    "ordinal": 36,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004d1d0c",
      "incomplete_value": true,
      "site": "004d1d14",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:2c0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004d1cfc",
      "incomplete_value": true,
      "site": "004d1d04",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:30:8"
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
      "004d1c28",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004d1c2c",
      "READ",
      [
        "storage",
        "00c9c030",
        null,
        "pointer"
      ]
    ],
    [
      "004d1c2c",
      "PARAM",
      [
        "storage",
        "00c687e0",
        "_ZTIN5Botan22Invalid_Algorithm_NameE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "004d1c28",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004d1c2c",
      "READ",
      [
        "storage",
        "00c9c2c0",
        null,
        "pointer"
      ]
    ],
    [
      "004d1c2c",
      "PARAM",
      [
        "storage",
        "00c68a70",
        "_ZTIN5Botan22Invalid_Algorithm_NameE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004d1c24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d1/004d1320.md#insn-004d1c24) · [`004d1d04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d1/004d1320.md#insn-004d1d04) · [`004d135c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d1/004d1320.md#insn-004d135c)
- 新版 [`004d1c34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d1/004d1330.md#insn-004d1c34) · [`004d1d14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d1/004d1330.md#insn-004d1d14) · [`004d136c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d1/004d1330.md#insn-004d136c)

~~~diff
- 004d1c24 ["INT_ADD", "register:40f0:8", ["const:4d1c24:8", "const:4:8"]]
- 004d1c24 ["CALL", null, ["callee:00c59240:8"]]
+ 004d1c34 ["INT_ADD", "register:40f0:8", ["const:4d1c34:8", "const:4:8"]]
+ 004d1c34 ["CALL", null, ["callee:00c59240:8"]]
- 004d1c24 bytes e31c1e94
+ 004d1c34 bytes 831d1e94
- 004d1d04 ["INT_ADD", "register:40f0:8", ["const:4d1d04:8", "const:4:8"]]
- 004d1d04 ["CALL", null, ["callee:00c59240:8"]]
+ 004d1d14 ["INT_ADD", "register:40f0:8", ["const:4d1d14:8", "const:4:8"]]
+ 004d1d14 ["CALL", null, ["callee:00c59240:8"]]
- 004d1d04 bytes ab1c1e94
+ 004d1d14 bytes 4b1d1e94
- 004d135c ["INT_ADD", "register:40f0:8", ["const:4d135c:8", "const:4:8"]]
- 004d135c ["CALL", null, ["callee:00c59900:8"]]
+ 004d136c ["INT_ADD", "register:40f0:8", ["const:4d136c:8", "const:4:8"]]
+ 004d136c ["CALL", null, ["callee:00c59900:8"]]
- 004d135c bytes c5201e94
+ 004d136c bytes 65211e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-97f65b7010284d2830f2c47d260d620b"></a>

### [`004d6f24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d6/004d6f24.md) → [`004d6f34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d6/004d6f34.md) FUN_004d6f34

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 5件 [`004b8328`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b8/004b8328.md) [`004b9074`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b9/004b9074.md) [`004d76f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d7/004d76f0.md) [`004d7c68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d7/004d7c68.md) [`004dba00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004db/004dba00.md) · 呼出先 1件 [`00c596f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c596f0.md)
- 新版 呼出元 5件 [`004b8338`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8338.md) [`004b9084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b9/004b9084.md) [`004d7700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7700.md) [`004d7c78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7c78.md) [`004dba10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004db/004dba10.md) · 呼出先 1件 [`00c59980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59980.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.24% / 新版 95.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004d7060",
      "incomplete_value": false,
      "site": "004d7080",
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
            "const:5c4:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004d7050",
      "incomplete_value": false,
      "site": "004d7070",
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
            "const:6dc:8"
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
      "definition_site": "004d7068",
      "incomplete_value": false,
      "site": "004d7080",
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
            "const:9d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004d7058",
      "incomplete_value": false,
      "site": "004d7070",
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
            "const:1bc:8"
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
      "definition_site": "004d7070",
      "incomplete_value": false,
      "site": "004d7080",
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
            "const:c9e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004d7060",
      "incomplete_value": false,
      "site": "004d7070",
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
            "const:d29:8"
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
      "004d7060",
      "PARAM",
      [
        "storage",
        "002a66dc",
        null,
        "string"
      ]
    ],
    [
      "004d7068",
      "PARAM",
      [
        "storage",
        "002b61bc",
        null,
        "string"
      ]
    ],
    [
      "004d7070",
      "PARAM",
      [
        "storage",
        "002a8d29",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004d7060",
      "PARAM",
      [
        "storage",
        "002a65c4",
        null,
        "string"
      ]
    ],
    [
      "004d7068",
      "PARAM",
      [
        "storage",
        "002b609d",
        null,
        "string"
      ]
    ],
    [
      "004d7070",
      "PARAM",
      [
        "storage",
        "002a8c9e",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004d7060`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d6/004d6f24.md#insn-004d7060) · [`004d7070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d6/004d6f24.md#insn-004d7070) · [`004d7050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d6/004d6f24.md#insn-004d7050)
- 新版 [`004d7070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d6/004d6f34.md#insn-004d7070) · [`004d7080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d6/004d6f34.md#insn-004d7080) · [`004d7060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d6/004d6f34.md#insn-004d7060)

~~~diff
- 004d7060 ["COPY", "tmp:0:8", ["const:d29:8"]]
- 004d7060 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
- 004d7060 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
- 004d7060 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
+ 004d7070 ["COPY", "tmp:0:8", ["const:c9e:8"]]
+ 004d7070 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
+ 004d7070 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
+ 004d7070 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
- 004d7060 bytes 42a43491
+ 004d7070 bytes 42783291
- 004d7070 ["INT_ADD", "register:40f0:8", ["const:4d7070:8", "const:4:8"]]
- 004d7070 ["CALL", null, ["callee:00c59980:8"]]
+ 004d7080 ["INT_ADD", "register:40f0:8", ["const:4d7080:8", "const:4:8"]]
+ 004d7080 ["CALL", null, ["callee:00c59980:8"]]
- 004d7070 bytes a0091e94
+ 004d7080 bytes 400a1e94
- 004d7050 ["COPY", "tmp:0:8", ["const:6dc:8"]]
- 004d7050 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 004d7050 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 004d7050 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 004d7060 ["COPY", "tmp:0:8", ["const:5c4:8"]]
+ 004d7060 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 004d7060 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 004d7060 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 004d7050 bytes 00701b91
+ 004d7060 bytes 00101791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fe3dced502b49edc6de3fc7ab90e3b43"></a>

### [`004d7a24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d7/004d7a24.md) → [`004d7a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7a34.md) FUN_004d7a34

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`004db8c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004db/004db8c4.md) [`004e0788`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e0/004e0788.md) · 呼出先 9件 [`004d21cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d2/004d21cc.md) [`004d2478`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d2/004d2478.md) [`004d2a74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d2/004d2a74.md) [`004d3518`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d3/004d3518.md) [`004d4294`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d4/004d4294.md)
- 新版 呼出元 2件 [`004db8d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004db/004db8d4.md) [`004e0798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e0/004e0798.md) · 呼出先 9件 [`004d21dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d2/004d21dc.md) [`004d2488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d2/004d2488.md) [`004d2a84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d2/004d2a84.md) [`004d3528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d3/004d3528.md) [`004d42a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d4/004d42a4.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.46% / 新版 96.46%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004d7bd4",
      "incomplete_value": false,
      "site": "004d7bf4",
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
            "const:537:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004d7bc4",
      "incomplete_value": false,
      "site": "004d7be4",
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
            "const:64f:8"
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
      "definition_site": "004d7bdc",
      "incomplete_value": false,
      "site": "004d7bf4",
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
            "const:cad:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004d7bcc",
      "incomplete_value": false,
      "site": "004d7be4",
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
            "const:d38:8"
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
      "definition_site": "004d7be4",
      "incomplete_value": false,
      "site": "004d7bf4",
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
            "const:255:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004d7bd4",
      "incomplete_value": false,
      "site": "004d7be4",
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
            "const:2f8:8"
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
      "004d7bd4",
      "PARAM",
      [
        "storage",
        "002a564f",
        null,
        "string"
      ]
    ],
    [
      "004d7bdc",
      "PARAM",
      [
        "storage",
        "002a8d38",
        null,
        "string"
      ]
    ],
    [
      "004d7be4",
      "PARAM",
      [
        "storage",
        "002ba2f8",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004d7bd4",
      "PARAM",
      [
        "storage",
        "002a5537",
        null,
        "string"
      ]
    ],
    [
      "004d7bdc",
      "PARAM",
      [
        "storage",
        "002a8cad",
        null,
        "string"
      ]
    ],
    [
      "004d7be4",
      "PARAM",
      [
        "storage",
        "002ba255",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004d7bd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d7/004d7a24.md#insn-004d7bd4) · [`004d7be4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d7/004d7a24.md#insn-004d7be4) · [`004d7b64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d7/004d7a24.md#insn-004d7b64)
- 新版 [`004d7be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7a34.md#insn-004d7be4) · [`004d7bf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7a34.md#insn-004d7bf4) · [`004d7b74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7a34.md#insn-004d7b74)

~~~diff
- 004d7bd4 ["COPY", "tmp:0:8", ["const:2f8:8"]]
- 004d7bd4 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
- 004d7bd4 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
- 004d7bd4 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
+ 004d7be4 ["COPY", "tmp:0:8", ["const:255:8"]]
+ 004d7be4 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
+ 004d7be4 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
+ 004d7be4 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
- 004d7bd4 bytes 42e00b91
+ 004d7be4 bytes 42540991
- 004d7be4 ["INT_ADD", "register:40f0:8", ["const:4d7be4:8", "const:4:8"]]
- 004d7be4 ["CALL", null, ["callee:00c59980:8"]]
+ 004d7bf4 ["INT_ADD", "register:40f0:8", ["const:4d7bf4:8", "const:4:8"]]
+ 004d7bf4 ["CALL", null, ["callee:00c59980:8"]]
- 004d7be4 bytes c3061e94
+ 004d7bf4 bytes 63071e94
- 004d7b64 ["INT_ADD", "register:40f0:8", ["const:4d7b64:8", "const:4:8"]]
- 004d7b64 ["CALL", null, ["callee:004d7bf8:8"]]
+ 004d7b74 ["INT_ADD", "register:40f0:8", ["const:4d7b74:8", "const:4:8"]]
+ 004d7b74 ["CALL", null, ["callee:004d7bf8:8"]]
- 004d7b64 bytes 21000094
+ 004d7b74 bytes 21000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-522c83d4959ffe41740cc2514ce61812"></a>

### [`004d823c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d8/004d823c.md) → [`004d824c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d8/004d824c.md) _ZN5Botan19generate_dsa_primesERNS_21RandomNumberGeneratorERNS_6BigIntES3_mmRKNSt6__ndk16vectorIhNS4_9allocatorIhEEEEm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a350`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a350.md) · 呼出先 25件 [`0049f78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f78c.md) [`004a6bac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a6/004a6bac.md) [`004b3868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b3/004b3868.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00540c80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/00540c80.md)
- 新版 呼出元 1件 [`00c5a5e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a5e0.md) · 呼出先 25件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`004a6bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a6/004a6bbc.md) [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00540c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540c90.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 98.80% / 新版 98.80%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 7件

アドレスに依存する影響 `call_argument_candidate` 2件, `call_target` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004d82dc",
      "incomplete_value": false,
      "site": "004d82e8",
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
            "const:ac:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004d82cc",
      "incomplete_value": false,
      "site": "004d82d8",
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
            "const:1cb:8"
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
      "definition_site": "004d8308",
      "incomplete_value": false,
      "site": "004d8310",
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
      "definition_site": "004d82f8",
      "incomplete_value": false,
      "site": "004d8300",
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
    "ordinal": 3,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004d834c",
      "incomplete_value": false,
      "site": "004d8354",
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
            "const:21d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004d833c",
      "incomplete_value": false,
      "site": "004d8344",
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
            "const:2b1:8"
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
      "004d82dc",
      "PARAM",
      [
        "storage",
        "002b61cb",
        null,
        "string"
      ]
    ],
    [
      "004d8308",
      "PARAM",
      [
        "storage",
        "002a53c1",
        null,
        null
      ]
    ],
    [
      "004d834c",
      "PARAM",
      [
        "storage",
        "002b82b1",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004d82dc",
      "PARAM",
      [
        "storage",
        "002b60ac",
        null,
        "string"
      ]
    ],
    [
      "004d8308",
      "PARAM",
      [
        "storage",
        "002a5336",
        null,
        null
      ]
    ],
    [
      "004d834c",
      "PARAM",
      [
        "storage",
        "002b821d",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004d82d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d8/004d823c.md#insn-004d82d8) · [`004d8300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d8/004d823c.md#insn-004d8300) · [`004d8334`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d8/004d823c.md#insn-004d8334)
- 新版 [`004d82e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d8/004d824c.md#insn-004d82e8) · [`004d8310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d8/004d824c.md#insn-004d8310) · [`004d8344`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d8/004d824c.md#insn-004d8344)

~~~diff
- 004d82d8 ["INT_ADD", "register:40f0:8", ["const:4d82d8:8", "const:4:8"]]
- 004d82d8 ["CALL", null, ["callee:00c59290:8"]]
+ 004d82e8 ["INT_ADD", "register:40f0:8", ["const:4d82e8:8", "const:4:8"]]
+ 004d82e8 ["CALL", null, ["callee:00c59290:8"]]
- 004d82d8 bytes 4a031e94
+ 004d82e8 bytes ea031e94
- 004d8300 ["INT_ADD", "register:40f0:8", ["const:4d8300:8", "const:4:8"]]
- 004d8300 ["CALL", null, ["callee:00c592a0:8"]]
+ 004d8310 ["INT_ADD", "register:40f0:8", ["const:4d8310:8", "const:4:8"]]
+ 004d8310 ["CALL", null, ["callee:00c592a0:8"]]
- 004d8300 bytes 44031e94
+ 004d8310 bytes e4031e94
- 004d8334 ["INT_ADD", "register:40f0:8", ["const:4d8334:8", "const:4:8"]]
- 004d8334 ["CALL", null, ["callee:004a6bbc:8"]]
+ 004d8344 ["INT_ADD", "register:40f0:8", ["const:4d8344:8", "const:4:8"]]
+ 004d8344 ["CALL", null, ["callee:004a6bbc:8"]]
- 004d8334 bytes 1e3aff97
+ 004d8344 bytes 1e3aff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-04d2b257bfb051720b07c657cf1363ed"></a>

### [`004d8e4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d8/004d8e4c.md) → [`004d8e5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d8/004d8e5c.md) _ZN5Botan8is_primeERKNS_6BigIntERNS_21RandomNumberGeneratorEmb

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5a360`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a360.md) · 呼出先 14件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59700.md) [`00c599c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c599c0.md) [`00c59bc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59bc0.md) [`00c59d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59d60.md)
- 新版 呼出元 1件 [`00c5a5f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a5f0.md) · 呼出先 14件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`00c59c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59c50.md) [`00c59e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59e50.md) [`00c59ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59ff0.md)

変更の種類 call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.36% / 新版 96.36%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 8件

アドレスに依存する影響 `call_target` 10件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004d9628",
      "incomplete_value": true,
      "site": "004d9628",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004d9618",
      "incomplete_value": true,
      "site": "004d9618",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "ordinal": 36,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004d8edc",
      "incomplete_value": true,
      "site": "004d8edc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004d8ecc",
      "incomplete_value": true,
      "site": "004d8ecc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 2,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004d8f4c",
      "incomplete_value": true,
      "site": "004d8f4c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004d8f3c",
      "incomplete_value": true,
      "site": "004d8f3c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "004d8ecc",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004d8f3c",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004d8f7c",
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
      "004d8ecc",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004d8f3c",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004d8f7c",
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

- 旧版 [`004d8ebc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d8/004d8e4c.md#insn-004d8ebc) · [`004d8ecc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d8/004d8e4c.md#insn-004d8ecc) · [`004d8f2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d8/004d8e4c.md#insn-004d8f2c)
- 新版 [`004d8ecc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d8/004d8e5c.md#insn-004d8ecc) · [`004d8edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d8/004d8e5c.md#insn-004d8edc) · [`004d8f3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d8/004d8e5c.md#insn-004d8f3c)

~~~diff
- 004d8ebc ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:7d8:8"]]
- 004d8ebc ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004d8ecc ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:a68:8"]]
+ 004d8ecc ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004d8ebc bytes 29ed43f9
+ 004d8ecc bytes 293545f9
- 004d8ecc ["COPY", "register:0:8", ["register:4048:8"]]
- 004d8ecc ["INT_ADD", "register:40f0:8", ["const:4d8ecc:8", "const:4:8"]]
- 004d8ecc ["CALLIND", null, ["register:0:8"]]
+ 004d8edc ["COPY", "register:0:8", ["register:4048:8"]]
+ 004d8edc ["INT_ADD", "register:40f0:8", ["const:4d8edc:8", "const:4:8"]]
+ 004d8edc ["CALLIND", null, ["register:0:8"]]
- 004d8ecc bytes 20013fd6
+ 004d8edc bytes 20013fd6
- 004d8f2c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:7d8:8"]]
- 004d8f2c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004d8f3c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:a68:8"]]
+ 004d8f3c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004d8f2c bytes 29ed43f9
+ 004d8f3c bytes 293545f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b38e849324f23ea4a0d12451ba7c8f4e"></a>

### [`004d9878`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d9/004d9878.md) → [`004d9888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d9/004d9888.md) _ZN5Botan6jacobiERKNS_6BigIntES2_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5a3d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a3d0.md) · 呼出先 15件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`004b9f98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b9/004b9f98.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md)
- 新版 呼出元 1件 [`00c5a660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a660.md) · 呼出先 15件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004b9fa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b9/004b9fa8.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 93.51% / 新版 93.51%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `call_target` 8件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004d9918",
      "incomplete_value": true,
      "site": "004d9918",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004d9908",
      "incomplete_value": true,
      "site": "004d9908",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:7d8:8"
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
      "definition_site": "004d998c",
      "incomplete_value": true,
      "site": "004d998c",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004d997c",
      "incomplete_value": true,
      "site": "004d997c",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:7d8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004d99f8",
      "incomplete_value": true,
      "site": "004d99f8",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004d99e8",
      "incomplete_value": true,
      "site": "004d99e8",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:7d8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 11,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004d9908",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004d997c",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004d99ec",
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
      "004d9908",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004d997c",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004d99ec",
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

- 旧版 [`004d98f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d9/004d9878.md#insn-004d98f8) · [`004d9908`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d9/004d9878.md#insn-004d9908) · [`004d996c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d9/004d9878.md#insn-004d996c)
- 新版 [`004d9908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d9/004d9888.md#insn-004d9908) · [`004d9918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d9/004d9888.md#insn-004d9918) · [`004d997c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d9/004d9888.md#insn-004d997c)

~~~diff
- 004d98f8 ["INT_ADD", "tmp:0:8", ["register:40c0:8", "const:7d8:8"]]
- 004d98f8 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004d9908 ["INT_ADD", "tmp:0:8", ["register:40c0:8", "const:a68:8"]]
+ 004d9908 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004d98f8 bytes 09ef43f9
+ 004d9908 bytes 093745f9
- 004d9908 ["COPY", "register:0:8", ["register:4048:8"]]
- 004d9908 ["INT_ADD", "register:40f0:8", ["const:4d9908:8", "const:4:8"]]
- 004d9908 ["CALLIND", null, ["register:0:8"]]
+ 004d9918 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004d9918 ["INT_ADD", "register:40f0:8", ["const:4d9918:8", "const:4:8"]]
+ 004d9918 ["CALLIND", null, ["register:0:8"]]
- 004d9908 bytes 20013fd6
+ 004d9918 bytes 20013fd6
- 004d996c ["INT_ADD", "tmp:0:8", ["register:40c0:8", "const:7d8:8"]]
- 004d996c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004d997c ["INT_ADD", "tmp:0:8", ["register:40c0:8", "const:a68:8"]]
+ 004d997c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004d996c bytes 09ef43f9
+ 004d997c bytes 093745f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4a162056bdfcdca9a34db5723a67fbe1"></a>

### [`004d9f88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d9/004d9f88.md) → [`004d9f98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d9/004d9f98.md) _ZN5Botan12random_primeERNS_21RandomNumberGeneratorEmRKNS_6BigIntEmm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a3e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a3e0.md) · 呼出先 21件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`004da910`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004da/004da910.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00540c80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/00540c80.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00c5a670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a670.md) · 呼出先 21件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004da920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004da/004da920.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00540c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540c90.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 95.10% / 新版 95.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 8件, `call_target` 8件

アドレスに依存する影響 `call_argument_candidate` 4件, `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004da024",
      "incomplete_value": true,
      "site": "004da024",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004da014",
      "incomplete_value": true,
      "site": "004da014",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 2,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004da2e0",
      "incomplete_value": true,
      "site": "004da2e0",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40e0:8"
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
      "definition_site": "004da2d0",
      "incomplete_value": true,
      "site": "004da2d0",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40e0:8"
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
    "ordinal": 16,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004da37c",
      "incomplete_value": true,
      "site": "004da37c",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40e0:8"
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
      "definition_site": "004da36c",
      "incomplete_value": true,
      "site": "004da36c",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40e0:8"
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004da014",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004da18c",
      "READ",
      [
        "storage",
        "00c9c048",
        null,
        "pointer"
      ]
    ],
    [
      "004da2d0",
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
      "004da014",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004da18c",
      "READ",
      [
        "storage",
        "00c9c2d8",
        null,
        "pointer"
      ]
    ],
    [
      "004da2d0",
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

- 旧版 [`004da004`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d9/004d9f88.md#insn-004da004) · [`004da014`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d9/004d9f88.md#insn-004da014) · [`004da2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d9/004d9f88.md#insn-004da2c0)
- 新版 [`004da014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d9/004d9f98.md#insn-004da014) · [`004da024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d9/004d9f98.md#insn-004da024) · [`004da2d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d9/004d9f98.md#insn-004da2d0)

~~~diff
- 004da004 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:7d8:8"]]
- 004da004 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004da014 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:a68:8"]]
+ 004da014 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004da004 bytes 29ed43f9
+ 004da014 bytes 293545f9
- 004da014 ["COPY", "register:0:8", ["register:4048:8"]]
- 004da014 ["INT_ADD", "register:40f0:8", ["const:4da014:8", "const:4:8"]]
- 004da014 ["CALLIND", null, ["register:0:8"]]
+ 004da024 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004da024 ["INT_ADD", "register:40f0:8", ["const:4da024:8", "const:4:8"]]
+ 004da024 ["CALLIND", null, ["register:0:8"]]
- 004da014 bytes 20013fd6
+ 004da024 bytes 20013fd6
- 004da2c0 ["INT_ADD", "tmp:0:8", ["register:40e0:8", "const:7d8:8"]]
- 004da2c0 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004da2d0 ["INT_ADD", "tmp:0:8", ["register:40e0:8", "const:a68:8"]]
+ 004da2d0 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004da2c0 bytes 89ef43f9
+ 004da2d0 bytes 893745f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0f71b9ea83c8a3d17cbf5612e3effa1a"></a>

### [`004da910`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004da/004da910.md) → [`004da920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004da/004da920.md) FUN_004da920

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`004d9f88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d9/004d9f88.md) · 呼出先 7件 [`005451a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00545/005451a8.md) [`00c38c34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38c34.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 1件 [`004d9f98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d9/004d9f98.md) · 呼出先 7件 [`005451b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/005451b8.md) [`00c38eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38eb8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.23% / 新版 96.23%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004da9e4",
      "incomplete_value": true,
      "site": "004da9ec",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004da9d4",
      "incomplete_value": true,
      "site": "004da9dc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004da9e8",
      "incomplete_value": true,
      "site": "004da9ec",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004da9d8",
      "incomplete_value": true,
      "site": "004da9dc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "004da9e4",
      "READ",
      [
        "storage",
        "00c9be88",
        null,
        "pointer"
      ]
    ],
    [
      "004da9e4",
      "PARAM",
      [
        "storage",
        "00c97738",
        "_ZTISt9bad_alloc",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "004da9e8",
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
      "004da9e4",
      "READ",
      [
        "storage",
        "00c9c118",
        null,
        "pointer"
      ]
    ],
    [
      "004da9e4",
      "PARAM",
      [
        "storage",
        "00c979c8",
        "_ZTISt9bad_alloc",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "004da9e8",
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

- 旧版 [`004da9cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004da/004da910.md#insn-004da9cc) · [`004da9dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004da/004da910.md#insn-004da9dc) · [`004da958`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004da/004da910.md#insn-004da958)
- 新版 [`004da9dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004da/004da920.md#insn-004da9dc) · [`004da9ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004da/004da920.md#insn-004da9ec) · [`004da968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004da/004da920.md#insn-004da968)

~~~diff
- 004da9cc ["COPY", "register:4010:8", ["const:c9b000:8"]]
+ 004da9dc ["COPY", "register:4010:8", ["const:c9c000:8"]]
- 004da9cc bytes 023e00b0
+ 004da9dc bytes 023e00d0
- 004da9dc ["INT_ADD", "register:40f0:8", ["const:4da9dc:8", "const:4:8"]]
- 004da9dc ["CALL", null, ["callee:00c59240:8"]]
+ 004da9ec ["INT_ADD", "register:40f0:8", ["const:4da9ec:8", "const:4:8"]]
+ 004da9ec ["CALL", null, ["callee:00c59240:8"]]
- 004da9dc bytes 75f91d94
+ 004da9ec bytes 15fa1d94
- 004da958 ["INT_ADD", "register:40f0:8", ["const:4da958:8", "const:4:8"]]
- 004da958 ["CALL", null, ["callee:00c59d60:8"]]
+ 004da968 ["INT_ADD", "register:40f0:8", ["const:4da968:8", "const:4:8"]]
+ 004da968 ["CALL", null, ["callee:00c59d60:8"]]
- 004da958 bytes 5efc1d94
+ 004da968 bytes fefc1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-667254ae52bba22d6a99ed81c8e5e2df"></a>

### [`004daa08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004da/004daa08.md) → [`004daa18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004da/004daa18.md) _ZN5Botan3gcdERKNS_6BigIntES2_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a400`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a400.md) · 呼出先 9件 [`004b9f98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b9/004b9f98.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59700.md) [`00c599c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c599c0.md) [`00c59bc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59bc0.md)
- 新版 呼出元 1件 [`00c5a690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a690.md) · 呼出先 9件 [`004b9fa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b9/004b9fa8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`00c59c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59c50.md) [`00c59e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59e50.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 98.70% / 新版 98.70%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004dab6c",
      "incomplete_value": true,
      "site": "004dab6c",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004dab5c",
      "incomplete_value": true,
      "site": "004dab5c",
      "value": [
        "LOAD",
        "8",
        [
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
    "kind": "call_target",
    "new": {
      "definition_site": "004dab98",
      "incomplete_value": true,
      "site": "004dab98",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004dab88",
      "incomplete_value": true,
      "site": "004dab88",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:7d8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004db350",
      "incomplete_value": true,
      "site": "004db350",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004db340",
      "incomplete_value": true,
      "site": "004db340",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:7d8:8"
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
      "004dab5c",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004dab88",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004db340",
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
      "004dab5c",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004dab88",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004db340",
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

- 旧版 [`004dab4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004da/004daa08.md#insn-004dab4c) · [`004dab5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004da/004daa08.md#insn-004dab5c) · [`004dab78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004da/004daa08.md#insn-004dab78)
- 新版 [`004dab5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004da/004daa18.md#insn-004dab5c) · [`004dab6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004da/004daa18.md#insn-004dab6c) · [`004dab88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004da/004daa18.md#insn-004dab88)

~~~diff
- 004dab4c ["INT_ADD", "tmp:0:8", ["register:40c0:8", "const:7d8:8"]]
- 004dab4c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004dab5c ["INT_ADD", "tmp:0:8", ["register:40c0:8", "const:a68:8"]]
+ 004dab5c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004dab4c bytes 09ef43f9
+ 004dab5c bytes 093745f9
- 004dab5c ["COPY", "register:0:8", ["register:4048:8"]]
- 004dab5c ["INT_ADD", "register:40f0:8", ["const:4dab5c:8", "const:4:8"]]
- 004dab5c ["CALLIND", null, ["register:0:8"]]
+ 004dab6c ["COPY", "register:0:8", ["register:4048:8"]]
+ 004dab6c ["INT_ADD", "register:40f0:8", ["const:4dab6c:8", "const:4:8"]]
+ 004dab6c ["CALLIND", null, ["register:0:8"]]
- 004dab5c bytes 20013fd6
+ 004dab6c bytes 20013fd6
- 004dab78 ["INT_ADD", "tmp:0:8", ["register:40c0:8", "const:7d8:8"]]
- 004dab78 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004dab88 ["INT_ADD", "tmp:0:8", ["register:40c0:8", "const:a68:8"]]
+ 004dab88 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004dab78 bytes 09ef43f9
+ 004dab88 bytes 093745f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5add3825a109fc893d1a266dbbafc86f"></a>

### [`004db448`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004db/004db448.md) → [`004db458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004db/004db458.md) _ZN5Botan17random_safe_primeERNS_21RandomNumberGeneratorEm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 15件 [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md) [`00c59000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59000.md)
- 新版 呼出元 0件  · 呼出先 15件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c59290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59290.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 94.55% / 新版 94.55%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `call_target` 5件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004db618",
      "incomplete_value": true,
      "site": "004db618",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004db608",
      "incomplete_value": true,
      "site": "004db608",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 5,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004db644",
      "incomplete_value": true,
      "site": "004db644",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004db634",
      "incomplete_value": true,
      "site": "004db634",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 7,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004db670",
      "incomplete_value": true,
      "site": "004db670",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004db660",
      "incomplete_value": true,
      "site": "004db660",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 9,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004db608",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004db634",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004db660",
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
      "004db608",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004db634",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004db660",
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

- 旧版 [`004db5f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004db/004db448.md#insn-004db5f8) · [`004db608`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004db/004db448.md#insn-004db608) · [`004db624`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004db/004db448.md#insn-004db624)
- 新版 [`004db608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004db/004db458.md#insn-004db608) · [`004db618`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004db/004db458.md#insn-004db618) · [`004db634`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004db/004db458.md#insn-004db634)

~~~diff
- 004db5f8 ["INT_ADD", "tmp:0:8", ["register:40c8:8", "const:7d8:8"]]
- 004db5f8 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004db608 ["INT_ADD", "tmp:0:8", ["register:40c8:8", "const:a68:8"]]
+ 004db608 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004db5f8 bytes 29ef43f9
+ 004db608 bytes 293745f9
- 004db608 ["COPY", "register:0:8", ["register:4048:8"]]
- 004db608 ["INT_ADD", "register:40f0:8", ["const:4db608:8", "const:4:8"]]
- 004db608 ["CALLIND", null, ["register:0:8"]]
+ 004db618 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004db618 ["INT_ADD", "register:40f0:8", ["const:4db618:8", "const:4:8"]]
+ 004db618 ["CALLIND", null, ["register:0:8"]]
- 004db608 bytes 20013fd6
+ 004db618 bytes 20013fd6
- 004db624 ["INT_ADD", "tmp:0:8", ["register:40c8:8", "const:7d8:8"]]
- 004db624 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004db634 ["INT_ADD", "tmp:0:8", ["register:40c8:8", "const:a68:8"]]
+ 004db634 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004db624 bytes 29ef43f9
+ 004db634 bytes 293745f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-454ac11db595826a89376cf4fa53f0fa"></a>

### [`004dba00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004db/004dba00.md) → [`004dba10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004db/004dba10.md) _ZN5Botan7mul_addERKNS_6BigIntES2_S2_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a410`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a410.md) · 呼出先 12件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`004b8bb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b8/004b8bb0.md) [`004d6f24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d6/004d6f24.md) [`004d71c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d7/004d71c8.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md)
- 新版 呼出元 1件 [`00c5a6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a6a0.md) · 呼出先 12件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004b8bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8bc0.md) [`004d6f34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d6/004d6f34.md) [`004d71d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d71d8.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 98.70% / 新版 98.70%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `call_argument_candidate` 1件, `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004dbbe8",
      "incomplete_value": true,
      "site": "004dbbe8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004dbbd8",
      "incomplete_value": true,
      "site": "004dbbd8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004dbc2c",
      "incomplete_value": false,
      "site": "004dbc34",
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
            "const:cc7:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004dbc1c",
      "incomplete_value": false,
      "site": "004dbc24",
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
            "const:d52:8"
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
      "definition_site": "004dbc64",
      "incomplete_value": true,
      "site": "004dbc70",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004dbc54",
      "incomplete_value": true,
      "site": "004dbc60",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "004dbbd8",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004dbc2c",
      "PARAM",
      [
        "storage",
        "002a8d52",
        null,
        "string"
      ]
    ],
    [
      "004dbc60",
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
      "004dbbd8",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004dbc2c",
      "PARAM",
      [
        "storage",
        "002a8cc7",
        null,
        "string"
      ]
    ],
    [
      "004dbc60",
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

- 旧版 [`004dbbc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004db/004dba00.md#insn-004dbbc8) · [`004dbbd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004db/004dba00.md#insn-004dbbd8) · [`004dbc24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004db/004dba00.md#insn-004dbc24)
- 新版 [`004dbbd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004db/004dba10.md#insn-004dbbd8) · [`004dbbe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004db/004dba10.md#insn-004dbbe8) · [`004dbc34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004db/004dba10.md#insn-004dbc34)

~~~diff
- 004dbbc8 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:7d8:8"]]
- 004dbbc8 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004dbbd8 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:a68:8"]]
+ 004dbbd8 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004dbbc8 bytes 29ed43f9
+ 004dbbd8 bytes 293545f9
- 004dbbd8 ["COPY", "register:0:8", ["register:4048:8"]]
- 004dbbd8 ["INT_ADD", "register:40f0:8", ["const:4dbbd8:8", "const:4:8"]]
- 004dbbd8 ["CALLIND", null, ["register:0:8"]]
+ 004dbbe8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004dbbe8 ["INT_ADD", "register:40f0:8", ["const:4dbbe8:8", "const:4:8"]]
+ 004dbbe8 ["CALLIND", null, ["register:0:8"]]
- 004dbbd8 bytes 20013fd6
+ 004dbbe8 bytes 20013fd6
- 004dbc24 ["INT_ADD", "register:40f0:8", ["const:4dbc24:8", "const:4:8"]]
- 004dbc24 ["CALL", null, ["callee:0043e148:8"]]
+ 004dbc34 ["INT_ADD", "register:40f0:8", ["const:4dbc34:8", "const:4:8"]]
+ 004dbc34 ["CALL", null, ["callee:0043e148:8"]]
- 004dbc24 bytes 4589fd97
+ 004dbc34 bytes 4589fd97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5f00c0d7e7c4737235e7a536d340b1ff"></a>

### [`004dbcd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004db/004dbcd8.md) → [`004dbce8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004db/004dbce8.md) _ZN5Botan7sub_mulERKNS_6BigIntES2_S2_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a420`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a420.md) · 呼出先 9件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 1件 [`00c5a6b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a6b0.md) · 呼出先 9件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.43% / 新版 96.43%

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
      "definition_site": "004dbd7c",
      "incomplete_value": false,
      "site": "004dbd84",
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
            "const:43b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004dbd6c",
      "incomplete_value": false,
      "site": "004dbd74",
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
            "const:4c6:8"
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
      "definition_site": "004dbdb4",
      "incomplete_value": true,
      "site": "004dbdc0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004dbda4",
      "incomplete_value": true,
      "site": "004dbdb0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004dbdb0",
      "incomplete_value": false,
      "site": "004dbdc0",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004dbda0",
      "incomplete_value": false,
      "site": "004dbdb0",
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
      "004dbd7c",
      "PARAM",
      [
        "storage",
        "002ab4c6",
        null,
        "string"
      ]
    ],
    [
      "004dbdb0",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004dbdb4",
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
      "004dbd7c",
      "PARAM",
      [
        "storage",
        "002ab43b",
        null,
        "string"
      ]
    ],
    [
      "004dbdb0",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004dbdb4",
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

- 旧版 [`004dbd74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004db/004dbcd8.md#insn-004dbd74) · [`004dbd84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004db/004dbcd8.md#insn-004dbd84) · [`004dbda0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004db/004dbcd8.md#insn-004dbda0)
- 新版 [`004dbd84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004db/004dbce8.md#insn-004dbd84) · [`004dbd94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004db/004dbce8.md#insn-004dbd94) · [`004dbdb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004db/004dbce8.md#insn-004dbdb0)

~~~diff
- 004dbd74 ["INT_ADD", "register:40f0:8", ["const:4dbd74:8", "const:4:8"]]
- 004dbd74 ["CALL", null, ["callee:0043e148:8"]]
+ 004dbd84 ["INT_ADD", "register:40f0:8", ["const:4dbd84:8", "const:4:8"]]
+ 004dbd84 ["CALL", null, ["callee:0043e148:8"]]
- 004dbd74 bytes f188fd97
+ 004dbd84 bytes f188fd97
- 004dbd84 ["INT_ADD", "register:40f0:8", ["const:4dbd84:8", "const:4:8"]]
- 004dbd84 ["CALL", null, ["callee:00c599a0:8"]]
+ 004dbd94 ["INT_ADD", "register:40f0:8", ["const:4dbd94:8", "const:4:8"]]
+ 004dbd94 ["CALL", null, ["callee:00c599a0:8"]]
- 004dbd84 bytes 63f61d94
+ 004dbd94 bytes 03f71d94
- 004dbda0 ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004dbdb0 ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004dbda0 bytes 42f12c10
+ 004dbdb0 bytes 42f12c10
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-28c4741b524df59bce0ac03882250615"></a>

### [`004dbe10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004db/004dbe10.md) → [`004dbe20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004db/004dbe20.md) _ZN5Botan7mul_subERKNS_6BigIntES2_S2_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 9件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 0件  · 呼出先 9件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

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
      "definition_site": "004dbea4",
      "incomplete_value": false,
      "site": "004dbeac",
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
            "const:915:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004dbe94",
      "incomplete_value": false,
      "site": "004dbe9c",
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
            "const:9a9:8"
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
      "definition_site": "004dbedc",
      "incomplete_value": true,
      "site": "004dbee8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004dbecc",
      "incomplete_value": true,
      "site": "004dbed8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004dbed8",
      "incomplete_value": false,
      "site": "004dbee8",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004dbec8",
      "incomplete_value": false,
      "site": "004dbed8",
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
      "004dbea4",
      "PARAM",
      [
        "storage",
        "002bd9a9",
        null,
        "string"
      ]
    ],
    [
      "004dbed8",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004dbedc",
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
      "004dbea4",
      "PARAM",
      [
        "storage",
        "002bd915",
        null,
        "string"
      ]
    ],
    [
      "004dbed8",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004dbedc",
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

- 旧版 [`004dbe9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004db/004dbe10.md#insn-004dbe9c) · [`004dbeac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004db/004dbe10.md#insn-004dbeac) · [`004dbec8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004db/004dbe10.md#insn-004dbec8)
- 新版 [`004dbeac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004db/004dbe20.md#insn-004dbeac) · [`004dbebc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004db/004dbe20.md#insn-004dbebc) · [`004dbed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004db/004dbe20.md#insn-004dbed8)

~~~diff
- 004dbe9c ["INT_ADD", "register:40f0:8", ["const:4dbe9c:8", "const:4:8"]]
- 004dbe9c ["CALL", null, ["callee:0043e148:8"]]
+ 004dbeac ["INT_ADD", "register:40f0:8", ["const:4dbeac:8", "const:4:8"]]
+ 004dbeac ["CALL", null, ["callee:0043e148:8"]]
- 004dbe9c bytes a788fd97
+ 004dbeac bytes a788fd97
- 004dbeac ["INT_ADD", "register:40f0:8", ["const:4dbeac:8", "const:4:8"]]
- 004dbeac ["CALL", null, ["callee:00c599a0:8"]]
+ 004dbebc ["INT_ADD", "register:40f0:8", ["const:4dbebc:8", "const:4:8"]]
+ 004dbebc ["CALL", null, ["callee:00c599a0:8"]]
- 004dbeac bytes 19f61d94
+ 004dbebc bytes b9f61d94
- 004dbec8 ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004dbed8 ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004dbec8 bytes 02e82c10
+ 004dbed8 bytes 02e82c10
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7de47e9a797e35c860611a6a6e5bcb2f"></a>

### [`004dbf7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004db/004dbf7c.md) → [`004dbf8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004db/004dbf8c.md) _ZN5Botan3lcmERKNS_6BigIntES2_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a430`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a430.md) · 呼出先 6件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59700.md) [`00c59cf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59cf0.md) [`00c59d30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59d30.md) [`00c5a400`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a400.md)
- 新版 呼出元 1件 [`00c5a6c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a6c0.md) · 呼出先 6件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`00c59f80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59f80.md) [`00c59fc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59fc0.md) [`00c5a690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a690.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 92.59% / 新版 92.59%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004dc004",
      "incomplete_value": true,
      "site": "004dc004",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004dbff4",
      "incomplete_value": true,
      "site": "004dbff4",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 3,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004dc030",
      "incomplete_value": true,
      "site": "004dc030",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004dc020",
      "incomplete_value": true,
      "site": "004dc020",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 5,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004dbff4",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004dc020",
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
      "004dbff4",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004dc020",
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

- 旧版 [`004dbfe4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004db/004dbf7c.md#insn-004dbfe4) · [`004dbff4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004db/004dbf7c.md#insn-004dbff4) · [`004dc010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004db/004dbf7c.md#insn-004dc010)
- 新版 [`004dbff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004db/004dbf8c.md#insn-004dbff4) · [`004dc004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004db/004dbf8c.md#insn-004dc004) · [`004dc020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004db/004dbf8c.md#insn-004dc020)

~~~diff
- 004dbfe4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:7d8:8"]]
- 004dbfe4 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004dbff4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a68:8"]]
+ 004dbff4 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004dbfe4 bytes 89ee43f9
+ 004dbff4 bytes 893645f9
- 004dbff4 ["COPY", "register:0:8", ["register:4048:8"]]
- 004dbff4 ["INT_ADD", "register:40f0:8", ["const:4dbff4:8", "const:4:8"]]
- 004dbff4 ["CALLIND", null, ["register:0:8"]]
+ 004dc004 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004dc004 ["INT_ADD", "register:40f0:8", ["const:4dc004:8", "const:4:8"]]
+ 004dc004 ["CALLIND", null, ["register:0:8"]]
- 004dbff4 bytes 20013fd6
+ 004dc004 bytes 20013fd6
- 004dc010 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:7d8:8"]]
- 004dc010 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004dc020 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a68:8"]]
+ 004dc020 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004dc010 bytes 89ee43f9
+ 004dc020 bytes 893645f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e04ed92535156157db365bfb8896c0cb"></a>

### [`004dc090`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004dc/004dc090.md) → [`004dc0a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004dc/004dc0a0.md) _ZN5Botan25almost_montgomery_inverseERNS_6BigIntERKS0_S3_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5a440`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a440.md) · 呼出先 10件 [`00540c80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/00540c80.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59700.md) [`00c599c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c599c0.md) [`00c59b70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59b70.md)
- 新版 呼出元 1件 [`00c5a6d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a6d0.md) · 呼出先 10件 [`00540c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540c90.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`00c59c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59c50.md) [`00c59e00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59e00.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 97.35% / 新版 97.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004dc160",
      "incomplete_value": true,
      "site": "004dc160",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004dc150",
      "incomplete_value": true,
      "site": "004dc150",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 6,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004dc810",
      "incomplete_value": true,
      "site": "004dc810",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004dc800",
      "incomplete_value": true,
      "site": "004dc800",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 19,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004dc888",
      "incomplete_value": true,
      "site": "004dc888",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004dc878",
      "incomplete_value": true,
      "site": "004dc878",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 22,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004dc150",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004dc804",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004dc878",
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
      "004dc150",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004dc804",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004dc878",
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

- 旧版 [`004dc140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004dc/004dc090.md#insn-004dc140) · [`004dc150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004dc/004dc090.md#insn-004dc150) · [`004dc800`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004dc/004dc090.md#insn-004dc800)
- 新版 [`004dc150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004dc/004dc0a0.md#insn-004dc150) · [`004dc160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004dc/004dc0a0.md#insn-004dc160) · [`004dc810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004dc/004dc0a0.md#insn-004dc810)

~~~diff
- 004dc140 ["INT_ADD", "tmp:0:8", ["register:40c8:8", "const:7d8:8"]]
- 004dc140 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004dc150 ["INT_ADD", "tmp:0:8", ["register:40c8:8", "const:a68:8"]]
+ 004dc150 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004dc140 bytes 29ef43f9
+ 004dc150 bytes 293745f9
- 004dc150 ["COPY", "register:0:8", ["register:4048:8"]]
- 004dc150 ["INT_ADD", "register:40f0:8", ["const:4dc150:8", "const:4:8"]]
- 004dc150 ["CALLIND", null, ["register:0:8"]]
+ 004dc160 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004dc160 ["INT_ADD", "register:40f0:8", ["const:4dc160:8", "const:4:8"]]
+ 004dc160 ["CALLIND", null, ["register:0:8"]]
- 004dc150 bytes 20013fd6
+ 004dc160 bytes 20013fd6
- 004dc800 ["COPY", "register:0:8", ["register:4048:8"]]
- 004dc800 ["INT_ADD", "register:40f0:8", ["const:4dc800:8", "const:4:8"]]
- 004dc800 ["CALLIND", null, ["register:0:8"]]
+ 004dc810 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004dc810 ["INT_ADD", "register:40f0:8", ["const:4dc810:8", "const:4:8"]]
+ 004dc810 ["CALLIND", null, ["register:0:8"]]
- 004dc800 bytes 20013fd6
+ 004dc810 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-24dad99c6f0fa29c8caef01340ded671"></a>

### [`004dcb80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004dc/004dcb80.md) → [`004dcb90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004dc/004dcb90.md) _ZN5Botan26ct_inverse_mod_odd_modulusERKNS_6BigIntES2_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a450`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a450.md) · 呼出先 16件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`004ac484`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ac/004ac484.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00540c80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/00540c80.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00c5a6e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a6e0.md) · 呼出先 16件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004ac494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ac/004ac494.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00540c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540c90.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 95.60% / 新版 95.60%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 10件, `call_target` 9件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004dcc40",
      "incomplete_value": true,
      "site": "004dcc40",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004dcc30",
      "incomplete_value": true,
      "site": "004dcc30",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:7d8:8"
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
      "definition_site": "004dcc9c",
      "incomplete_value": true,
      "site": "004dcc9c",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004dcc8c",
      "incomplete_value": true,
      "site": "004dcc8c",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:7d8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004dccc8",
      "incomplete_value": true,
      "site": "004dccc8",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004dccb8",
      "incomplete_value": true,
      "site": "004dccb8",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:7d8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004dcc30",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004dcc8c",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004dccb8",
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
      "004dcc30",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004dcc8c",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004dccb8",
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

- 旧版 [`004dcc20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004dc/004dcb80.md#insn-004dcc20) · [`004dcc30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004dc/004dcb80.md#insn-004dcc30) · [`004dcc7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004dc/004dcb80.md#insn-004dcc7c)
- 新版 [`004dcc30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004dc/004dcb90.md#insn-004dcc30) · [`004dcc40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004dc/004dcb90.md#insn-004dcc40) · [`004dcc8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004dc/004dcb90.md#insn-004dcc8c)

~~~diff
- 004dcc20 ["INT_ADD", "tmp:0:8", ["register:40c0:8", "const:7d8:8"]]
- 004dcc20 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004dcc30 ["INT_ADD", "tmp:0:8", ["register:40c0:8", "const:a68:8"]]
+ 004dcc30 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004dcc20 bytes 09ef43f9
+ 004dcc30 bytes 093745f9
- 004dcc30 ["COPY", "register:0:8", ["register:4048:8"]]
- 004dcc30 ["INT_ADD", "register:40f0:8", ["const:4dcc30:8", "const:4:8"]]
- 004dcc30 ["CALLIND", null, ["register:0:8"]]
+ 004dcc40 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004dcc40 ["INT_ADD", "register:40f0:8", ["const:4dcc40:8", "const:4:8"]]
+ 004dcc40 ["CALLIND", null, ["register:0:8"]]
- 004dcc30 bytes 20013fd6
+ 004dcc40 bytes 20013fd6
- 004dcc7c ["INT_ADD", "tmp:0:8", ["register:40c0:8", "const:7d8:8"]]
- 004dcc7c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004dcc8c ["INT_ADD", "tmp:0:8", ["register:40c0:8", "const:a68:8"]]
+ 004dcc8c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004dcc7c bytes 09ef43f9
+ 004dcc8c bytes 093745f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1ccf9d5b148af96d17885070076902cf"></a>

### [`004dd668`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004dd/004dd668.md) → [`004dd678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004dd/004dd678.md) _ZN5Botan11inverse_modERKNS_6BigIntES2_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a460`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a460.md) · 呼出先 15件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`004b9f98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b9/004b9f98.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md)
- 新版 呼出元 1件 [`00c5a6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a6f0.md) · 呼出先 15件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004b9fa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b9/004b9fa8.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.34% / 新版 97.34%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `call_target` 7件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004dd73c",
      "incomplete_value": true,
      "site": "004dd740",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004dd72c",
      "incomplete_value": true,
      "site": "004dd730",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004dd760",
      "incomplete_value": true,
      "site": "004dd764",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:138:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004dd750",
      "incomplete_value": true,
      "site": "004dd754",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ea8:8"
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
      "definition_site": "004dd75c",
      "incomplete_value": false,
      "site": "004dd764",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004dd74c",
      "incomplete_value": false,
      "site": "004dd754",
      "value": [
        "leaf",
        "const:535bc8:8"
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
      "004dd728",
      "READ",
      [
        "storage",
        "00c9bea0",
        null,
        "pointer"
      ]
    ],
    [
      "004dd740",
      "DATA",
      [
        "storage",
        "00c6ad00",
        null,
        "undefined1[40]"
      ]
    ],
    [
      "004dd75c",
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
      "004dd728",
      "READ",
      [
        "storage",
        "00c9c130",
        null,
        "pointer"
      ]
    ],
    [
      "004dd740",
      "DATA",
      [
        "storage",
        "00c6af90",
        null,
        "undefined1[40]"
      ]
    ],
    [
      "004dd75c",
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

- 旧版 [`004dd744`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004dd/004dd668.md#insn-004dd744) · [`004dd754`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004dd/004dd668.md#insn-004dd754) · [`004ddf74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004dd/004dd668.md#insn-004ddf74)
- 新版 [`004dd754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004dd/004dd678.md#insn-004dd754) · [`004dd764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004dd/004dd678.md#insn-004dd764) · [`004ddf84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004dd/004dd678.md#insn-004ddf84)

~~~diff
- 004dd744 ["COPY", "register:4008:8", ["const:c9b000:8"]]
+ 004dd754 ["COPY", "register:4008:8", ["const:c9c000:8"]]
- 004dd744 bytes e13d00d0
+ 004dd754 bytes e13d00f0
- 004dd754 ["INT_ADD", "register:40f0:8", ["const:4dd754:8", "const:4:8"]]
- 004dd754 ["CALL", null, ["callee:00c59240:8"]]
+ 004dd764 ["INT_ADD", "register:40f0:8", ["const:4dd764:8", "const:4:8"]]
+ 004dd764 ["CALL", null, ["callee:00c59240:8"]]
- 004dd754 bytes 17ee1d94
+ 004dd764 bytes b7ee1d94
- 004ddf74 ["INT_ADD", "tmp:0:8", ["register:40c0:8", "const:7d8:8"]]
- 004ddf74 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004ddf84 ["INT_ADD", "tmp:0:8", ["register:40c0:8", "const:a68:8"]]
+ 004ddf84 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004ddf74 bytes 09ef43f9
+ 004ddf84 bytes 093745f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1fd7338f486210cbff504a017b0e7f9a"></a>

### [`004de268`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004de/004de268.md) → [`004de278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004de/004de278.md) _ZN5Botan13monty_inverseEj

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a470`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a470.md) · 呼出先 8件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`004bbecc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bb/004bbecc.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md)
- 新版 呼出元 1件 [`00c5a700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a700.md) · 呼出先 8件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004bbedc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bb/004bbedc.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 92.59% / 新版 92.59%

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
      "definition_site": "004de334",
      "incomplete_value": false,
      "site": "004de33c",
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
            "const:8b4:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004de324",
      "incomplete_value": false,
      "site": "004de32c",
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
            "const:93f:8"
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
      "definition_site": "004de370",
      "incomplete_value": true,
      "site": "004de37c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004de360",
      "incomplete_value": true,
      "site": "004de36c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 4,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004de36c",
      "incomplete_value": false,
      "site": "004de37c",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004de35c",
      "incomplete_value": false,
      "site": "004de36c",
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
      "004de334",
      "PARAM",
      [
        "storage",
        "002a793f",
        null,
        "string"
      ]
    ],
    [
      "004de36c",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004de370",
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
      "004de334",
      "PARAM",
      [
        "storage",
        "002a78b4",
        null,
        "string"
      ]
    ],
    [
      "004de36c",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004de370",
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

- 旧版 [`004de32c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004de/004de268.md#insn-004de32c) · [`004de33c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004de/004de268.md#insn-004de33c) · [`004de35c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004de/004de268.md#insn-004de35c)
- 新版 [`004de33c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004de/004de278.md#insn-004de33c) · [`004de34c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004de/004de278.md#insn-004de34c) · [`004de36c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004de/004de278.md#insn-004de36c)

~~~diff
- 004de32c ["INT_ADD", "register:40f0:8", ["const:4de32c:8", "const:4:8"]]
- 004de32c ["CALL", null, ["callee:0043e148:8"]]
+ 004de33c ["INT_ADD", "register:40f0:8", ["const:4de33c:8", "const:4:8"]]
+ 004de33c ["CALL", null, ["callee:0043e148:8"]]
- 004de32c bytes 837ffd97
+ 004de33c bytes 837ffd97
- 004de33c ["INT_ADD", "register:40f0:8", ["const:4de33c:8", "const:4:8"]]
- 004de33c ["CALL", null, ["callee:00c59af0:8"]]
+ 004de34c ["INT_ADD", "register:40f0:8", ["const:4de34c:8", "const:4:8"]]
+ 004de34c ["CALL", null, ["callee:00c59af0:8"]]
- 004de33c bytes 49ed1d94
+ 004de34c bytes e9ed1d94
- 004de35c ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004de36c ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004de35c bytes 62c32b10
+ 004de36c bytes 62c32b10
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-af531e063080db198ee1bd809afaeb7b"></a>

### [`004de628`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004de/004de628.md) → [`004de638`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004de/004de638.md) _ZNK5Botan9Power_Mod8set_baseERKNS_6BigIntE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a390.md) · 呼出先 7件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 1件 [`00c5a620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a620.md) · 呼出先 7件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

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
      "definition_site": "004de6a8",
      "incomplete_value": false,
      "site": "004de6b0",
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
            "const:5fa:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004de698",
      "incomplete_value": false,
      "site": "004de6a0",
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
            "const:712:8"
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
      "definition_site": "004de6e4",
      "incomplete_value": true,
      "site": "004de6f0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004de6d4",
      "incomplete_value": true,
      "site": "004de6e0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004de6e0",
      "incomplete_value": false,
      "site": "004de6f0",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004de6d0",
      "incomplete_value": false,
      "site": "004de6e0",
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
      "004de6a8",
      "PARAM",
      [
        "storage",
        "002a6712",
        null,
        "string"
      ]
    ],
    [
      "004de6e0",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004de6e4",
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
      "004de6a8",
      "PARAM",
      [
        "storage",
        "002a65fa",
        null,
        "string"
      ]
    ],
    [
      "004de6e0",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004de6e4",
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

- 旧版 [`004de6a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004de/004de628.md#insn-004de6a0) · [`004de6b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004de/004de628.md#insn-004de6b0) · [`004de6d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004de/004de628.md#insn-004de6d0)
- 新版 [`004de6b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004de/004de638.md#insn-004de6b0) · [`004de6c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004de/004de638.md#insn-004de6c0) · [`004de6e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004de/004de638.md#insn-004de6e0)

~~~diff
- 004de6a0 ["INT_ADD", "register:40f0:8", ["const:4de6a0:8", "const:4:8"]]
- 004de6a0 ["CALL", null, ["callee:0043e148:8"]]
+ 004de6b0 ["INT_ADD", "register:40f0:8", ["const:4de6b0:8", "const:4:8"]]
+ 004de6b0 ["CALL", null, ["callee:0043e148:8"]]
- 004de6a0 bytes a67efd97
+ 004de6b0 bytes a67efd97
- 004de6b0 ["INT_ADD", "register:40f0:8", ["const:4de6b0:8", "const:4:8"]]
- 004de6b0 ["CALL", null, ["callee:00c599a0:8"]]
+ 004de6c0 ["INT_ADD", "register:40f0:8", ["const:4de6c0:8", "const:4:8"]]
+ 004de6c0 ["CALL", null, ["callee:00c599a0:8"]]
- 004de6b0 bytes 18ec1d94
+ 004de6c0 bytes b8ec1d94
- 004de6d0 ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004de6e0 ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004de6d0 bytes c2a72b10
+ 004de6e0 bytes c2a72b10
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-14a013da48dea4a637619b4bb76c8da5"></a>

### [`004de7d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004de/004de7d4.md) → [`004de7e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004de/004de7e4.md) _ZNK5Botan9Power_Mod12set_exponentERKNS_6BigIntE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a4a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a4a0.md) · 呼出先 7件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 1件 [`00c5a730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a730.md) · 呼出先 7件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.83% / 新版 95.83%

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
      "definition_site": "004de890",
      "incomplete_value": true,
      "site": "004de89c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004de880",
      "incomplete_value": true,
      "site": "004de88c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004de88c",
      "incomplete_value": false,
      "site": "004de89c",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004de87c",
      "incomplete_value": false,
      "site": "004de88c",
      "value": [
        "leaf",
        "const:535bc8:8"
      ]
    },
    "ordinal": 3,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004de8b8",
      "incomplete_value": false,
      "site": "004de8c0",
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
            "const:788:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004de8a8",
      "incomplete_value": false,
      "site": "004de8b0",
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
            "const:813:8"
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
      "004de88c",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004de890",
      "READ",
      [
        "storage",
        "00c9bdd0",
        null,
        "pointer"
      ]
    ],
    [
      "004de890",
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
      "004de88c",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004de890",
      "READ",
      [
        "storage",
        "00c9c060",
        null,
        "pointer"
      ]
    ],
    [
      "004de890",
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

- 旧版 [`004de87c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004de/004de7d4.md#insn-004de87c) · [`004de88c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004de/004de7d4.md#insn-004de88c) · [`004de89c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004de/004de7d4.md#insn-004de89c)
- 新版 [`004de88c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004de/004de7e4.md#insn-004de88c) · [`004de89c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004de/004de7e4.md#insn-004de89c) · [`004de8ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004de/004de7e4.md#insn-004de8ac)

~~~diff
- 004de87c ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004de88c ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004de87c bytes 629a2b10
+ 004de88c bytes 629a2b10
- 004de88c ["INT_ADD", "register:40f0:8", ["const:4de88c:8", "const:4:8"]]
- 004de88c ["CALL", null, ["callee:00c59240:8"]]
+ 004de89c ["INT_ADD", "register:40f0:8", ["const:4de89c:8", "const:4:8"]]
+ 004de89c ["CALL", null, ["callee:00c59240:8"]]
- 004de88c bytes c9e91d94
+ 004de89c bytes 69ea1d94
- 004de89c ["INT_ADD", "register:40f0:8", ["const:4de89c:8", "const:4:8"]]
- 004de89c ["CALL", null, ["callee:00c59220:8"]]
+ 004de8ac ["INT_ADD", "register:40f0:8", ["const:4de8ac:8", "const:4:8"]]
+ 004de8ac ["CALL", null, ["callee:00c59220:8"]]
- 004de89c bytes bde91d94
+ 004de8ac bytes 5dea1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d32a5e7f463caee895f65f574b27a6da"></a>

### [`004de944`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004de/004de944.md) → [`004de954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004de/004de954.md) _ZNK5Botan9Power_Mod7executeEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a3a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a3a0.md) · 呼出先 6件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 1件 [`00c5a630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a630.md) · 呼出先 6件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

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
      "definition_site": "004de9f8",
      "incomplete_value": true,
      "site": "004dea04",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:128:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004de9e8",
      "incomplete_value": true,
      "site": "004de9f4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e98:8"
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
      "definition_site": "004de9f4",
      "incomplete_value": false,
      "site": "004dea04",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004de9e4",
      "incomplete_value": false,
      "site": "004de9f4",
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
      "004de9f4",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004de9f8",
      "READ",
      [
        "storage",
        "00c9be98",
        null,
        "pointer"
      ]
    ],
    [
      "004de9f8",
      "PARAM",
      [
        "storage",
        "00c67468",
        "_ZTIN5Botan14Internal_ErrorE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "004de9f4",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004de9f8",
      "READ",
      [
        "storage",
        "00c9c128",
        null,
        "pointer"
      ]
    ],
    [
      "004de9f8",
      "PARAM",
      [
        "storage",
        "00c676f8",
        "_ZTIN5Botan14Internal_ErrorE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004de9e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004de/004de944.md#insn-004de9e4) · [`004de9f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004de/004de944.md#insn-004de9f4) · [`004de9a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004de/004de944.md#insn-004de9a0)
- 新版 [`004de9f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004de/004de954.md#insn-004de9f4) · [`004dea04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004de/004de954.md#insn-004dea04) · [`004de9b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004de/004de954.md#insn-004de9b0)

~~~diff
- 004de9e4 ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004de9f4 ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004de9e4 bytes 228f2b10
+ 004de9f4 bytes 228f2b10
- 004de9f4 ["INT_ADD", "register:40f0:8", ["const:4de9f4:8", "const:4:8"]]
- 004de9f4 ["CALL", null, ["callee:00c59240:8"]]
+ 004dea04 ["INT_ADD", "register:40f0:8", ["const:4dea04:8", "const:4:8"]]
+ 004dea04 ["CALL", null, ["callee:00c59240:8"]]
- 004de9f4 bytes 6fe91d94
+ 004dea04 bytes 0fea1d94
- 004de9a0 ["INT_ADD", "register:40f0:8", ["const:4de9a0:8", "const:4:8"]]
- 004de9a0 ["CALL", null, ["callee:00c59220:8"]]
+ 004de9b0 ["INT_ADD", "register:40f0:8", ["const:4de9b0:8", "const:4:8"]]
+ 004de9b0 ["CALL", null, ["callee:00c59220:8"]]
- 004de9a0 bytes 7ce91d94
+ 004de9b0 bytes 1cea1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bca9b591edd06e5689da0387434754f7"></a>

### [`004dea48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004de/004dea48.md) → [`004dea58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004de/004dea58.md) FUN_004dea58

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 7件 [`005331dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/005331dc.md) [`00533318`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/00533318.md) [`00537e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00537/00537e0c.md) [`00539534`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00539/00539534.md) [`005395ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00539/005395ec.md) · 呼出先 2件 [`00c59700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59700.md) [`0112b058`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0112b/0112b058.md)
- 新版 呼出元 7件 [`005331ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/005331ec.md) [`00533328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533328.md) [`00537e1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00537/00537e1c.md) [`00539544`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00539/00539544.md) [`005395fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00539/005395fc.md) · 呼出先 2件 [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`0112b058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b058.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 86.96% / 新版 86.96%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004dea90",
      "incomplete_value": true,
      "site": "004dea90",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004dea80",
      "incomplete_value": true,
      "site": "004dea80",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004deabc",
      "incomplete_value": true,
      "site": "004deabc",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004deaac",
      "incomplete_value": true,
      "site": "004deaac",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 2,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004deae8",
      "incomplete_value": true,
      "site": "004deae8",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004dead8",
      "incomplete_value": true,
      "site": "004dead8",
      "value": [
        "LOAD",
        "8",
        [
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
      "004dea80",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004deaac",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004dead8",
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
      "004dea80",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004deaac",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004dead8",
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

- 旧版 [`004dea70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004de/004dea48.md#insn-004dea70) · [`004dea80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004de/004dea48.md#insn-004dea80) · [`004dea9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004de/004dea48.md#insn-004dea9c)
- 新版 [`004dea80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004de/004dea58.md#insn-004dea80) · [`004dea90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004de/004dea58.md#insn-004dea90) · [`004deaac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004de/004dea58.md#insn-004deaac)

~~~diff
- 004dea70 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:7d8:8"]]
- 004dea70 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004dea80 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:a68:8"]]
+ 004dea80 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004dea70 bytes a9ee43f9
+ 004dea80 bytes a93645f9
- 004dea80 ["COPY", "register:0:8", ["register:4048:8"]]
- 004dea80 ["INT_ADD", "register:40f0:8", ["const:4dea80:8", "const:4:8"]]
- 004dea80 ["CALLIND", null, ["register:0:8"]]
+ 004dea90 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004dea90 ["INT_ADD", "register:40f0:8", ["const:4dea90:8", "const:4:8"]]
+ 004dea90 ["CALLIND", null, ["register:0:8"]]
- 004dea80 bytes 20013fd6
+ 004dea90 bytes 20013fd6
- 004dea9c ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:7d8:8"]]
- 004dea9c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004deaac ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:a68:8"]]
+ 004deaac ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004dea9c bytes a9ee43f9
+ 004deaac bytes a93645f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-511472b1e51f6311ddcdfe447100b052"></a>

### [`004deb0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004de/004deb0c.md) → [`004deb1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004de/004deb1c.md) _ZN5Botan9Power_ModC2ERKNS_6BigIntENS0_11Usage_HintsEb

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a490`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a490.md) · 呼出先 1件 [`00c5a4b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a4b0.md)
- 新版 呼出元 1件 [`00c5a720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a720.md) · 呼出先 1件 [`00c5a740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a740.md)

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
      "definition_site": "004deb38",
      "incomplete_value": true,
      "site": "004deb38",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004deb28",
      "incomplete_value": true,
      "site": "004deb28",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "004deb30",
      "READ",
      [
        "storage",
        "00c9c050",
        null,
        "pointer"
      ]
    ],
    [
      "004deb38",
      "DATA",
      [
        "storage",
        "00c67df8",
        null,
        "undefined1[32]"
      ]
    ]
  ],
  "added": [
    [
      "004deb30",
      "READ",
      [
        "storage",
        "00c9c2e0",
        null,
        "pointer"
      ]
    ],
    [
      "004deb38",
      "DATA",
      [
        "storage",
        "00c68088",
        null,
        "undefined1[32]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004deb20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004de/004deb0c.md#insn-004deb20) · [`004deb2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004de/004deb0c.md#insn-004deb2c)
- 新版 [`004deb30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004de/004deb1c.md#insn-004deb30) · [`004deb3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004de/004deb1c.md#insn-004deb3c)

~~~diff
- 004deb20 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:50:8"]]
- 004deb20 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004deb30 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:2e0:8"]]
+ 004deb30 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004deb20 bytes 082940f9
+ 004deb30 bytes 087141f9
- 004deb2c ["INT_ADD", "register:40f0:8", ["const:4deb2c:8", "const:4:8"]]
- 004deb2c ["CALL", null, ["callee:00c5a740:8"]]
+ 004deb3c ["INT_ADD", "register:40f0:8", ["const:4deb3c:8", "const:4:8"]]
+ 004deb3c ["CALL", null, ["callee:00c5a740:8"]]
- 004deb2c bytes 61ee1d94
+ 004deb3c bytes 01ef1d94
~~~


<a id="compare-e8c9e1eda4c5eb3502c14be724854d01"></a>

### [`004deb60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004de/004deb60.md) → [`004deb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004de/004deb70.md) _ZNK5Botan9Power_Mod11set_modulusERKNS_6BigIntENS0_11Usage_HintsEb

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a4b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a4b0.md) · 呼出先 8件 [`004e0b0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e0/004e0b0c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59700.md) [`00c599c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c599c0.md)
- 新版 呼出元 1件 [`00c5a740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a740.md) · 呼出先 8件 [`004e0b1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e0/004e0b1c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`00c59c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59c50.md)

変更の種類 call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.75% / 新版 97.75%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

アドレスに依存する影響 `call_target` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004dec68",
      "incomplete_value": false,
      "site": "004dec68",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004dec58",
      "incomplete_value": false,
      "site": "004dec58",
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
            "const:e58:8"
          ]
        ]
      ]
    },
    "ordinal": 13,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004dec04",
      "incomplete_value": true,
      "site": "004dec04",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004debf4",
      "incomplete_value": true,
      "site": "004debf4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "004debf4",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004dec68",
      "DATA",
      [
        "storage",
        "00c67e58",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004debf4",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004dec68",
      "DATA",
      [
        "storage",
        "00c680e8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004debe4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004de/004deb60.md#insn-004debe4) · [`004debf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004de/004deb60.md#insn-004debf4) · [`004dec48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004de/004deb60.md#insn-004dec48)
- 新版 [`004debf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004de/004deb70.md#insn-004debf4) · [`004dec04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004de/004deb70.md#insn-004dec04) · [`004dec58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004de/004deb70.md#insn-004dec58)

~~~diff
- 004debe4 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:7d8:8"]]
- 004debe4 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004debf4 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:a68:8"]]
+ 004debf4 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004debe4 bytes 29ed43f9
+ 004debf4 bytes 293545f9
- 004debf4 ["COPY", "register:0:8", ["register:4048:8"]]
- 004debf4 ["INT_ADD", "register:40f0:8", ["const:4debf4:8", "const:4:8"]]
- 004debf4 ["CALLIND", null, ["register:0:8"]]
+ 004dec04 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004dec04 ["INT_ADD", "register:40f0:8", ["const:4dec04:8", "const:4:8"]]
+ 004dec04 ["CALLIND", null, ["register:0:8"]]
- 004debf4 bytes 20013fd6
+ 004dec04 bytes 20013fd6
- 004dec48 ["INT_ADD", "register:40f0:8", ["const:4dec48:8", "const:4:8"]]
- 004dec48 ["CALL", null, ["callee:00c591c0:8"]]
+ 004dec58 ["INT_ADD", "register:40f0:8", ["const:4dec58:8", "const:4:8"]]
+ 004dec58 ["CALL", null, ["callee:00c591c0:8"]]
- 004dec48 bytes bae81d94
+ 004dec58 bytes 5ae91d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-600a9adcc1519f72e9c75bbc700ab24c"></a>

### [`004decf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004de/004decf0.md) → [`004ded00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004de/004ded00.md) _ZN5Botan9Power_ModC1ERKS0_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.46% / 新版 88.46%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004ded20",
      "incomplete_value": true,
      "site": "004ded24",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004ded10",
      "incomplete_value": true,
      "site": "004ded14",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "004ded14",
      "READ",
      [
        "storage",
        "00c9c050",
        null,
        "pointer"
      ]
    ],
    [
      "004ded24",
      "DATA",
      [
        "storage",
        "00c67df8",
        null,
        "undefined1[32]"
      ]
    ]
  ],
  "added": [
    [
      "004ded14",
      "READ",
      [
        "storage",
        "00c9c2e0",
        null,
        "pointer"
      ]
    ],
    [
      "004ded24",
      "DATA",
      [
        "storage",
        "00c68088",
        null,
        "undefined1[32]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004ded04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004de/004decf0.md#insn-004ded04) · [`004ded24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004de/004decf0.md#insn-004ded24)
- 新版 [`004ded14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004de/004ded00.md#insn-004ded14) · [`004ded34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004de/004ded00.md#insn-004ded34)

~~~diff
- 004ded04 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:50:8"]]
- 004ded04 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004ded14 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:2e0:8"]]
+ 004ded14 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004ded04 bytes 082940f9
+ 004ded14 bytes 087141f9
- 004ded24 ["COPY", "register:0:8", ["register:4040:8"]]
- 004ded24 ["INT_ADD", "register:40f0:8", ["const:4ded24:8", "const:4:8"]]
- 004ded24 ["CALLIND", null, ["register:0:8"]]
+ 004ded34 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004ded34 ["INT_ADD", "register:40f0:8", ["const:4ded34:8", "const:4:8"]]
+ 004ded34 ["CALLIND", null, ["register:0:8"]]
- 004ded24 bytes 00013fd6
+ 004ded34 bytes 00013fd6
~~~


<a id="compare-f772cac292eb53b453e0e1ce8e469312"></a>

### [`004df010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004df/004df010.md) → [`004df020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004df/004df020.md) _ZN5Botan20Fixed_Base_Power_ModC2ERKNS_6BigIntES3_NS_9Power_Mod11Usage_HintsE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 7件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59700.md) [`00c599c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c599c0.md) [`00c59bc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59bc0.md) [`00c5a390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a390.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`00c59c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59c50.md) [`00c59e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59e50.md) [`00c5a620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a620.md)

変更の種類 call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.69% / 新版 97.69%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

アドレスに依存する影響 `call_target` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004df1c4",
      "incomplete_value": true,
      "site": "004df1c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004df1b4",
      "incomplete_value": true,
      "site": "004df1b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004df1e4",
      "incomplete_value": true,
      "site": "004df1e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004df1d4",
      "incomplete_value": true,
      "site": "004df1d8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004df09c",
      "incomplete_value": true,
      "site": "004df09c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004df08c",
      "incomplete_value": true,
      "site": "004df08c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 2,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004df08c",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004df1bc",
      "READ",
      [
        "storage",
        "00c9c050",
        null,
        "pointer"
      ]
    ],
    [
      "004df1c4",
      "DATA",
      [
        "storage",
        "00c67df8",
        null,
        "undefined1[32]"
      ]
    ]
  ],
  "added": [
    [
      "004df08c",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004df1bc",
      "READ",
      [
        "storage",
        "00c9c2e0",
        null,
        "pointer"
      ]
    ],
    [
      "004df1c4",
      "DATA",
      [
        "storage",
        "00c68088",
        null,
        "undefined1[32]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004df07c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004df/004df010.md#insn-004df07c) · [`004df08c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004df/004df010.md#insn-004df08c) · [`004df1c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004df/004df010.md#insn-004df1c8)
- 新版 [`004df08c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004df/004df020.md#insn-004df08c) · [`004df09c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004df/004df020.md#insn-004df09c) · [`004df1d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004df/004df020.md#insn-004df1d8)

~~~diff
- 004df07c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:7d8:8"]]
- 004df07c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004df08c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:a68:8"]]
+ 004df08c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004df07c bytes 29ed43f9
+ 004df08c bytes 293545f9
- 004df08c ["COPY", "register:0:8", ["register:4048:8"]]
- 004df08c ["INT_ADD", "register:40f0:8", ["const:4df08c:8", "const:4:8"]]
- 004df08c ["CALLIND", null, ["register:0:8"]]
+ 004df09c ["COPY", "register:0:8", ["register:4048:8"]]
+ 004df09c ["INT_ADD", "register:40f0:8", ["const:4df09c:8", "const:4:8"]]
+ 004df09c ["CALLIND", null, ["register:0:8"]]
- 004df08c bytes 20013fd6
+ 004df09c bytes 20013fd6
- 004df1c8 ["INT_ADD", "register:40f0:8", ["const:4df1c8:8", "const:4:8"]]
- 004df1c8 ["CALL", null, ["callee:00c5a740:8"]]
+ 004df1d8 ["INT_ADD", "register:40f0:8", ["const:4df1d8:8", "const:4:8"]]
+ 004df1d8 ["CALL", null, ["callee:00c5a740:8"]]
- 004df1c8 bytes baec1d94
+ 004df1d8 bytes 5aed1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-03e1ecbb00a6e5be7fd15c335eeea556"></a>

### [`004df2a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004df/004df2a8.md) → [`004df2b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004df/004df2b8.md) FUN_004df2b8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 8件 [`00543a3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00543/00543a3c.md) [`005451bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00545/005451bc.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59700.md) [`00c599c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c599c0.md)
- 新版 呼出元 0件  · 呼出先 8件 [`00543a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543a4c.md) [`005451cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/005451cc.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`00c59c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59c50.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 97.40% / 新版 97.40%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 3件

アドレスに依存する影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004df450",
      "incomplete_value": true,
      "site": "004df450",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004df440",
      "incomplete_value": true,
      "site": "004df440",
      "value": [
        "LOAD",
        "8",
        [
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
    "kind": "call_target",
    "new": {
      "definition_site": "004df4dc",
      "incomplete_value": true,
      "site": "004df4dc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004df4cc",
      "incomplete_value": true,
      "site": "004df4cc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "kind": "call_target",
    "new": {
      "definition_site": "004df5c0",
      "incomplete_value": true,
      "site": "004df5c0",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004df5b0",
      "incomplete_value": true,
      "site": "004df5b0",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 9,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004df440",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004df4cc",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004df5b0",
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
      "004df440",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004df4cc",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004df5b0",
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

- 旧版 [`004df430`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004df/004df2a8.md#insn-004df430) · [`004df440`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004df/004df2a8.md#insn-004df440) · [`004df4bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004df/004df2a8.md#insn-004df4bc)
- 新版 [`004df440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004df/004df2b8.md#insn-004df440) · [`004df450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004df/004df2b8.md#insn-004df450) · [`004df4cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004df/004df2b8.md#insn-004df4cc)

~~~diff
- 004df430 ["INT_ADD", "tmp:0:8", ["register:40c8:8", "const:7d8:8"]]
- 004df430 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004df440 ["INT_ADD", "tmp:0:8", ["register:40c8:8", "const:a68:8"]]
+ 004df440 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004df430 bytes 29ef43f9
+ 004df440 bytes 293745f9
- 004df440 ["COPY", "register:0:8", ["register:4048:8"]]
- 004df440 ["INT_ADD", "register:40f0:8", ["const:4df440:8", "const:4:8"]]
- 004df440 ["CALLIND", null, ["register:0:8"]]
+ 004df450 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004df450 ["INT_ADD", "register:40f0:8", ["const:4df450:8", "const:4:8"]]
+ 004df450 ["CALLIND", null, ["register:0:8"]]
- 004df440 bytes 20013fd6
+ 004df450 bytes 20013fd6
- 004df4bc ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:7d8:8"]]
- 004df4bc ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004df4cc ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:a68:8"]]
+ 004df4cc ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004df4bc bytes 29ed43f9
+ 004df4cc bytes 293545f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-86737163d995ef90737d821fd5edee77"></a>

### [`004df678`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004df/004df678.md) → [`004df688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004df/004df688.md) FUN_004df688

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 8件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59700.md) [`00c599c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c599c0.md) [`00c59cf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59cf0.md) [`00c59db0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59db0.md)
- 新版 呼出元 0件  · 呼出先 8件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`00c59c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59c50.md) [`00c59f80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59f80.md) [`00c5a040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a040.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 95.40% / 新版 95.40%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004df804",
      "incomplete_value": true,
      "site": "004df804",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40d8:8"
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
      "definition_site": "004df7f4",
      "incomplete_value": true,
      "site": "004df7f4",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40d8:8"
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
    "kind": "call_target",
    "new": {
      "definition_site": "004df868",
      "incomplete_value": true,
      "site": "004df868",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40d8:8"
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
      "definition_site": "004df858",
      "incomplete_value": true,
      "site": "004df858",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40d8:8"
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
    "ordinal": 7,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004df8d0",
      "incomplete_value": true,
      "site": "004df8d0",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40d8:8"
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
      "definition_site": "004df8c0",
      "incomplete_value": true,
      "site": "004df8c0",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40d8:8"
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
    "ordinal": 11,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004df7f4",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004df858",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004df8c0",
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
      "004df7f4",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004df858",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004df8c0",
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

- 旧版 [`004df7e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004df/004df678.md#insn-004df7e4) · [`004df7f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004df/004df678.md#insn-004df7f4) · [`004df848`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004df/004df678.md#insn-004df848)
- 新版 [`004df7f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004df/004df688.md#insn-004df7f4) · [`004df804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004df/004df688.md#insn-004df804) · [`004df858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004df/004df688.md#insn-004df858)

~~~diff
- 004df7e4 ["INT_ADD", "tmp:0:8", ["register:40d8:8", "const:7d8:8"]]
- 004df7e4 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004df7f4 ["INT_ADD", "tmp:0:8", ["register:40d8:8", "const:a68:8"]]
+ 004df7f4 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004df7e4 bytes 69ef43f9
+ 004df7f4 bytes 693745f9
- 004df7f4 ["COPY", "register:0:8", ["register:4048:8"]]
- 004df7f4 ["INT_ADD", "register:40f0:8", ["const:4df7f4:8", "const:4:8"]]
- 004df7f4 ["CALLIND", null, ["register:0:8"]]
+ 004df804 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004df804 ["INT_ADD", "register:40f0:8", ["const:4df804:8", "const:4:8"]]
+ 004df804 ["CALLIND", null, ["register:0:8"]]
- 004df7f4 bytes 20013fd6
+ 004df804 bytes 20013fd6
- 004df848 ["INT_ADD", "tmp:0:8", ["register:40d8:8", "const:7d8:8"]]
- 004df848 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004df858 ["INT_ADD", "tmp:0:8", ["register:40d8:8", "const:a68:8"]]
+ 004df858 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004df848 bytes 69ef43f9
+ 004df858 bytes 693745f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d1935056fb35eb0e93356ab8d84509ac"></a>

### [`004dfa3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004df/004dfa3c.md) → [`004dfa4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004df/004dfa4c.md) FUN_004dfa4c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 12件 [`004b8bb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b8/004b8bb0.md) [`004d71c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d7/004d71c8.md) [`004d7ecc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d7/004d7ecc.md) [`00540c80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/00540c80.md) [`00543a3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00543/00543a3c.md)
- 新版 呼出元 0件  · 呼出先 12件 [`004b8bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8bc0.md) [`004d71d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d71d8.md) [`004d7edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7edc.md) [`00540c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540c90.md) [`00543a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543a4c.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 99.54% / 新版 99.54%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件

アドレスに依存する影響 `call_target` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004dfbe4",
      "incomplete_value": true,
      "site": "004dfbe4",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004dfbd4",
      "incomplete_value": true,
      "site": "004dfbd4",
      "value": [
        "LOAD",
        "8",
        [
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
    "kind": "call_target",
    "new": {
      "definition_site": "004dfc9c",
      "incomplete_value": true,
      "site": "004dfc9c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004dfc8c",
      "incomplete_value": true,
      "site": "004dfc8c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 6,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004dfde8",
      "incomplete_value": true,
      "site": "004dfde8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004dfdd8",
      "incomplete_value": true,
      "site": "004dfdd8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 12,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004dfbd4",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004dfc8c",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004dfdd8",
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
      "004dfbd4",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004dfc8c",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004dfdd8",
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

- 旧版 [`004dfbc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004df/004dfa3c.md#insn-004dfbc4) · [`004dfbd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004df/004dfa3c.md#insn-004dfbd4) · [`004dfc7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004df/004dfa3c.md#insn-004dfc7c)
- 新版 [`004dfbd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004df/004dfa4c.md#insn-004dfbd4) · [`004dfbe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004df/004dfa4c.md#insn-004dfbe4) · [`004dfc8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004df/004dfa4c.md#insn-004dfc8c)

~~~diff
- 004dfbc4 ["INT_ADD", "tmp:0:8", ["register:40b8:8", "const:7d8:8"]]
- 004dfbc4 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004dfbd4 ["INT_ADD", "tmp:0:8", ["register:40b8:8", "const:a68:8"]]
+ 004dfbd4 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004dfbc4 bytes e9ee43f9
+ 004dfbd4 bytes e93645f9
- 004dfbd4 ["COPY", "register:0:8", ["register:4048:8"]]
- 004dfbd4 ["INT_ADD", "register:40f0:8", ["const:4dfbd4:8", "const:4:8"]]
- 004dfbd4 ["CALLIND", null, ["register:0:8"]]
+ 004dfbe4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004dfbe4 ["INT_ADD", "register:40f0:8", ["const:4dfbe4:8", "const:4:8"]]
+ 004dfbe4 ["CALLIND", null, ["register:0:8"]]
- 004dfbd4 bytes 20013fd6
+ 004dfbe4 bytes 20013fd6
- 004dfc7c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:7d8:8"]]
- 004dfc7c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004dfc8c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:a68:8"]]
+ 004dfc8c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004dfc7c bytes 29ed43f9
+ 004dfc8c bytes 293545f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7d93a8a4bfc750cc13e3b1206986aca3"></a>

### [`004e015c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e0/004e015c.md) → [`004e016c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e0/004e016c.md) _ZNK5Botan15Modular_Reducer6reduceERKNS_6BigIntE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a3c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a3c0.md) · 呼出先 20件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`004aefc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ae/004aefc4.md) [`004b8b14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b8/004b8b14.md) [`004b9f98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b9/004b9f98.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md)
- 新版 呼出元 1件 [`00c5a650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a650.md) · 呼出先 20件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004aefd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ae/004aefd4.md) [`004b8b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8b24.md) [`004b9fa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b9/004b9fa8.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 99.44% / 新版 99.44%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `call_argument_candidate` 1件, `call_target` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004e05ac",
      "incomplete_value": true,
      "site": "004e05ac",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004e059c",
      "incomplete_value": true,
      "site": "004e059c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 15,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004e0640",
      "incomplete_value": true,
      "site": "004e0640",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004e0630",
      "incomplete_value": true,
      "site": "004e0630",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 20,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004e0670",
      "incomplete_value": true,
      "site": "004e0670",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004e0660",
      "incomplete_value": true,
      "site": "004e0660",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 22,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004e059c",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004e0630",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004e0660",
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
      "004e059c",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004e0630",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004e0660",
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

- 旧版 [`004e058c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e0/004e015c.md#insn-004e058c) · [`004e059c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e0/004e015c.md#insn-004e059c) · [`004e0620`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e0/004e015c.md#insn-004e0620)
- 新版 [`004e059c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e0/004e016c.md#insn-004e059c) · [`004e05ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e0/004e016c.md#insn-004e05ac) · [`004e0630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e0/004e016c.md#insn-004e0630)

~~~diff
- 004e058c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:7d8:8"]]
- 004e058c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004e059c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:a68:8"]]
+ 004e059c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004e058c bytes 29ed43f9
+ 004e059c bytes 293545f9
- 004e059c ["COPY", "register:0:8", ["register:4048:8"]]
- 004e059c ["INT_ADD", "register:40f0:8", ["const:4e059c:8", "const:4:8"]]
- 004e059c ["CALLIND", null, ["register:0:8"]]
+ 004e05ac ["COPY", "register:0:8", ["register:4048:8"]]
+ 004e05ac ["INT_ADD", "register:40f0:8", ["const:4e05ac:8", "const:4:8"]]
+ 004e05ac ["CALLIND", null, ["register:0:8"]]
- 004e059c bytes 20013fd6
+ 004e05ac bytes 20013fd6
- 004e0620 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:7d8:8"]]
- 004e0620 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004e0630 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:a68:8"]]
+ 004e0630 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004e0620 bytes 29ed43f9
+ 004e0630 bytes 293545f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-28ed8d0a41c96a30cecdd9a797d38cff"></a>

### [`004e0788`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e0/004e0788.md) → [`004e0798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e0/004e0798.md) FUN_004e0798

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 13件 [`004b8bb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b8/004b8bb0.md) [`004d71c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d7/004d71c8.md) [`004d7a24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d7/004d7a24.md) [`004d7ecc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d7/004d7ecc.md) [`00540c80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/00540c80.md)
- 新版 呼出元 0件  · 呼出先 13件 [`004b8bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8bc0.md) [`004d71d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d71d8.md) [`004d7a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7a34.md) [`004d7edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7edc.md) [`00540c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540c90.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 96.98% / 新版 96.98%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004e0a1c",
      "incomplete_value": true,
      "site": "004e0a1c",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004e0a0c",
      "incomplete_value": true,
      "site": "004e0a0c",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 14,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004e0a48",
      "incomplete_value": true,
      "site": "004e0a48",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004e0a38",
      "incomplete_value": true,
      "site": "004e0a38",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 16,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004e0a74",
      "incomplete_value": true,
      "site": "004e0a74",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004e0a64",
      "incomplete_value": true,
      "site": "004e0a64",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 18,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004e0a0c",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004e0a38",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004e0a64",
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
      "004e0a0c",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004e0a38",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004e0a64",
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

- 旧版 [`004e09fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e0/004e0788.md#insn-004e09fc) · [`004e0a0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e0/004e0788.md#insn-004e0a0c) · [`004e0a28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e0/004e0788.md#insn-004e0a28)
- 新版 [`004e0a0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e0/004e0798.md#insn-004e0a0c) · [`004e0a1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e0/004e0798.md#insn-004e0a1c) · [`004e0a38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e0/004e0798.md#insn-004e0a38)

~~~diff
- 004e09fc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:7d8:8"]]
- 004e09fc ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004e0a0c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a68:8"]]
+ 004e0a0c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004e09fc bytes 89ee43f9
+ 004e0a0c bytes 893645f9
- 004e0a0c ["COPY", "register:0:8", ["register:4048:8"]]
- 004e0a0c ["INT_ADD", "register:40f0:8", ["const:4e0a0c:8", "const:4:8"]]
- 004e0a0c ["CALLIND", null, ["register:0:8"]]
+ 004e0a1c ["COPY", "register:0:8", ["register:4048:8"]]
+ 004e0a1c ["INT_ADD", "register:40f0:8", ["const:4e0a1c:8", "const:4:8"]]
+ 004e0a1c ["CALLIND", null, ["register:0:8"]]
- 004e0a0c bytes 20013fd6
+ 004e0a1c bytes 20013fd6
- 004e0a28 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:7d8:8"]]
- 004e0a28 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004e0a38 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a68:8"]]
+ 004e0a38 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004e0a28 bytes 89ee43f9
+ 004e0a38 bytes 893645f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-af3d8986f7301d0115126a7f3235f9d2"></a>

### [`004e0b0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e0/004e0b0c.md) → [`004e0b1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e0/004e0b1c.md) FUN_004e0b1c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`004deb60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004de/004deb60.md) · 呼出先 14件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00540c80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/00540c80.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md)
- 新版 呼出元 1件 [`004deb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004de/004deb70.md) · 呼出先 14件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00540c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540c90.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.15% / 新版 94.15%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `call_target` 4件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004e0b50",
      "incomplete_value": false,
      "site": "004e0b60",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:128:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004e0b40",
      "incomplete_value": false,
      "site": "004e0b50",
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
            "const:e98:8"
          ]
        ]
      ]
    },
    "ordinal": 11,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004e0cdc",
      "incomplete_value": true,
      "site": "004e0cdc",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004e0ccc",
      "incomplete_value": true,
      "site": "004e0ccc",
      "value": [
        "LOAD",
        "8",
        [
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
    "kind": "call_target",
    "new": {
      "definition_site": "004e0d24",
      "incomplete_value": true,
      "site": "004e0d24",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004e0d14",
      "incomplete_value": true,
      "site": "004e0d14",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:7d8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004e0b60",
      "DATA",
      [
        "storage",
        "00c67e98",
        null,
        "undefined *"
      ]
    ],
    [
      "004e0ccc",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004e0d14",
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
      "004e0b60",
      "DATA",
      [
        "storage",
        "00c68128",
        null,
        "undefined *"
      ]
    ],
    [
      "004e0ccc",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004e0d14",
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

- 旧版 [`004e0b40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e0/004e0b0c.md#insn-004e0b40) · [`004e0cbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e0/004e0b0c.md#insn-004e0cbc) · [`004e0ccc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e0/004e0b0c.md#insn-004e0ccc)
- 新版 [`004e0b50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e0/004e0b1c.md#insn-004e0b50) · [`004e0ccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e0/004e0b1c.md#insn-004e0ccc) · [`004e0cdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e0/004e0b1c.md#insn-004e0cdc)

~~~diff
- 004e0b40 ["COPY", "tmp:0:8", ["const:e98:8"]]
- 004e0b40 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 004e0b40 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 004e0b40 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 004e0b50 ["COPY", "tmp:0:8", ["const:128:8"]]
+ 004e0b50 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 004e0b50 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 004e0b50 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 004e0b40 bytes 29613a91
+ 004e0b50 bytes 29a10491
- 004e0cbc ["INT_ADD", "tmp:0:8", ["register:40c0:8", "const:7d8:8"]]
- 004e0cbc ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004e0ccc ["INT_ADD", "tmp:0:8", ["register:40c0:8", "const:a68:8"]]
+ 004e0ccc ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004e0cbc bytes 09ef43f9
+ 004e0ccc bytes 093745f9
- 004e0ccc ["COPY", "register:0:8", ["register:4048:8"]]
- 004e0ccc ["INT_ADD", "register:40f0:8", ["const:4e0ccc:8", "const:4:8"]]
- 004e0ccc ["CALLIND", null, ["register:0:8"]]
+ 004e0cdc ["COPY", "register:0:8", ["register:4048:8"]]
+ 004e0cdc ["INT_ADD", "register:40f0:8", ["const:4e0cdc:8", "const:4:8"]]
+ 004e0cdc ["CALLIND", null, ["register:0:8"]]
- 004e0ccc bytes 20013fd6
+ 004e0cdc bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f672842a870e01c4ebd7d6215026e4a8"></a>

### [`004e0f08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e0/004e0f08.md) → [`004e0f18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e0/004e0f18.md) FUN_004e0f18

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c59700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59700.md) [`0112b058`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0112b/0112b058.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`0112b058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b058.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 95.24% / 新版 95.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004e0f80",
      "incomplete_value": true,
      "site": "004e0f80",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004e0f70",
      "incomplete_value": true,
      "site": "004e0f70",
      "value": [
        "LOAD",
        "8",
        [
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
      "004e0f70",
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
      "004e0f70",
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

- 旧版 [`004e0f60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e0/004e0f08.md#insn-004e0f60) · [`004e0f70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e0/004e0f08.md#insn-004e0f70) · [`004e0f78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e0/004e0f08.md#insn-004e0f78)
- 新版 [`004e0f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e0/004e0f18.md#insn-004e0f70) · [`004e0f80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e0/004e0f18.md#insn-004e0f80) · [`004e0f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e0/004e0f18.md#insn-004e0f88)

~~~diff
- 004e0f60 ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:7d8:8"]]
- 004e0f60 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004e0f70 ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:a68:8"]]
+ 004e0f70 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004e0f60 bytes c9ee43f9
+ 004e0f70 bytes c93645f9
- 004e0f70 ["COPY", "register:0:8", ["register:4048:8"]]
- 004e0f70 ["INT_ADD", "register:40f0:8", ["const:4e0f70:8", "const:4:8"]]
- 004e0f70 ["CALLIND", null, ["register:0:8"]]
+ 004e0f80 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004e0f80 ["INT_ADD", "register:40f0:8", ["const:4e0f80:8", "const:4:8"]]
+ 004e0f80 ["CALLIND", null, ["register:0:8"]]
- 004e0f70 bytes 20013fd6
+ 004e0f80 bytes 20013fd6
- 004e0f78 ["INT_ADD", "register:40f0:8", ["const:4e0f78:8", "const:4:8"]]
- 004e0f78 ["CALL", null, ["callee:00c59990:8"]]
+ 004e0f88 ["INT_ADD", "register:40f0:8", ["const:4e0f88:8", "const:4:8"]]
+ 004e0f88 ["CALL", null, ["callee:00c59990:8"]]
- 004e0f78 bytes e2e11d94
+ 004e0f88 bytes 82e21d94
~~~


<a id="compare-0fce9ee961da0d700ed7638f58d61337"></a>

### [`004e0fb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e0/004e0fb4.md) → [`004e0fc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e0/004e0fc4.md) _ZN5Botan15Modular_ReducerC1ERKNS_6BigIntE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a380`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a380.md) · 呼出先 14件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00540c80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/00540c80.md) [`00543a3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00543/00543a3c.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00c5a610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a610.md) · 呼出先 14件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00540c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540c90.md) [`00543a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543a4c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 94.59% / 新版 94.59%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `call_target` 4件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004e1068",
      "incomplete_value": true,
      "site": "004e1068",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004e1058",
      "incomplete_value": true,
      "site": "004e1058",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 2,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004e1130",
      "incomplete_value": true,
      "site": "004e1130",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004e1120",
      "incomplete_value": true,
      "site": "004e1120",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 6,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004e11e8",
      "incomplete_value": true,
      "site": "004e11e8",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004e11d8",
      "incomplete_value": true,
      "site": "004e11d8",
      "value": [
        "LOAD",
        "8",
        [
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
      "004e1058",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004e1120",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004e11d8",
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
      "004e1058",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004e1120",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004e11d8",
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

- 旧版 [`004e1048`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e0/004e0fb4.md#insn-004e1048) · [`004e1058`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e0/004e0fb4.md#insn-004e1058) · [`004e1110`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e0/004e0fb4.md#insn-004e1110)
- 新版 [`004e1058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e0/004e0fc4.md#insn-004e1058) · [`004e1068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e0/004e0fc4.md#insn-004e1068) · [`004e1120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e0/004e0fc4.md#insn-004e1120)

~~~diff
- 004e1048 ["INT_ADD", "tmp:0:8", ["register:40d0:8", "const:7d8:8"]]
- 004e1048 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004e1058 ["INT_ADD", "tmp:0:8", ["register:40d0:8", "const:a68:8"]]
+ 004e1058 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004e1048 bytes 49ef43f9
+ 004e1058 bytes 493745f9
- 004e1058 ["COPY", "register:0:8", ["register:4048:8"]]
- 004e1058 ["INT_ADD", "register:40f0:8", ["const:4e1058:8", "const:4:8"]]
- 004e1058 ["CALLIND", null, ["register:0:8"]]
+ 004e1068 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004e1068 ["INT_ADD", "register:40f0:8", ["const:4e1068:8", "const:4:8"]]
+ 004e1068 ["CALLIND", null, ["register:0:8"]]
- 004e1058 bytes 20013fd6
+ 004e1068 bytes 20013fd6
- 004e1110 ["INT_ADD", "tmp:0:8", ["register:40d0:8", "const:7d8:8"]]
- 004e1110 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004e1120 ["INT_ADD", "tmp:0:8", ["register:40d0:8", "const:a68:8"]]
+ 004e1120 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004e1110 bytes 49ef43f9
+ 004e1120 bytes 493745f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-87004826724ea9b7463dabf7d4d18737"></a>

### [`004e132c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e1/004e132c.md) → [`004e133c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e1/004e133c.md) _ZN5Botan6ressolERKNS_6BigIntES2_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 25件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00540c80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/00540c80.md) [`00543a3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00543/00543a3c.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 25件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00540c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540c90.md) [`00543a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543a4c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 90.93% / 新版 90.93%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 7件, `call_target` 42件

アドレスに依存する影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004e13b8",
      "incomplete_value": true,
      "site": "004e13b8",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004e13a8",
      "incomplete_value": true,
      "site": "004e13a8",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 2,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004e1408",
      "incomplete_value": true,
      "site": "004e1408",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004e13f8",
      "incomplete_value": true,
      "site": "004e13f8",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 6,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004e146c",
      "incomplete_value": true,
      "site": "004e146c",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004e145c",
      "incomplete_value": true,
      "site": "004e145c",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 11,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004e13a8",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004e13f8",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004e145c",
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
      "004e13a8",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004e13f8",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004e145c",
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

- 旧版 [`004e1398`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e1/004e132c.md#insn-004e1398) · [`004e13a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e1/004e132c.md#insn-004e13a8) · [`004e13e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e1/004e132c.md#insn-004e13e8)
- 新版 [`004e13a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e1/004e133c.md#insn-004e13a8) · [`004e13b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e1/004e133c.md#insn-004e13b8) · [`004e13f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e1/004e133c.md#insn-004e13f8)

~~~diff
- 004e1398 ["INT_ADD", "tmp:0:8", ["register:40c8:8", "const:7d8:8"]]
- 004e1398 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004e13a8 ["INT_ADD", "tmp:0:8", ["register:40c8:8", "const:a68:8"]]
+ 004e13a8 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004e1398 bytes 29ef43f9
+ 004e13a8 bytes 293745f9
- 004e13a8 ["COPY", "register:0:8", ["register:4048:8"]]
- 004e13a8 ["INT_ADD", "register:40f0:8", ["const:4e13a8:8", "const:4:8"]]
- 004e13a8 ["CALLIND", null, ["register:0:8"]]
+ 004e13b8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004e13b8 ["INT_ADD", "register:40f0:8", ["const:4e13b8:8", "const:4:8"]]
+ 004e13b8 ["CALLIND", null, ["register:0:8"]]
- 004e13a8 bytes 20013fd6
+ 004e13b8 bytes 20013fd6
- 004e13e8 ["INT_ADD", "tmp:0:8", ["register:40c8:8", "const:7d8:8"]]
- 004e13e8 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004e13f8 ["INT_ADD", "tmp:0:8", ["register:40c8:8", "const:a68:8"]]
+ 004e13f8 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004e13e8 bytes 29ef43f9
+ 004e13f8 bytes 293745f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3efce40897fe366c0b53740ca7a73f3e"></a>

### [`004e27b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e2/004e27b4.md) → [`004e27c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e2/004e27c4.md) FUN_004e27c4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 6件 [`004e2758`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e2/004e2758.md) [`004e3758`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e3/004e3758.md) [`004e380c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e3/004e380c.md) [`004ebfcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004eb/004ebfcc.md) [`004ec718`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ec/004ec718.md) · 呼出先 40件 [`0049f78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f78c.md) [`004a7110`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a7/004a7110.md) [`004b3868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b3/004b3868.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00535ee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535ee0.md)
- 新版 呼出元 6件 [`004e2768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e2/004e2768.md) [`004e3768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e3/004e3768.md) [`004e381c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e3/004e381c.md) [`004ebfdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004ebfdc.md) [`004ec728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004ec728.md) · 呼出先 40件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`004a7120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a7/004a7120.md) [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00535ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535ef0.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.85% / 新版 94.85%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 10件, `call_target` 11件, `store_value` 3件

アドレスに依存する影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004e286c",
      "incomplete_value": false,
      "site": "004e286c",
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
      "definition_site": "004e285c",
      "incomplete_value": false,
      "site": "004e285c",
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
    "ordinal": 20,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004e2c04",
      "incomplete_value": true,
      "site": "004e2c04",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:32e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004e2bf4",
      "incomplete_value": true,
      "site": "004e2bf4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:3b9:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 52,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004e2c60",
      "incomplete_value": true,
      "site": "004e2c60",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:c58:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004e2c50",
      "incomplete_value": true,
      "site": "004e2c50",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:d77:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 59,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004e27fc",
      "PARAM",
      [
        "storage",
        "002bd975",
        null,
        "string"
      ]
    ],
    [
      "004e2828",
      "PARAM",
      [
        "storage",
        "002ab3a3",
        null,
        null
      ]
    ],
    [
      "004e286c",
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
      "004e27fc",
      "PARAM",
      [
        "storage",
        "002bd8e1",
        null,
        "string"
      ]
    ],
    [
      "004e2828",
      "PARAM",
      [
        "storage",
        "002ab318",
        null,
        null
      ]
    ],
    [
      "004e286c",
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

- 旧版 [`004e2810`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e2/004e27b4.md#insn-004e2810) · [`004e2820`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e2/004e27b4.md#insn-004e2820) · [`004e284c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e2/004e27b4.md#insn-004e284c)
- 新版 [`004e2820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e2/004e27c4.md#insn-004e2820) · [`004e2830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e2/004e27c4.md#insn-004e2830) · [`004e285c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e2/004e27c4.md#insn-004e285c)

~~~diff
- 004e2810 ["INT_ADD", "register:40f0:8", ["const:4e2810:8", "const:4:8"]]
- 004e2810 ["CALL", null, ["callee:00c593e0:8"]]
+ 004e2820 ["INT_ADD", "register:40f0:8", ["const:4e2820:8", "const:4:8"]]
+ 004e2820 ["CALL", null, ["callee:00c593e0:8"]]
- 004e2810 bytes 50da1d94
+ 004e2820 bytes f0da1d94
- 004e2820 ["INT_ADD", "register:40f0:8", ["const:4e2820:8", "const:4:8"]]
- 004e2820 ["CALL", null, ["callee:00c592a0:8"]]
+ 004e2830 ["INT_ADD", "register:40f0:8", ["const:4e2830:8", "const:4:8"]]
+ 004e2830 ["CALL", null, ["callee:00c592a0:8"]]
- 004e2820 bytes fcd91d94
+ 004e2830 bytes 9cda1d94
- 004e284c ["INT_ADD", "register:40f0:8", ["const:4e284c:8", "const:4:8"]]
- 004e284c ["CALL", null, ["callee:00c591e0:8"]]
+ 004e285c ["INT_ADD", "register:40f0:8", ["const:4e285c:8", "const:4:8"]]
+ 004e285c ["CALL", null, ["callee:00c591e0:8"]]
- 004e284c bytes c1d91d94
+ 004e285c bytes 61da1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ccfbd4ca7eb0b682d5c41562b81f5edb"></a>

### [`004e3824`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e3/004e3824.md) → [`004e3834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e3/004e3834.md) _ZN5Botan13pbes2_decryptERKNSt6__ndk16vectorIhNS_16secure_allocatorIhEEEERKNS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKNS

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a4f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a4f0.md) · 呼出先 36件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`004a5adc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a5/004a5adc.md) [`004b3868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b3/004b3868.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00536370`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00536/00536370.md)
- 新版 呼出元 1件 [`00c5a780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a780.md) · 呼出先 36件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004a5aec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a5/004a5aec.md) [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00536380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/00536380.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.22% / 新版 94.22%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 10件, `call_target` 8件, `store_value` 5件

アドレスに依存する影響 `call_argument_candidate` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004e3884",
      "incomplete_value": true,
      "site": "004e3884",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004e3874",
      "incomplete_value": true,
      "site": "004e3874",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004e3a18",
      "incomplete_value": true,
      "site": "004e3a18",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:c58:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004e3a08",
      "incomplete_value": true,
      "site": "004e3a08",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:d77:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 35,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004e3b38",
      "incomplete_value": true,
      "site": "004e3b38",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:7a5:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004e3b28",
      "incomplete_value": true,
      "site": "004e3b28",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:839:8"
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
      "004e3870",
      "READ",
      [
        "storage",
        "00c9bdd8",
        null,
        "pointer"
      ]
    ],
    [
      "004e3884",
      "DATA",
      [
        "storage",
        "00c67248",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "004e38b8",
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
      "004e3870",
      "READ",
      [
        "storage",
        "00c9c068",
        null,
        "pointer"
      ]
    ],
    [
      "004e3884",
      "DATA",
      [
        "storage",
        "00c674d8",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "004e38b8",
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

- 旧版 [`004e3884`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e3/004e3824.md#insn-004e3884) · [`004e3950`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e3/004e3824.md#insn-004e3950) · [`004e3960`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e3/004e3824.md#insn-004e3960)
- 新版 [`004e3894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e3/004e3834.md#insn-004e3894) · [`004e3960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e3/004e3834.md#insn-004e3960) · [`004e3970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e3/004e3834.md#insn-004e3970)

~~~diff
- 004e3884 ["INT_ADD", "register:40f0:8", ["const:4e3884:8", "const:4:8"]]
- 004e3884 ["CALL", null, ["callee:00c599c0:8"]]
+ 004e3894 ["INT_ADD", "register:40f0:8", ["const:4e3894:8", "const:4:8"]]
+ 004e3894 ["CALL", null, ["callee:00c599c0:8"]]
- 004e3884 bytes abd71d94
+ 004e3894 bytes 4bd81d94
- 004e3950 ["INT_ADD", "tmp:0:8", ["register:40e0:8", "const:7d8:8"]]
- 004e3950 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004e3960 ["INT_ADD", "tmp:0:8", ["register:40e0:8", "const:a68:8"]]
+ 004e3960 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004e3950 bytes 89ef43f9
+ 004e3960 bytes 893745f9
- 004e3960 ["COPY", "register:0:8", ["register:4048:8"]]
- 004e3960 ["INT_ADD", "register:40f0:8", ["const:4e3960:8", "const:4:8"]]
- 004e3960 ["CALLIND", null, ["register:0:8"]]
+ 004e3970 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004e3970 ["INT_ADD", "register:40f0:8", ["const:4e3970:8", "const:4:8"]]
+ 004e3970 ["CALLIND", null, ["register:0:8"]]
- 004e3960 bytes 20013fd6
+ 004e3970 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c2b87b2ce73bb627836b6293eb948151"></a>

### [`004e4a3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e4/004e4a3c.md) → [`004e4a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e4/004e4a4c.md) _ZN5Botan5PBKDF6createERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a4c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a4c0.md) · 呼出先 9件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59000.md)
- 新版 呼出元 1件 [`00c5a750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a750.md) · 呼出先 9件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59290.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.99% / 新版 98.99%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004e4d54",
      "incomplete_value": true,
      "site": "004e4d54",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004e4d44",
      "incomplete_value": true,
      "site": "004e4d44",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "ordinal": 25,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004e4c84",
      "incomplete_value": false,
      "site": "004e4c90",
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
            "const:8e1:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004e4c74",
      "incomplete_value": false,
      "site": "004e4c80",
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
            "const:975:8"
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
      "definition_site": "004e4cb0",
      "incomplete_value": false,
      "site": "004e4cb8",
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
      "definition_site": "004e4ca0",
      "incomplete_value": false,
      "site": "004e4ca8",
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
      "004e4c84",
      "PARAM",
      [
        "storage",
        "002bd975",
        null,
        "string"
      ]
    ],
    [
      "004e4cb0",
      "PARAM",
      [
        "storage",
        "002ab3a3",
        null,
        null
      ]
    ],
    [
      "004e4d48",
      "READ",
      [
        "storage",
        "00c9c068",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004e4c84",
      "PARAM",
      [
        "storage",
        "002bd8e1",
        null,
        "string"
      ]
    ],
    [
      "004e4cb0",
      "PARAM",
      [
        "storage",
        "002ab318",
        null,
        null
      ]
    ],
    [
      "004e4d48",
      "READ",
      [
        "storage",
        "00c9c2f8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004e4c80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e4/004e4a3c.md#insn-004e4c80) · [`004e4ca8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e4/004e4a3c.md#insn-004e4ca8) · [`004e4a88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e4/004e4a3c.md#insn-004e4a88)
- 新版 [`004e4c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e4/004e4a4c.md#insn-004e4c90) · [`004e4cb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e4/004e4a4c.md#insn-004e4cb8) · [`004e4a98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e4/004e4a4c.md#insn-004e4a98)

~~~diff
- 004e4c80 ["INT_ADD", "register:40f0:8", ["const:4e4c80:8", "const:4:8"]]
- 004e4c80 ["CALL", null, ["callee:00c59290:8"]]
+ 004e4c90 ["INT_ADD", "register:40f0:8", ["const:4e4c90:8", "const:4:8"]]
+ 004e4c90 ["CALL", null, ["callee:00c59290:8"]]
- 004e4c80 bytes e0d01d94
+ 004e4c90 bytes 80d11d94
- 004e4ca8 ["INT_ADD", "register:40f0:8", ["const:4e4ca8:8", "const:4:8"]]
- 004e4ca8 ["CALL", null, ["callee:00c592a0:8"]]
+ 004e4cb8 ["INT_ADD", "register:40f0:8", ["const:4e4cb8:8", "const:4:8"]]
+ 004e4cb8 ["CALL", null, ["callee:00c592a0:8"]]
- 004e4ca8 bytes dad01d94
+ 004e4cb8 bytes 7ad11d94
- 004e4a88 ["INT_ADD", "register:40f0:8", ["const:4e4a88:8", "const:4:8"]]
- 004e4a88 ["CALL", null, ["callee:0043be90:8"]]
+ 004e4a98 ["INT_ADD", "register:40f0:8", ["const:4e4a98:8", "const:4:8"]]
+ 004e4a98 ["CALL", null, ["callee:0043be90:8"]]
- 004e4a88 bytes fe5cfd97
+ 004e4a98 bytes fe5cfd97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d4cbed6754f9234686dbe9d466026819"></a>

### [`004e4e38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e4/004e4e38.md) → [`004e4e48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e4/004e4e48.md) _ZN5Botan5PBKDF15create_or_throwERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 7件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 0件  · 呼出先 7件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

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
      "definition_site": "004e4ec0",
      "incomplete_value": false,
      "site": "004e4ec8",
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
            "const:c6c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004e4eb0",
      "incomplete_value": false,
      "site": "004e4eb8",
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
            "const:cf7:8"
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
      "definition_site": "004e4f00",
      "incomplete_value": true,
      "site": "004e4f0c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004e4ef0",
      "incomplete_value": true,
      "site": "004e4efc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004e4efc",
      "incomplete_value": false,
      "site": "004e4f0c",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004e4eec",
      "incomplete_value": false,
      "site": "004e4efc",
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
      "004e4ec0",
      "PARAM",
      [
        "storage",
        "002b1cf7",
        null,
        "string"
      ]
    ],
    [
      "004e4efc",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004e4f00",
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
      "004e4ec0",
      "PARAM",
      [
        "storage",
        "002b1c6c",
        null,
        "string"
      ]
    ],
    [
      "004e4efc",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004e4f00",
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

- 旧版 [`004e4eb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e4/004e4e38.md#insn-004e4eb8) · [`004e4eec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e4/004e4e38.md#insn-004e4eec) · [`004e4efc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e4/004e4e38.md#insn-004e4efc)
- 新版 [`004e4ec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e4/004e4e48.md#insn-004e4ec8) · [`004e4efc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e4/004e4e48.md#insn-004e4efc) · [`004e4f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e4/004e4e48.md#insn-004e4f0c)

~~~diff
- 004e4eb8 ["INT_ADD", "register:40f0:8", ["const:4e4eb8:8", "const:4:8"]]
- 004e4eb8 ["CALL", null, ["callee:0043e148:8"]]
+ 004e4ec8 ["INT_ADD", "register:40f0:8", ["const:4e4ec8:8", "const:4:8"]]
+ 004e4ec8 ["CALL", null, ["callee:0043e148:8"]]
- 004e4eb8 bytes a064fd97
+ 004e4ec8 bytes a064fd97
- 004e4eec ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004e4efc ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004e4eec bytes e2662810
+ 004e4efc bytes e2662810
- 004e4efc ["INT_ADD", "register:40f0:8", ["const:4e4efc:8", "const:4:8"]]
- 004e4efc ["CALL", null, ["callee:00c59240:8"]]
+ 004e4f0c ["INT_ADD", "register:40f0:8", ["const:4e4f0c:8", "const:4:8"]]
+ 004e4f0c ["CALL", null, ["callee:00c59240:8"]]
- 004e4efc bytes 2dd01d94
+ 004e4f0c bytes cdd01d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0834b48cd47221f92cfbf253d3db3d43"></a>

### [`004e5224`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e5/004e5224.md) → [`004e5234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e5/004e5234.md) _ZNK5Botan5PBKDF16pbkdf_iterationsEPhmRKNSt6__ndk112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEPKhmm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a4d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a4d0.md) · 呼出先 7件 [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md) [`00c59010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59010.md)
- 新版 呼出元 1件 [`00c5a760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a760.md) · 呼出先 7件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 93.42% / 新版 93.42%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004e52c4",
      "incomplete_value": false,
      "site": "004e52cc",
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
            "const:547:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004e52b4",
      "incomplete_value": false,
      "site": "004e52bc",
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
            "const:5ea:8"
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
      "definition_site": "004e5318",
      "incomplete_value": true,
      "site": "004e5324",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004e5308",
      "incomplete_value": true,
      "site": "004e5314",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004e5314",
      "incomplete_value": false,
      "site": "004e5324",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004e5304",
      "incomplete_value": false,
      "site": "004e5314",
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
      "004e52c4",
      "PARAM",
      [
        "storage",
        "002bc5ea",
        null,
        "string"
      ]
    ],
    [
      "004e5314",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004e5318",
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
      "004e52c4",
      "PARAM",
      [
        "storage",
        "002bc547",
        null,
        "string"
      ]
    ],
    [
      "004e5314",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004e5318",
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

- 旧版 [`004e52ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e5/004e5224.md#insn-004e52ac) · [`004e52bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e5/004e5224.md#insn-004e52bc) · [`004e5304`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e5/004e5224.md#insn-004e5304)
- 新版 [`004e52bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e5/004e5234.md#insn-004e52bc) · [`004e52cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e5/004e5234.md#insn-004e52cc) · [`004e5314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e5/004e5234.md#insn-004e5314)

~~~diff
- 004e52ac ["COPY", "register:0:8", ["register:4048:8"]]
- 004e52ac ["INT_ADD", "register:40f0:8", ["const:4e52ac:8", "const:4:8"]]
- 004e52ac ["CALLIND", null, ["register:0:8"]]
+ 004e52bc ["COPY", "register:0:8", ["register:4048:8"]]
+ 004e52bc ["INT_ADD", "register:40f0:8", ["const:4e52bc:8", "const:4:8"]]
+ 004e52bc ["CALLIND", null, ["register:0:8"]]
- 004e52ac bytes 20013fd6
+ 004e52bc bytes 20013fd6
- 004e52bc ["INT_ADD", "register:40f0:8", ["const:4e52bc:8", "const:4:8"]]
- 004e52bc ["CALL", null, ["callee:00c592a0:8"]]
+ 004e52cc ["INT_ADD", "register:40f0:8", ["const:4e52cc:8", "const:4:8"]]
+ 004e52cc ["CALL", null, ["callee:00c592a0:8"]]
- 004e52bc bytes 55cf1d94
+ 004e52cc bytes f5cf1d94
- 004e5304 ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004e5314 ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004e5304 bytes 22462810
+ 004e5314 bytes 22462810
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-40215b9e6dcd6452537ac7af3389b46b"></a>

### [`004e5464`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e5/004e5464.md) → [`004e5474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e5/004e5474.md) _ZN5Botan6pbkdf2ERNS_25MessageAuthenticationCodeEPhmRKNSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEPKhmmNS3_6chrono8du

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a520`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a520.md) · 呼出先 8件 [`004b3868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b3/004b3868.md) [`004bcd60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bc/004bcd60.md) [`00c58f60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f60.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md)
- 新版 呼出元 1件 [`00c5a7b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a7b0.md) · 呼出先 8件 [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md) [`004bcd70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bcd70.md) [`00c591f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591f0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 99.11% / 新版 99.11%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

アドレスに依存する影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004e592c",
      "incomplete_value": true,
      "site": "004e592c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004e591c",
      "incomplete_value": true,
      "site": "004e591c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 16,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004e5994",
      "incomplete_value": false,
      "site": "004e59ac",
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
      "definition_site": "004e5984",
      "incomplete_value": false,
      "site": "004e599c",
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
    "ordinal": 18,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004e599c",
      "incomplete_value": false,
      "site": "004e59ac",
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
      "definition_site": "004e598c",
      "incomplete_value": false,
      "site": "004e599c",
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
    "ordinal": 18,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004e591c",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004e5994",
      "PARAM",
      [
        "storage",
        "002ab62e",
        null,
        "string"
      ]
    ],
    [
      "004e599c",
      "PARAM",
      [
        "storage",
        "002b83b4",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004e591c",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004e5994",
      "PARAM",
      [
        "storage",
        "002ab5a3",
        null,
        "string"
      ]
    ],
    [
      "004e599c",
      "PARAM",
      [
        "storage",
        "002b8320",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004e590c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e5/004e5464.md#insn-004e590c) · [`004e591c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e5/004e5464.md#insn-004e591c) · [`004e598c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e5/004e5464.md#insn-004e598c)
- 新版 [`004e591c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e5/004e5474.md#insn-004e591c) · [`004e592c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e5/004e5474.md#insn-004e592c) · [`004e599c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e5/004e5474.md#insn-004e599c)

~~~diff
- 004e590c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:7d8:8"]]
- 004e590c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004e591c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:a68:8"]]
+ 004e591c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004e590c bytes 29ed43f9
+ 004e591c bytes 293545f9
- 004e591c ["COPY", "register:0:8", ["register:4048:8"]]
- 004e591c ["INT_ADD", "register:40f0:8", ["const:4e591c:8", "const:4:8"]]
- 004e591c ["CALLIND", null, ["register:0:8"]]
+ 004e592c ["COPY", "register:0:8", ["register:4048:8"]]
+ 004e592c ["INT_ADD", "register:40f0:8", ["const:4e592c:8", "const:4:8"]]
+ 004e592c ["CALLIND", null, ["register:0:8"]]
- 004e591c bytes 20013fd6
+ 004e592c bytes 20013fd6
- 004e598c ["COPY", "tmp:0:8", ["const:3b4:8"]]
- 004e598c ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
- 004e598c ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
- 004e598c ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
+ 004e599c ["COPY", "tmp:0:8", ["const:320:8"]]
+ 004e599c ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
+ 004e599c ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
+ 004e599c ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
- 004e598c bytes 42d00e91
+ 004e599c bytes 42800c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-15df83c382ce3cb6e8aa8832e64a2167"></a>

### [`004e5bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e5/004e5bc8.md) → [`004e5bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e5/004e5bd8.md) _ZN5Botan8PEM_Code6encodeEPKhmRKNSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a530`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a530.md) · 呼出先 8件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59010.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md) [`00c59150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59150.md)
- 新版 呼出元 1件 [`00c5a7c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a7c0.md) · 呼出先 8件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.77% / 新版 97.77%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004e5c08",
      "incomplete_value": false,
      "site": "004e5c20",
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
            "const:7b1:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004e5bf8",
      "incomplete_value": false,
      "site": "004e5c10",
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
            "const:83c:8"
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
      "definition_site": "004e5c28",
      "incomplete_value": false,
      "site": "004e5c30",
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
            "const:561:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004e5c18",
      "incomplete_value": false,
      "site": "004e5c20",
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
            "const:604:8"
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
      "definition_site": "004e5c60",
      "incomplete_value": false,
      "site": "004e5c6c",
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
            "const:b88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004e5c50",
      "incomplete_value": false,
      "site": "004e5c5c",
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
            "const:c13:8"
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
      "004e5c08",
      "PARAM",
      [
        "storage",
        "002ac83c",
        null,
        "string"
      ]
    ],
    [
      "004e5c28",
      "PARAM",
      [
        "storage",
        "002bc604",
        null,
        "string"
      ]
    ],
    [
      "004e5c60",
      "PARAM",
      [
        "storage",
        "002b0c13",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004e5c08",
      "PARAM",
      [
        "storage",
        "002ac7b1",
        null,
        "string"
      ]
    ],
    [
      "004e5c28",
      "PARAM",
      [
        "storage",
        "002bc561",
        null,
        "string"
      ]
    ],
    [
      "004e5c60",
      "PARAM",
      [
        "storage",
        "002b0b88",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004e5c10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e5/004e5bc8.md#insn-004e5c10) · [`004e5c20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e5/004e5bc8.md#insn-004e5c20) · [`004e5c5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e5/004e5bc8.md#insn-004e5c5c)
- 新版 [`004e5c20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e5/004e5bd8.md#insn-004e5c20) · [`004e5c30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e5/004e5bd8.md#insn-004e5c30) · [`004e5c6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e5/004e5bd8.md#insn-004e5c6c)

~~~diff
- 004e5c10 ["INT_ADD", "register:40f0:8", ["const:4e5c10:8", "const:4:8"]]
- 004e5c10 ["CALL", null, ["callee:00c593e0:8"]]
+ 004e5c20 ["INT_ADD", "register:40f0:8", ["const:4e5c20:8", "const:4:8"]]
+ 004e5c20 ["CALL", null, ["callee:00c593e0:8"]]
- 004e5c10 bytes 50cd1d94
+ 004e5c20 bytes f0cd1d94
- 004e5c20 ["INT_ADD", "register:40f0:8", ["const:4e5c20:8", "const:4:8"]]
- 004e5c20 ["CALL", null, ["callee:00c592a0:8"]]
+ 004e5c30 ["INT_ADD", "register:40f0:8", ["const:4e5c30:8", "const:4:8"]]
+ 004e5c30 ["CALL", null, ["callee:00c592a0:8"]]
- 004e5c20 bytes fccc1d94
+ 004e5c30 bytes 9ccd1d94
- 004e5c5c ["INT_ADD", "register:40f0:8", ["const:4e5c5c:8", "const:4:8"]]
- 004e5c5c ["CALL", null, ["callee:00c593e0:8"]]
+ 004e5c6c ["INT_ADD", "register:40f0:8", ["const:4e5c6c:8", "const:4:8"]]
+ 004e5c6c ["CALL", null, ["callee:00c593e0:8"]]
- 004e5c5c bytes 3dcd1d94
+ 004e5c6c bytes ddcd1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fa3269a65f6b7b2ff709167490836b77"></a>

### [`004e5f74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e5/004e5f74.md) → [`004e5f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e5/004e5f84.md) _ZN5Botan8PEM_Code18decode_check_labelERNS_10DataSourceERKNSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a540`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a540.md) · 呼出先 11件 [`0045001c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00450/0045001c.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md)
- 新版 呼出元 1件 [`00c5a7d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a7d0.md) · 呼出先 11件 [`0045002c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/0045002c.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.94% / 新版 96.94%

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
      "definition_site": "004e6088",
      "incomplete_value": false,
      "site": "004e6090",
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
            "const:465:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004e6078",
      "incomplete_value": false,
      "site": "004e6080",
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
            "const:4f0:8"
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
      "definition_site": "004e6098",
      "incomplete_value": false,
      "site": "004e60a0",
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
            "const:8fb:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004e6088",
      "incomplete_value": false,
      "site": "004e6090",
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
            "const:986:8"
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
      "definition_site": "004e60f8",
      "incomplete_value": true,
      "site": "004e6104",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004e60e8",
      "incomplete_value": true,
      "site": "004e60f4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004e6088",
      "PARAM",
      [
        "storage",
        "002ab4f0",
        null,
        "string"
      ]
    ],
    [
      "004e6098",
      "PARAM",
      [
        "storage",
        "002a7986",
        null,
        "string"
      ]
    ],
    [
      "004e60f4",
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
      "004e6088",
      "PARAM",
      [
        "storage",
        "002ab465",
        null,
        "string"
      ]
    ],
    [
      "004e6098",
      "PARAM",
      [
        "storage",
        "002a78fb",
        null,
        "string"
      ]
    ],
    [
      "004e60f4",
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

- 旧版 [`004e6080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e5/004e5f74.md#insn-004e6080) · [`004e6090`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e5/004e5f74.md#insn-004e6090) · [`004e60e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e5/004e5f74.md#insn-004e60e4)
- 新版 [`004e6090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e5/004e5f84.md#insn-004e6090) · [`004e60a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e5/004e5f84.md#insn-004e60a0) · [`004e60f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e5/004e5f84.md#insn-004e60f4)

~~~diff
- 004e6080 ["INT_ADD", "register:40f0:8", ["const:4e6080:8", "const:4:8"]]
- 004e6080 ["CALL", null, ["callee:00c593e0:8"]]
+ 004e6090 ["INT_ADD", "register:40f0:8", ["const:4e6090:8", "const:4:8"]]
+ 004e6090 ["CALL", null, ["callee:00c593e0:8"]]
- 004e6080 bytes 34cc1d94
+ 004e6090 bytes d4cc1d94
- 004e6090 ["INT_ADD", "register:40f0:8", ["const:4e6090:8", "const:4:8"]]
- 004e6090 ["CALL", null, ["callee:00c592a0:8"]]
+ 004e60a0 ["INT_ADD", "register:40f0:8", ["const:4e60a0:8", "const:4:8"]]
+ 004e60a0 ["CALL", null, ["callee:00c592a0:8"]]
- 004e6090 bytes e0cb1d94
+ 004e60a0 bytes 80cc1d94
- 004e60e4 ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004e60f4 ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004e60e4 bytes 22d72710
+ 004e60f4 bytes 22d72710
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-256ce2b9f8e9dda262be2c338ddf68b7"></a>

### [`004e61c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e6/004e61c0.md) → [`004e61d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e6/004e61d0.md) _ZN5Botan8PEM_Code6decodeERNS_10DataSourceERNSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a550`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a550.md) · 呼出先 16件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`00449d18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00449/00449d18.md) [`004b3868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b3/004b3868.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`0054084c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/0054084c.md)
- 新版 呼出元 1件 [`00c5a7e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a7e0.md) · 呼出先 16件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00449d28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00449/00449d28.md) [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`0054085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/0054085c.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.00% / 新版 96.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 12件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004e6250",
      "incomplete_value": true,
      "site": "004e6250",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:7b1:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004e6240",
      "incomplete_value": true,
      "site": "004e6240",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:83c:8"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004e6330",
      "incomplete_value": false,
      "site": "004e633c",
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
            "const:b88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004e6320",
      "incomplete_value": false,
      "site": "004e632c",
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
            "const:c13:8"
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
      "definition_site": "004e6584",
      "incomplete_value": false,
      "site": "004e658c",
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
            "const:ad3:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004e6574",
      "incomplete_value": false,
      "site": "004e657c",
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
            "const:b5e:8"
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
      "004e623c",
      "READ",
      [
        "storage",
        "002ac83c",
        null,
        "string"
      ]
    ],
    [
      "004e6330",
      "PARAM",
      [
        "storage",
        "002b0c13",
        null,
        "string"
      ]
    ],
    [
      "004e6584",
      "PARAM",
      [
        "storage",
        "002b3b5e",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004e623c",
      "READ",
      [
        "storage",
        "002ac7b1",
        null,
        "string"
      ]
    ],
    [
      "004e6330",
      "PARAM",
      [
        "storage",
        "002b0b88",
        null,
        "string"
      ]
    ],
    [
      "004e6584",
      "PARAM",
      [
        "storage",
        "002b3ad3",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004e632c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e6/004e61c0.md#insn-004e632c) · [`004e633c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e6/004e61c0.md#insn-004e633c) · [`004e657c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e6/004e61c0.md#insn-004e657c)
- 新版 [`004e633c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e6/004e61d0.md#insn-004e633c) · [`004e634c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e6/004e61d0.md#insn-004e634c) · [`004e658c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e6/004e61d0.md#insn-004e658c)

~~~diff
- 004e632c ["INT_ADD", "register:40f0:8", ["const:4e632c:8", "const:4:8"]]
- 004e632c ["CALL", null, ["callee:00c593e0:8"]]
+ 004e633c ["INT_ADD", "register:40f0:8", ["const:4e633c:8", "const:4:8"]]
+ 004e633c ["CALL", null, ["callee:00c593e0:8"]]
- 004e632c bytes 89cb1d94
+ 004e633c bytes 29cc1d94
- 004e633c ["INT_ADD", "register:40f0:8", ["const:4e633c:8", "const:4:8"]]
- 004e633c ["CALL", null, ["callee:00c592a0:8"]]
+ 004e634c ["INT_ADD", "register:40f0:8", ["const:4e634c:8", "const:4:8"]]
+ 004e634c ["CALL", null, ["callee:00c592a0:8"]]
- 004e633c bytes 35cb1d94
+ 004e634c bytes d5cb1d94
- 004e657c ["INT_ADD", "register:40f0:8", ["const:4e657c:8", "const:4:8"]]
- 004e657c ["CALL", null, ["callee:0043e148:8"]]
+ 004e658c ["INT_ADD", "register:40f0:8", ["const:4e658c:8", "const:4:8"]]
+ 004e658c ["CALL", null, ["callee:0043e148:8"]]
- 004e657c bytes ef5efd97
+ 004e658c bytes ef5efd97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c611d23e6c3ebb3525b1de8a7b8ebfe1"></a>

### [`004e6ac8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e6/004e6ac8.md) → [`004e6ad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e6/004e6ad8.md) _ZN5Botan8PEM_Code7matchesERNS_10DataSourceERKNSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a570`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a570.md) · 呼出先 6件 [`004b3868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b3/004b3868.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59150.md) [`00c59700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59700.md)
- 新版 呼出元 1件 [`00c5a800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a800.md) · 呼出先 6件 [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 98.72% / 新版 98.72%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

アドレスに依存する影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004e6af8",
      "incomplete_value": false,
      "site": "004e6b0c",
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
            "const:7b1:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004e6ae8",
      "incomplete_value": false,
      "site": "004e6afc",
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
            "const:83c:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004e6bc4",
      "incomplete_value": true,
      "site": "004e6bc4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004e6bb4",
      "incomplete_value": true,
      "site": "004e6bb4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "004e6af8",
      "PARAM",
      [
        "storage",
        "002ac83c",
        null,
        "string"
      ]
    ],
    [
      "004e6bb4",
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
      "004e6af8",
      "PARAM",
      [
        "storage",
        "002ac7b1",
        null,
        "string"
      ]
    ],
    [
      "004e6bb4",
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

- 旧版 [`004e6afc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e6/004e6ac8.md#insn-004e6afc) · [`004e6ba4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e6/004e6ac8.md#insn-004e6ba4) · [`004e6bb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e6/004e6ac8.md#insn-004e6bb4)
- 新版 [`004e6b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e6/004e6ad8.md#insn-004e6b0c) · [`004e6bb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e6/004e6ad8.md#insn-004e6bb4) · [`004e6bc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e6/004e6ad8.md#insn-004e6bc4)

~~~diff
- 004e6afc ["INT_ADD", "register:40f0:8", ["const:4e6afc:8", "const:4:8"]]
- 004e6afc ["CALL", null, ["callee:00c593e0:8"]]
+ 004e6b0c ["INT_ADD", "register:40f0:8", ["const:4e6b0c:8", "const:4:8"]]
+ 004e6b0c ["CALL", null, ["callee:00c593e0:8"]]
- 004e6afc bytes 95c91d94
+ 004e6b0c bytes 35ca1d94
- 004e6ba4 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:7d8:8"]]
- 004e6ba4 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004e6bb4 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:a68:8"]]
+ 004e6bb4 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004e6ba4 bytes 29ed43f9
+ 004e6bb4 bytes 293545f9
- 004e6bb4 ["COPY", "register:0:8", ["register:4048:8"]]
- 004e6bb4 ["INT_ADD", "register:40f0:8", ["const:4e6bb4:8", "const:4:8"]]
- 004e6bb4 ["CALLIND", null, ["register:0:8"]]
+ 004e6bc4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004e6bc4 ["INT_ADD", "register:40f0:8", ["const:4e6bc4:8", "const:4:8"]]
+ 004e6bc4 ["CALLIND", null, ["register:0:8"]]
- 004e6bb4 bytes 20013fd6
+ 004e6bc4 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c7d15a39c5c947521d1fecb0c4152bfd"></a>

### [`004e6c40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e6/004e6c40.md) → [`004e6c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e6/004e6c50.md) _ZN5Botan7get_emeERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md) [`00c5a040`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a040.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c5a2d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a2d0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 93.33% / 新版 93.33%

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
      "definition_site": "004e6c80",
      "incomplete_value": true,
      "site": "004e6c88",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004e6c70",
      "incomplete_value": true,
      "site": "004e6c78",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 2,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004e6c7c",
      "incomplete_value": false,
      "site": "004e6c88",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004e6c6c",
      "incomplete_value": false,
      "site": "004e6c78",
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
      "004e6c7c",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004e6c80",
      "READ",
      [
        "storage",
        "00c9bf70",
        null,
        "pointer"
      ]
    ],
    [
      "004e6c80",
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
      "004e6c7c",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004e6c80",
      "READ",
      [
        "storage",
        "00c9c200",
        null,
        "pointer"
      ]
    ],
    [
      "004e6c80",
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

- 旧版 [`004e6c78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e6/004e6c40.md#insn-004e6c78) · [`004e6c54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e6/004e6c40.md#insn-004e6c54) · [`004e6c60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e6/004e6c40.md#insn-004e6c60)
- 新版 [`004e6c88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e6/004e6c50.md#insn-004e6c88) · [`004e6c64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e6/004e6c50.md#insn-004e6c64) · [`004e6c70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e6/004e6c50.md#insn-004e6c70)

~~~diff
- 004e6c78 ["INT_ADD", "register:40f0:8", ["const:4e6c78:8", "const:4:8"]]
- 004e6c78 ["CALL", null, ["callee:00c59240:8"]]
+ 004e6c88 ["INT_ADD", "register:40f0:8", ["const:4e6c88:8", "const:4:8"]]
+ 004e6c88 ["CALL", null, ["callee:00c59240:8"]]
- 004e6c78 bytes cec81d94
+ 004e6c88 bytes 6ec91d94
- 004e6c54 ["INT_ADD", "register:40f0:8", ["const:4e6c54:8", "const:4:8"]]
- 004e6c54 ["CALL", null, ["callee:00c59220:8"]]
+ 004e6c64 ["INT_ADD", "register:40f0:8", ["const:4e6c64:8", "const:4:8"]]
+ 004e6c64 ["CALL", null, ["callee:00c59220:8"]]
- 004e6c54 bytes cfc81d94
+ 004e6c64 bytes 6fc91d94
- 004e6c60 ["INT_ADD", "register:40f0:8", ["const:4e6c60:8", "const:4:8"]]
- 004e6c60 ["CALL", null, ["callee:00c5a2d0:8"]]
+ 004e6c70 ["INT_ADD", "register:40f0:8", ["const:4e6c70:8", "const:4:8"]]
+ 004e6c70 ["CALL", null, ["callee:00c5a2d0:8"]]
- 004e6c60 bytes f8cc1d94
+ 004e6c70 bytes 98cd1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-48042624b2d63f84c7860b894d5cd29d"></a>

### [`004e6cbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e6/004e6cbc.md) → [`004e6ccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e6/004e6ccc.md) _ZNK5Botan4EMSA15config_for_x509ERKNS_11Private_KeyERKNSt6__ndk112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 7件 [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md) [`00c59000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59000.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c59290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59290.md)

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
      "definition_site": "004e6d14",
      "incomplete_value": false,
      "site": "004e6d20",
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
            "const:61f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004e6d04",
      "incomplete_value": false,
      "site": "004e6d10",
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
            "const:737:8"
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
      "definition_site": "004e6d40",
      "incomplete_value": false,
      "site": "004e6d48",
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
            "const:c5a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004e6d30",
      "incomplete_value": false,
      "site": "004e6d38",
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
            "const:ce5:8"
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
      "definition_site": "004e6d90",
      "incomplete_value": true,
      "site": "004e6d9c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:300:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004e6d80",
      "incomplete_value": true,
      "site": "004e6d8c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:70:8"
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
      "004e6d14",
      "PARAM",
      [
        "storage",
        "002a6737",
        null,
        "string"
      ]
    ],
    [
      "004e6d40",
      "PARAM",
      [
        "storage",
        "002a9ce5",
        null,
        "string"
      ]
    ],
    [
      "004e6d8c",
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
      "004e6d14",
      "PARAM",
      [
        "storage",
        "002a661f",
        null,
        "string"
      ]
    ],
    [
      "004e6d40",
      "PARAM",
      [
        "storage",
        "002a9c5a",
        null,
        "string"
      ]
    ],
    [
      "004e6d8c",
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

- 旧版 [`004e6d10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e6/004e6cbc.md#insn-004e6d10) · [`004e6d38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e6/004e6cbc.md#insn-004e6d38) · [`004e6d7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e6/004e6cbc.md#insn-004e6d7c)
- 新版 [`004e6d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e6/004e6ccc.md#insn-004e6d20) · [`004e6d48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e6/004e6ccc.md#insn-004e6d48) · [`004e6d8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e6/004e6ccc.md#insn-004e6d8c)

~~~diff
- 004e6d10 ["INT_ADD", "register:40f0:8", ["const:4e6d10:8", "const:4:8"]]
- 004e6d10 ["CALL", null, ["callee:00c59290:8"]]
+ 004e6d20 ["INT_ADD", "register:40f0:8", ["const:4e6d20:8", "const:4:8"]]
+ 004e6d20 ["CALL", null, ["callee:00c59290:8"]]
- 004e6d10 bytes bcc81d94
+ 004e6d20 bytes 5cc91d94
- 004e6d38 ["INT_ADD", "register:40f0:8", ["const:4e6d38:8", "const:4:8"]]
- 004e6d38 ["CALL", null, ["callee:00c592a0:8"]]
+ 004e6d48 ["INT_ADD", "register:40f0:8", ["const:4e6d48:8", "const:4:8"]]
+ 004e6d48 ["CALL", null, ["callee:00c592a0:8"]]
- 004e6d38 bytes b6c81d94
+ 004e6d48 bytes 56c91d94
- 004e6d7c ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004e6d8c ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004e6d7c bytes 62722710
+ 004e6d8c bytes 62722710
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9e56e5620bd14d521894969eb0ccc48f"></a>

### [`004e6e38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e6/004e6e38.md) → [`004e6e48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e6/004e6e48.md) _ZN5Botan8get_emsaERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a590`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a590.md) · 呼出先 16件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00c5a820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a820.md) · 呼出先 16件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.78% / 新版 99.78%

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
      "definition_site": "004e752c",
      "incomplete_value": true,
      "site": "004e7534",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004e751c",
      "incomplete_value": true,
      "site": "004e7524",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 37,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004e7528",
      "incomplete_value": false,
      "site": "004e7534",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004e7518",
      "incomplete_value": false,
      "site": "004e7524",
      "value": [
        "leaf",
        "const:535bc8:8"
      ]
    },
    "ordinal": 37,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004e7528",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004e752c",
      "READ",
      [
        "storage",
        "00c9bf70",
        null,
        "pointer"
      ]
    ],
    [
      "004e752c",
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
      "004e7528",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004e752c",
      "READ",
      [
        "storage",
        "00c9c200",
        null,
        "pointer"
      ]
    ],
    [
      "004e752c",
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

- 旧版 [`004e7524`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e6/004e6e38.md#insn-004e7524) · [`004e6e80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e6/004e6e38.md#insn-004e6e80) · [`004e6e8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e6/004e6e38.md#insn-004e6e8c)
- 新版 [`004e7534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e6/004e6e48.md#insn-004e7534) · [`004e6e90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e6/004e6e48.md#insn-004e6e90) · [`004e6e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e6/004e6e48.md#insn-004e6e9c)

~~~diff
- 004e7524 ["INT_ADD", "register:40f0:8", ["const:4e7524:8", "const:4:8"]]
- 004e7524 ["CALL", null, ["callee:00c59240:8"]]
+ 004e7534 ["INT_ADD", "register:40f0:8", ["const:4e7534:8", "const:4:8"]]
+ 004e7534 ["CALL", null, ["callee:00c59240:8"]]
- 004e7524 bytes a3c61d94
+ 004e7534 bytes 43c71d94
- 004e6e80 ["INT_ADD", "register:40f0:8", ["const:4e6e80:8", "const:4:8"]]
- 004e6e80 ["CALL", null, ["callee:0043be90:8"]]
+ 004e6e90 ["INT_ADD", "register:40f0:8", ["const:4e6e90:8", "const:4:8"]]
+ 004e6e90 ["CALL", null, ["callee:0043be90:8"]]
- 004e6e80 bytes 0054fd97
+ 004e6e90 bytes 0054fd97
- 004e6e8c ["INT_ADD", "register:40f0:8", ["const:4e6e8c:8", "const:4:8"]]
- 004e6e8c ["CALL", null, ["callee:00c5a070:8"]]
+ 004e6e9c ["INT_ADD", "register:40f0:8", ["const:4e6e9c:8", "const:4:8"]]
+ 004e6e9c ["CALL", null, ["callee:00c5a070:8"]]
- 004e6e8c bytes d5cb1d94
+ 004e6e9c bytes 75cc1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3d8e40b6d1924bd83cbdc944c996f33f"></a>

### [`004e79a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e7/004e79a4.md) → [`004e79b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e7/004e79b4.md) _ZN5Botan16get_sig_paddingsENSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c59e70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59e70.md) · 呼出先 5件 [`00442c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c90.md) [`00540abc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/00540abc.md) [`0054589c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00545/0054589c.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00c5a100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a100.md) · 呼出先 5件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`00540acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540acc.md) [`005458ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/005458ac.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.01% / 新版 99.01%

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
      "definition_site": "004e79ec",
      "incomplete_value": true,
      "site": "004e79ec",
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
      "definition_site": "004e79dc",
      "incomplete_value": true,
      "site": "004e79dc",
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
      "definition_site": "004e7ab8",
      "incomplete_value": false,
      "site": "004e7ac4",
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
            "const:5a8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004e7aa8",
      "incomplete_value": false,
      "site": "004e7ab4",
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
            "const:328:8"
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
      "004e79e8",
      "READ",
      [
        "storage",
        "00ca6330",
        null,
        "undefined8"
      ]
    ],
    [
      "004e7ab8",
      "PARAM",
      [
        "storage",
        "00ca6328",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "004e79e8",
      "READ",
      [
        "storage",
        "00ca65b0",
        null,
        "undefined8"
      ]
    ],
    [
      "004e7ab8",
      "PARAM",
      [
        "storage",
        "00ca65a8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004e7ab4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e7/004e79a4.md#insn-004e7ab4) · [`004e79d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e7/004e79a4.md#insn-004e79d8) · [`004e7a38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e7/004e79a4.md#insn-004e7a38)
- 新版 [`004e7ac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e7/004e79b4.md#insn-004e7ac4) · [`004e79e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e7/004e79b4.md#insn-004e79e8) · [`004e7a48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e7/004e79b4.md#insn-004e7a48)

~~~diff
- 004e7ab4 ["INT_ADD", "register:40f0:8", ["const:4e7ab4:8", "const:4:8"]]
- 004e7ab4 ["CALL", null, ["callee:005458ac:8"]]
+ 004e7ac4 ["INT_ADD", "register:40f0:8", ["const:4e7ac4:8", "const:4:8"]]
+ 004e7ac4 ["CALL", null, ["callee:005458ac:8"]]
- 004e7ab4 bytes 7a770194
+ 004e7ac4 bytes 7a770194
- 004e79d8 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:330:8"]]
- 004e79d8 ["LOAD", "register:40c8:8", ["const:1b1:8", "tmp:0:8"]]
+ 004e79e8 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:5b0:8"]]
+ 004e79e8 ["LOAD", "register:40c8:8", ["const:1b1:8", "tmp:0:8"]]
- 004e79d8 bytes 399941f9
+ 004e79e8 bytes 39d942f9
- 004e7a38 ["INT_ADD", "register:40f0:8", ["const:4e7a38:8", "const:4:8"]]
- 004e7a38 ["CALL", null, ["callee:00c59380:8"]]
+ 004e7a48 ["INT_ADD", "register:40f0:8", ["const:4e7a48:8", "const:4:8"]]
+ 004e7a48 ["CALL", null, ["callee:00c59380:8"]]
- 004e7a38 bytes aec51d94
+ 004e7a48 bytes 4ec61d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7c9359d1be6b2a3b5da3b0225f5bf27d"></a>

### [`004e7b38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e7/004e7b38.md) → [`004e7b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e7/004e7b48.md) _ZN5Botan7BlinderC2ERKNS_6BigIntERNS_21RandomNumberGeneratorENSt6__ndk18functionIFS1_S3_EEES9_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5b030`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b030.md) · 呼出先 6件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59700.md) [`00c5a380`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a380.md) [`00c5a3f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a3f0.md)
- 新版 呼出元 1件 [`00c5b2c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b2c0.md) · 呼出先 6件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`00c5a610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a610.md) [`00c5a680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a680.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 96.92% / 新版 96.92%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004e7d40",
      "incomplete_value": true,
      "site": "004e7d40",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004e7d30",
      "incomplete_value": true,
      "site": "004e7d30",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 7,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004e7dc4",
      "incomplete_value": true,
      "site": "004e7dc4",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004e7db4",
      "incomplete_value": true,
      "site": "004e7db4",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 10,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004e7df0",
      "incomplete_value": true,
      "site": "004e7df0",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004e7de0",
      "incomplete_value": true,
      "site": "004e7de0",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 12,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004e7d30",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004e7db4",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004e7de0",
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
      "004e7d30",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004e7db4",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004e7de0",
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

- 旧版 [`004e7d20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e7/004e7b38.md#insn-004e7d20) · [`004e7d30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e7/004e7b38.md#insn-004e7d30) · [`004e7da4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e7/004e7b38.md#insn-004e7da4)
- 新版 [`004e7d30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e7/004e7b48.md#insn-004e7d30) · [`004e7d40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e7/004e7b48.md#insn-004e7d40) · [`004e7db4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e7/004e7b48.md#insn-004e7db4)

~~~diff
- 004e7d20 ["INT_ADD", "tmp:0:8", ["register:40d0:8", "const:7d8:8"]]
- 004e7d20 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004e7d30 ["INT_ADD", "tmp:0:8", ["register:40d0:8", "const:a68:8"]]
+ 004e7d30 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004e7d20 bytes 49ef43f9
+ 004e7d30 bytes 493745f9
- 004e7d30 ["COPY", "register:0:8", ["register:4048:8"]]
- 004e7d30 ["INT_ADD", "register:40f0:8", ["const:4e7d30:8", "const:4:8"]]
- 004e7d30 ["CALLIND", null, ["register:0:8"]]
+ 004e7d40 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004e7d40 ["INT_ADD", "register:40f0:8", ["const:4e7d40:8", "const:4:8"]]
+ 004e7d40 ["CALLIND", null, ["register:0:8"]]
- 004e7d30 bytes 20013fd6
+ 004e7d40 bytes 20013fd6
- 004e7da4 ["INT_ADD", "tmp:0:8", ["register:40d0:8", "const:7d8:8"]]
- 004e7da4 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004e7db4 ["INT_ADD", "tmp:0:8", ["register:40d0:8", "const:a68:8"]]
+ 004e7db4 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004e7da4 bytes 49ef43f9
+ 004e7db4 bytes 493745f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-718503a3998dd0ca4d9390ceb5ffe12e"></a>

### [`004e7f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e7/004e7f20.md) → [`004e7f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e7/004e7f30.md) _ZNK5Botan7Blinder5blindERKNS_6BigIntE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5a5f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a5f0.md) · 呼出先 13件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md)
- 新版 呼出元 1件 [`00c5a880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a880.md) · 呼出先 13件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 92.31% / 新版 92.31%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `call_target` 8件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004e8018",
      "incomplete_value": true,
      "site": "004e8018",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004e8008",
      "incomplete_value": true,
      "site": "004e8008",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 2,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004e80a0",
      "incomplete_value": true,
      "site": "004e80a0",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004e8090",
      "incomplete_value": true,
      "site": "004e8090",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 5,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004e80d0",
      "incomplete_value": true,
      "site": "004e80d0",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004e80c0",
      "incomplete_value": true,
      "site": "004e80c0",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 7,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004e8008",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004e8090",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004e80c0",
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
      "004e8008",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004e8090",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004e80c0",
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

- 旧版 [`004e7ff8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e7/004e7f20.md#insn-004e7ff8) · [`004e8008`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e7/004e7f20.md#insn-004e8008) · [`004e8080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e7/004e7f20.md#insn-004e8080)
- 新版 [`004e8008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e7/004e7f30.md#insn-004e8008) · [`004e8018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e7/004e7f30.md#insn-004e8018) · [`004e8090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e7/004e7f30.md#insn-004e8090)

~~~diff
- 004e7ff8 ["INT_ADD", "tmp:0:8", ["register:40c8:8", "const:7d8:8"]]
- 004e7ff8 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004e8008 ["INT_ADD", "tmp:0:8", ["register:40c8:8", "const:a68:8"]]
+ 004e8008 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004e7ff8 bytes 29ef43f9
+ 004e8008 bytes 293745f9
- 004e8008 ["COPY", "register:0:8", ["register:4048:8"]]
- 004e8008 ["INT_ADD", "register:40f0:8", ["const:4e8008:8", "const:4:8"]]
- 004e8008 ["CALLIND", null, ["register:0:8"]]
+ 004e8018 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004e8018 ["INT_ADD", "register:40f0:8", ["const:4e8018:8", "const:4:8"]]
+ 004e8018 ["CALLIND", null, ["register:0:8"]]
- 004e8008 bytes 20013fd6
+ 004e8018 bytes 20013fd6
- 004e8080 ["INT_ADD", "tmp:0:8", ["register:40c8:8", "const:7d8:8"]]
- 004e8080 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004e8090 ["INT_ADD", "tmp:0:8", ["register:40c8:8", "const:a68:8"]]
+ 004e8090 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004e8080 bytes 29ef43f9
+ 004e8090 bytes 293745f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-22fef9b69e5b22bd347f2570f94a8432"></a>

### [`004e83b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e8/004e83b8.md) → [`004e83c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e8/004e83c8.md) _ZNK5Botan7Blinder7unblindERKNS_6BigIntE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a600`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a600.md) · 呼出先 10件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 1件 [`00c5a890`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a890.md) · 呼出先 10件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 96.92% / 新版 96.92%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `call_argument_candidate` 1件, `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004e8440",
      "incomplete_value": true,
      "site": "004e8440",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004e8430",
      "incomplete_value": true,
      "site": "004e8430",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 2,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004e8480",
      "incomplete_value": false,
      "site": "004e8488",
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
            "const:878:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004e8470",
      "incomplete_value": false,
      "site": "004e8478",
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
            "const:903:8"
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
      "definition_site": "004e84b8",
      "incomplete_value": true,
      "site": "004e84c4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004e84a8",
      "incomplete_value": true,
      "site": "004e84b4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "004e8430",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004e8480",
      "PARAM",
      [
        "storage",
        "002ae903",
        null,
        "string"
      ]
    ],
    [
      "004e84b4",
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
      "004e8430",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004e8480",
      "PARAM",
      [
        "storage",
        "002ae878",
        null,
        "string"
      ]
    ],
    [
      "004e84b4",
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

- 旧版 [`004e8420`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e8/004e83b8.md#insn-004e8420) · [`004e8430`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e8/004e83b8.md#insn-004e8430) · [`004e8478`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e8/004e83b8.md#insn-004e8478)
- 新版 [`004e8430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e8/004e83c8.md#insn-004e8430) · [`004e8440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e8/004e83c8.md#insn-004e8440) · [`004e8488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e8/004e83c8.md#insn-004e8488)

~~~diff
- 004e8420 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:7d8:8"]]
- 004e8420 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004e8430 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:a68:8"]]
+ 004e8430 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004e8420 bytes 29ed43f9
+ 004e8430 bytes 293545f9
- 004e8430 ["COPY", "register:0:8", ["register:4048:8"]]
- 004e8430 ["INT_ADD", "register:40f0:8", ["const:4e8430:8", "const:4:8"]]
- 004e8430 ["CALLIND", null, ["register:0:8"]]
+ 004e8440 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004e8440 ["INT_ADD", "register:40f0:8", ["const:4e8440:8", "const:4:8"]]
+ 004e8440 ["CALLIND", null, ["register:0:8"]]
- 004e8430 bytes 20013fd6
+ 004e8440 bytes 20013fd6
- 004e8478 ["INT_ADD", "register:40f0:8", ["const:4e8478:8", "const:4:8"]]
- 004e8478 ["CALL", null, ["callee:0043e148:8"]]
+ 004e8488 ["INT_ADD", "register:40f0:8", ["const:4e8488:8", "const:4:8"]]
+ 004e8488 ["CALL", null, ["callee:0043e148:8"]]
- 004e8478 bytes 3057fd97
+ 004e8488 bytes 3057fd97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2f7697b754a94b6be95bee301578c05c"></a>

### [`004e8518`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e8/004e8518.md) → [`004e8528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e8/004e8528.md) _ZN5Botan15load_public_keyERKNS_19AlgorithmIdentifierERKNSt6__ndk16vectorIhNS3_9allocatorIhEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a610.md) · 呼出先 16件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00547ecc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00547/00547ecc.md) [`00547ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00547/00547ed0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`00c5a8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a8a0.md) · 呼出先 16件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00547edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547edc.md) [`00547ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547ee0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.06% / 新版 97.06%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004e8568",
      "incomplete_value": false,
      "site": "004e8570",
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
      "definition_site": "004e8558",
      "incomplete_value": false,
      "site": "004e8560",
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
    "ordinal": 8,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004e873c",
      "incomplete_value": true,
      "site": "004e8748",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004e872c",
      "incomplete_value": true,
      "site": "004e8738",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 13,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004e8738",
      "incomplete_value": false,
      "site": "004e8748",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004e8728",
      "incomplete_value": false,
      "site": "004e8738",
      "value": [
        "leaf",
        "const:535bc8:8"
      ]
    },
    "ordinal": 13,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004e8570",
      "DATA",
      [
        "storage",
        "00c6b750",
        null,
        "undefined *"
      ]
    ],
    [
      "004e85b4",
      "READ",
      [
        "storage",
        "00c6b770",
        null,
        "pointer"
      ]
    ],
    [
      "004e85b4",
      "READ",
      [
        "storage",
        "00c6b778",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004e8570",
      "DATA",
      [
        "storage",
        "00c6b9e0",
        null,
        "undefined *"
      ]
    ],
    [
      "004e85b4",
      "READ",
      [
        "storage",
        "00c6ba00",
        null,
        "pointer"
      ]
    ],
    [
      "004e85b4",
      "READ",
      [
        "storage",
        "00c6ba08",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004e8550`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e8/004e8518.md#insn-004e8550) · [`004e8728`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e8/004e8518.md#insn-004e8728) · [`004e8738`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e8/004e8518.md#insn-004e8738)
- 新版 [`004e8560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e8/004e8528.md#insn-004e8560) · [`004e8738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e8/004e8528.md#insn-004e8738) · [`004e8748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e8/004e8528.md#insn-004e8748)

~~~diff
- 004e8550 ["INT_ADD", "register:40f0:8", ["const:4e8550:8", "const:4:8"]]
- 004e8550 ["CALL", null, ["callee:00c59be0:8"]]
+ 004e8560 ["INT_ADD", "register:40f0:8", ["const:4e8560:8", "const:4:8"]]
+ 004e8560 ["CALL", null, ["callee:00c59be0:8"]]
- 004e8550 bytes 00c51d94
+ 004e8560 bytes a0c51d94
- 004e8728 ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004e8738 ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004e8728 bytes 02a52610
+ 004e8738 bytes 02a52610
- 004e8738 ["INT_ADD", "register:40f0:8", ["const:4e8738:8", "const:4:8"]]
- 004e8738 ["CALL", null, ["callee:00c59240:8"]]
+ 004e8748 ["INT_ADD", "register:40f0:8", ["const:4e8748:8", "const:4:8"]]
+ 004e8748 ["CALL", null, ["callee:00c59240:8"]]
- 004e8738 bytes 1ec21d94
+ 004e8748 bytes bec21d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-48e8e64ac2de0eece20bddfae9f84034"></a>

### [`004e88e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e8/004e88e8.md) → [`004e88f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e8/004e88f8.md) _ZN5Botan13RSA_PublicKeyC1ERKNS_19AlgorithmIdentifierERKNSt6__ndk16vectorIhNS4_9allocatorIhEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a620`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a620.md) · 呼出先 7件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59700.md) [`00c597a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c597a0.md) [`00c597b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c597b0.md) [`00c59920`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59920.md)
- 新版 呼出元 1件 [`00c5a8b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a8b0.md) · 呼出先 7件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`00c59a30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59a30.md) [`00c59a40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59a40.md) [`00c59bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59bb0.md)

変更の種類 call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.86% / 新版 91.86%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004e8928",
      "incomplete_value": true,
      "site": "004e8930",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004e8918",
      "incomplete_value": true,
      "site": "004e8920",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:80:8"
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004e89d8",
      "incomplete_value": true,
      "site": "004e89d8",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004e89c8",
      "incomplete_value": true,
      "site": "004e89c8",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 6,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004e8a1c",
      "incomplete_value": true,
      "site": "004e8a1c",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004e8a0c",
      "incomplete_value": true,
      "site": "004e8a0c",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 9,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004e8918",
      "READ",
      [
        "storage",
        "00c9c078",
        null,
        "pointer"
      ]
    ],
    [
      "004e8930",
      "DATA",
      [
        "storage",
        "00c68148",
        null,
        "undefined1[240]"
      ]
    ],
    [
      "004e89c8",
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
      "004e8918",
      "READ",
      [
        "storage",
        "00c9c308",
        null,
        "pointer"
      ]
    ],
    [
      "004e8930",
      "DATA",
      [
        "storage",
        "00c683d8",
        null,
        "undefined1[240]"
      ]
    ],
    [
      "004e89c8",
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

- 旧版 [`004e89b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e8/004e88e8.md#insn-004e89b8) · [`004e89c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e8/004e88e8.md#insn-004e89c8) · [`004e89fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e8/004e88e8.md#insn-004e89fc)
- 新版 [`004e89c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e8/004e88f8.md#insn-004e89c8) · [`004e89d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e8/004e88f8.md#insn-004e89d8) · [`004e8a0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e8/004e88f8.md#insn-004e8a0c)

~~~diff
- 004e89b8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:7d8:8"]]
- 004e89b8 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004e89c8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a68:8"]]
+ 004e89c8 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004e89b8 bytes 89ee43f9
+ 004e89c8 bytes 893645f9
- 004e89c8 ["COPY", "register:0:8", ["register:4048:8"]]
- 004e89c8 ["INT_ADD", "register:40f0:8", ["const:4e89c8:8", "const:4:8"]]
- 004e89c8 ["CALLIND", null, ["register:0:8"]]
+ 004e89d8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004e89d8 ["INT_ADD", "register:40f0:8", ["const:4e89d8:8", "const:4:8"]]
+ 004e89d8 ["CALLIND", null, ["register:0:8"]]
- 004e89c8 bytes 20013fd6
+ 004e89d8 bytes 20013fd6
- 004e89fc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:7d8:8"]]
- 004e89fc ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004e8a0c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a68:8"]]
+ 004e8a0c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004e89fc bytes 89ee43f9
+ 004e8a0c bytes 893645f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b06793c1cafcdd008cffa0d254251fa8"></a>

### [`004e8a94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e8/004e8a94.md) → [`004e8aa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e8/004e8aa4.md) _ZN5Botan16load_private_keyERKNS_19AlgorithmIdentifierERKNSt6__ndk16vectorIhNS_16secure_allocatorIhEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a630`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a630.md) · 呼出先 12件 [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md)
- 新版 呼出元 1件 [`00c5a8c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a8c0.md) · 呼出先 12件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.27% / 新版 97.27%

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
      "definition_site": "004e8b98",
      "incomplete_value": false,
      "site": "004e8ba4",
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
            "const:b92:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004e8b88",
      "incomplete_value": false,
      "site": "004e8b94",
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
            "const:c1d:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004e8bec",
      "incomplete_value": true,
      "site": "004e8bf8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004e8bdc",
      "incomplete_value": true,
      "site": "004e8be8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004e8be8",
      "incomplete_value": false,
      "site": "004e8bf8",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004e8bd8",
      "incomplete_value": false,
      "site": "004e8be8",
      "value": [
        "leaf",
        "const:535bc8:8"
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
      "004e8b98",
      "PARAM",
      [
        "storage",
        "002b0c1d",
        null,
        "string"
      ]
    ],
    [
      "004e8be8",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004e8bec",
      "READ",
      [
        "storage",
        "00c9bdf0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004e8b98",
      "PARAM",
      [
        "storage",
        "002b0b92",
        null,
        "string"
      ]
    ],
    [
      "004e8be8",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004e8bec",
      "READ",
      [
        "storage",
        "00c9c080",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004e8b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e8/004e8a94.md#insn-004e8b94) · [`004e8bd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e8/004e8a94.md#insn-004e8bd8) · [`004e8be8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e8/004e8a94.md#insn-004e8be8)
- 新版 [`004e8ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e8/004e8aa4.md#insn-004e8ba4) · [`004e8be8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e8/004e8aa4.md#insn-004e8be8) · [`004e8bf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e8/004e8aa4.md#insn-004e8bf8)

~~~diff
- 004e8b94 ["INT_ADD", "register:40f0:8", ["const:4e8b94:8", "const:4:8"]]
- 004e8b94 ["CALL", null, ["callee:00c59290:8"]]
+ 004e8ba4 ["INT_ADD", "register:40f0:8", ["const:4e8ba4:8", "const:4:8"]]
+ 004e8ba4 ["CALL", null, ["callee:00c59290:8"]]
- 004e8b94 bytes 1bc11d94
+ 004e8ba4 bytes bbc11d94
- 004e8bd8 ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004e8be8 ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004e8bd8 bytes 827f2610
+ 004e8be8 bytes 827f2610
- 004e8be8 ["INT_ADD", "register:40f0:8", ["const:4e8be8:8", "const:4:8"]]
- 004e8be8 ["CALL", null, ["callee:00c59240:8"]]
+ 004e8bf8 ["INT_ADD", "register:40f0:8", ["const:4e8bf8:8", "const:4:8"]]
+ 004e8bf8 ["CALL", null, ["callee:00c59240:8"]]
- 004e8be8 bytes f2c01d94
+ 004e8bf8 bytes 92c11d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1f65728bc77a4d4e0388573365bf125e"></a>

### [`004e8d00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e8/004e8d00.md) → [`004e8d10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e8/004e8d10.md) _ZN5Botan14RSA_PrivateKeyC1ERKNS_19AlgorithmIdentifierERKNSt6__ndk16vectorIhNS_16secure_allocatorIhEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5a640`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a640.md) · 呼出先 14件 [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md)
- 新版 呼出元 1件 [`00c5a8d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a8d0.md) · 呼出先 14件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 91.71% / 新版 91.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `call_target` 2件, `store_value` 4件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004e8d80",
      "incomplete_value": true,
      "site": "004e8d80",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:1a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004e8d70",
      "incomplete_value": true,
      "site": "004e8d70",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:1a0:8"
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
      "definition_site": "004e8d5c",
      "incomplete_value": true,
      "site": "004e8d9c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004e8d4c",
      "incomplete_value": true,
      "site": "004e8d8c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:80:8"
          ]
        ]
      ]
    },
    "ordinal": 24,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004e8e14",
      "incomplete_value": true,
      "site": "004e8e30",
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
                "const:dc6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004e8e04",
      "incomplete_value": true,
      "site": "004e8e20",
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
                "const:ee5:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 51,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004e8d3c",
      "READ",
      [
        "storage",
        "00c9c080",
        null,
        "pointer"
      ]
    ],
    [
      "004e8d80",
      "DATA",
      [
        "storage",
        "00c68358",
        null,
        "undefined1[528]"
      ]
    ],
    [
      "004e8d9c",
      "DATA",
      [
        "storage",
        "00c68238",
        null,
        "undefined1[528]"
      ]
    ]
  ],
  "added": [
    [
      "004e8d3c",
      "READ",
      [
        "storage",
        "00c9c310",
        null,
        "pointer"
      ]
    ],
    [
      "004e8d80",
      "DATA",
      [
        "storage",
        "00c685e8",
        null,
        "undefined1[528]"
      ]
    ],
    [
      "004e8d9c",
      "DATA",
      [
        "storage",
        "00c684c8",
        null,
        "undefined1[528]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004e8efc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e8/004e8d00.md#insn-004e8efc) · [`004e8f0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e8/004e8d00.md#insn-004e8f0c) · [`004e8f40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e8/004e8d00.md#insn-004e8f40)
- 新版 [`004e8f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e8/004e8d10.md#insn-004e8f0c) · [`004e8f1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e8/004e8d10.md#insn-004e8f1c) · [`004e8f50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e8/004e8d10.md#insn-004e8f50)

~~~diff
- 004e8efc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:7d8:8"]]
- 004e8efc ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004e8f0c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a68:8"]]
+ 004e8f0c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004e8efc bytes 89ee43f9
+ 004e8f0c bytes 893645f9
- 004e8f0c ["COPY", "register:0:8", ["register:4048:8"]]
- 004e8f0c ["INT_ADD", "register:40f0:8", ["const:4e8f0c:8", "const:4:8"]]
- 004e8f0c ["CALLIND", null, ["register:0:8"]]
+ 004e8f1c ["COPY", "register:0:8", ["register:4048:8"]]
+ 004e8f1c ["INT_ADD", "register:40f0:8", ["const:4e8f1c:8", "const:4:8"]]
+ 004e8f1c ["CALLIND", null, ["register:0:8"]]
- 004e8f0c bytes 20013fd6
+ 004e8f1c bytes 20013fd6
- 004e8f40 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:7d8:8"]]
- 004e8f40 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004e8f50 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a68:8"]]
+ 004e8f50 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004e8f40 bytes 89ee43f9
+ 004e8f50 bytes 893645f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-25e8895d75289fae88568111561c11a1"></a>

### [`004e9160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e9/004e9160.md) → [`004e9170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e9/004e9170.md) _ZN5Botan14RSA_PrivateKeyC1ERNS_21RandomNumberGeneratorEmm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a650.md) · 呼出先 17件 [`004a6bac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a6/004a6bac.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 1件 [`00c5a8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a8e0.md) · 呼出先 17件 [`004a6bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a6/004a6bbc.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.41% / 新版 98.41%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `store_value` 2件

アドレスに依存する影響 `call_argument_candidate` 2件, `call_target` 17件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004e91c0",
      "incomplete_value": true,
      "site": "004e91c8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004e91b0",
      "incomplete_value": true,
      "site": "004e91b8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:80:8"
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
      "definition_site": "004e91e0",
      "incomplete_value": true,
      "site": "004e91e0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:1a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004e91d0",
      "incomplete_value": true,
      "site": "004e91d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:1a0:8"
          ]
        ]
      ]
    },
    "ordinal": 17,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004e92e0",
      "incomplete_value": true,
      "site": "004e92e0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004e92d0",
      "incomplete_value": true,
      "site": "004e92d0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "004e91ac",
      "READ",
      [
        "storage",
        "00c9c080",
        null,
        "pointer"
      ]
    ],
    [
      "004e91c8",
      "DATA",
      [
        "storage",
        "00c68238",
        null,
        "undefined1[528]"
      ]
    ],
    [
      "004e91e0",
      "DATA",
      [
        "storage",
        "00c68358",
        null,
        "undefined1[528]"
      ]
    ]
  ],
  "added": [
    [
      "004e91ac",
      "READ",
      [
        "storage",
        "00c9c310",
        null,
        "pointer"
      ]
    ],
    [
      "004e91c8",
      "DATA",
      [
        "storage",
        "00c684c8",
        null,
        "undefined1[528]"
      ]
    ],
    [
      "004e91e0",
      "DATA",
      [
        "storage",
        "00c685e8",
        null,
        "undefined1[528]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004e92c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e9/004e9160.md#insn-004e92c0) · [`004e92d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e9/004e9160.md#insn-004e92d0) · [`004e9360`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e9/004e9160.md#insn-004e9360)
- 新版 [`004e92d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e9/004e9170.md#insn-004e92d0) · [`004e92e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e9/004e9170.md#insn-004e92e0) · [`004e9370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e9/004e9170.md#insn-004e9370)

~~~diff
- 004e92c0 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:7d8:8"]]
- 004e92c0 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004e92d0 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:a68:8"]]
+ 004e92d0 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004e92c0 bytes 29ed43f9
+ 004e92d0 bytes 293545f9
- 004e92d0 ["COPY", "register:0:8", ["register:4048:8"]]
- 004e92d0 ["INT_ADD", "register:40f0:8", ["const:4e92d0:8", "const:4:8"]]
- 004e92d0 ["CALLIND", null, ["register:0:8"]]
+ 004e92e0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004e92e0 ["INT_ADD", "register:40f0:8", ["const:4e92e0:8", "const:4:8"]]
+ 004e92e0 ["CALLIND", null, ["register:0:8"]]
- 004e92d0 bytes 20013fd6
+ 004e92e0 bytes 20013fd6
- 004e9360 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:7d8:8"]]
- 004e9360 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004e9370 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:a68:8"]]
+ 004e9370 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004e9360 bytes 29ed43f9
+ 004e9370 bytes 293545f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-22b38391ddc0a093d8d151e16b80c67b"></a>

### [`004ea584`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ea/004ea584.md) → [`004ea594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004ea594.md) FUN_004ea594

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md)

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
      "definition_site": "004ea5b0",
      "incomplete_value": true,
      "site": "004ea5b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004ea5a0",
      "incomplete_value": true,
      "site": "004ea5a0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "kind": "store_value",
    "new": {
      "definition_site": "004ea5e4",
      "incomplete_value": true,
      "site": "004ea5e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004ea5d4",
      "incomplete_value": true,
      "site": "004ea5d8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "004ea5a8",
      "READ",
      [
        "storage",
        "00c9be70",
        null,
        "pointer"
      ]
    ],
    [
      "004ea5b0",
      "DATA",
      [
        "storage",
        "00c684c8",
        null,
        "undefined1[40]"
      ]
    ],
    [
      "004ea5e0",
      "READ",
      [
        "storage",
        "00c9c090",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004ea5a8",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "004ea5b0",
      "DATA",
      [
        "storage",
        "00c68758",
        null,
        "undefined1[40]"
      ]
    ],
    [
      "004ea5e0",
      "READ",
      [
        "storage",
        "00c9c320",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004ea590`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ea/004ea584.md#insn-004ea590) · [`004ea5c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ea/004ea584.md#insn-004ea5c8) · [`004ea598`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ea/004ea584.md#insn-004ea598)
- 新版 [`004ea5a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004ea594.md#insn-004ea5a0) · [`004ea5d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004ea594.md#insn-004ea5d8) · [`004ea5a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004ea594.md#insn-004ea5a8)

~~~diff
- 004ea590 ["COPY", "register:4040:8", ["const:c9b000:8"]]
+ 004ea5a0 ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 004ea590 bytes 883d00b0
+ 004ea5a0 bytes 883d00d0
- 004ea5c8 ["INT_ADD", "register:40f0:8", ["const:4ea5c8:8", "const:4:8"]]
- 004ea5c8 ["CALL", null, ["callee:0043be90:8"]]
+ 004ea5d8 ["INT_ADD", "register:40f0:8", ["const:4ea5d8:8", "const:4:8"]]
+ 004ea5d8 ["CALL", null, ["callee:0043be90:8"]]
- 004ea5c8 bytes 2e46fd97
+ 004ea5d8 bytes 2e46fd97
- 004ea598 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e70:8"]]
- 004ea598 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004ea5a8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:100:8"]]
+ 004ea5a8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004ea598 bytes 083947f9
+ 004ea5a8 bytes 088140f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-72ffd6318623e174f5027311f783fe71"></a>

### [`004ea5fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ea/004ea5fc.md) → [`004ea60c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004ea60c.md) _ZNK5Botan11Private_Key16private_key_infoEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a680.md) · 呼出先 11件 [`00535ee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535ee0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59700.md) [`00c59750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59750.md)
- 新版 呼出元 1件 [`00c5a910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a910.md) · 呼出先 11件 [`00535ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535ef0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`00c599e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599e0.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 95.04% / 新版 95.04%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004ea698",
      "incomplete_value": true,
      "site": "004ea698",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004ea688",
      "incomplete_value": true,
      "site": "004ea688",
      "value": [
        "LOAD",
        "8",
        [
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
    "kind": "call_target",
    "new": {
      "definition_site": "004ea72c",
      "incomplete_value": true,
      "site": "004ea72c",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004ea71c",
      "incomplete_value": true,
      "site": "004ea71c",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:7d8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 11,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004ea7b8",
      "incomplete_value": true,
      "site": "004ea7b8",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004ea7a8",
      "incomplete_value": true,
      "site": "004ea7a8",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:7d8:8"
              ]
            ]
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
      "004ea688",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004ea71c",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004ea7a8",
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
      "004ea688",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004ea71c",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004ea7a8",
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

- 旧版 [`004ea678`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ea/004ea5fc.md#insn-004ea678) · [`004ea688`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ea/004ea5fc.md#insn-004ea688) · [`004ea70c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ea/004ea5fc.md#insn-004ea70c)
- 新版 [`004ea688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004ea60c.md#insn-004ea688) · [`004ea698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004ea60c.md#insn-004ea698) · [`004ea71c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004ea60c.md#insn-004ea71c)

~~~diff
- 004ea678 ["INT_ADD", "tmp:0:8", ["register:40b8:8", "const:7d8:8"]]
- 004ea678 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004ea688 ["INT_ADD", "tmp:0:8", ["register:40b8:8", "const:a68:8"]]
+ 004ea688 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004ea678 bytes e9ee43f9
+ 004ea688 bytes e93645f9
- 004ea688 ["COPY", "register:0:8", ["register:4048:8"]]
- 004ea688 ["INT_ADD", "register:40f0:8", ["const:4ea688:8", "const:4:8"]]
- 004ea688 ["CALLIND", null, ["register:0:8"]]
+ 004ea698 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004ea698 ["INT_ADD", "register:40f0:8", ["const:4ea698:8", "const:4:8"]]
+ 004ea698 ["CALLIND", null, ["register:0:8"]]
- 004ea688 bytes 20013fd6
+ 004ea698 bytes 20013fd6
- 004ea70c ["INT_ADD", "tmp:0:8", ["register:40b8:8", "const:7d8:8"]]
- 004ea70c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004ea71c ["INT_ADD", "tmp:0:8", ["register:40b8:8", "const:a68:8"]]
+ 004ea71c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004ea70c bytes e9ee43f9
+ 004ea71c bytes e93645f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1a7a97b7df2a7a3d9bf9d7ca1cbd3781"></a>

### [`004ea9c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ea/004ea9c8.md) → [`004ea9d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004ea9d8.md) _ZNK5Botan10Public_Key20create_encryption_opERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.44% / 新版 93.44%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004eaa60",
      "incomplete_value": true,
      "site": "004eaa60",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004eaa50",
      "incomplete_value": true,
      "site": "004eaa50",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004eaa98",
      "incomplete_value": true,
      "site": "004eaa9c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004eaa88",
      "incomplete_value": true,
      "site": "004eaa8c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004eaabc",
      "incomplete_value": true,
      "site": "004eaac4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004eaaac",
      "incomplete_value": true,
      "site": "004eaab4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004eaa4c",
      "READ",
      [
        "storage",
        "00c9be70",
        null,
        "pointer"
      ]
    ],
    [
      "004eaa60",
      "DATA",
      [
        "storage",
        "00c684c8",
        null,
        "undefined1[40]"
      ]
    ],
    [
      "004eaa94",
      "READ",
      [
        "storage",
        "00c9c090",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004eaa4c",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "004eaa60",
      "DATA",
      [
        "storage",
        "00c68758",
        null,
        "undefined1[40]"
      ]
    ],
    [
      "004eaa94",
      "READ",
      [
        "storage",
        "00c9c320",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004eaa7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ea/004ea9c8.md#insn-004eaa7c) · [`004eaab4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ea/004ea9c8.md#insn-004eaab4) · [`004ea9f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ea/004ea9c8.md#insn-004ea9f4)
- 新版 [`004eaa8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004ea9d8.md#insn-004eaa8c) · [`004eaac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004ea9d8.md#insn-004eaac4) · [`004eaa04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004ea9d8.md#insn-004eaa04)

~~~diff
- 004eaa7c ["INT_ADD", "register:40f0:8", ["const:4eaa7c:8", "const:4:8"]]
- 004eaa7c ["CALL", null, ["callee:0043be90:8"]]
+ 004eaa8c ["INT_ADD", "register:40f0:8", ["const:4eaa8c:8", "const:4:8"]]
+ 004eaa8c ["CALL", null, ["callee:0043be90:8"]]
- 004eaa7c bytes 0145fd97
+ 004eaa8c bytes 0145fd97
- 004eaab4 ["INT_ADD", "register:40f0:8", ["const:4eaab4:8", "const:4:8"]]
- 004eaab4 ["CALL", null, ["callee:00c59240:8"]]
+ 004eaac4 ["INT_ADD", "register:40f0:8", ["const:4eaac4:8", "const:4:8"]]
+ 004eaac4 ["CALL", null, ["callee:00c59240:8"]]
- 004eaab4 bytes 3fb91d94
+ 004eaac4 bytes dfb91d94
- 004ea9f4 ["INT_ADD", "register:40f0:8", ["const:4ea9f4:8", "const:4:8"]]
- 004ea9f4 ["CALL", null, ["callee:00c59220:8"]]
+ 004eaa04 ["INT_ADD", "register:40f0:8", ["const:4eaa04:8", "const:4:8"]]
+ 004eaa04 ["CALL", null, ["callee:00c59220:8"]]
- 004ea9f4 bytes 67b91d94
+ 004eaa04 bytes 07ba1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a9a912bb0f0fd01dd5b521e7ca3a81e0"></a>

### [`004eab4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ea/004eab4c.md) → [`004eab5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004eab5c.md) _ZNK5Botan10Public_Key24create_kem_encryption_opERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9allocator

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.80% / 新版 91.80%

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
      "definition_site": "004eabe4",
      "incomplete_value": true,
      "site": "004eabe4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004eabd4",
      "incomplete_value": true,
      "site": "004eabd4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004eac1c",
      "incomplete_value": true,
      "site": "004eac20",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004eac0c",
      "incomplete_value": true,
      "site": "004eac10",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004eaba8",
      "incomplete_value": false,
      "site": "004eabb0",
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
            "const:aec:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004eab98",
      "incomplete_value": false,
      "site": "004eaba0",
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
            "const:b77:8"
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
      "004eaba8",
      "PARAM",
      [
        "storage",
        "002b3b77",
        null,
        "string"
      ]
    ],
    [
      "004eabd0",
      "READ",
      [
        "storage",
        "00c9be70",
        null,
        "pointer"
      ]
    ],
    [
      "004eabe4",
      "DATA",
      [
        "storage",
        "00c684c8",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "004eaba8",
      "PARAM",
      [
        "storage",
        "002b3aec",
        null,
        "string"
      ]
    ],
    [
      "004eabd0",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "004eabe4",
      "DATA",
      [
        "storage",
        "00c68758",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004eab90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ea/004eab4c.md#insn-004eab90) · [`004eaba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ea/004eab4c.md#insn-004eaba0) · [`004eac00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ea/004eab4c.md#insn-004eac00)
- 新版 [`004eaba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004eab5c.md#insn-004eaba0) · [`004eabb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004eab5c.md#insn-004eabb0) · [`004eac10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004eab5c.md#insn-004eac10)

~~~diff
- 004eab90 ["COPY", "register:0:8", ["register:4048:8"]]
- 004eab90 ["INT_ADD", "register:40f0:8", ["const:4eab90:8", "const:4:8"]]
- 004eab90 ["CALLIND", null, ["register:0:8"]]
+ 004eaba0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004eaba0 ["INT_ADD", "register:40f0:8", ["const:4eaba0:8", "const:4:8"]]
+ 004eaba0 ["CALLIND", null, ["register:0:8"]]
- 004eab90 bytes 20013fd6
+ 004eaba0 bytes 20013fd6
- 004eaba0 ["INT_ADD", "register:40f0:8", ["const:4eaba0:8", "const:4:8"]]
- 004eaba0 ["CALL", null, ["callee:00c592a0:8"]]
+ 004eabb0 ["INT_ADD", "register:40f0:8", ["const:4eabb0:8", "const:4:8"]]
+ 004eabb0 ["CALL", null, ["callee:00c592a0:8"]]
- 004eaba0 bytes 1cb91d94
+ 004eabb0 bytes bcb91d94
- 004eac00 ["INT_ADD", "register:40f0:8", ["const:4eac00:8", "const:4:8"]]
- 004eac00 ["CALL", null, ["callee:0043be90:8"]]
+ 004eac10 ["INT_ADD", "register:40f0:8", ["const:4eac10:8", "const:4:8"]]
+ 004eac10 ["CALL", null, ["callee:0043be90:8"]]
- 004eac00 bytes a044fd97
+ 004eac10 bytes a044fd97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7109502a58354c11df3ac36c060a2c4d"></a>

### [`004eacd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ea/004eacd0.md) → [`004eace0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004eace0.md) _ZNK5Botan10Public_Key22create_verification_opERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.80% / 新版 91.80%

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
      "definition_site": "004ead68",
      "incomplete_value": true,
      "site": "004ead68",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004ead58",
      "incomplete_value": true,
      "site": "004ead58",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004eada0",
      "incomplete_value": true,
      "site": "004eada4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004ead90",
      "incomplete_value": true,
      "site": "004ead94",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004ead2c",
      "incomplete_value": false,
      "site": "004ead34",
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
            "const:629:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004ead1c",
      "incomplete_value": false,
      "site": "004ead24",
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
            "const:741:8"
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
      "004ead2c",
      "PARAM",
      [
        "storage",
        "002a6741",
        null,
        "string"
      ]
    ],
    [
      "004ead54",
      "READ",
      [
        "storage",
        "00c9be70",
        null,
        "pointer"
      ]
    ],
    [
      "004ead68",
      "DATA",
      [
        "storage",
        "00c684c8",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "004ead2c",
      "PARAM",
      [
        "storage",
        "002a6629",
        null,
        "string"
      ]
    ],
    [
      "004ead54",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "004ead68",
      "DATA",
      [
        "storage",
        "00c68758",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004ead14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ea/004eacd0.md#insn-004ead14) · [`004ead24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ea/004eacd0.md#insn-004ead24) · [`004ead84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ea/004eacd0.md#insn-004ead84)
- 新版 [`004ead24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004eace0.md#insn-004ead24) · [`004ead34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004eace0.md#insn-004ead34) · [`004ead94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004eace0.md#insn-004ead94)

~~~diff
- 004ead14 ["COPY", "register:0:8", ["register:4048:8"]]
- 004ead14 ["INT_ADD", "register:40f0:8", ["const:4ead14:8", "const:4:8"]]
- 004ead14 ["CALLIND", null, ["register:0:8"]]
+ 004ead24 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004ead24 ["INT_ADD", "register:40f0:8", ["const:4ead24:8", "const:4:8"]]
+ 004ead24 ["CALLIND", null, ["register:0:8"]]
- 004ead14 bytes 20013fd6
+ 004ead24 bytes 20013fd6
- 004ead24 ["INT_ADD", "register:40f0:8", ["const:4ead24:8", "const:4:8"]]
- 004ead24 ["CALL", null, ["callee:00c592a0:8"]]
+ 004ead34 ["INT_ADD", "register:40f0:8", ["const:4ead34:8", "const:4:8"]]
+ 004ead34 ["CALL", null, ["callee:00c592a0:8"]]
- 004ead24 bytes bbb81d94
+ 004ead34 bytes 5bb91d94
- 004ead84 ["INT_ADD", "register:40f0:8", ["const:4ead84:8", "const:4:8"]]
- 004ead84 ["CALL", null, ["callee:0043be90:8"]]
+ 004ead94 ["INT_ADD", "register:40f0:8", ["const:4ead94:8", "const:4:8"]]
+ 004ead94 ["CALL", null, ["callee:0043be90:8"]]
- 004ead84 bytes 3f44fd97
+ 004ead94 bytes 3f44fd97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bf4771453277cc8d31d1fafd680ebbe4"></a>

### [`004eae54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ea/004eae54.md) → [`004eae64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004eae64.md) _ZNK5Botan11Private_Key20create_decryption_opERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.06% / 新版 92.06%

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
      "definition_site": "004eaef4",
      "incomplete_value": true,
      "site": "004eaef4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004eaee4",
      "incomplete_value": true,
      "site": "004eaee4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004eaf2c",
      "incomplete_value": true,
      "site": "004eaf30",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004eaf1c",
      "incomplete_value": true,
      "site": "004eaf20",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004eaeb8",
      "incomplete_value": false,
      "site": "004eaec0",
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
            "const:b0d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004eaea8",
      "incomplete_value": false,
      "site": "004eaeb0",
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
            "const:b98:8"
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
      "004eaeb8",
      "PARAM",
      [
        "storage",
        "002b3b98",
        null,
        "string"
      ]
    ],
    [
      "004eaee0",
      "READ",
      [
        "storage",
        "00c9be70",
        null,
        "pointer"
      ]
    ],
    [
      "004eaef4",
      "DATA",
      [
        "storage",
        "00c684c8",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "004eaeb8",
      "PARAM",
      [
        "storage",
        "002b3b0d",
        null,
        "string"
      ]
    ],
    [
      "004eaee0",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "004eaef4",
      "DATA",
      [
        "storage",
        "00c68758",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004eaea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ea/004eae54.md#insn-004eaea0) · [`004eaeb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ea/004eae54.md#insn-004eaeb0) · [`004eaf10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ea/004eae54.md#insn-004eaf10)
- 新版 [`004eaeb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004eae64.md#insn-004eaeb0) · [`004eaec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004eae64.md#insn-004eaec0) · [`004eaf20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004eae64.md#insn-004eaf20)

~~~diff
- 004eaea0 ["COPY", "register:0:8", ["register:4050:8"]]
- 004eaea0 ["INT_ADD", "register:40f0:8", ["const:4eaea0:8", "const:4:8"]]
- 004eaea0 ["CALLIND", null, ["register:0:8"]]
+ 004eaeb0 ["COPY", "register:0:8", ["register:4050:8"]]
+ 004eaeb0 ["INT_ADD", "register:40f0:8", ["const:4eaeb0:8", "const:4:8"]]
+ 004eaeb0 ["CALLIND", null, ["register:0:8"]]
- 004eaea0 bytes 40013fd6
+ 004eaeb0 bytes 40013fd6
- 004eaeb0 ["INT_ADD", "register:40f0:8", ["const:4eaeb0:8", "const:4:8"]]
- 004eaeb0 ["CALL", null, ["callee:00c592a0:8"]]
+ 004eaec0 ["INT_ADD", "register:40f0:8", ["const:4eaec0:8", "const:4:8"]]
+ 004eaec0 ["CALL", null, ["callee:00c592a0:8"]]
- 004eaeb0 bytes 58b81d94
+ 004eaec0 bytes f8b81d94
- 004eaf10 ["INT_ADD", "register:40f0:8", ["const:4eaf10:8", "const:4:8"]]
- 004eaf10 ["CALL", null, ["callee:0043be90:8"]]
+ 004eaf20 ["INT_ADD", "register:40f0:8", ["const:4eaf20:8", "const:4:8"]]
+ 004eaf20 ["CALL", null, ["callee:0043be90:8"]]
- 004eaf10 bytes dc43fd97
+ 004eaf20 bytes dc43fd97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bd931b6b5e0a4d177c8c7919f3ea0380"></a>

### [`004eafe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ea/004eafe0.md) → [`004eaff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004eaff0.md) _ZNK5Botan11Private_Key24create_kem_decryption_opERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9allocato

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.06% / 新版 92.06%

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
      "definition_site": "004eb080",
      "incomplete_value": true,
      "site": "004eb080",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004eb070",
      "incomplete_value": true,
      "site": "004eb070",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004eb0b8",
      "incomplete_value": true,
      "site": "004eb0bc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004eb0a8",
      "incomplete_value": true,
      "site": "004eb0ac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004eb044",
      "incomplete_value": false,
      "site": "004eb04c",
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
            "const:27a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004eb034",
      "incomplete_value": false,
      "site": "004eb03c",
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
            "const:31d:8"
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
      "004eb044",
      "PARAM",
      [
        "storage",
        "002ba31d",
        null,
        "string"
      ]
    ],
    [
      "004eb06c",
      "READ",
      [
        "storage",
        "00c9be70",
        null,
        "pointer"
      ]
    ],
    [
      "004eb080",
      "DATA",
      [
        "storage",
        "00c684c8",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "004eb044",
      "PARAM",
      [
        "storage",
        "002ba27a",
        null,
        "string"
      ]
    ],
    [
      "004eb06c",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "004eb080",
      "DATA",
      [
        "storage",
        "00c68758",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004eb02c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ea/004eafe0.md#insn-004eb02c) · [`004eb03c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ea/004eafe0.md#insn-004eb03c) · [`004eb09c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ea/004eafe0.md#insn-004eb09c)
- 新版 [`004eb03c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004eaff0.md#insn-004eb03c) · [`004eb04c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004eaff0.md#insn-004eb04c) · [`004eb0ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004eaff0.md#insn-004eb0ac)

~~~diff
- 004eb02c ["COPY", "register:0:8", ["register:4050:8"]]
- 004eb02c ["INT_ADD", "register:40f0:8", ["const:4eb02c:8", "const:4:8"]]
- 004eb02c ["CALLIND", null, ["register:0:8"]]
+ 004eb03c ["COPY", "register:0:8", ["register:4050:8"]]
+ 004eb03c ["INT_ADD", "register:40f0:8", ["const:4eb03c:8", "const:4:8"]]
+ 004eb03c ["CALLIND", null, ["register:0:8"]]
- 004eb02c bytes 40013fd6
+ 004eb03c bytes 40013fd6
- 004eb03c ["INT_ADD", "register:40f0:8", ["const:4eb03c:8", "const:4:8"]]
- 004eb03c ["CALL", null, ["callee:00c592a0:8"]]
+ 004eb04c ["INT_ADD", "register:40f0:8", ["const:4eb04c:8", "const:4:8"]]
+ 004eb04c ["CALL", null, ["callee:00c592a0:8"]]
- 004eb03c bytes f5b71d94
+ 004eb04c bytes 95b81d94
- 004eb09c ["INT_ADD", "register:40f0:8", ["const:4eb09c:8", "const:4:8"]]
- 004eb09c ["CALL", null, ["callee:0043be90:8"]]
+ 004eb0ac ["INT_ADD", "register:40f0:8", ["const:4eb0ac:8", "const:4:8"]]
+ 004eb0ac ["CALL", null, ["callee:0043be90:8"]]
- 004eb09c bytes 7943fd97
+ 004eb0ac bytes 7943fd97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-150ced1b22ffa4198bd49f6068f1521e"></a>

### [`004eb16c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004eb/004eb16c.md) → [`004eb17c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004eb17c.md) _ZNK5Botan11Private_Key19create_signature_opERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.06% / 新版 92.06%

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
      "definition_site": "004eb20c",
      "incomplete_value": true,
      "site": "004eb20c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004eb1fc",
      "incomplete_value": true,
      "site": "004eb1fc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004eb244",
      "incomplete_value": true,
      "site": "004eb248",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004eb234",
      "incomplete_value": true,
      "site": "004eb238",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004eb1d0",
      "incomplete_value": false,
      "site": "004eb1d8",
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
            "const:283:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004eb1c0",
      "incomplete_value": false,
      "site": "004eb1c8",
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
            "const:317:8"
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
      "004eb1d0",
      "PARAM",
      [
        "storage",
        "002b8317",
        null,
        "string"
      ]
    ],
    [
      "004eb1f8",
      "READ",
      [
        "storage",
        "00c9be70",
        null,
        "pointer"
      ]
    ],
    [
      "004eb20c",
      "DATA",
      [
        "storage",
        "00c684c8",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "004eb1d0",
      "PARAM",
      [
        "storage",
        "002b8283",
        null,
        "string"
      ]
    ],
    [
      "004eb1f8",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "004eb20c",
      "DATA",
      [
        "storage",
        "00c68758",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004eb1b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004eb/004eb16c.md#insn-004eb1b8) · [`004eb1c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004eb/004eb16c.md#insn-004eb1c8) · [`004eb228`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004eb/004eb16c.md#insn-004eb228)
- 新版 [`004eb1c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004eb17c.md#insn-004eb1c8) · [`004eb1d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004eb17c.md#insn-004eb1d8) · [`004eb238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004eb17c.md#insn-004eb238)

~~~diff
- 004eb1b8 ["COPY", "register:0:8", ["register:4050:8"]]
- 004eb1b8 ["INT_ADD", "register:40f0:8", ["const:4eb1b8:8", "const:4:8"]]
- 004eb1b8 ["CALLIND", null, ["register:0:8"]]
+ 004eb1c8 ["COPY", "register:0:8", ["register:4050:8"]]
+ 004eb1c8 ["INT_ADD", "register:40f0:8", ["const:4eb1c8:8", "const:4:8"]]
+ 004eb1c8 ["CALLIND", null, ["register:0:8"]]
- 004eb1b8 bytes 40013fd6
+ 004eb1c8 bytes 40013fd6
- 004eb1c8 ["INT_ADD", "register:40f0:8", ["const:4eb1c8:8", "const:4:8"]]
- 004eb1c8 ["CALL", null, ["callee:00c592a0:8"]]
+ 004eb1d8 ["INT_ADD", "register:40f0:8", ["const:4eb1d8:8", "const:4:8"]]
+ 004eb1d8 ["CALL", null, ["callee:00c592a0:8"]]
- 004eb1c8 bytes 92b71d94
+ 004eb1d8 bytes 32b81d94
- 004eb228 ["INT_ADD", "register:40f0:8", ["const:4eb228:8", "const:4:8"]]
- 004eb228 ["CALL", null, ["callee:0043be90:8"]]
+ 004eb238 ["INT_ADD", "register:40f0:8", ["const:4eb238:8", "const:4:8"]]
+ 004eb238 ["CALL", null, ["callee:0043be90:8"]]
- 004eb228 bytes 1643fd97
+ 004eb238 bytes 1643fd97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-be442e2b1d9fd2ff71c4455fccb7f34a"></a>

### [`004eb2f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004eb/004eb2f8.md) → [`004eb308`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004eb308.md) _ZNK5Botan11Private_Key23create_key_agreement_opERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9allocator

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.65% / 新版 93.65%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004eb398",
      "incomplete_value": true,
      "site": "004eb398",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004eb388",
      "incomplete_value": true,
      "site": "004eb388",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004eb3d0",
      "incomplete_value": true,
      "site": "004eb3d4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004eb3c0",
      "incomplete_value": true,
      "site": "004eb3c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004eb3f4",
      "incomplete_value": true,
      "site": "004eb3fc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004eb3e4",
      "incomplete_value": true,
      "site": "004eb3ec",
      "value": [
        "LOAD",
        "8",
        [
          [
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004eb384",
      "READ",
      [
        "storage",
        "00c9be70",
        null,
        "pointer"
      ]
    ],
    [
      "004eb398",
      "DATA",
      [
        "storage",
        "00c684c8",
        null,
        "undefined1[40]"
      ]
    ],
    [
      "004eb3cc",
      "READ",
      [
        "storage",
        "00c9c090",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004eb384",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "004eb398",
      "DATA",
      [
        "storage",
        "00c68758",
        null,
        "undefined1[40]"
      ]
    ],
    [
      "004eb3cc",
      "READ",
      [
        "storage",
        "00c9c320",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004eb3b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004eb/004eb2f8.md#insn-004eb3b4) · [`004eb3ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004eb/004eb2f8.md#insn-004eb3ec) · [`004eb324`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004eb/004eb2f8.md#insn-004eb324)
- 新版 [`004eb3c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004eb308.md#insn-004eb3c4) · [`004eb3fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004eb308.md#insn-004eb3fc) · [`004eb334`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004eb308.md#insn-004eb334)

~~~diff
- 004eb3b4 ["INT_ADD", "register:40f0:8", ["const:4eb3b4:8", "const:4:8"]]
- 004eb3b4 ["CALL", null, ["callee:0043be90:8"]]
+ 004eb3c4 ["INT_ADD", "register:40f0:8", ["const:4eb3c4:8", "const:4:8"]]
+ 004eb3c4 ["CALL", null, ["callee:0043be90:8"]]
- 004eb3b4 bytes b342fd97
+ 004eb3c4 bytes b342fd97
- 004eb3ec ["INT_ADD", "register:40f0:8", ["const:4eb3ec:8", "const:4:8"]]
- 004eb3ec ["CALL", null, ["callee:00c59240:8"]]
+ 004eb3fc ["INT_ADD", "register:40f0:8", ["const:4eb3fc:8", "const:4:8"]]
+ 004eb3fc ["CALL", null, ["callee:00c59240:8"]]
- 004eb3ec bytes f1b61d94
+ 004eb3fc bytes 91b71d94
- 004eb324 ["INT_ADD", "register:40f0:8", ["const:4eb324:8", "const:4:8"]]
- 004eb324 ["CALL", null, ["callee:00c59220:8"]]
+ 004eb334 ["INT_ADD", "register:40f0:8", ["const:4eb334:8", "const:4:8"]]
+ 004eb334 ["CALL", null, ["callee:00c59220:8"]]
- 004eb324 bytes 1bb71d94
+ 004eb334 bytes bbb71d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b90c0f95aa154149211c15618f3d98da"></a>

### [`004eb484`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004eb/004eb484.md) → [`004eb494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004eb494.md) FUN_004eb494

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`004f5c30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f5/004f5c30.md) · 呼出先 6件 [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md) [`00c5a040`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a040.md) [`00c5a590`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a590.md)
- 新版 呼出元 1件 [`004f5c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5c40.md) · 呼出先 6件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c5a2d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a2d0.md) [`00c5a820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a820.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.91% / 新版 90.91%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004eb4a8",
      "incomplete_value": false,
      "site": "004eb4b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:198:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004eb498",
      "incomplete_value": false,
      "site": "004eb4a0",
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
            "const:f08:8"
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
      "definition_site": "004eb50c",
      "incomplete_value": true,
      "site": "004eb514",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004eb4fc",
      "incomplete_value": true,
      "site": "004eb504",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 4,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004eb508",
      "incomplete_value": false,
      "site": "004eb514",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004eb4f8",
      "incomplete_value": false,
      "site": "004eb504",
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
      "004eb4b0",
      "DATA",
      [
        "storage",
        "00c67f08",
        null,
        "undefined *"
      ]
    ],
    [
      "004eb508",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004eb50c",
      "READ",
      [
        "storage",
        "00c9bf70",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004eb4b0",
      "DATA",
      [
        "storage",
        "00c68198",
        null,
        "undefined *"
      ]
    ],
    [
      "004eb508",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004eb50c",
      "READ",
      [
        "storage",
        "00c9c200",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004eb504`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004eb/004eb484.md#insn-004eb504) · [`004eb494`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004eb/004eb484.md#insn-004eb494) · [`004eb498`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004eb/004eb484.md#insn-004eb498)
- 新版 [`004eb514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004eb494.md#insn-004eb514) · [`004eb4a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004eb494.md#insn-004eb4a4) · [`004eb4a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004eb494.md#insn-004eb4a8)

~~~diff
- 004eb504 ["INT_ADD", "register:40f0:8", ["const:4eb504:8", "const:4:8"]]
- 004eb504 ["CALL", null, ["callee:00c59240:8"]]
+ 004eb514 ["INT_ADD", "register:40f0:8", ["const:4eb514:8", "const:4:8"]]
+ 004eb514 ["CALL", null, ["callee:00c59240:8"]]
- 004eb504 bytes abb61d94
+ 004eb514 bytes 4bb71d94
- 004eb494 ["COPY", "register:4040:8", ["const:c67000:8"]]
+ 004eb4a4 ["COPY", "register:4040:8", ["const:c68000:8"]]
- 004eb494 bytes e83b0090
+ 004eb4a4 bytes e83b00b0
- 004eb498 ["COPY", "tmp:0:8", ["const:f08:8"]]
- 004eb498 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 004eb498 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 004eb498 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 004eb4a8 ["COPY", "tmp:0:8", ["const:198:8"]]
+ 004eb4a8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 004eb4a8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 004eb4a8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 004eb498 bytes 08213c91
+ 004eb4a8 bytes 08610691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-04b0fcb7132351ec0c90c2e40611add8"></a>

### [`004eb66c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004eb/004eb66c.md) → [`004eb67c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004eb67c.md) FUN_004eb67c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59700.md) [`0112b058`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0112b/0112b058.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`0112b058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b058.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 94.44% / 新版 94.44%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004eb738",
      "incomplete_value": true,
      "site": "004eb738",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004eb728",
      "incomplete_value": true,
      "site": "004eb728",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 4,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004eb764",
      "incomplete_value": true,
      "site": "004eb764",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004eb754",
      "incomplete_value": true,
      "site": "004eb754",
      "value": [
        "LOAD",
        "8",
        [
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
      "004eb728",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004eb754",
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
      "004eb728",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004eb754",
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

- 旧版 [`004eb718`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004eb/004eb66c.md#insn-004eb718) · [`004eb728`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004eb/004eb66c.md#insn-004eb728) · [`004eb744`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004eb/004eb66c.md#insn-004eb744)
- 新版 [`004eb728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004eb67c.md#insn-004eb728) · [`004eb738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004eb67c.md#insn-004eb738) · [`004eb754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004eb67c.md#insn-004eb754)

~~~diff
- 004eb718 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:7d8:8"]]
- 004eb718 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004eb728 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a68:8"]]
+ 004eb728 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004eb718 bytes 89ee43f9
+ 004eb728 bytes 893645f9
- 004eb728 ["COPY", "register:0:8", ["register:4048:8"]]
- 004eb728 ["INT_ADD", "register:40f0:8", ["const:4eb728:8", "const:4:8"]]
- 004eb728 ["CALLIND", null, ["register:0:8"]]
+ 004eb738 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004eb738 ["INT_ADD", "register:40f0:8", ["const:4eb738:8", "const:4:8"]]
+ 004eb738 ["CALLIND", null, ["register:0:8"]]
- 004eb728 bytes 20013fd6
+ 004eb738 bytes 20013fd6
- 004eb744 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:7d8:8"]]
- 004eb744 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004eb754 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a68:8"]]
+ 004eb754 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004eb744 bytes 89ee43f9
+ 004eb754 bytes 893645f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0cdcbcea95d86e76bb107f3266984748"></a>

### [`004eb7c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004eb/004eb7c8.md) → [`004eb7d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004eb7d8.md) FUN_004eb7d8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`004f5760`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f5/004f5760.md) · 呼出先 6件 [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md) [`00c5a040`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a040.md) [`00c5a590`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a590.md)
- 新版 呼出元 1件 [`004f5770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5770.md) · 呼出先 6件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c5a2d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a2d0.md) [`00c5a820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a820.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.91% / 新版 90.91%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004eb7ec",
      "incomplete_value": false,
      "site": "004eb7f4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:1e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004eb7dc",
      "incomplete_value": false,
      "site": "004eb7e4",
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
            "const:f58:8"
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
      "definition_site": "004eb850",
      "incomplete_value": true,
      "site": "004eb858",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004eb840",
      "incomplete_value": true,
      "site": "004eb848",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 4,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004eb84c",
      "incomplete_value": false,
      "site": "004eb858",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004eb83c",
      "incomplete_value": false,
      "site": "004eb848",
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
      "004eb7f4",
      "DATA",
      [
        "storage",
        "00c67f58",
        null,
        "undefined *"
      ]
    ],
    [
      "004eb84c",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004eb850",
      "READ",
      [
        "storage",
        "00c9bf70",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004eb7f4",
      "DATA",
      [
        "storage",
        "00c681e8",
        null,
        "undefined *"
      ]
    ],
    [
      "004eb84c",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004eb850",
      "READ",
      [
        "storage",
        "00c9c200",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004eb848`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004eb/004eb7c8.md#insn-004eb848) · [`004eb7d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004eb/004eb7c8.md#insn-004eb7d8) · [`004eb7dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004eb/004eb7c8.md#insn-004eb7dc)
- 新版 [`004eb858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004eb7d8.md#insn-004eb858) · [`004eb7e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004eb7d8.md#insn-004eb7e8) · [`004eb7ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004eb7d8.md#insn-004eb7ec)

~~~diff
- 004eb848 ["INT_ADD", "register:40f0:8", ["const:4eb848:8", "const:4:8"]]
- 004eb848 ["CALL", null, ["callee:00c59240:8"]]
+ 004eb858 ["INT_ADD", "register:40f0:8", ["const:4eb858:8", "const:4:8"]]
+ 004eb858 ["CALL", null, ["callee:00c59240:8"]]
- 004eb848 bytes dab51d94
+ 004eb858 bytes 7ab61d94
- 004eb7d8 ["COPY", "register:4040:8", ["const:c67000:8"]]
+ 004eb7e8 ["COPY", "register:4040:8", ["const:c68000:8"]]
- 004eb7d8 bytes e83b0090
+ 004eb7e8 bytes e83b00b0
- 004eb7dc ["COPY", "tmp:0:8", ["const:f58:8"]]
- 004eb7dc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 004eb7dc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 004eb7dc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 004eb7ec ["COPY", "tmp:0:8", ["const:1e8:8"]]
+ 004eb7ec ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 004eb7ec ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 004eb7ec ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 004eb7dc bytes 08613d91
+ 004eb7ec bytes 08a10791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1332aaebe1b7efa37b21981a0f790a92"></a>

### [`004ebbc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004eb/004ebbc4.md) → [`004ebbd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004ebbd4.md) FUN_004ebbd4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`004b3868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b3/004b3868.md) [`0054084c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/0054084c.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59700.md) [`0112b058`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0112b/0112b058.md)
- 新版 呼出元 0件  · 呼出先 5件 [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md) [`0054085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/0054085c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`0112b058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b058.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 95.56% / 新版 95.56%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004ebcbc",
      "incomplete_value": true,
      "site": "004ebcbc",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004ebcac",
      "incomplete_value": true,
      "site": "004ebcac",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 4,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004ebd00",
      "incomplete_value": true,
      "site": "004ebd00",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004ebcf0",
      "incomplete_value": true,
      "site": "004ebcf0",
      "value": [
        "LOAD",
        "8",
        [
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
      "004ebcac",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004ebcf0",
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
      "004ebcac",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004ebcf0",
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

- 旧版 [`004ebc9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004eb/004ebbc4.md#insn-004ebc9c) · [`004ebcac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004eb/004ebbc4.md#insn-004ebcac) · [`004ebce0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004eb/004ebbc4.md#insn-004ebce0)
- 新版 [`004ebcac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004ebbd4.md#insn-004ebcac) · [`004ebcbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004ebbd4.md#insn-004ebcbc) · [`004ebcf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004ebbd4.md#insn-004ebcf0)

~~~diff
- 004ebc9c ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:7d8:8"]]
- 004ebc9c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004ebcac ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:a68:8"]]
+ 004ebcac ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004ebc9c bytes a9ee43f9
+ 004ebcac bytes a93645f9
- 004ebcac ["COPY", "register:0:8", ["register:4048:8"]]
- 004ebcac ["INT_ADD", "register:40f0:8", ["const:4ebcac:8", "const:4:8"]]
- 004ebcac ["CALLIND", null, ["register:0:8"]]
+ 004ebcbc ["COPY", "register:0:8", ["register:4048:8"]]
+ 004ebcbc ["INT_ADD", "register:40f0:8", ["const:4ebcbc:8", "const:4:8"]]
+ 004ebcbc ["CALLIND", null, ["register:0:8"]]
- 004ebcac bytes 20013fd6
+ 004ebcbc bytes 20013fd6
- 004ebce0 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:7d8:8"]]
- 004ebce0 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004ebcf0 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:a68:8"]]
+ 004ebcf0 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004ebce0 bytes a9ee43f9
+ 004ebcf0 bytes a93645f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8d7a76cae5f826cb488416f4831e5c99"></a>

### [`004ebfcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004eb/004ebfcc.md) → [`004ebfdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004ebfdc.md) _ZN5Botan5PKCS810BER_encodeERKNS_11Private_KeyERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS6_11char_traitsIcEENS6_9allocatorIc

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5a6a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a6a0.md) · 呼出先 20件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`004a7110`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a7/004a7110.md) [`004e27b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e2/004e27b4.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00535ee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535ee0.md)
- 新版 呼出元 1件 [`00c5a930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a930.md) · 呼出先 20件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`004a7120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a7/004a7120.md) [`004e27c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e2/004e27c4.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00535ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535ef0.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 96.28% / 新版 96.28%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `call_target` 2件, `store_value` 3件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004ec0d8",
      "incomplete_value": false,
      "site": "004ec0d8",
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
      "definition_site": "004ec0c8",
      "incomplete_value": false,
      "site": "004ec0c8",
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
    "ordinal": 15,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004ec2b8",
      "incomplete_value": false,
      "site": "004ec2b8",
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
            "const:3b3:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004ec2a8",
      "incomplete_value": false,
      "site": "004ec2a8",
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
            "const:43e:8"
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
      "definition_site": "004ec2b8",
      "incomplete_value": false,
      "site": "004ec2b8",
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
            "const:2d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004ec2a8",
      "incomplete_value": false,
      "site": "004ec2a8",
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
            "const:373:8"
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
      "004ec0d8",
      "DATA",
      [
        "storage",
        "002a9c1f",
        null,
        "string"
      ]
    ],
    [
      "004ec2b8",
      "DATA",
      [
        "storage",
        "002ab43e",
        null,
        "string"
      ]
    ],
    [
      "004ec2b8",
      "DATA",
      [
        "storage",
        "002bb373",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004ec0d8",
      "DATA",
      [
        "storage",
        "002a9b94",
        null,
        "string"
      ]
    ],
    [
      "004ec2b8",
      "DATA",
      [
        "storage",
        "002ab3b3",
        null,
        "string"
      ]
    ],
    [
      "004ec2b8",
      "DATA",
      [
        "storage",
        "002bb2d0",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004ec314`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004eb/004ebfcc.md#insn-004ec314) · [`004ec324`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004eb/004ebfcc.md#insn-004ec324) · [`004ec3dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004eb/004ebfcc.md#insn-004ec3dc)
- 新版 [`004ec324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004ebfdc.md#insn-004ec324) · [`004ec334`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004ebfdc.md#insn-004ec334) · [`004ec3ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004ebfdc.md#insn-004ec3ec)

~~~diff
- 004ec314 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:7d8:8"]]
- 004ec314 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004ec324 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:a68:8"]]
+ 004ec324 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004ec314 bytes a9ee43f9
+ 004ec324 bytes a93645f9
- 004ec324 ["COPY", "register:0:8", ["register:4048:8"]]
- 004ec324 ["INT_ADD", "register:40f0:8", ["const:4ec324:8", "const:4:8"]]
- 004ec324 ["CALLIND", null, ["register:0:8"]]
+ 004ec334 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004ec334 ["INT_ADD", "register:40f0:8", ["const:4ec334:8", "const:4:8"]]
+ 004ec334 ["CALLIND", null, ["register:0:8"]]
- 004ec324 bytes 20013fd6
+ 004ec334 bytes 20013fd6
- 004ec3dc ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:7d8:8"]]
- 004ec3dc ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004ec3ec ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:a68:8"]]
+ 004ec3ec ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004ec3dc bytes a9ee43f9
+ 004ec3ec bytes a93645f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d8e55b1ee5a60e627b73a8c16d0f412a"></a>

### [`004ec5fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ec/004ec5fc.md) → [`004ec60c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004ec60c.md) _ZN5Botan5PKCS810PEM_encodeERKNS_11Private_KeyERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS6_11char_traitsIcEENS6_9allocatorIc

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5a530`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a530.md) [`00c5a690`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a690.md) [`00c5a6a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a6a0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a7c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a7c0.md) [`00c5a920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a920.md) [`00c5a930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a930.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.07% / 新版 91.07%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004ec660",
      "incomplete_value": true,
      "site": "004ec670",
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
                "const:db0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004ec650",
      "incomplete_value": true,
      "site": "004ec660",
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
                "const:ecf:8"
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
      "definition_site": "004ec674",
      "incomplete_value": true,
      "site": "004ec674",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004ec664",
      "incomplete_value": true,
      "site": "004ec664",
      "value": [
        "LOAD",
        "8",
        [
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
      "004ec660",
      "READ",
      [
        "storage",
        "002b4ecf",
        null,
        "string"
      ]
    ],
    [
      "004ec664",
      "READ",
      [
        "storage",
        "002b4edc",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004ec660",
      "READ",
      [
        "storage",
        "002b4db0",
        null,
        "string"
      ]
    ],
    [
      "004ec664",
      "READ",
      [
        "storage",
        "002b4dbd",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004ec674`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ec/004ec5fc.md#insn-004ec674) · [`004ec638`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ec/004ec5fc.md#insn-004ec638) · [`004ec644`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ec/004ec5fc.md#insn-004ec644)
- 新版 [`004ec684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004ec60c.md#insn-004ec684) · [`004ec648`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004ec60c.md#insn-004ec648) · [`004ec654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004ec60c.md#insn-004ec654)

~~~diff
- 004ec674 ["INT_ADD", "register:40f0:8", ["const:4ec674:8", "const:4:8"]]
- 004ec674 ["CALL", null, ["callee:00c5a7c0:8"]]
+ 004ec684 ["INT_ADD", "register:40f0:8", ["const:4ec684:8", "const:4:8"]]
+ 004ec684 ["CALL", null, ["callee:00c5a7c0:8"]]
- 004ec674 bytes afb71d94
+ 004ec684 bytes 4fb81d94
- 004ec638 ["INT_ADD", "register:40f0:8", ["const:4ec638:8", "const:4:8"]]
- 004ec638 ["CALL", null, ["callee:00c5a930:8"]]
+ 004ec648 ["INT_ADD", "register:40f0:8", ["const:4ec648:8", "const:4:8"]]
+ 004ec648 ["CALL", null, ["callee:00c5a930:8"]]
- 004ec638 bytes 1ab81d94
+ 004ec648 bytes bab81d94
- 004ec644 ["COPY", "tmp:0:8", ["const:ecf:8"]]
- 004ec644 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 004ec644 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 004ec644 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 004ec654 ["COPY", "tmp:0:8", ["const:db0:8"]]
+ 004ec654 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 004ec654 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 004ec654 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 004ec644 bytes 293d3b91
+ 004ec654 bytes 29c13691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6bac9714b24d3b9f96b598dd9d682cba"></a>

### [`004ec718`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ec/004ec718.md) → [`004ec728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004ec728.md) _ZN5Botan5PKCS831BER_encode_encrypted_pbkdf_iterERKNS_11Private_KeyERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS6_11char_trait

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a6b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a6b0.md) · 呼出先 12件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`004a7110`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a7/004a7110.md) [`004e27b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e2/004e27b4.md) [`00535ee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535ee0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00c5a940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a940.md) · 呼出先 12件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`004a7120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a7/004a7120.md) [`004e27c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e2/004e27c4.md) [`00535ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535ef0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 97.67% / 新版 97.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004ec8a4",
      "incomplete_value": true,
      "site": "004ec8a4",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004ec894",
      "incomplete_value": true,
      "site": "004ec894",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 6,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004ec96c",
      "incomplete_value": true,
      "site": "004ec96c",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004ec95c",
      "incomplete_value": true,
      "site": "004ec95c",
      "value": [
        "LOAD",
        "8",
        [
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
      "004ec894",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004ec95c",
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
      "004ec894",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004ec95c",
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

- 旧版 [`004ec884`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ec/004ec718.md#insn-004ec884) · [`004ec894`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ec/004ec718.md#insn-004ec894) · [`004ec94c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ec/004ec718.md#insn-004ec94c)
- 新版 [`004ec894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004ec728.md#insn-004ec894) · [`004ec8a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004ec728.md#insn-004ec8a4) · [`004ec95c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004ec728.md#insn-004ec95c)

~~~diff
- 004ec884 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:7d8:8"]]
- 004ec884 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004ec894 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:a68:8"]]
+ 004ec894 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004ec884 bytes a9ee43f9
+ 004ec894 bytes a93645f9
- 004ec894 ["COPY", "register:0:8", ["register:4048:8"]]
- 004ec894 ["INT_ADD", "register:40f0:8", ["const:4ec894:8", "const:4:8"]]
- 004ec894 ["CALLIND", null, ["register:0:8"]]
+ 004ec8a4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004ec8a4 ["INT_ADD", "register:40f0:8", ["const:4ec8a4:8", "const:4:8"]]
+ 004ec8a4 ["CALLIND", null, ["register:0:8"]]
- 004ec894 bytes 20013fd6
+ 004ec8a4 bytes 20013fd6
- 004ec94c ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:7d8:8"]]
- 004ec94c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004ec95c ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:a68:8"]]
+ 004ec95c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004ec94c bytes a9ee43f9
+ 004ec95c bytes a93645f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8414ca4fa4e24ae0e7bf2d9db20b6cd5"></a>

### [`004eca3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ec/004eca3c.md) → [`004eca4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004eca4c.md) _ZN5Botan5PKCS831PEM_encode_encrypted_pbkdf_iterERKNS_11Private_KeyERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS6_11char_trait

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5a530`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a530.md) [`00c5a6b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a6b0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a7c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a7c0.md) [`00c5a940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a940.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.10% / 新版 88.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004eca88",
      "incomplete_value": true,
      "site": "004eca98",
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
                "const:db0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004eca78",
      "incomplete_value": true,
      "site": "004eca88",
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
                "const:ecf:8"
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
      "definition_site": "004eca9c",
      "incomplete_value": true,
      "site": "004eca9c",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004eca8c",
      "incomplete_value": true,
      "site": "004eca8c",
      "value": [
        "LOAD",
        "8",
        [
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
      "004eca88",
      "READ",
      [
        "storage",
        "002b4ecf",
        null,
        "string"
      ]
    ],
    [
      "004eca8c",
      "READ",
      [
        "storage",
        "002b4edc",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004eca88",
      "READ",
      [
        "storage",
        "002b4db0",
        null,
        "string"
      ]
    ],
    [
      "004eca8c",
      "READ",
      [
        "storage",
        "002b4dbd",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004eca9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ec/004eca3c.md#insn-004eca9c) · [`004eca60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ec/004eca3c.md#insn-004eca60) · [`004eca6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ec/004eca3c.md#insn-004eca6c)
- 新版 [`004ecaac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004eca4c.md#insn-004ecaac) · [`004eca70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004eca4c.md#insn-004eca70) · [`004eca7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004eca4c.md#insn-004eca7c)

~~~diff
- 004eca9c ["INT_ADD", "register:40f0:8", ["const:4eca9c:8", "const:4:8"]]
- 004eca9c ["CALL", null, ["callee:00c5a7c0:8"]]
+ 004ecaac ["INT_ADD", "register:40f0:8", ["const:4ecaac:8", "const:4:8"]]
+ 004ecaac ["CALL", null, ["callee:00c5a7c0:8"]]
- 004eca9c bytes a5b61d94
+ 004ecaac bytes 45b71d94
- 004eca60 ["INT_ADD", "register:40f0:8", ["const:4eca60:8", "const:4:8"]]
- 004eca60 ["CALL", null, ["callee:00c5a940:8"]]
+ 004eca70 ["INT_ADD", "register:40f0:8", ["const:4eca70:8", "const:4:8"]]
+ 004eca70 ["CALL", null, ["callee:00c5a940:8"]]
- 004eca60 bytes 14b71d94
+ 004eca70 bytes b4b71d94
- 004eca6c ["COPY", "tmp:0:8", ["const:ecf:8"]]
- 004eca6c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 004eca6c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 004eca6c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 004eca7c ["COPY", "tmp:0:8", ["const:db0:8"]]
+ 004eca7c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 004eca7c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 004eca7c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 004eca6c bytes 293d3b91
+ 004eca7c bytes 29c13691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ac9b82538d9d5c02f4153ae9a37315a1"></a>

### [`004ecb20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ec/004ecb20.md) → [`004ecb30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004ecb30.md) _ZN5Botan5PKCS831BER_encode_encrypted_pbkdf_msecERKNS_11Private_KeyERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS6_11char_trait

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a6c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a6c0.md) · 呼出先 12件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`004a7110`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a7/004a7110.md) [`004e27b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e2/004e27b4.md) [`00535ee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535ee0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00c5a950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a950.md) · 呼出先 12件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`004a7120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a7/004a7120.md) [`004e27c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e2/004e27c4.md) [`00535ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535ef0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 97.77% / 新版 97.77%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004eccc4",
      "incomplete_value": true,
      "site": "004eccc4",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004eccb4",
      "incomplete_value": true,
      "site": "004eccb4",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 6,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004ecd8c",
      "incomplete_value": true,
      "site": "004ecd8c",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004ecd7c",
      "incomplete_value": true,
      "site": "004ecd7c",
      "value": [
        "LOAD",
        "8",
        [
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
      "004eccb4",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004ecd7c",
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
      "004eccb4",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004ecd7c",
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

- 旧版 [`004ecca4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ec/004ecb20.md#insn-004ecca4) · [`004eccb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ec/004ecb20.md#insn-004eccb4) · [`004ecd6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ec/004ecb20.md#insn-004ecd6c)
- 新版 [`004eccb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004ecb30.md#insn-004eccb4) · [`004eccc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004ecb30.md#insn-004eccc4) · [`004ecd7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004ecb30.md#insn-004ecd7c)

~~~diff
- 004ecca4 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:7d8:8"]]
- 004ecca4 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004eccb4 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:a68:8"]]
+ 004eccb4 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004ecca4 bytes a9ee43f9
+ 004eccb4 bytes a93645f9
- 004eccb4 ["COPY", "register:0:8", ["register:4048:8"]]
- 004eccb4 ["INT_ADD", "register:40f0:8", ["const:4eccb4:8", "const:4:8"]]
- 004eccb4 ["CALLIND", null, ["register:0:8"]]
+ 004eccc4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004eccc4 ["INT_ADD", "register:40f0:8", ["const:4eccc4:8", "const:4:8"]]
+ 004eccc4 ["CALLIND", null, ["register:0:8"]]
- 004eccb4 bytes 20013fd6
+ 004eccc4 bytes 20013fd6
- 004ecd6c ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:7d8:8"]]
- 004ecd6c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004ecd7c ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:a68:8"]]
+ 004ecd7c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004ecd6c bytes a9ee43f9
+ 004ecd7c bytes a93645f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2d440474355108b94524809c7f317ed3"></a>

### [`004ece60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ec/004ece60.md) → [`004ece70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004ece70.md) _ZN5Botan5PKCS831PEM_encode_encrypted_pbkdf_msecERKNS_11Private_KeyERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS6_11char_trait

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5a530`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a530.md) [`00c5a6c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a6c0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a7c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a7c0.md) [`00c5a950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a950.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.10% / 新版 88.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004eceac",
      "incomplete_value": true,
      "site": "004ecebc",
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
                "const:db0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004ece9c",
      "incomplete_value": true,
      "site": "004eceac",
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
                "const:ecf:8"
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
      "definition_site": "004ecec0",
      "incomplete_value": true,
      "site": "004ecec0",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004eceb0",
      "incomplete_value": true,
      "site": "004eceb0",
      "value": [
        "LOAD",
        "8",
        [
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
      "004eceac",
      "READ",
      [
        "storage",
        "002b4ecf",
        null,
        "string"
      ]
    ],
    [
      "004eceb0",
      "READ",
      [
        "storage",
        "002b4edc",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004eceac",
      "READ",
      [
        "storage",
        "002b4db0",
        null,
        "string"
      ]
    ],
    [
      "004eceb0",
      "READ",
      [
        "storage",
        "002b4dbd",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004ecec0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ec/004ece60.md#insn-004ecec0) · [`004ece84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ec/004ece60.md#insn-004ece84) · [`004ece90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ec/004ece60.md#insn-004ece90)
- 新版 [`004eced0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004ece70.md#insn-004eced0) · [`004ece94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004ece70.md#insn-004ece94) · [`004ecea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004ece70.md#insn-004ecea0)

~~~diff
- 004ecec0 ["INT_ADD", "register:40f0:8", ["const:4ecec0:8", "const:4:8"]]
- 004ecec0 ["CALL", null, ["callee:00c5a7c0:8"]]
+ 004eced0 ["INT_ADD", "register:40f0:8", ["const:4eced0:8", "const:4:8"]]
+ 004eced0 ["CALL", null, ["callee:00c5a7c0:8"]]
- 004ecec0 bytes 9cb51d94
+ 004eced0 bytes 3cb61d94
- 004ece84 ["INT_ADD", "register:40f0:8", ["const:4ece84:8", "const:4:8"]]
- 004ece84 ["CALL", null, ["callee:00c5a950:8"]]
+ 004ece94 ["INT_ADD", "register:40f0:8", ["const:4ece94:8", "const:4:8"]]
+ 004ece94 ["CALL", null, ["callee:00c5a950:8"]]
- 004ece84 bytes 0fb61d94
+ 004ece94 bytes afb61d94
- 004ece90 ["COPY", "tmp:0:8", ["const:ecf:8"]]
- 004ece90 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 004ece90 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 004ece90 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 004ecea0 ["COPY", "tmp:0:8", ["const:db0:8"]]
+ 004ecea0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 004ecea0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 004ecea0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 004ece90 bytes 293d3b91
+ 004ecea0 bytes 29c13691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8a519d8a364261c59cbd694c26062187"></a>

### [`004ed070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ed/004ed070.md) → [`004ed080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ed/004ed080.md) FUN_004ed080

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 9件 [`004ecf44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ec/004ecf44.md) [`004edff4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ed/004edff4.md) [`004ee13c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ee/004ee13c.md) [`004ee214`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ee/004ee214.md) [`004ee378`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ee/004ee378.md) · 呼出先 34件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`004a5adc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a5/004a5adc.md) [`004a72fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a7/004a72fc.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md)
- 新版 呼出元 9件 [`004ecf54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004ecf54.md) [`004ee004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee004.md) [`004ee14c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee14c.md) [`004ee224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee224.md) [`004ee388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee388.md) · 呼出先 34件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`004a5aec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a5/004a5aec.md) [`004a730c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a7/004a730c.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.24% / 新版 94.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 8件, `call_target` 9件, `store_value` 4件

アドレスに依存する影響 `call_argument_candidate` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004ed0c4",
      "incomplete_value": true,
      "site": "004ed0cc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004ed0b4",
      "incomplete_value": true,
      "site": "004ed0bc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004ed30c",
      "incomplete_value": true,
      "site": "004ed30c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004ed2fc",
      "incomplete_value": true,
      "site": "004ed2fc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "ordinal": 40,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004ed5b4",
      "incomplete_value": true,
      "site": "004ed5c8",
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
                "const:2e4:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004ed5a4",
      "incomplete_value": true,
      "site": "004ed5b8",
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
                "const:36f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 60,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004ed0b0",
      "READ",
      [
        "storage",
        "00c9bdd8",
        null,
        "pointer"
      ]
    ],
    [
      "004ed0cc",
      "DATA",
      [
        "storage",
        "00c67248",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "004ed144",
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
      "004ed0b0",
      "READ",
      [
        "storage",
        "00c9c068",
        null,
        "pointer"
      ]
    ],
    [
      "004ed0cc",
      "DATA",
      [
        "storage",
        "00c674d8",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "004ed144",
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

- 旧版 [`004ed0cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ed/004ed070.md#insn-004ed0cc) · [`004ed1d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ed/004ed070.md#insn-004ed1d4) · [`004ed1e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ed/004ed070.md#insn-004ed1e4)
- 新版 [`004ed0dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ed/004ed080.md#insn-004ed0dc) · [`004ed1e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ed/004ed080.md#insn-004ed1e4) · [`004ed1f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ed/004ed080.md#insn-004ed1f4)

~~~diff
- 004ed0cc ["INT_ADD", "register:40f0:8", ["const:4ed0cc:8", "const:4:8"]]
- 004ed0cc ["CALL", null, ["callee:00c599c0:8"]]
+ 004ed0dc ["INT_ADD", "register:40f0:8", ["const:4ed0dc:8", "const:4:8"]]
+ 004ed0dc ["CALL", null, ["callee:00c599c0:8"]]
- 004ed0cc bytes 99b11d94
+ 004ed0dc bytes 39b21d94
- 004ed1d4 ["INT_ADD", "tmp:0:8", ["register:40c8:8", "const:7d8:8"]]
- 004ed1d4 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004ed1e4 ["INT_ADD", "tmp:0:8", ["register:40c8:8", "const:a68:8"]]
+ 004ed1e4 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004ed1d4 bytes 29ef43f9
+ 004ed1e4 bytes 293745f9
- 004ed1e4 ["COPY", "register:0:8", ["register:4048:8"]]
- 004ed1e4 ["INT_ADD", "register:40f0:8", ["const:4ed1e4:8", "const:4:8"]]
- 004ed1e4 ["CALLIND", null, ["register:0:8"]]
+ 004ed1f4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004ed1f4 ["INT_ADD", "register:40f0:8", ["const:4ed1f4:8", "const:4:8"]]
+ 004ed1f4 ["CALLIND", null, ["register:0:8"]]
- 004ed1e4 bytes 20013fd6
+ 004ed1f4 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-896a8c6a4beeecc264138c96521c465a"></a>

### [`004edff4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ed/004edff4.md) → [`004ee004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee004.md) _ZN5Botan5PKCS88load_keyERNS_10DataSourceERKNSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a6d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a6d0.md) · 呼出先 6件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`004ed070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ed/004ed070.md) [`00545c0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00545/00545c0c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00c5a960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a960.md) · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`004ed080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ed/004ed080.md) [`00545c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545c1c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.72% / 新版 96.72%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004ee074",
      "incomplete_value": false,
      "site": "004ee074",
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
            "const:850:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004ee064",
      "incomplete_value": false,
      "site": "004ee064",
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
            "const:5c0:8"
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
      "004ee074",
      "DATA",
      [
        "storage",
        "00c6b5c0",
        null,
        "undefined *"
      ]
    ],
    [
      "004ee0b8",
      "READ",
      [
        "storage",
        "00c6b5e8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004ee074",
      "DATA",
      [
        "storage",
        "00c6b850",
        null,
        "undefined *"
      ]
    ],
    [
      "004ee0b8",
      "READ",
      [
        "storage",
        "00c6b878",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004ee044`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ed/004edff4.md#insn-004ee044) · [`004ee050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ed/004edff4.md#insn-004ee050) · [`004ee060`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ed/004edff4.md#insn-004ee060)
- 新版 [`004ee054`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee004.md#insn-004ee054) · [`004ee060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee004.md#insn-004ee060) · [`004ee070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee004.md#insn-004ee070)

~~~diff
- 004ee044 ["INT_ADD", "register:40f0:8", ["const:4ee044:8", "const:4:8"]]
- 004ee044 ["CALL", null, ["callee:0043be90:8"]]
+ 004ee054 ["INT_ADD", "register:40f0:8", ["const:4ee054:8", "const:4:8"]]
+ 004ee054 ["CALL", null, ["callee:0043be90:8"]]
- 004ee044 bytes 8f37fd97
+ 004ee054 bytes 8f37fd97
- 004ee050 ["INT_ADD", "register:40f0:8", ["const:4ee050:8", "const:4:8"]]
- 004ee050 ["CALL", null, ["callee:00c591c0:8"]]
+ 004ee060 ["INT_ADD", "register:40f0:8", ["const:4ee060:8", "const:4:8"]]
+ 004ee060 ["CALL", null, ["callee:00c591c0:8"]]
- 004ee050 bytes b8ab1d94
+ 004ee060 bytes 58ac1d94
- 004ee060 ["COPY", "tmp:0:8", ["const:5c0:8"]]
- 004ee060 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 004ee060 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 004ee060 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 004ee070 ["COPY", "tmp:0:8", ["const:850:8"]]
+ 004ee070 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 004ee070 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 004ee070 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 004ee060 bytes 29011791
+ 004ee070 bytes 29412191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-afe35f515c8e9c03ba16d1b93aeae7c0"></a>

### [`004ee13c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ee/004ee13c.md) → [`004ee14c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee14c.md) _ZN5Botan5PKCS88load_keyERNS_10DataSourceE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a6e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a6e0.md) · 呼出先 4件 [`004ed070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ed/004ed070.md) [`00545cd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00545/00545cd0.md) [`00545cd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00545/00545cd4.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00c5a970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a970.md) · 呼出先 4件 [`004ed080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ed/004ed080.md) [`00545ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545ce0.md) [`00545ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545ce4.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.29% / 新版 94.29%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004ee164",
      "incomplete_value": false,
      "site": "004ee174",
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
            "const:8e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004ee154",
      "incomplete_value": false,
      "site": "004ee164",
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
            "const:650:8"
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
      "004ee174",
      "DATA",
      [
        "storage",
        "00c6b650",
        null,
        "undefined *"
      ]
    ],
    [
      "004ee1ac",
      "READ",
      [
        "storage",
        "00c6b670",
        null,
        "pointer"
      ]
    ],
    [
      "004ee1ac",
      "READ",
      [
        "storage",
        "00c6b678",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004ee174",
      "DATA",
      [
        "storage",
        "00c6b8e0",
        null,
        "undefined *"
      ]
    ],
    [
      "004ee1ac",
      "READ",
      [
        "storage",
        "00c6b900",
        null,
        "pointer"
      ]
    ],
    [
      "004ee1ac",
      "READ",
      [
        "storage",
        "00c6b908",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004ee154`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ee/004ee13c.md#insn-004ee154) · [`004ee174`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ee/004ee13c.md#insn-004ee174) · [`004ee1a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ee/004ee13c.md#insn-004ee1a0)
- 新版 [`004ee164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee14c.md#insn-004ee164) · [`004ee184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee14c.md#insn-004ee184) · [`004ee1b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee14c.md#insn-004ee1b0)

~~~diff
- 004ee154 ["COPY", "tmp:0:8", ["const:650:8"]]
- 004ee154 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 004ee154 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 004ee154 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 004ee164 ["COPY", "tmp:0:8", ["const:8e0:8"]]
+ 004ee164 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 004ee164 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 004ee164 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 004ee154 bytes 4a411991
+ 004ee164 bytes 4a812391
- 004ee174 ["INT_ADD", "register:40f0:8", ["const:4ee174:8", "const:4:8"]]
- 004ee174 ["CALL", null, ["callee:004ed080:8"]]
+ 004ee184 ["INT_ADD", "register:40f0:8", ["const:4ee184:8", "const:4:8"]]
+ 004ee184 ["CALL", null, ["callee:004ed080:8"]]
- 004ee174 bytes bffbff97
+ 004ee184 bytes bffbff97
- 004ee1a0 ["COPY", "register:0:8", ["register:4040:8"]]
- 004ee1a0 ["INT_ADD", "register:40f0:8", ["const:4ee1a0:8", "const:4:8"]]
- 004ee1a0 ["CALLIND", null, ["register:0:8"]]
+ 004ee1b0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004ee1b0 ["INT_ADD", "register:40f0:8", ["const:4ee1b0:8", "const:4:8"]]
+ 004ee1b0 ["CALLIND", null, ["register:0:8"]]
- 004ee1a0 bytes 00013fd6
+ 004ee1b0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-17d67f8d5af5a608cf05fe8d688ff130"></a>

### [`004ee214`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ee/004ee214.md) → [`004ee224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee224.md) _ZN5Botan5PKCS88copy_keyERKNS_11Private_KeyE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a6f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a6f0.md) · 呼出先 9件 [`004ed070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ed/004ed070.md) [`00545cd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00545/00545cd0.md) [`00545cd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00545/00545cd4.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00c5a980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a980.md) · 呼出先 9件 [`004ed080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ed/004ed080.md) [`00545ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545ce0.md) [`00545ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545ce4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.72% / 新版 96.72%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

アドレスに依存する影響 `call_target` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004ee270",
      "incomplete_value": false,
      "site": "004ee278",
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
            "const:8e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004ee260",
      "incomplete_value": false,
      "site": "004ee268",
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
            "const:650:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004ee2e4",
      "incomplete_value": true,
      "site": "004ee2e4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004ee2d4",
      "incomplete_value": true,
      "site": "004ee2d4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004ee278",
      "DATA",
      [
        "storage",
        "00c6b650",
        null,
        "undefined *"
      ]
    ],
    [
      "004ee2b8",
      "READ",
      [
        "storage",
        "00c6b670",
        null,
        "pointer"
      ]
    ],
    [
      "004ee2b8",
      "READ",
      [
        "storage",
        "00c6b678",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004ee278",
      "DATA",
      [
        "storage",
        "00c6b8e0",
        null,
        "undefined *"
      ]
    ],
    [
      "004ee2b8",
      "READ",
      [
        "storage",
        "00c6b900",
        null,
        "pointer"
      ]
    ],
    [
      "004ee2b8",
      "READ",
      [
        "storage",
        "00c6b908",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004ee258`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ee/004ee214.md#insn-004ee258) · [`004ee2c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ee/004ee214.md#insn-004ee2c4) · [`004ee2d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ee/004ee214.md#insn-004ee2d4)
- 新版 [`004ee268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee224.md#insn-004ee268) · [`004ee2d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee224.md#insn-004ee2d4) · [`004ee2e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee224.md#insn-004ee2e4)

~~~diff
- 004ee258 ["INT_ADD", "register:40f0:8", ["const:4ee258:8", "const:4:8"]]
- 004ee258 ["CALL", null, ["callee:00c591e0:8"]]
+ 004ee268 ["INT_ADD", "register:40f0:8", ["const:4ee268:8", "const:4:8"]]
+ 004ee268 ["CALL", null, ["callee:00c591e0:8"]]
- 004ee258 bytes 3eab1d94
+ 004ee268 bytes deab1d94
- 004ee2c4 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:7d8:8"]]
- 004ee2c4 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004ee2d4 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:a68:8"]]
+ 004ee2d4 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004ee2c4 bytes 29ed43f9
+ 004ee2d4 bytes 293545f9
- 004ee2d4 ["COPY", "register:0:8", ["register:4048:8"]]
- 004ee2d4 ["INT_ADD", "register:40f0:8", ["const:4ee2d4:8", "const:4:8"]]
- 004ee2d4 ["CALLIND", null, ["register:0:8"]]
+ 004ee2e4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004ee2e4 ["INT_ADD", "register:40f0:8", ["const:4ee2e4:8", "const:4:8"]]
+ 004ee2e4 ["CALLIND", null, ["register:0:8"]]
- 004ee2d4 bytes 20013fd6
+ 004ee2e4 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-02c649b78210ff3bdf0490cfb9917e9b"></a>

### [`004ee5b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ee/004ee5b4.md) → [`004ee5c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee5c4.md) _ZN5Botan5PKCS88load_keyERNS_10DataSourceERNS_21RandomNumberGeneratorE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`004ed070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ed/004ed070.md) [`00545cd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00545/00545cd0.md) [`00545cd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00545/00545cd4.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 4件 [`004ed080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ed/004ed080.md) [`00545ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545ce0.md) [`00545ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545ce4.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.59% / 新版 94.59%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004ee5dc",
      "incomplete_value": false,
      "site": "004ee5ec",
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
            "const:8e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004ee5cc",
      "incomplete_value": false,
      "site": "004ee5dc",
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
            "const:650:8"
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
      "004ee5ec",
      "DATA",
      [
        "storage",
        "00c6b650",
        null,
        "undefined *"
      ]
    ],
    [
      "004ee628",
      "READ",
      [
        "storage",
        "00c6b670",
        null,
        "pointer"
      ]
    ],
    [
      "004ee628",
      "READ",
      [
        "storage",
        "00c6b678",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004ee5ec",
      "DATA",
      [
        "storage",
        "00c6b8e0",
        null,
        "undefined *"
      ]
    ],
    [
      "004ee628",
      "READ",
      [
        "storage",
        "00c6b900",
        null,
        "pointer"
      ]
    ],
    [
      "004ee628",
      "READ",
      [
        "storage",
        "00c6b908",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004ee5cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ee/004ee5b4.md#insn-004ee5cc) · [`004ee5f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ee/004ee5b4.md#insn-004ee5f0) · [`004ee61c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ee/004ee5b4.md#insn-004ee61c)
- 新版 [`004ee5dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee5c4.md#insn-004ee5dc) · [`004ee600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee5c4.md#insn-004ee600) · [`004ee62c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee5c4.md#insn-004ee62c)

~~~diff
- 004ee5cc ["COPY", "tmp:0:8", ["const:650:8"]]
- 004ee5cc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 004ee5cc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 004ee5cc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 004ee5dc ["COPY", "tmp:0:8", ["const:8e0:8"]]
+ 004ee5dc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 004ee5dc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 004ee5dc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 004ee5cc bytes 29411991
+ 004ee5dc bytes 29812391
- 004ee5f0 ["INT_ADD", "register:40f0:8", ["const:4ee5f0:8", "const:4:8"]]
- 004ee5f0 ["CALL", null, ["callee:004ed080:8"]]
+ 004ee600 ["INT_ADD", "register:40f0:8", ["const:4ee600:8", "const:4:8"]]
+ 004ee600 ["CALL", null, ["callee:004ed080:8"]]
- 004ee5f0 bytes a0faff97
+ 004ee600 bytes a0faff97
- 004ee61c ["COPY", "register:0:8", ["register:4040:8"]]
- 004ee61c ["INT_ADD", "register:40f0:8", ["const:4ee61c:8", "const:4:8"]]
- 004ee61c ["CALLIND", null, ["register:0:8"]]
+ 004ee62c ["COPY", "register:0:8", ["register:4040:8"]]
+ 004ee62c ["INT_ADD", "register:40f0:8", ["const:4ee62c:8", "const:4:8"]]
+ 004ee62c ["CALLIND", null, ["register:0:8"]]
- 004ee61c bytes 00013fd6
+ 004ee62c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7c8fc76ebcbfdf67c3bbfda8febf1110"></a>

### [`004ee894`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ee/004ee894.md) → [`004ee8a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee8a4.md) _ZN5Botan5PKCS88load_keyERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERNS_21RandomNumberGeneratorES9_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 9件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`004ed070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ed/004ed070.md) [`00545e50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00545/00545e50.md) [`00545f14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00545/00545f14.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 9件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`004ed080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ed/004ed080.md) [`00545e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545e60.md) [`00545f24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545f24.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.67% / 新版 96.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004ee91c",
      "incomplete_value": false,
      "site": "004ee91c",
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
            "const:960:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004ee90c",
      "incomplete_value": false,
      "site": "004ee90c",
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
            "const:6d0:8"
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
      "004ee91c",
      "DATA",
      [
        "storage",
        "00c6b6d0",
        null,
        "pointer"
      ]
    ],
    [
      "004ee95c",
      "READ",
      [
        "storage",
        "00c6b6e0",
        null,
        "undefined *"
      ]
    ],
    [
      "004ee9c0",
      "READ",
      [
        "storage",
        "00c6b6f8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004ee91c",
      "DATA",
      [
        "storage",
        "00c6b960",
        null,
        "pointer"
      ]
    ],
    [
      "004ee95c",
      "READ",
      [
        "storage",
        "00c6b970",
        null,
        "undefined *"
      ]
    ],
    [
      "004ee9c0",
      "READ",
      [
        "storage",
        "00c6b988",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004ee8c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ee/004ee894.md#insn-004ee8c4) · [`004ee8ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ee/004ee894.md#insn-004ee8ec) · [`004ee8f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ee/004ee894.md#insn-004ee8f8)
- 新版 [`004ee8d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee8a4.md#insn-004ee8d4) · [`004ee8fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee8a4.md#insn-004ee8fc) · [`004ee908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee8a4.md#insn-004ee908)

~~~diff
- 004ee8c4 ["INT_ADD", "register:40f0:8", ["const:4ee8c4:8", "const:4:8"]]
- 004ee8c4 ["CALL", null, ["callee:00c5a990:8"]]
+ 004ee8d4 ["INT_ADD", "register:40f0:8", ["const:4ee8d4:8", "const:4:8"]]
+ 004ee8d4 ["CALL", null, ["callee:00c5a990:8"]]
- 004ee8c4 bytes 8faf1d94
+ 004ee8d4 bytes 2fb01d94
- 004ee8ec ["INT_ADD", "register:40f0:8", ["const:4ee8ec:8", "const:4:8"]]
- 004ee8ec ["CALL", null, ["callee:0043be90:8"]]
+ 004ee8fc ["INT_ADD", "register:40f0:8", ["const:4ee8fc:8", "const:4:8"]]
+ 004ee8fc ["CALL", null, ["callee:0043be90:8"]]
- 004ee8ec bytes 6535fd97
+ 004ee8fc bytes 6535fd97
- 004ee8f8 ["INT_ADD", "register:40f0:8", ["const:4ee8f8:8", "const:4:8"]]
- 004ee8f8 ["CALL", null, ["callee:00c591c0:8"]]
+ 004ee908 ["INT_ADD", "register:40f0:8", ["const:4ee908:8", "const:4:8"]]
+ 004ee908 ["CALL", null, ["callee:00c591c0:8"]]
- 004ee8f8 bytes 8ea91d94
+ 004ee908 bytes 2eaa1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

