# v16.0.3 → v16.0.4 · 最優先の変更候補 (89)

[一覧の目次](README.md)

<a id="compare-94ec1204d459b41baa690aec2a761d50"></a>

### [`00c4fe4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4f/00c4fe4c.md) → [`00c500d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c500d0.md) FUN_00c500d0

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3bd5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bd5c.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.35% / 新版 95.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c50138",
      "incomplete_value": false,
      "site": "00c50138",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:f70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4feb4",
      "incomplete_value": false,
      "site": "00c4feb4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:ce0:8"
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
      "00c50138",
      "DATA",
      [
        "storage",
        "00c9ace0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c50138",
      "DATA",
      [
        "storage",
        "00c9af70",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4fe84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4f/00c4fe4c.md#insn-00c4fe84) · [`00c4fea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4f/00c4fe4c.md#insn-00c4fea8) · [`00c4fef4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4f/00c4fe4c.md#insn-00c4fef4)
- 新版 [`00c50108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c500d0.md#insn-00c50108) · [`00c5012c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c500d0.md#insn-00c5012c) · [`00c50178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c500d0.md#insn-00c50178)

~~~diff
- 00c4fe84 ["INT_ADD", "register:40f0:8", ["const:c4fe84:8", "const:4:8"]]
- 00c4fe84 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c50108 ["INT_ADD", "register:40f0:8", ["const:c50108:8", "const:4:8"]]
+ 00c50108 ["CALL", null, ["callee:00c5b350:8"]]
- 00c4fe84 bytes 8f2c0094
+ 00c50108 bytes 922c0094
- 00c4fea8 ["COPY", "tmp:0:8", ["const:ce0:8"]]
- 00c4fea8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c4fea8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c4fea8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c5012c ["COPY", "tmp:0:8", ["const:f70:8"]]
+ 00c5012c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c5012c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c5012c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c4fea8 bytes 08813391
+ 00c5012c bytes 08c13d91
- 00c4fef4 ["INT_ADD", "register:40f0:8", ["const:c4fef4:8", "const:4:8"]]
- 00c4fef4 ["CALL", null, ["callee:00c59350:8"]]
+ 00c50178 ["INT_ADD", "register:40f0:8", ["const:c50178:8", "const:4:8"]]
+ 00c50178 ["CALL", null, ["callee:00c59350:8"]]
- 00c4fef4 bytes 73240094
+ 00c50178 bytes 76240094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-44c768974e976b603bd06d034f4318f8"></a>

### [`00c4fef8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4f/00c4fef8.md) → [`00c5017c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c5017c.md) FUN_00c5017c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3bd5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bd5c.md) · 呼出先 6件 [`00c3bd5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bd5c.md) [`00c40e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40e0c.md) [`00c518c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c518c0.md) [`00c51960`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c51960.md) [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md)
- 新版 呼出元 1件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) · 呼出先 6件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) [`00c51b44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51b44.md) [`00c51be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51be4.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.57% / 新版 96.57%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c50278",
      "incomplete_value": false,
      "site": "00c50278",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:970:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4fff4",
      "incomplete_value": false,
      "site": "00c4fff4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:6e0:8"
          ]
        ]
      ]
    },
    "ordinal": 12,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c50354",
      "incomplete_value": false,
      "site": "00c50354",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9b000:8"
          ],
          [
            "leaf",
            "const:50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c500d0",
      "incomplete_value": false,
      "site": "00c500d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:dc0:8"
          ]
        ]
      ]
    },
    "ordinal": 25,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c503f0",
      "incomplete_value": false,
      "site": "00c503f0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9b000:8"
          ],
          [
            "leaf",
            "const:50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c5016c",
      "incomplete_value": false,
      "site": "00c5016c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:dc0:8"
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
      "00c50278",
      "DATA",
      [
        "storage",
        "00c986e0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c50354",
      "DATA",
      [
        "storage",
        "00c9adc0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c503f0",
      "DATA",
      [
        "storage",
        "00c9adc0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c50278",
      "DATA",
      [
        "storage",
        "00c98970",
        null,
        "undefined *"
      ]
    ],
    [
      "00c50354",
      "DATA",
      [
        "storage",
        "00c9b050",
        null,
        "undefined *"
      ]
    ],
    [
      "00c503f0",
      "DATA",
      [
        "storage",
        "00c9b050",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4ffbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4f/00c4fef8.md#insn-00c4ffbc) · [`00c4fff0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4f/00c4fef8.md#insn-00c4fff0) · [`00c50060`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4f/00c4fef8.md#insn-00c50060)
- 新版 [`00c50240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c5017c.md#insn-00c50240) · [`00c50274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c5017c.md#insn-00c50274) · [`00c502e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c5017c.md#insn-00c502e4)

~~~diff
- 00c4ffbc ["INT_ADD", "register:40f0:8", ["const:c4ffbc:8", "const:4:8"]]
- 00c4ffbc ["CALL", null, ["callee:00c5b350:8"]]
+ 00c50240 ["INT_ADD", "register:40f0:8", ["const:c50240:8", "const:4:8"]]
+ 00c50240 ["CALL", null, ["callee:00c5b350:8"]]
- 00c4ffbc bytes 412c0094
+ 00c50240 bytes 442c0094
- 00c4fff0 ["COPY", "tmp:0:8", ["const:6e0:8"]]
- 00c4fff0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c4fff0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c4fff0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c50274 ["COPY", "tmp:0:8", ["const:970:8"]]
+ 00c50274 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c50274 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c50274 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c4fff0 bytes 08811b91
+ 00c50274 bytes 08c12591
- 00c50060 ["INT_ADD", "register:40f0:8", ["const:c50060:8", "const:4:8"]]
- 00c50060 ["CALL", null, ["callee:00c51b44:8"]]
+ 00c502e4 ["INT_ADD", "register:40f0:8", ["const:c502e4:8", "const:4:8"]]
+ 00c502e4 ["CALL", null, ["callee:00c51b44:8"]]
- 00c50060 bytes 18060094
+ 00c502e4 bytes 18060094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-572b307e78eee54d62782087d529a0a6"></a>

### [`00c501b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c50/00c501b4.md) → [`00c50438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50438.md) FUN_00c50438

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3bd5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bd5c.md) · 呼出先 3件 [`00c3d29c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3d29c.md) [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) · 呼出先 3件 [`00c3d520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d520.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.24% / 新版 95.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c50544",
      "incomplete_value": false,
      "site": "00c50544",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9b000:8"
          ],
          [
            "leaf",
            "const:1a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c502c0",
      "incomplete_value": false,
      "site": "00c502c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:f10:8"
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
      "00c50544",
      "DATA",
      [
        "storage",
        "00c9af10",
        null,
        "undefined *"
      ]
    ],
    [
      "00c50564",
      "DATA",
      [
        "storage",
        "002b36c7",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c50544",
      "DATA",
      [
        "storage",
        "00c9b1a0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c50564",
      "DATA",
      [
        "storage",
        "002b363c",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c5022c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c50/00c501b4.md#insn-00c5022c) · [`00c5024c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c50/00c501b4.md#insn-00c5024c) · [`00c50264`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c50/00c501b4.md#insn-00c50264)
- 新版 [`00c504b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50438.md#insn-00c504b0) · [`00c504d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50438.md#insn-00c504d0) · [`00c504e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50438.md#insn-00c504e8)

~~~diff
- 00c5022c ["COPY", "tmp:0:8", ["const:6c7:8"]]
- 00c5022c ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 00c5022c ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 00c5022c ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 00c504b0 ["COPY", "tmp:0:8", ["const:63c:8"]]
+ 00c504b0 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 00c504b0 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 00c504b0 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 00c5022c bytes 731e1b91
+ 00c504b0 bytes 73f21891
- 00c5024c ["COPY", "tmp:0:8", ["const:8b8:8"]]
- 00c5024c ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 00c5024c ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 00c5024c ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 00c504d0 ["COPY", "tmp:0:8", ["const:82d:8"]]
+ 00c504d0 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 00c504d0 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 00c504d0 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 00c5024c bytes 73e22291
+ 00c504d0 bytes 73b62091
- 00c50264 ["INT_ADD", "register:40f0:8", ["const:c50264:8", "const:4:8"]]
- 00c50264 ["CALL", null, ["callee:00c3d520:8"]]
+ 00c504e8 ["INT_ADD", "register:40f0:8", ["const:c504e8:8", "const:4:8"]]
+ 00c504e8 ["CALL", null, ["callee:00c3d520:8"]]
- 00c50264 bytes 0eb4ff97
+ 00c504e8 bytes 0eb4ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-deac52e98a859616b09708f2887c547f"></a>

### [`00c50304`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c50/00c50304.md) → [`00c50588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50588.md) FUN_00c50588

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3bd5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bd5c.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.35% / 新版 95.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c505f0",
      "incomplete_value": false,
      "site": "00c505f0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9b000:8"
          ],
          [
            "leaf",
            "const:210:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c5036c",
      "incomplete_value": false,
      "site": "00c5036c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:f80:8"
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
      "00c505f0",
      "DATA",
      [
        "storage",
        "00c9af80",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c505f0",
      "DATA",
      [
        "storage",
        "00c9b210",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c50338`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c50/00c50304.md#insn-00c50338) · [`00c50360`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c50/00c50304.md#insn-00c50360) · [`00c50364`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c50/00c50304.md#insn-00c50364)
- 新版 [`00c505bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50588.md#insn-00c505bc) · [`00c505e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50588.md#insn-00c505e4) · [`00c505e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50588.md#insn-00c505e8)

~~~diff
- 00c50338 ["INT_ADD", "register:40f0:8", ["const:c50338:8", "const:4:8"]]
- 00c50338 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c505bc ["INT_ADD", "register:40f0:8", ["const:c505bc:8", "const:4:8"]]
+ 00c505bc ["CALL", null, ["callee:00c5b350:8"]]
- 00c50338 bytes 622b0094
+ 00c505bc bytes 652b0094
- 00c50360 ["COPY", "register:4040:8", ["const:c9a000:8"]]
+ 00c505e4 ["COPY", "register:4040:8", ["const:c9b000:8"]]
- 00c50360 bytes 480200d0
+ 00c505e4 bytes 480200f0
- 00c50364 ["COPY", "tmp:0:8", ["const:f80:8"]]
- 00c50364 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c50364 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c50364 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c505e8 ["COPY", "tmp:0:8", ["const:210:8"]]
+ 00c505e8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c505e8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c505e8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c50364 bytes 08013e91
+ 00c505e8 bytes 08410891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4c4dc000594b2c821eb1512a789a7cef"></a>

### [`00c503b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c50/00c503b0.md) → [`00c50634`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50634.md) FUN_00c50634

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3bd5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bd5c.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.74% / 新版 95.74%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c506a8",
      "incomplete_value": false,
      "site": "00c506a8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9b000:8"
          ],
          [
            "leaf",
            "const:280:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c50424",
      "incomplete_value": false,
      "site": "00c50424",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:ff0:8"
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
      "00c506a8",
      "DATA",
      [
        "storage",
        "00c9aff0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c506a8",
      "DATA",
      [
        "storage",
        "00c9b280",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c503e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c50/00c503b0.md#insn-00c503e8) · [`00c50410`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c50/00c503b0.md#insn-00c50410) · [`00c50414`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c50/00c503b0.md#insn-00c50414)
- 新版 [`00c5066c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50634.md#insn-00c5066c) · [`00c50694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50634.md#insn-00c50694) · [`00c50698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50634.md#insn-00c50698)

~~~diff
- 00c503e8 ["INT_ADD", "register:40f0:8", ["const:c503e8:8", "const:4:8"]]
- 00c503e8 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c5066c ["INT_ADD", "register:40f0:8", ["const:c5066c:8", "const:4:8"]]
+ 00c5066c ["CALL", null, ["callee:00c5b350:8"]]
- 00c503e8 bytes 362b0094
+ 00c5066c bytes 392b0094
- 00c50410 ["COPY", "register:4050:8", ["const:c9a000:8"]]
+ 00c50694 ["COPY", "register:4050:8", ["const:c9b000:8"]]
- 00c50410 bytes 4a0200d0
+ 00c50694 bytes 4a0200f0
- 00c50414 ["COPY", "tmp:0:8", ["const:ff0:8"]]
- 00c50414 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 00c50414 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 00c50414 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 00c50698 ["COPY", "tmp:0:8", ["const:280:8"]]
+ 00c50698 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 00c50698 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 00c50698 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 00c50414 bytes 4ac13f91
+ 00c50698 bytes 4a010a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a563a939a27649a7ab3f0bef11eb38f2"></a>

### [`00c5046c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c50/00c5046c.md) → [`00c506f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c506f0.md) FUN_00c506f0

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3bd5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bd5c.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.91% / 新版 90.91%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c50754",
      "incomplete_value": false,
      "site": "00c50754",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:f70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c504d0",
      "incomplete_value": false,
      "site": "00c504d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:ce0:8"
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
      "definition_site": "00c50774",
      "incomplete_value": false,
      "site": "00c50774",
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
            "const:54f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c504f0",
      "incomplete_value": false,
      "site": "00c504f0",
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
            "const:667:8"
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
      "00c50754",
      "DATA",
      [
        "storage",
        "00c9ace0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c50774",
      "DATA",
      [
        "storage",
        "002a7667",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c50754",
      "DATA",
      [
        "storage",
        "00c9af70",
        null,
        "undefined *"
      ]
    ],
    [
      "00c50774",
      "DATA",
      [
        "storage",
        "002a754f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c504a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c50/00c5046c.md#insn-00c504a0) · [`00c504c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c50/00c5046c.md#insn-00c504c4) · [`00c504e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c50/00c5046c.md#insn-00c504e8)
- 新版 [`00c50724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c506f0.md#insn-00c50724) · [`00c50748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c506f0.md#insn-00c50748) · [`00c5076c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c506f0.md#insn-00c5076c)

~~~diff
- 00c504a0 ["INT_ADD", "register:40f0:8", ["const:c504a0:8", "const:4:8"]]
- 00c504a0 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c50724 ["INT_ADD", "register:40f0:8", ["const:c50724:8", "const:4:8"]]
+ 00c50724 ["CALL", null, ["callee:00c5b350:8"]]
- 00c504a0 bytes 082b0094
+ 00c50724 bytes 0b2b0094
- 00c504c4 ["COPY", "tmp:0:8", ["const:ce0:8"]]
- 00c504c4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c504c4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c504c4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c50748 ["COPY", "tmp:0:8", ["const:f70:8"]]
+ 00c50748 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c50748 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c50748 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c504c4 bytes 08813391
+ 00c50748 bytes 08c13d91
- 00c504e8 ["COPY", "tmp:0:8", ["const:667:8"]]
- 00c504e8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00c504e8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00c504e8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00c5076c ["COPY", "tmp:0:8", ["const:54f:8"]]
+ 00c5076c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00c5076c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00c5076c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00c504e8 bytes 299d1991
+ 00c5076c bytes 293d1591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f0d417ba92b36817333721074e9e8518"></a>

### [`00c5051c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c50/00c5051c.md) → [`00c507a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c507a0.md) FUN_00c507a0

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3bd5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bd5c.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.45% / 新版 95.45%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c50804",
      "incomplete_value": false,
      "site": "00c50804",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:f70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c50580",
      "incomplete_value": false,
      "site": "00c50580",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:ce0:8"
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
      "00c50804",
      "DATA",
      [
        "storage",
        "00c9ace0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c50804",
      "DATA",
      [
        "storage",
        "00c9af70",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c50550`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c50/00c5051c.md#insn-00c50550) · [`00c50574`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c50/00c5051c.md#insn-00c50574) · [`00c505c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c50/00c5051c.md#insn-00c505c8)
- 新版 [`00c507d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c507a0.md#insn-00c507d4) · [`00c507f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c507a0.md#insn-00c507f8) · [`00c5084c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c507a0.md#insn-00c5084c)

~~~diff
- 00c50550 ["INT_ADD", "register:40f0:8", ["const:c50550:8", "const:4:8"]]
- 00c50550 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c507d4 ["INT_ADD", "register:40f0:8", ["const:c507d4:8", "const:4:8"]]
+ 00c507d4 ["CALL", null, ["callee:00c5b350:8"]]
- 00c50550 bytes dc2a0094
+ 00c507d4 bytes df2a0094
- 00c50574 ["COPY", "tmp:0:8", ["const:ce0:8"]]
- 00c50574 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c50574 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c50574 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c507f8 ["COPY", "tmp:0:8", ["const:f70:8"]]
+ 00c507f8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c507f8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c507f8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c50574 bytes 08813391
+ 00c507f8 bytes 08c13d91
- 00c505c8 ["INT_ADD", "register:40f0:8", ["const:c505c8:8", "const:4:8"]]
- 00c505c8 ["CALL", null, ["callee:00c59350:8"]]
+ 00c5084c ["INT_ADD", "register:40f0:8", ["const:c5084c:8", "const:4:8"]]
+ 00c5084c ["CALL", null, ["callee:00c59350:8"]]
- 00c505c8 bytes be220094
+ 00c5084c bytes c1220094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7e23b5803e3b2c37df727df451391d1e"></a>

### [`00c50a30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c50/00c50a30.md) → [`00c50cb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50cb4.md) FUN_00c50cb4

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c461d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c46/00c461d4.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c46458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46458.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.69% / 新版 98.69%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c50e44",
      "incomplete_value": true,
      "site": "00c50e50",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:6a3:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c50bc0",
      "incomplete_value": true,
      "site": "00c50bcc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:737:8"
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
      "00c50e44",
      "READ",
      [
        "storage",
        "002bd737",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c50e44",
      "READ",
      [
        "storage",
        "002bd6a3",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c50a7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c50/00c50a30.md#insn-00c50a7c) · [`00c50aa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c50/00c50a30.md#insn-00c50aa4) · [`00c50adc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c50/00c50a30.md#insn-00c50adc)
- 新版 [`00c50d00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50cb4.md#insn-00c50d00) · [`00c50d28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50cb4.md#insn-00c50d28) · [`00c50d60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50cb4.md#insn-00c50d60)

~~~diff
- 00c50a7c ["INT_ADD", "register:40f0:8", ["const:c50a7c:8", "const:4:8"]]
- 00c50a7c ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c50d00 ["INT_ADD", "register:40f0:8", ["const:c50d00:8", "const:4:8"]]
+ 00c50d00 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c50a7c bytes b1290094
+ 00c50d00 bytes b4290094
- 00c50aa4 ["INT_ADD", "register:40f0:8", ["const:c50aa4:8", "const:4:8"]]
- 00c50aa4 ["CALL", null, ["callee:00c46458:8"]]
+ 00c50d28 ["INT_ADD", "register:40f0:8", ["const:c50d28:8", "const:4:8"]]
+ 00c50d28 ["CALL", null, ["callee:00c46458:8"]]
- 00c50aa4 bytes ccd5ff97
+ 00c50d28 bytes ccd5ff97
- 00c50adc ["INT_ADD", "register:40f0:8", ["const:c50adc:8", "const:4:8"]]
- 00c50adc ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c50d60 ["INT_ADD", "register:40f0:8", ["const:c50d60:8", "const:4:8"]]
+ 00c50d60 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c50adc bytes 99290094
+ 00c50d60 bytes 9c290094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a563f08be31db0516a5da3b75bf037b3"></a>

### [`00c51144`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c51144.md) → [`00c513c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c513c8.md) FUN_00c513c8

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.81% / 新版 96.81%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c514a0",
      "incomplete_value": true,
      "site": "00c514ac",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:6a3:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c5121c",
      "incomplete_value": true,
      "site": "00c51228",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:737:8"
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
      "00c514a0",
      "READ",
      [
        "storage",
        "002bd737",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c514a0",
      "READ",
      [
        "storage",
        "002bd6a3",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c51168`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c51144.md#insn-00c51168) · [`00c5119c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c51144.md#insn-00c5119c) · [`00c51200`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c51144.md#insn-00c51200)
- 新版 [`00c513ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c513c8.md#insn-00c513ec) · [`00c51420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c513c8.md#insn-00c51420) · [`00c51484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c513c8.md#insn-00c51484)

~~~diff
- 00c51168 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c51168 ["INT_ADD", "register:40f0:8", ["const:c51168:8", "const:4:8"]]
- 00c51168 ["CALLIND", null, ["register:0:8"]]
+ 00c513ec ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c513ec ["INT_ADD", "register:40f0:8", ["const:c513ec:8", "const:4:8"]]
+ 00c513ec ["CALLIND", null, ["register:0:8"]]
- 00c51168 bytes 00013fd6
+ 00c513ec bytes 00013fd6
- 00c5119c ["INT_ADD", "register:40f0:8", ["const:c5119c:8", "const:4:8"]]
- 00c5119c ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c51420 ["INT_ADD", "register:40f0:8", ["const:c51420:8", "const:4:8"]]
+ 00c51420 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c5119c bytes e9270094
+ 00c51420 bytes ec270094
- 00c51200 ["INT_ADD", "register:40f0:8", ["const:c51200:8", "const:4:8"]]
- 00c51200 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c51484 ["INT_ADD", "register:40f0:8", ["const:c51484:8", "const:4:8"]]
+ 00c51484 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c51200 bytes d0270094
+ 00c51484 bytes d3270094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-85d24c200715903309a05bd5f2944d69"></a>

### [`00c5152c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c5152c.md) → [`00c517b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c517b0.md) FUN_00c517b0

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.37% / 新版 98.37%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c51818",
      "incomplete_value": true,
      "site": "00c51824",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:558:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c51594",
      "incomplete_value": true,
      "site": "00c515a0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:670:8"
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
      "00c51818",
      "READ",
      [
        "storage",
        "002a7670",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c51818",
      "READ",
      [
        "storage",
        "002a7558",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c51578`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c5152c.md#insn-00c51578) · [`00c5158c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c5152c.md#insn-00c5158c) · [`00c515d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c5152c.md#insn-00c515d8)
- 新版 [`00c517fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c517b0.md#insn-00c517fc) · [`00c51810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c517b0.md#insn-00c51810) · [`00c5185c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c517b0.md#insn-00c5185c)

~~~diff
- 00c51578 ["INT_ADD", "register:40f0:8", ["const:c51578:8", "const:4:8"]]
- 00c51578 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c517fc ["INT_ADD", "register:40f0:8", ["const:c517fc:8", "const:4:8"]]
+ 00c517fc ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c51578 bytes f2260094
+ 00c517fc bytes f5260094
- 00c5158c ["COPY", "tmp:0:8", ["const:670:8"]]
- 00c5158c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00c5158c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00c5158c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00c51810 ["COPY", "tmp:0:8", ["const:558:8"]]
+ 00c51810 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00c51810 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00c51810 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00c5158c bytes 29c11991
+ 00c51810 bytes 29611591
- 00c515d8 ["INT_ADD", "register:40f0:8", ["const:c515d8:8", "const:4:8"]]
- 00c515d8 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c5185c ["INT_ADD", "register:40f0:8", ["const:c5185c:8", "const:4:8"]]
+ 00c5185c ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c515d8 bytes da260094
+ 00c5185c bytes dd260094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bcd89105ab677e57dcb7a5c6b20de4d4"></a>

### [`00c518c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c518c0.md) → [`00c51b44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51b44.md) FUN_00c51b44

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c4fef8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4f/00c4fef8.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c5017c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c5017c.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.00% / 新版 95.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c51ba8",
      "incomplete_value": false,
      "site": "00c51ba8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:fe0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c51924",
      "incomplete_value": false,
      "site": "00c51924",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:d50:8"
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
      "00c51ba8",
      "DATA",
      [
        "storage",
        "00c9ad50",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c51ba8",
      "DATA",
      [
        "storage",
        "00c9afe0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c518f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c518c0.md#insn-00c518f4) · [`00c51918`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c518c0.md#insn-00c51918) · [`00c5195c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c518c0.md#insn-00c5195c)
- 新版 [`00c51b78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51b44.md#insn-00c51b78) · [`00c51b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51b44.md#insn-00c51b9c) · [`00c51be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51b44.md#insn-00c51be0)

~~~diff
- 00c518f4 ["INT_ADD", "register:40f0:8", ["const:c518f4:8", "const:4:8"]]
- 00c518f4 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c51b78 ["INT_ADD", "register:40f0:8", ["const:c51b78:8", "const:4:8"]]
+ 00c51b78 ["CALL", null, ["callee:00c5b350:8"]]
- 00c518f4 bytes f3250094
+ 00c51b78 bytes f6250094
- 00c51918 ["COPY", "tmp:0:8", ["const:d50:8"]]
- 00c51918 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c51918 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c51918 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c51b9c ["COPY", "tmp:0:8", ["const:fe0:8"]]
+ 00c51b9c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c51b9c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c51b9c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c51918 bytes 08413591
+ 00c51b9c bytes 08813f91
- 00c5195c ["INT_ADD", "register:40f0:8", ["const:c5195c:8", "const:4:8"]]
- 00c5195c ["CALL", null, ["callee:00c59350:8"]]
+ 00c51be0 ["INT_ADD", "register:40f0:8", ["const:c51be0:8", "const:4:8"]]
+ 00c51be0 ["CALL", null, ["callee:00c59350:8"]]
- 00c5195c bytes d91d0094
+ 00c51be0 bytes dc1d0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d984f9b9a17bc6a2469dd364e9d8bc95"></a>

### [`00c51960`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c51960.md) → [`00c51be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51be4.md) FUN_00c51be4

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c4fef8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4f/00c4fef8.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c5017c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c5017c.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.24% / 新版 95.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c51c4c",
      "incomplete_value": false,
      "site": "00c51c4c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9b000:8"
          ],
          [
            "leaf",
            "const:50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c519c8",
      "incomplete_value": false,
      "site": "00c519c8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:dc0:8"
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
      "00c51c4c",
      "DATA",
      [
        "storage",
        "00c9adc0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c51c4c",
      "DATA",
      [
        "storage",
        "00c9b050",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c51998`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c51960.md#insn-00c51998) · [`00c519b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c51960.md#insn-00c519b8) · [`00c519bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c51960.md#insn-00c519bc)
- 新版 [`00c51c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51be4.md#insn-00c51c1c) · [`00c51c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51be4.md#insn-00c51c3c) · [`00c51c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51be4.md#insn-00c51c40)

~~~diff
- 00c51998 ["INT_ADD", "register:40f0:8", ["const:c51998:8", "const:4:8"]]
- 00c51998 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c51c1c ["INT_ADD", "register:40f0:8", ["const:c51c1c:8", "const:4:8"]]
+ 00c51c1c ["CALL", null, ["callee:00c5b350:8"]]
- 00c51998 bytes ca250094
+ 00c51c1c bytes cd250094
- 00c519b8 ["COPY", "register:4040:8", ["const:c9a000:8"]]
+ 00c51c3c ["COPY", "register:4040:8", ["const:c9b000:8"]]
- 00c519b8 bytes 480200b0
+ 00c51c3c bytes 480200d0
- 00c519bc ["COPY", "tmp:0:8", ["const:dc0:8"]]
- 00c519bc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c519bc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c519bc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c51c40 ["COPY", "tmp:0:8", ["const:50:8"]]
+ 00c51c40 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c51c40 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c51c40 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c519bc bytes 08013791
+ 00c51c40 bytes 08410191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-74fc1fdc1cc41caf504d49a02c7392e9"></a>

### [`00c51c8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c51c8c.md) → [`00c51f10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51f10.md) FUN_00c51f10

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3bd5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bd5c.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.12% / 新版 95.12%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c51f78",
      "incomplete_value": false,
      "site": "00c51f78",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9b000:8"
          ],
          [
            "leaf",
            "const:c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c51cf4",
      "incomplete_value": false,
      "site": "00c51cf4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:e30:8"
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
      "00c51f78",
      "DATA",
      [
        "storage",
        "00c9ae30",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c51f78",
      "DATA",
      [
        "storage",
        "00c9b0c0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c51cc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c51c8c.md#insn-00c51cc4) · [`00c51ce4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c51c8c.md#insn-00c51ce4) · [`00c51ce8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c51c8c.md#insn-00c51ce8)
- 新版 [`00c51f48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51f10.md#insn-00c51f48) · [`00c51f68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51f10.md#insn-00c51f68) · [`00c51f6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51f10.md#insn-00c51f6c)

~~~diff
- 00c51cc4 ["INT_ADD", "register:40f0:8", ["const:c51cc4:8", "const:4:8"]]
- 00c51cc4 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c51f48 ["INT_ADD", "register:40f0:8", ["const:c51f48:8", "const:4:8"]]
+ 00c51f48 ["CALL", null, ["callee:00c5b350:8"]]
- 00c51cc4 bytes ff240094
+ 00c51f48 bytes 02250094
- 00c51ce4 ["COPY", "register:4040:8", ["const:c9a000:8"]]
+ 00c51f68 ["COPY", "register:4040:8", ["const:c9b000:8"]]
- 00c51ce4 bytes 480200b0
+ 00c51f68 bytes 480200d0
- 00c51ce8 ["COPY", "tmp:0:8", ["const:e30:8"]]
- 00c51ce8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c51ce8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c51ce8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c51f6c ["COPY", "tmp:0:8", ["const:c0:8"]]
+ 00c51f6c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c51f6c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c51f6c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c51ce8 bytes 08c13891
+ 00c51f6c bytes 08010391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-89c435baa1ac184e8625d5ed4e78c3f5"></a>

### [`00c51d5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c51d5c.md) → [`00c51fe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51fe0.md) FUN_00c51fe0

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c3909c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c3909c.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c39320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39320.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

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
      "definition_site": "00c52164",
      "incomplete_value": false,
      "site": "00c52174",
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
            "const:570:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c51ee0",
      "incomplete_value": false,
      "site": "00c51ef0",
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
            "const:5fb:8"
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
      "definition_site": "00c5216c",
      "incomplete_value": false,
      "site": "00c52174",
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
            "const:3ce:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c51ee8",
      "incomplete_value": false,
      "site": "00c51ef0",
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
            "const:4e6:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c52164",
      "PARAM",
      [
        "storage",
        "002ac5fb",
        null,
        "string"
      ]
    ],
    [
      "00c5216c",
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
      "00c52164",
      "PARAM",
      [
        "storage",
        "002ac570",
        null,
        "string"
      ]
    ],
    [
      "00c5216c",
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

- 旧版 [`00c51ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c51d5c.md#insn-00c51ef0) · [`00c51db8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c51d5c.md#insn-00c51db8) · [`00c51e00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c51d5c.md#insn-00c51e00)
- 新版 [`00c52174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51fe0.md#insn-00c52174) · [`00c5203c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51fe0.md#insn-00c5203c) · [`00c52084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51fe0.md#insn-00c52084)

~~~diff
- 00c51ef0 ["INT_ADD", "register:40f0:8", ["const:c51ef0:8", "const:4:8"]]
- 00c51ef0 ["CALL", null, ["callee:00c39320:8"]]
+ 00c52174 ["INT_ADD", "register:40f0:8", ["const:c52174:8", "const:4:8"]]
+ 00c52174 ["CALL", null, ["callee:00c39320:8"]]
- 00c51ef0 bytes 6b9cff97
+ 00c52174 bytes 6b9cff97
- 00c51db8 ["INT_ADD", "register:40f0:8", ["const:c51db8:8", "const:4:8"]]
- 00c51db8 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c5203c ["INT_ADD", "register:40f0:8", ["const:c5203c:8", "const:4:8"]]
+ 00c5203c ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c51db8 bytes e2240094
+ 00c5203c bytes e5240094
- 00c51e00 ["INT_ADD", "register:40f0:8", ["const:c51e00:8", "const:4:8"]]
- 00c51e00 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c52084 ["INT_ADD", "register:40f0:8", ["const:c52084:8", "const:4:8"]]
+ 00c52084 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c51e00 bytes d0240094
+ 00c52084 bytes d3240094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f626d959eca38323a0c26fe98a422d6d"></a>

### [`00c51f08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c51f08.md) → [`00c5218c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c5218c.md) FUN_00c5218c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3bd5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bd5c.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.56% / 新版 95.56%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c521f8",
      "incomplete_value": false,
      "site": "00c521f8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9b000:8"
          ],
          [
            "leaf",
            "const:130:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c51f74",
      "incomplete_value": false,
      "site": "00c51f74",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:ea0:8"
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
      "00c521f8",
      "DATA",
      [
        "storage",
        "00c9aea0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c521f8",
      "DATA",
      [
        "storage",
        "00c9b130",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c51f40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c51f08.md#insn-00c51f40) · [`00c51f68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c51f08.md#insn-00c51f68) · [`00c51f6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c51f08.md#insn-00c51f6c)
- 新版 [`00c521c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c5218c.md#insn-00c521c4) · [`00c521ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c5218c.md#insn-00c521ec) · [`00c521f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c5218c.md#insn-00c521f0)

~~~diff
- 00c51f40 ["INT_ADD", "register:40f0:8", ["const:c51f40:8", "const:4:8"]]
- 00c51f40 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c521c4 ["INT_ADD", "register:40f0:8", ["const:c521c4:8", "const:4:8"]]
+ 00c521c4 ["CALL", null, ["callee:00c5b350:8"]]
- 00c51f40 bytes 60240094
+ 00c521c4 bytes 63240094
- 00c51f68 ["COPY", "register:4040:8", ["const:c9a000:8"]]
+ 00c521ec ["COPY", "register:4040:8", ["const:c9b000:8"]]
- 00c51f68 bytes 480200b0
+ 00c521ec bytes 480200b0
- 00c51f6c ["COPY", "tmp:0:8", ["const:ea0:8"]]
- 00c51f6c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c51f6c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c51f6c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c521f0 ["COPY", "tmp:0:8", ["const:130:8"]]
+ 00c521f0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c521f0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c521f0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c51f6c bytes 08813a91
+ 00c521f0 bytes 08c10491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-21d60166997d266690014d525798c5fb"></a>

### [`00c52c04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c52/00c52c04.md) → [`00c52e88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c52e88.md) FUN_00c52e88

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00c528cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c52/00c528cc.md) [`00c52adc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c52/00c52adc.md) · 呼出先 6件 [`00c3909c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c3909c.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c59700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59700.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md)
- 新版 呼出元 2件 [`00c52b50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c52b50.md) [`00c52d60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c52d60.md) · 呼出先 6件 [`00c39320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39320.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.98% / 新版 97.98%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c52ff8",
      "incomplete_value": false,
      "site": "00c53008",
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
            "const:886:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c52d74",
      "incomplete_value": false,
      "site": "00c52d84",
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
            "const:911:8"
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
      "definition_site": "00c53000",
      "incomplete_value": false,
      "site": "00c53008",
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
            "const:a22:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c52d7c",
      "incomplete_value": false,
      "site": "00c52d84",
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
            "const:aad:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c52ff8",
      "PARAM",
      [
        "storage",
        "002b2911",
        null,
        "string"
      ]
    ],
    [
      "00c53000",
      "PARAM",
      [
        "storage",
        "002a8aad",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c52ff8",
      "PARAM",
      [
        "storage",
        "002b2886",
        null,
        "string"
      ]
    ],
    [
      "00c53000",
      "PARAM",
      [
        "storage",
        "002a8a22",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c52d84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c52/00c52c04.md#insn-00c52d84) · [`00c52c5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c52/00c52c04.md#insn-00c52c5c) · [`00c52c9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c52/00c52c04.md#insn-00c52c9c)
- 新版 [`00c53008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c52e88.md#insn-00c53008) · [`00c52ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c52e88.md#insn-00c52ee0) · [`00c52f20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c52e88.md#insn-00c52f20)

~~~diff
- 00c52d84 ["INT_ADD", "register:40f0:8", ["const:c52d84:8", "const:4:8"]]
- 00c52d84 ["CALL", null, ["callee:00c39320:8"]]
+ 00c53008 ["INT_ADD", "register:40f0:8", ["const:c53008:8", "const:4:8"]]
+ 00c53008 ["CALL", null, ["callee:00c39320:8"]]
- 00c52d84 bytes c698ff97
+ 00c53008 bytes c698ff97
- 00c52c5c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c52c5c ["INT_ADD", "register:40f0:8", ["const:c52c5c:8", "const:4:8"]]
- 00c52c5c ["CALLIND", null, ["register:0:8"]]
+ 00c52ee0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c52ee0 ["INT_ADD", "register:40f0:8", ["const:c52ee0:8", "const:4:8"]]
+ 00c52ee0 ["CALLIND", null, ["register:0:8"]]
- 00c52c5c bytes 00013fd6
+ 00c52ee0 bytes 00013fd6
- 00c52c9c ["INT_ADD", "register:40f0:8", ["const:c52c9c:8", "const:4:8"]]
- 00c52c9c ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c52f20 ["INT_ADD", "register:40f0:8", ["const:c52f20:8", "const:4:8"]]
+ 00c52f20 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c52c9c bytes 29210094
+ 00c52f20 bytes 2c210094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-81960cf91eeaff580e651771b9c72482"></a>

### [`00c52ff4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c52/00c52ff4.md) → [`00c53278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53278.md) __cxa_free_exception

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c58fc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fc0.md) · 呼出先 1件 [`00c538a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c538a8.md)
- 新版 呼出元 1件 [`00c59250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59250.md) · 呼出先 1件 [`00c53b2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53b2c.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 87.50% / 新版 87.50%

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
      "site": "00c53288",
      "value": [
        "leaf",
        "ram:c53b2c:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00c53004",
      "value": [
        "leaf",
        "ram:c538a8:8"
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
      "00c53288",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00c538a8"
      ]
    ]
  ],
  "added": [
    [
      "00c53288",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00c53b2c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c53004`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c52/00c52ff4.md#insn-00c53004)
- 新版 [`00c53288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53278.md#insn-00c53288)

~~~diff
- 00c53004 ["INT_ADD", "register:40f0:8", ["const:c53004:8", "const:4:8"]]
- 00c53004 ["CALL", null, ["ram:c538a8:8"]]
+ 00c53288 ["INT_ADD", "register:40f0:8", ["const:c53288:8", "const:4:8"]]
+ 00c53288 ["CALL", null, ["ram:c53b2c:8"]]
- 00c53004 bytes 29020094
+ 00c53288 bytes 29020094
~~~


<a id="compare-0f2741fc56326a0017af003af1ded525"></a>

### [`00c53088`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c53088.md) → [`00c5330c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c5330c.md) FUN_00c5330c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c53018`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c53018.md) · 呼出先 4件 [`00440f9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00440/00440f9c.md) [`00c38970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38970.md) [`00c538a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c538a8.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md)
- 新版 呼出元 1件 [`00c5329c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c5329c.md) · 呼出先 4件 [`00440fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00440/00440fac.md) [`00c38bf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38bf4.md) [`00c53b2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53b2c.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 96.00% / 新版 96.00%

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
      "site": "00c53350",
      "value": [
        "leaf",
        "ram:c53b2c:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00c530cc",
      "value": [
        "leaf",
        "ram:c538a8:8"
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
      "00c53350",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00c538a8"
      ]
    ]
  ],
  "added": [
    [
      "00c53350",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00c53b2c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c530cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c53088.md#insn-00c530cc) · [`00c530ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c53088.md#insn-00c530ac) · [`00c530c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c53088.md#insn-00c530c4)
- 新版 [`00c53350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c5330c.md#insn-00c53350) · [`00c53330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c5330c.md#insn-00c53330) · [`00c53348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c5330c.md#insn-00c53348)

~~~diff
- 00c530cc ["INT_ADD", "register:40f0:8", ["const:c530cc:8", "const:4:8"]]
- 00c530cc ["CALL", null, ["ram:c538a8:8"]]
+ 00c53350 ["INT_ADD", "register:40f0:8", ["const:c53350:8", "const:4:8"]]
+ 00c53350 ["CALL", null, ["ram:c53b2c:8"]]
- 00c530cc bytes f7010094
+ 00c53350 bytes f7010094
- 00c530ac ["INT_ADD", "register:40f0:8", ["const:c530ac:8", "const:4:8"]]
- 00c530ac ["CALL", null, ["callee:00c55020:8"]]
+ 00c53330 ["INT_ADD", "register:40f0:8", ["const:c53330:8", "const:4:8"]]
+ 00c53330 ["CALL", null, ["callee:00c55020:8"]]
- 00c530ac bytes 39070094
+ 00c53330 bytes 3c070094
- 00c530c4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c530c4 ["INT_ADD", "register:40f0:8", ["const:c530c4:8", "const:4:8"]]
- 00c530c4 ["CALLIND", null, ["register:0:8"]]
+ 00c53348 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c53348 ["INT_ADD", "register:40f0:8", ["const:c53348:8", "const:4:8"]]
+ 00c53348 ["CALLIND", null, ["register:0:8"]]
- 00c530c4 bytes 00013fd6
+ 00c53348 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-641a5026fbb821549267dd95e8379508"></a>

### [`00c531c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c531c0.md) → [`00c53444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53444.md) __cxa_end_catch

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c59370`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59370.md) · 呼出先 4件 [`00c538a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c538a8.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c551cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c551cc.md) [`00c5fe40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fe40.md)
- 新版 呼出元 1件 [`00c59600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59600.md) · 呼出先 4件 [`00c53b2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53b2c.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c5545c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5545c.md) [`00c600d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c600d0.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 96.49% / 新版 96.49%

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
      "site": "00c534b4",
      "value": [
        "leaf",
        "ram:c53b2c:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00c53230",
      "value": [
        "leaf",
        "ram:c538a8:8"
      ]
    },
    "ordinal": 1,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00c534e4",
      "value": [
        "leaf",
        "ram:c53b2c:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00c53260",
      "value": [
        "leaf",
        "ram:c538a8:8"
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
      "00c534b4",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00c538a8"
      ]
    ],
    [
      "00c534e4",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00c538a8"
      ]
    ]
  ],
  "added": [
    [
      "00c534b4",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00c53b2c"
      ]
    ],
    [
      "00c534e4",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00c53b2c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c53230`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c531c0.md#insn-00c53230) · [`00c53260`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c531c0.md#insn-00c53260) · [`00c531d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c531c0.md#insn-00c531d0)
- 新版 [`00c534b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53444.md#insn-00c534b4) · [`00c534e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53444.md#insn-00c534e4) · [`00c53454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53444.md#insn-00c53454)

~~~diff
- 00c53230 ["INT_ADD", "register:40f0:8", ["const:c53230:8", "const:4:8"]]
- 00c53230 ["CALL", null, ["ram:c538a8:8"]]
+ 00c534b4 ["INT_ADD", "register:40f0:8", ["const:c534b4:8", "const:4:8"]]
+ 00c534b4 ["CALL", null, ["ram:c53b2c:8"]]
- 00c53230 bytes 9e010094
+ 00c534b4 bytes 9e010094
- 00c53260 ["INT_ADD", "register:40f0:8", ["const:c53260:8", "const:4:8"]]
- 00c53260 ["CALL", null, ["ram:c538a8:8"]]
+ 00c534e4 ["INT_ADD", "register:40f0:8", ["const:c534e4:8", "const:4:8"]]
+ 00c534e4 ["CALL", null, ["ram:c53b2c:8"]]
- 00c53260 bytes 92010094
+ 00c534e4 bytes 92010094
- 00c531d0 ["INT_ADD", "register:40f0:8", ["const:c531d0:8", "const:4:8"]]
- 00c531d0 ["CALL", null, ["callee:00c600d0:8"]]
+ 00c53454 ["INT_ADD", "register:40f0:8", ["const:c53454:8", "const:4:8"]]
+ 00c53454 ["CALL", null, ["callee:00c600d0:8"]]
- 00c531d0 bytes 1c330094
+ 00c53454 bytes 1f330094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0765a56a0d6f5cd38bd0fc6bca6869ad"></a>

### [`00c532ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c532ac.md) → [`00c53530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53530.md) __cxa_decrement_exception_refcount

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5efb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5efb0.md) · 呼出先 2件 [`00c538a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c538a8.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md)
- 新版 呼出元 1件 [`00c5f240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f240.md) · 呼出先 2件 [`00c53b2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53b2c.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)

変更の種類 call, call_target, constant, operands_and_dependencies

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
      "definition_site": null,
      "incomplete_value": true,
      "site": "00c53570",
      "value": [
        "leaf",
        "ram:c53b2c:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00c532ec",
      "value": [
        "leaf",
        "ram:c538a8:8"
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
      "00c53570",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00c538a8"
      ]
    ]
  ],
  "added": [
    [
      "00c53570",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00c53b2c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c532ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c532ac.md#insn-00c532ec) · [`00c532cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c532ac.md#insn-00c532cc) · [`00c532e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c532ac.md#insn-00c532e4)
- 新版 [`00c53570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53530.md#insn-00c53570) · [`00c53550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53530.md#insn-00c53550) · [`00c53568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53530.md#insn-00c53568)

~~~diff
- 00c532ec ["INT_ADD", "register:40f0:8", ["const:c532ec:8", "const:4:8"]]
- 00c532ec ["CALL", null, ["ram:c538a8:8"]]
+ 00c53570 ["INT_ADD", "register:40f0:8", ["const:c53570:8", "const:4:8"]]
+ 00c53570 ["CALL", null, ["ram:c53b2c:8"]]
- 00c532ec bytes 6f010094
+ 00c53570 bytes 6f010094
- 00c532cc ["INT_ADD", "register:40f0:8", ["const:c532cc:8", "const:4:8"]]
- 00c532cc ["CALL", null, ["callee:00c55020:8"]]
+ 00c53550 ["INT_ADD", "register:40f0:8", ["const:c53550:8", "const:4:8"]]
+ 00c53550 ["CALL", null, ["callee:00c55020:8"]]
- 00c532cc bytes b1060094
+ 00c53550 bytes b4060094
- 00c532e4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c532e4 ["INT_ADD", "register:40f0:8", ["const:c532e4:8", "const:4:8"]]
- 00c532e4 ["CALLIND", null, ["register:0:8"]]
+ 00c53568 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c53568 ["INT_ADD", "register:40f0:8", ["const:c53568:8", "const:4:8"]]
+ 00c53568 ["CALLIND", null, ["register:0:8"]]
- 00c532e4 bytes 00013fd6
+ 00c53568 bytes 00013fd6
~~~


<a id="compare-7392c9bd2d37bec271ac701bb92dc62b"></a>

### [`00c53608`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c53608.md) → [`00c5388c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c5388c.md) FUN_00c5388c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c534e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c534e8.md) · 呼出先 4件 [`00440f9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00440/00440f9c.md) [`00c38970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38970.md) [`00c538a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c538a8.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md)
- 新版 呼出元 1件 [`00c5376c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c5376c.md) · 呼出先 4件 [`00440fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00440/00440fac.md) [`00c38bf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38bf4.md) [`00c53b2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53b2c.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)

変更の種類 call, call_target, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 92.86% / 新版 92.86%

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
      "site": "00c538d8",
      "value": [
        "leaf",
        "ram:c53b2c:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00c53654",
      "value": [
        "leaf",
        "ram:c538a8:8"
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
      "00c538d8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00c538a8"
      ]
    ],
    [
      "00c538ec",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00c538a8"
      ]
    ]
  ],
  "added": [
    [
      "00c538d8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00c53b2c"
      ]
    ],
    [
      "00c538ec",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00c53b2c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c53654`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c53608.md#insn-00c53654) · [`00c53634`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c53608.md#insn-00c53634) · [`00c5364c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c53608.md#insn-00c5364c)
- 新版 [`00c538d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c5388c.md#insn-00c538d8) · [`00c538b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c5388c.md#insn-00c538b8) · [`00c538d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c5388c.md#insn-00c538d0)

~~~diff
- 00c53654 ["INT_ADD", "register:40f0:8", ["const:c53654:8", "const:4:8"]]
- 00c53654 ["CALL", null, ["ram:c538a8:8"]]
+ 00c538d8 ["INT_ADD", "register:40f0:8", ["const:c538d8:8", "const:4:8"]]
+ 00c538d8 ["CALL", null, ["ram:c53b2c:8"]]
- 00c53654 bytes 95000094
+ 00c538d8 bytes 95000094
- 00c53634 ["INT_ADD", "register:40f0:8", ["const:c53634:8", "const:4:8"]]
- 00c53634 ["CALL", null, ["callee:00c55020:8"]]
+ 00c538b8 ["INT_ADD", "register:40f0:8", ["const:c538b8:8", "const:4:8"]]
+ 00c538b8 ["CALL", null, ["callee:00c55020:8"]]
- 00c53634 bytes d7050094
+ 00c538b8 bytes da050094
- 00c5364c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c5364c ["INT_ADD", "register:40f0:8", ["const:c5364c:8", "const:4:8"]]
- 00c5364c ["CALLIND", null, ["register:0:8"]]
+ 00c538d0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c538d0 ["INT_ADD", "register:40f0:8", ["const:c538d0:8", "const:4:8"]]
+ 00c538d0 ["CALLIND", null, ["register:0:8"]]
- 00c5364c bytes 00013fd6
+ 00c538d0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5c76e212af679576c00ebc49d714854e"></a>

### [`00c53720`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c53720.md) → [`00c539a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c539a4.md) FUN_00c539a4

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c536d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c536d4.md) · 呼出先 3件 [`00c3909c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c3909c.md) [`00c5c740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c740.md) [`00c5c750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c750.md)
- 新版 呼出元 1件 [`00c53958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53958.md) · 呼出先 3件 [`00c39320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39320.md) [`00c5c9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9d0.md) [`00c5c9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9e0.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination, store_value

命令の説明率　旧版 84.27% / 新版 84.27%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 6件, `store_destination` 3件, `store_value` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c539f4",
      "incomplete_value": true,
      "site": "00c539f4",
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
            "const:dd0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c53770",
      "incomplete_value": true,
      "site": "00c53770",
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
            "const:b50:8"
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
      "definition_site": "00c539ec",
      "incomplete_value": false,
      "site": "00c539f4",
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
            "const:dec:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c53768",
      "incomplete_value": false,
      "site": "00c53770",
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
            "const:b6c:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c539f8",
      "incomplete_value": false,
      "site": "00c539f8",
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
            "const:dec:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c53774",
      "incomplete_value": false,
      "site": "00c53774",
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
            "const:b6c:8"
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
      "00c539bc",
      "PARAM",
      [
        "storage",
        "01129b28",
        null,
        null
      ]
    ],
    [
      "00c539c8",
      "READ",
      [
        "storage",
        "01129b50",
        null,
        "undefined8"
      ]
    ],
    [
      "00c539f4",
      "WRITE",
      [
        "storage",
        "01129b50",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c539bc",
      "PARAM",
      [
        "storage",
        "01129da8",
        null,
        null
      ]
    ],
    [
      "00c539c8",
      "READ",
      [
        "storage",
        "01129dd0",
        null,
        "undefined8"
      ]
    ],
    [
      "00c539f4",
      "WRITE",
      [
        "storage",
        "01129dd0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c5373c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c53720.md#insn-00c5373c) · [`00c53770`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c53720.md#insn-00c53770) · [`00c53820`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c53720.md#insn-00c53820)
- 新版 [`00c539c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c539a4.md#insn-00c539c0) · [`00c539f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c539a4.md#insn-00c539f4) · [`00c53aa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c539a4.md#insn-00c53aa4)

~~~diff
- 00c5373c ["INT_ADD", "register:40f0:8", ["const:c5373c:8", "const:4:8"]]
- 00c5373c ["CALL", null, ["callee:00c5c9d0:8"]]
+ 00c539c0 ["INT_ADD", "register:40f0:8", ["const:c539c0:8", "const:4:8"]]
+ 00c539c0 ["CALL", null, ["callee:00c5c9d0:8"]]
- 00c5373c bytes 01240094
+ 00c539c0 bytes 04240094
- 00c53770 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:b50:8"]]
- 00c53770 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4070:8"]]
+ 00c539f4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:dd0:8"]]
+ 00c539f4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4070:8"]]
- 00c53770 bytes 0ea905f9
+ 00c539f4 bytes 0ee906f9
- 00c53820 ["INT_ADD", "register:40f0:8", ["const:c53820:8", "const:4:8"]]
- 00c53820 ["CALL", null, ["callee:00c39320:8"]]
+ 00c53aa4 ["INT_ADD", "register:40f0:8", ["const:c53aa4:8", "const:4:8"]]
+ 00c53aa4 ["CALL", null, ["callee:00c39320:8"]]
- 00c53820 bytes 1f96ff97
+ 00c53aa4 bytes 1f96ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8fa4d46e57b1afec5916fb533d320bff"></a>

### [`00c53f74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c53f74.md) → [`00c541f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c541f8.md) __cxa_call_unexpected

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 18件 [`00c38924`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38924.md) [`00c38970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38970.md) [`00c38c34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38c34.md) [`00c52ed8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c52/00c52ed8.md) [`00c52ee4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c52/00c52ee4.md)
- 新版 呼出元 0件  · 呼出先 18件 [`00c38ba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38ba8.md) [`00c38bf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38bf4.md) [`00c38eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38eb8.md) [`00c5315c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c5315c.md) [`00c53168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53168.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.69% / 新版 97.69%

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
      "definition_site": "00c5434c",
      "incomplete_value": true,
      "site": "00c54350",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00c540c8",
      "incomplete_value": true,
      "site": "00c540cc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c54360",
      "incomplete_value": true,
      "site": "00c54374",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:190:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c540dc",
      "incomplete_value": true,
      "site": "00c540f0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f00:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 14,
    "slot": 4
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c543ac",
      "incomplete_value": true,
      "site": "00c543b4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:190:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c54128",
      "incomplete_value": true,
      "site": "00c54130",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f00:8"
              ]
            ]
          ]
        ]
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
      "00c54348",
      "READ",
      [
        "storage",
        "00c9cef8",
        null,
        "pointer"
      ]
    ],
    [
      "00c54350",
      "DATA",
      [
        "storage",
        "00c97708",
        null,
        "undefined1[40]"
      ]
    ],
    [
      "00c54360",
      "READ",
      [
        "storage",
        "00c9cf00",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c54348",
      "READ",
      [
        "storage",
        "00c9d188",
        null,
        "pointer"
      ]
    ],
    [
      "00c54350",
      "DATA",
      [
        "storage",
        "00c97998",
        null,
        "undefined1[40]"
      ]
    ],
    [
      "00c54360",
      "READ",
      [
        "storage",
        "00c9d190",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c540f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c53f74.md#insn-00c540f0) · [`00c54130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c53f74.md#insn-00c54130) · [`00c53f9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c53f74.md#insn-00c53f9c)
- 新版 [`00c54374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c541f8.md#insn-00c54374) · [`00c543b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c541f8.md#insn-00c543b4) · [`00c54220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c541f8.md#insn-00c54220)

~~~diff
- 00c540f0 ["INT_ADD", "register:40f0:8", ["const:c540f0:8", "const:4:8"]]
- 00c540f0 ["CALL", null, ["callee:00c545bc:8"]]
+ 00c54374 ["INT_ADD", "register:40f0:8", ["const:c54374:8", "const:4:8"]]
+ 00c54374 ["CALL", null, ["callee:00c545bc:8"]]
- 00c540f0 bytes 92000094
+ 00c54374 bytes 92000094
- 00c54130 ["INT_ADD", "register:40f0:8", ["const:c54130:8", "const:4:8"]]
- 00c54130 ["CALL", null, ["callee:00c59240:8"]]
+ 00c543b4 ["INT_ADD", "register:40f0:8", ["const:c543b4:8", "const:4:8"]]
+ 00c543b4 ["CALL", null, ["callee:00c59240:8"]]
- 00c54130 bytes a0130094
+ 00c543b4 bytes a3130094
- 00c53f9c ["INT_ADD", "register:40f0:8", ["const:c53f9c:8", "const:4:8"]]
- 00c53f9c ["CALL", null, ["callee:00c59340:8"]]
+ 00c54220 ["INT_ADD", "register:40f0:8", ["const:c54220:8", "const:4:8"]]
+ 00c54220 ["CALL", null, ["callee:00c59340:8"]]
- 00c53f9c bytes 45140094
+ 00c54220 bytes 48140094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-94b80fac06ebc7c1a8ca76288e57b6d9"></a>

### [`00c54594`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54594.md) → [`00c54818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54818.md) __emutls_get_address

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5b390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b390.md) · 呼出先 11件 [`00c547bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c547bc.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md) [`00c591e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591e0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c5b620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b620.md) · 呼出先 11件 [`00c54a40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54a40.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md) [`00c59470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59470.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 95.93% / 新版 95.93%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_destination` 1件

アドレスに依存する影響 `call_argument_candidate` 3件, `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c548d4",
      "incomplete_value": false,
      "site": "00c548d4",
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
            "const:ff0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c54650",
      "incomplete_value": false,
      "site": "00c54650",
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
    "ordinal": 7,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c548cc",
      "incomplete_value": true,
      "site": "00c548d4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:1:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c54648",
      "incomplete_value": true,
      "site": "00c54650",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:1:8"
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
      "definition_site": "00c548cc",
      "incomplete_value": true,
      "site": "00c548d8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:1:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c54648",
      "incomplete_value": true,
      "site": "00c54654",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:1:8"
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
      "00c54840",
      "READ",
      [
        "storage",
        "01129d64",
        null,
        "undefined4"
      ]
    ],
    [
      "00c548a8",
      "PARAM",
      [
        "storage",
        "00c547bc",
        null,
        null
      ]
    ],
    [
      "00c548ac",
      "PARAM",
      [
        "storage",
        "01129d68",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c54840",
      "READ",
      [
        "storage",
        "01129fe4",
        null,
        "undefined4"
      ]
    ],
    [
      "00c548a8",
      "PARAM",
      [
        "storage",
        "00c54a40",
        null,
        null
      ]
    ],
    [
      "00c548ac",
      "PARAM",
      [
        "storage",
        "01129fe8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c545c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54594.md#insn-00c545c0) · [`00c5462c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54594.md#insn-00c5462c) · [`00c54650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54594.md#insn-00c54650)
- 新版 [`00c54844`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54818.md#insn-00c54844) · [`00c548b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54818.md#insn-00c548b0) · [`00c548d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54818.md#insn-00c548d4)

~~~diff
- 00c545c0 ["INT_ADD", "register:40f0:8", ["const:c545c0:8", "const:4:8"]]
- 00c545c0 ["CALL", null, ["callee:00c5f520:8"]]
+ 00c54844 ["INT_ADD", "register:40f0:8", ["const:c54844:8", "const:4:8"]]
+ 00c54844 ["CALL", null, ["callee:00c5f520:8"]]
- 00c545c0 bytes 342b0094
+ 00c54844 bytes 372b0094
- 00c5462c ["INT_ADD", "register:40f0:8", ["const:c5462c:8", "const:4:8"]]
- 00c5462c ["CALL", null, ["callee:00c5c9f0:8"]]
+ 00c548b0 ["INT_ADD", "register:40f0:8", ["const:c548b0:8", "const:4:8"]]
+ 00c548b0 ["CALL", null, ["callee:00c5c9f0:8"]]
- 00c5462c bytes 4d200094
+ 00c548b0 bytes 50200094
- 00c54650 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:d70:8"]]
- 00c54650 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40b0:8"]]
+ 00c548d4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:ff0:8"]]
+ 00c548d4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40b0:8"]]
- 00c54650 bytes 16b906f9
+ 00c548d4 bytes 16f907f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-030dae068bb53be7641f7b0330b0f58a"></a>

### [`00c54780`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54780.md) → [`00c54a04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54a04.md) FUN_00c54a04

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0043b188`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043b188.md) · 呼出先 1件 [`00c5ffb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5ffb0.md)
- 新版 呼出元 1件 [`0043b198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b198.md) · 呼出先 1件 [`00c60240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60240.md)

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
      "definition_site": "00c54a28",
      "incomplete_value": true,
      "site": "00c54a2c",
      "value": [
        "INT_ZEXT",
        "8",
        [
          [
            "LOAD",
            "4",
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
      "definition_site": "00c547a4",
      "incomplete_value": true,
      "site": "00c547a8",
      "value": [
        "INT_ZEXT",
        "8",
        [
          [
            "LOAD",
            "4",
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
      "00c54a0c",
      "READ",
      [
        "storage",
        "01129d60",
        null,
        "undefined1"
      ]
    ],
    [
      "00c54a28",
      "READ",
      [
        "storage",
        "01129d64",
        null,
        "undefined4"
      ]
    ],
    [
      "00c54a30",
      "WRITE",
      [
        "storage",
        "01129d60",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c54a0c",
      "READ",
      [
        "storage",
        "01129fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c54a28",
      "READ",
      [
        "storage",
        "01129fe4",
        null,
        "undefined4"
      ]
    ],
    [
      "00c54a30",
      "WRITE",
      [
        "storage",
        "01129fe0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c547a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54780.md#insn-00c547a8) · [`00c54788`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54780.md#insn-00c54788) · [`00c547a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54780.md#insn-00c547a0)
- 新版 [`00c54a2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54a04.md#insn-00c54a2c) · [`00c54a0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54a04.md#insn-00c54a0c) · [`00c54a24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54a04.md#insn-00c54a24)

~~~diff
- 00c547a8 ["INT_ADD", "register:40f0:8", ["const:c547a8:8", "const:4:8"]]
- 00c547a8 ["CALL", null, ["callee:00c60240:8"]]
+ 00c54a2c ["INT_ADD", "register:40f0:8", ["const:c54a2c:8", "const:4:8"]]
+ 00c54a2c ["CALL", null, ["callee:00c60240:8"]]
- 00c547a8 bytes 022e0094
+ 00c54a2c bytes 052e0094
- 00c54788 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:d60:8"]]
- 00c54788 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00c54788 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00c54a0c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:fe0:8"]]
+ 00c54a0c ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00c54a0c ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00c54788 bytes 08817539
+ 00c54a0c bytes 08817f39
- 00c547a0 ["COPY", "tmp:0:8", ["const:d60:8"]]
- 00c547a0 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 00c547a0 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 00c547a0 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 00c54a24 ["COPY", "tmp:0:8", ["const:fe0:8"]]
+ 00c54a24 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 00c54a24 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 00c54a24 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 00c547a0 bytes 73823591
+ 00c54a24 bytes 73823f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-16ee414b4e3e220135dfa7fb878f5cd3"></a>

### [`00c547bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c547bc.md) → [`00c54a40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54a40.md) FUN_00c54a40

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c54594`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54594.md) · 呼出先 3件 [`00c547f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c547f8.md) [`00c5b3a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b3a0.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 1件 [`00c54818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54818.md) · 呼出先 3件 [`00c54a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54a7c.md) [`00c5b630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b630.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 86.67% / 新版 86.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c54a68",
      "incomplete_value": false,
      "site": "00c54a68",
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
            "const:fe0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c547e4",
      "incomplete_value": false,
      "site": "00c547e4",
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
      "definition_site": "00c54a4c",
      "incomplete_value": false,
      "site": "00c54a58",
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
            "const:fe4:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c547c8",
      "incomplete_value": false,
      "site": "00c547d4",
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
            "const:d64:8"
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
      "definition_site": "00c54a54",
      "incomplete_value": false,
      "site": "00c54a58",
      "value": [
        "leaf",
        "const:c54a7c:8"
      ]
    },
    "old": {
      "definition_site": "00c547d0",
      "incomplete_value": false,
      "site": "00c547d4",
      "value": [
        "leaf",
        "const:c547f8:8"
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
      "00c54a4c",
      "PARAM",
      [
        "storage",
        "01129d64",
        null,
        "undefined4"
      ]
    ],
    [
      "00c54a54",
      "PARAM",
      [
        "storage",
        "00c547f8",
        null,
        null
      ]
    ],
    [
      "00c54a68",
      "WRITE",
      [
        "storage",
        "01129d60",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c54a4c",
      "PARAM",
      [
        "storage",
        "01129fe4",
        null,
        "undefined4"
      ]
    ],
    [
      "00c54a54",
      "PARAM",
      [
        "storage",
        "00c54a7c",
        null,
        null
      ]
    ],
    [
      "00c54a68",
      "WRITE",
      [
        "storage",
        "01129fe0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c547d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c547bc.md#insn-00c547d4) · [`00c547e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c547bc.md#insn-00c547e4) · [`00c547c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c547bc.md#insn-00c547c8)
- 新版 [`00c54a58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54a40.md#insn-00c54a58) · [`00c54a68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54a40.md#insn-00c54a68) · [`00c54a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54a40.md#insn-00c54a4c)

~~~diff
- 00c547d4 ["INT_ADD", "register:40f0:8", ["const:c547d4:8", "const:4:8"]]
- 00c547d4 ["CALL", null, ["callee:00c5b630:8"]]
+ 00c54a58 ["INT_ADD", "register:40f0:8", ["const:c54a58:8", "const:4:8"]]
+ 00c54a58 ["CALL", null, ["callee:00c5b630:8"]]
- 00c547d4 bytes f31a0094
+ 00c54a58 bytes f61a0094
- 00c547e4 ["COPY", "tmp:0:4", ["register:4048:4"]]
- 00c547e4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "const:d60:8"]]
- 00c547e4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00c54a68 ["COPY", "tmp:0:4", ["register:4048:4"]]
+ 00c54a68 ["INT_ADD", "tmp:1:8", ["register:4040:8", "const:fe0:8"]]
+ 00c54a68 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00c547e4 bytes 09813539
+ 00c54a68 bytes 09813f39
- 00c547c8 ["COPY", "tmp:0:8", ["const:d64:8"]]
- 00c547c8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00c547c8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00c547c8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00c54a4c ["COPY", "tmp:0:8", ["const:fe4:8"]]
+ 00c54a4c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00c54a4c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00c54a4c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00c547c8 bytes 00903591
+ 00c54a4c bytes 00903f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-db20e46498194e95362d05cefe6b2690"></a>

### [`00c548b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c548b4.md) → [`00c54b44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54b44.md) _INIT_0

採用 · 移動量 `+0x290` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c5e1d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e1d0.md) [`00c5ffc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5ffc0.md) [`00c5ffd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5ffd0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5e460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e460.md) [`00c60250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60250.md) [`00c60260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60260.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 86.84% / 新版 86.84%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_destination` 3件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c54b64",
      "incomplete_value": false,
      "site": "00c54b64",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:112a000:8"
          ],
          [
            "leaf",
            "const:20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c548d4",
      "incomplete_value": false,
      "site": "00c548d4",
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
            "const:da0:8"
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c54bb0",
      "incomplete_value": false,
      "site": "00c54bb0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:112a000:8"
          ],
          [
            "leaf",
            "const:20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c54920",
      "incomplete_value": false,
      "site": "00c54920",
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
            "const:da0:8"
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
      "definition_site": "00c54bcc",
      "incomplete_value": false,
      "site": "00c54bcc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:112a000:8"
          ],
          [
            "leaf",
            "const:20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c5493c",
      "incomplete_value": false,
      "site": "00c5493c",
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
            "const:da0:8"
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
      "00c54b64",
      "WRITE",
      [
        "storage",
        "01129da0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c54b78",
      "PARAM",
      [
        "storage",
        "002a64cd",
        null,
        "string"
      ]
    ],
    [
      "00c54b90",
      "PARAM",
      [
        "storage",
        "002a9ae1",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c54b64",
      "WRITE",
      [
        "storage",
        "0112a020",
        null,
        "undefined1"
      ]
    ],
    [
      "00c54b78",
      "PARAM",
      [
        "storage",
        "002a63b5",
        null,
        "string"
      ]
    ],
    [
      "00c54b90",
      "PARAM",
      [
        "storage",
        "002a9a56",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c548d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c548b4.md#insn-00c548d4) · [`00c548f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c548b4.md#insn-00c548f0) · [`00c5490c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c548b4.md#insn-00c5490c)
- 新版 [`00c54b64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54b44.md#insn-00c54b64) · [`00c54b80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54b44.md#insn-00c54b80) · [`00c54b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54b44.md#insn-00c54b9c)

~~~diff
- 00c548d4 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00c548d4 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00c548d4 ["INT_ADD", "tmp:2:8", ["register:4048:8", "const:da0:8"]]
- 00c548d4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00c54b64 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00c54b64 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00c54b64 ["INT_ADD", "tmp:2:8", ["register:4048:8", "const:20:8"]]
+ 00c54b64 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00c548d4 bytes 3f813639
+ 00c54b64 bytes 3f810039
- 00c548f0 ["INT_ADD", "register:40f0:8", ["const:c548f0:8", "const:4:8"]]
- 00c548f0 ["CALL", null, ["callee:00c60260:8"]]
+ 00c54b80 ["INT_ADD", "register:40f0:8", ["const:c54b80:8", "const:4:8"]]
+ 00c54b80 ["CALL", null, ["callee:00c60260:8"]]
- 00c548f0 bytes b82d0094
+ 00c54b80 bytes b82d0094
- 00c5490c ["INT_ADD", "register:40f0:8", ["const:c5490c:8", "const:4:8"]]
- 00c5490c ["CALL", null, ["callee:00c5e460:8"]]
+ 00c54b9c ["INT_ADD", "register:40f0:8", ["const:c54b9c:8", "const:4:8"]]
+ 00c54b9c ["CALL", null, ["callee:00c5e460:8"]]
- 00c5490c bytes 31260094
+ 00c54b9c bytes 31260094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5e60f2f6b40f096d885af4f2e3e9a3b6"></a>

### [`00c5494c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c5494c.md) → [`00c54bdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54bdc.md) FUN_00c54bdc

採用 · 移動量 `+0x290` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c54bf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54bf8.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00c54e88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54e88.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_destination

命令の説明率　旧版 99.42% / 新版 99.42%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c54e80",
      "incomplete_value": false,
      "site": "00c54e80",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:112a000:8"
          ],
          [
            "leaf",
            "const:28:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c54bf0",
      "incomplete_value": false,
      "site": "00c54bf0",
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
            "const:da8:8"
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
      "00c54e80",
      "WRITE",
      [
        "storage",
        "01129da8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c54e80",
      "WRITE",
      [
        "storage",
        "0112a028",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c54bf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c5494c.md#insn-00c54bf0) · [`00c54be4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c5494c.md#insn-00c54be4)
- 新版 [`00c54e80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54bdc.md#insn-00c54e80) · [`00c54e74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54bdc.md#insn-00c54e74)

~~~diff
- 00c54bf0 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:da8:8"]]
- 00c54bf0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
+ 00c54e80 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:28:8"]]
+ 00c54e80 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00c54bf0 bytes 28d506f9
+ 00c54e80 bytes 281500f9
- 00c54be4 ["COPY", "register:4048:8", ["const:1129000:8"]]
+ 00c54e74 ["COPY", "register:4048:8", ["const:112a000:8"]]
- 00c54be4 bytes a92600b0
+ 00c54e74 bytes a92600d0
~~~


<a id="compare-712a3e2363a04f84d6e5f42760213662"></a>

### [`00c54bf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54bf8.md) → [`00c54e88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54e88.md) _INIT_1

採用 · 移動量 `+0x290` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c5494c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c5494c.md) [`00c5e1d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e1d0.md) [`00c5ffc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5ffc0.md) [`00c5ffd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5ffd0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c54bdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54bdc.md) [`00c5e460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e460.md) [`00c60250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60250.md) [`00c60260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60260.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition

命令の説明率　旧版 94.29% / 新版 94.29%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00c54e94",
      "incomplete_value": true,
      "site": "00c54e94",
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
      "definition_site": "00c54c04",
      "incomplete_value": true,
      "site": "00c54c04",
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
      "definition_site": "00c54eac",
      "incomplete_value": false,
      "site": "00c54eb4",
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
            "const:3b5:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c54c1c",
      "incomplete_value": false,
      "site": "00c54c24",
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
            "const:4cd:8"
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
      "definition_site": "00c54ec4",
      "incomplete_value": false,
      "site": "00c54ed0",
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
            "const:a56:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c54c34",
      "incomplete_value": false,
      "site": "00c54c40",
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
            "const:ae1:8"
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
      "00c54e90",
      "READ",
      [
        "storage",
        "01129da8",
        null,
        "undefined8"
      ]
    ],
    [
      "00c54eac",
      "PARAM",
      [
        "storage",
        "002a64cd",
        null,
        "string"
      ]
    ],
    [
      "00c54ec4",
      "PARAM",
      [
        "storage",
        "002a9ae1",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c54e90",
      "READ",
      [
        "storage",
        "0112a028",
        null,
        "undefined8"
      ]
    ],
    [
      "00c54eac",
      "PARAM",
      [
        "storage",
        "002a63b5",
        null,
        "string"
      ]
    ],
    [
      "00c54ec4",
      "PARAM",
      [
        "storage",
        "002a9a56",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c54c24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54bf8.md#insn-00c54c24) · [`00c54c40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54bf8.md#insn-00c54c40) · [`00c54bfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54bf8.md#insn-00c54bfc)
- 新版 [`00c54eb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54e88.md#insn-00c54eb4) · [`00c54ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54e88.md#insn-00c54ed0) · [`00c54e8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54e88.md#insn-00c54e8c)

~~~diff
- 00c54c24 ["INT_ADD", "register:40f0:8", ["const:c54c24:8", "const:4:8"]]
- 00c54c24 ["CALL", null, ["callee:00c60260:8"]]
+ 00c54eb4 ["INT_ADD", "register:40f0:8", ["const:c54eb4:8", "const:4:8"]]
+ 00c54eb4 ["CALL", null, ["callee:00c60260:8"]]
- 00c54c24 bytes eb2c0094
+ 00c54eb4 bytes eb2c0094
- 00c54c40 ["INT_ADD", "register:40f0:8", ["const:c54c40:8", "const:4:8"]]
- 00c54c40 ["CALL", null, ["callee:00c5e460:8"]]
+ 00c54ed0 ["INT_ADD", "register:40f0:8", ["const:c54ed0:8", "const:4:8"]]
+ 00c54ed0 ["CALL", null, ["callee:00c5e460:8"]]
- 00c54c40 bytes 64250094
+ 00c54ed0 bytes 64250094
- 00c54bfc ["COPY", "register:4040:8", ["const:1129000:8"]]
+ 00c54e8c ["COPY", "register:4040:8", ["const:112a000:8"]]
- 00c54bfc bytes a82600b0
+ 00c54e8c bytes a82600d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0c9b55e0bebb1941611d6302d8a1b625"></a>

### [`00c54eb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54eb8.md) → [`00c55148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55148.md) FUN_00c55148

採用 · 移動量 `+0x290` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00c54dc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54dc0.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) · 呼出先 9件 [`00c55230`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55230.md) [`00c552d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c552d8.md) [`00c55454`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55454.md) [`00c55468`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55468.md) [`00c554a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c554a8.md)
- 新版 呼出元 2件 [`00c55050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55050.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) · 呼出先 9件 [`00c554c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c554c0.md) [`00c55568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55568.md) [`00c556e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c556e4.md) [`00c556f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c556f8.md) [`00c55738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55738.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 94.81% / 新版 94.81%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c55220",
      "incomplete_value": true,
      "site": "00c55224",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "00c54f90",
      "incomplete_value": true,
      "site": "00c54f94",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c55214",
      "incomplete_value": false,
      "site": "00c55224",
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
            "const:564:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c54f84",
      "incomplete_value": false,
      "site": "00c54f94",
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
            "const:5ef:8"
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
      "definition_site": "00c5521c",
      "incomplete_value": false,
      "site": "00c55224",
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
            "const:abe:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c54f8c",
      "incomplete_value": false,
      "site": "00c54f94",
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
            "const:bdd:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c5520c",
      "READ",
      [
        "storage",
        "00c9cc18",
        null,
        "pointer"
      ]
    ],
    [
      "00c55214",
      "PARAM",
      [
        "storage",
        "002ad5ef",
        null,
        "string"
      ]
    ],
    [
      "00c5521c",
      "PARAM",
      [
        "storage",
        "002b4bdd",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c5520c",
      "READ",
      [
        "storage",
        "00c9cea8",
        null,
        "pointer"
      ]
    ],
    [
      "00c55214",
      "PARAM",
      [
        "storage",
        "002ad564",
        null,
        "string"
      ]
    ],
    [
      "00c5521c",
      "PARAM",
      [
        "storage",
        "002b4abe",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c54f94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54eb8.md#insn-00c54f94) · [`00c54ee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54eb8.md#insn-00c54ee0) · [`00c54ee8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54eb8.md#insn-00c54ee8)
- 新版 [`00c55224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55148.md#insn-00c55224) · [`00c55170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55148.md#insn-00c55170) · [`00c55178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55148.md#insn-00c55178)

~~~diff
- 00c54f94 ["INT_ADD", "register:40f0:8", ["const:c54f94:8", "const:4:8"]]
- 00c54f94 ["CALL", null, ["callee:00c60270:8"]]
+ 00c55224 ["INT_ADD", "register:40f0:8", ["const:c55224:8", "const:4:8"]]
+ 00c55224 ["CALL", null, ["callee:00c60270:8"]]
- 00c54f94 bytes 132c0094
+ 00c55224 bytes 132c0094
- 00c54ee0 ["INT_ADD", "register:40f0:8", ["const:c54ee0:8", "const:4:8"]]
- 00c54ee0 ["CALL", null, ["callee:00c554c0:8"]]
+ 00c55170 ["INT_ADD", "register:40f0:8", ["const:c55170:8", "const:4:8"]]
+ 00c55170 ["CALL", null, ["callee:00c554c0:8"]]
- 00c54ee0 bytes d4000094
+ 00c55170 bytes d4000094
- 00c54ee8 ["INT_ADD", "register:40f0:8", ["const:c54ee8:8", "const:4:8"]]
- 00c54ee8 ["CALL", null, ["callee:00c556e4:8"]]
+ 00c55178 ["INT_ADD", "register:40f0:8", ["const:c55178:8", "const:4:8"]]
+ 00c55178 ["CALL", null, ["callee:00c556e4:8"]]
- 00c54ee8 bytes 5b010094
+ 00c55178 bytes 5b010094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3a362f22e415ec32cb884bd9d7ac2414"></a>

### [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) → [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) FUN_00c5527c

採用 · 移動量 `+0x290` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 257件 [`00461810`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00461/00461810.md) [`00461b78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00461/00461b78.md) [`0046835c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00468/0046835c.md) [`004738a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00473/004738a0.md) [`004784a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00478/004784a8.md) · 呼出先 7件 [`00c54eb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54eb8.md) [`00c55070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55070.md) [`00c58cd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58cd8.md) [`00c5b250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b250.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 257件 [`00461820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00461/00461820.md) [`00461b88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00461/00461b88.md) [`0046836c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/0046836c.md) [`004738b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/004738b0.md) [`004784b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00478/004784b8.md) · 呼出先 7件 [`00c55148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55148.md) [`00c55300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55300.md) [`00c58f68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58f68.md) [`00c5b4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b4e0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 87.88% / 新版 87.88%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c552ec",
      "incomplete_value": true,
      "site": "00c552f0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "00c5505c",
      "incomplete_value": true,
      "site": "00c55060",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c552e0",
      "incomplete_value": false,
      "site": "00c552f0",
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
            "const:6b3:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c55050",
      "incomplete_value": false,
      "site": "00c55060",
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
            "const:747:8"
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
      "definition_site": "00c552e8",
      "incomplete_value": false,
      "site": "00c552f0",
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
            "const:299:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c55058",
      "incomplete_value": false,
      "site": "00c55060",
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
            "const:324:8"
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
      "00c552d8",
      "READ",
      [
        "storage",
        "00c9cc18",
        null,
        "pointer"
      ]
    ],
    [
      "00c552e0",
      "PARAM",
      [
        "storage",
        "002bd747",
        null,
        "string"
      ]
    ],
    [
      "00c552e8",
      "PARAM",
      [
        "storage",
        "002a5324",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c552d8",
      "READ",
      [
        "storage",
        "00c9cea8",
        null,
        "pointer"
      ]
    ],
    [
      "00c552e0",
      "PARAM",
      [
        "storage",
        "002bd6b3",
        null,
        "string"
      ]
    ],
    [
      "00c552e8",
      "PARAM",
      [
        "storage",
        "002a5299",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c55060`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md#insn-00c55060) · [`00c55008`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md#insn-00c55008) · [`00c55020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md#insn-00c55020)
- 新版 [`00c552f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md#insn-00c552f0) · [`00c55298`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md#insn-00c55298) · [`00c552b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md#insn-00c552b0)

~~~diff
- 00c55060 ["INT_ADD", "register:40f0:8", ["const:c55060:8", "const:4:8"]]
- 00c55060 ["CALL", null, ["callee:00c60270:8"]]
+ 00c552f0 ["INT_ADD", "register:40f0:8", ["const:c552f0:8", "const:4:8"]]
+ 00c552f0 ["CALL", null, ["callee:00c60270:8"]]
- 00c55060 bytes e02b0094
+ 00c552f0 bytes e02b0094
- 00c55008 ["INT_ADD", "register:40f0:8", ["const:c55008:8", "const:4:8"]]
- 00c55008 ["CALL", null, ["callee:00c58f68:8"]]
+ 00c55298 ["INT_ADD", "register:40f0:8", ["const:c55298:8", "const:4:8"]]
+ 00c55298 ["CALL", null, ["callee:00c58f68:8"]]
- 00c55008 bytes 340f0094
+ 00c55298 bytes 340f0094
- 00c55020 ["INT_ADD", "register:40f0:8", ["const:c55020:8", "const:4:8"]]
- 00c55020 ["CALL", null, ["callee:00c55148:8"]]
+ 00c552b0 ["INT_ADD", "register:40f0:8", ["const:c552b0:8", "const:4:8"]]
+ 00c552b0 ["CALL", null, ["callee:00c55148:8"]]
- 00c55020 bytes a6ffff97
+ 00c552b0 bytes a6ffff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7167eb5ae50d2853ec1b42f86398b01b"></a>

### [`00c55230`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55230.md) → [`00c554c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c554c0.md) FUN_00c554c0

採用 · 移動量 `+0x290` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 3件 [`00c54dc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54dc0.md) [`00c54eb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54eb8.md) [`00c55070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55070.md) · 呼出先 2件 [`00c55cf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55cf8.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 3件 [`00c55050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55050.md) [`00c55148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55148.md) [`00c55300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55300.md) · 呼出先 2件 [`00c55f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55f88.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 90.48% / 新版 90.48%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c554ec",
      "incomplete_value": false,
      "site": "00c554ec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9b000:8"
          ],
          [
            "leaf",
            "const:2f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c5525c",
      "incomplete_value": false,
      "site": "00c5525c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9b000:8"
          ],
          [
            "leaf",
            "const:60:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c554ec",
      "incomplete_value": false,
      "site": "00c554ec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:112a000:8"
          ],
          [
            "leaf",
            "const:30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c5525c",
      "incomplete_value": false,
      "site": "00c5525c",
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
            "const:db0:8"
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
      "00c554ec",
      "DATA",
      [
        "storage",
        "00c9b060",
        null,
        "undefined *"
      ]
    ],
    [
      "00c554ec",
      "DATA",
      [
        "storage",
        "01129db0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c554ec",
      "DATA",
      [
        "storage",
        "00c9b2f0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c554ec",
      "DATA",
      [
        "storage",
        "0112a030",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c55244`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55230.md#insn-00c55244) · [`00c55248`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55230.md#insn-00c55248) · [`00c5524c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55230.md#insn-00c5524c)
- 新版 [`00c554d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c554c0.md#insn-00c554d4) · [`00c554dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c554c0.md#insn-00c554dc)

~~~diff
- 00c55244 ["COPY", "tmp:0:8", ["const:60:8"]]
- 00c55244 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c55244 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c55244 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c554d4 ["COPY", "tmp:0:8", ["const:2f0:8"]]
+ 00c554d4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c554d4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c554d4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c55244 bytes 08810191
+ 00c554d4 bytes 08c10b91
- 00c55248 ["COPY", "register:4048:8", ["const:1129000:8"]]
- 00c55248 bytes a9260090
- 00c5524c ["COPY", "tmp:0:8", ["const:db0:8"]]
- 00c5524c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00c5524c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00c5524c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00c554dc ["COPY", "tmp:0:8", ["const:30:8"]]
+ 00c554dc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00c554dc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00c554dc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00c5524c bytes 29c13691
+ 00c554dc bytes 29c10091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-205d377981591ddd3cedcf564c4ce799"></a>

### [`00c55660`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55660.md) → [`00c558f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c558f0.md) FUN_00c558f0

採用 · 移動量 `+0x290` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00c554d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c554d0.md) [`00c587ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c587ec.md) · 呼出先 6件 [`00c573b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c57/00c573b0.md) [`00c5773c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c57/00c5773c.md) [`00c5b250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b250.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md) [`00c5ffe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5ffe0.md)
- 新版 呼出元 2件 [`00c55760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55760.md) [`00c58a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58a7c.md) · 呼出先 6件 [`00c57640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c57640.md) [`00c579cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c579cc.md) [`00c5b4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b4e0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md) [`00c60270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60270.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.63% / 新版 96.63%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c55ba4",
      "incomplete_value": true,
      "site": "00c55ba8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "00c55914",
      "incomplete_value": true,
      "site": "00c55918",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c55b98",
      "incomplete_value": false,
      "site": "00c55ba8",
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
            "const:84f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c55908",
      "incomplete_value": false,
      "site": "00c55918",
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
            "const:8da:8"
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
      "definition_site": "00c55ba0",
      "incomplete_value": false,
      "site": "00c55ba8",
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
            "const:b9e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c55910",
      "incomplete_value": false,
      "site": "00c55918",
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
            "const:c29:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c55954",
      "DATA",
      [
        "storage",
        "002bd79a",
        null,
        "string"
      ]
    ],
    [
      "00c55a30",
      "DATA",
      [
        "storage",
        "002a3f6d",
        null,
        "string"
      ]
    ],
    [
      "00c55b90",
      "READ",
      [
        "storage",
        "00c9cc18",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c55954",
      "DATA",
      [
        "storage",
        "002bd706",
        null,
        "string"
      ]
    ],
    [
      "00c55a30",
      "DATA",
      [
        "storage",
        "002a3ee2",
        null,
        "string"
      ]
    ],
    [
      "00c55b90",
      "READ",
      [
        "storage",
        "00c9cea8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c55918`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55660.md#insn-00c55918) · [`00c556c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55660.md#insn-00c556c4) · [`00c55710`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55660.md#insn-00c55710)
- 新版 [`00c55ba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c558f0.md#insn-00c55ba8) · [`00c55954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c558f0.md#insn-00c55954) · [`00c559a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c558f0.md#insn-00c559a0)

~~~diff
- 00c55918 ["INT_ADD", "register:40f0:8", ["const:c55918:8", "const:4:8"]]
- 00c55918 ["CALL", null, ["callee:00c60270:8"]]
+ 00c55ba8 ["INT_ADD", "register:40f0:8", ["const:c55ba8:8", "const:4:8"]]
+ 00c55ba8 ["CALL", null, ["callee:00c60270:8"]]
- 00c55918 bytes b2290094
+ 00c55ba8 bytes b2290094
- 00c556c4 ["COPY", "tmp:0:8", ["const:79a:8"]]
- 00c556c4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00c556c4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00c556c4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00c55954 ["COPY", "tmp:0:8", ["const:706:8"]]
+ 00c55954 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00c55954 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00c55954 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00c556c4 bytes 00681e91
+ 00c55954 bytes 00181c91
- 00c55710 ["INT_ADD", "register:40f0:8", ["const:c55710:8", "const:4:8"]]
- 00c55710 ["CALL", null, ["callee:00c579cc:8"]]
+ 00c559a0 ["INT_ADD", "register:40f0:8", ["const:c559a0:8", "const:4:8"]]
+ 00c559a0 ["CALL", null, ["callee:00c579cc:8"]]
- 00c55710 bytes 0b080094
+ 00c559a0 bytes 0b080094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-697a709e328f151a458b29d5321b7971"></a>

### [`00c5597c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c5597c.md) → [`00c55c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55c0c.md) FUN_00c55c0c

採用 · 移動量 `+0x290` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c5b250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b250.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md) [`00c5ffe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5ffe0.md) [`0112b8f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0112b/0112b8f0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5b4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b4e0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md) [`00c60270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60270.md) [`0112b8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b8f0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c55ce0",
      "incomplete_value": true,
      "site": "00c55ce4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "00c55a50",
      "incomplete_value": true,
      "site": "00c55a54",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c55cd4",
      "incomplete_value": false,
      "site": "00c55ce4",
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
            "const:77a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c55a44",
      "incomplete_value": false,
      "site": "00c55a54",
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
            "const:805:8"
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
      "definition_site": "00c55cdc",
      "incomplete_value": false,
      "site": "00c55ce4",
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
            "const:a61:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c55a4c",
      "incomplete_value": false,
      "site": "00c55a54",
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
            "const:aec:8"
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
      "00c55ccc",
      "READ",
      [
        "storage",
        "00c9cc18",
        null,
        "pointer"
      ]
    ],
    [
      "00c55cd4",
      "PARAM",
      [
        "storage",
        "002af805",
        null,
        "string"
      ]
    ],
    [
      "00c55cdc",
      "PARAM",
      [
        "storage",
        "002a9aec",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c55ccc",
      "READ",
      [
        "storage",
        "00c9cea8",
        null,
        "pointer"
      ]
    ],
    [
      "00c55cd4",
      "PARAM",
      [
        "storage",
        "002af77a",
        null,
        "string"
      ]
    ],
    [
      "00c55cdc",
      "PARAM",
      [
        "storage",
        "002a9a61",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c55a54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c5597c.md#insn-00c55a54) · [`00c55a3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c5597c.md#insn-00c55a3c) · [`00c55a44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c5597c.md#insn-00c55a44)
- 新版 [`00c55ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55c0c.md#insn-00c55ce4) · [`00c55ccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55c0c.md#insn-00c55ccc) · [`00c55cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55c0c.md#insn-00c55cd4)

~~~diff
- 00c55a54 ["INT_ADD", "register:40f0:8", ["const:c55a54:8", "const:4:8"]]
- 00c55a54 ["CALL", null, ["callee:00c60270:8"]]
+ 00c55ce4 ["INT_ADD", "register:40f0:8", ["const:c55ce4:8", "const:4:8"]]
+ 00c55ce4 ["CALL", null, ["callee:00c60270:8"]]
- 00c55a54 bytes 63290094
+ 00c55ce4 bytes 63290094
- 00c55a3c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c18:8"]]
- 00c55a3c ["LOAD", "register:4098:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c55ccc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ea8:8"]]
+ 00c55ccc ["LOAD", "register:4098:8", ["const:1b1:8", "tmp:0:8"]]
- 00c55a3c bytes 730e46f9
+ 00c55ccc bytes 735647f9
- 00c55a44 ["COPY", "tmp:0:8", ["const:805:8"]]
- 00c55a44 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
- 00c55a44 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
- 00c55a44 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
+ 00c55cd4 ["COPY", "tmp:0:8", ["const:77a:8"]]
+ 00c55cd4 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
+ 00c55cd4 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
+ 00c55cd4 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
- 00c55a44 bytes 42142091
+ 00c55cd4 bytes 42e81d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c15937bb9041c5913b1f162db20d7082"></a>

### [`00c55a64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55a64.md) → [`00c55cf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55cf4.md) FUN_00c55cf4

採用 · 移動量 `+0x290` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c5b250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b250.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md) [`00c5ffe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5ffe0.md) [`0112b8f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0112b/0112b8f0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5b4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b4e0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md) [`00c60270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60270.md) [`0112b8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b8f0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c55dc8",
      "incomplete_value": true,
      "site": "00c55dcc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "00c55b38",
      "incomplete_value": true,
      "site": "00c55b3c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c55dbc",
      "incomplete_value": false,
      "site": "00c55dcc",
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
            "const:dc7:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c55b2c",
      "incomplete_value": false,
      "site": "00c55b3c",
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
            "const:ee6:8"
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
      "definition_site": "00c55dc4",
      "incomplete_value": false,
      "site": "00c55dcc",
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
            "const:a61:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c55b34",
      "incomplete_value": false,
      "site": "00c55b3c",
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
            "const:aec:8"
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
      "00c55db4",
      "READ",
      [
        "storage",
        "00c9cc18",
        null,
        "pointer"
      ]
    ],
    [
      "00c55dbc",
      "PARAM",
      [
        "storage",
        "002b5ee6",
        null,
        "string"
      ]
    ],
    [
      "00c55dc4",
      "PARAM",
      [
        "storage",
        "002a9aec",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c55db4",
      "READ",
      [
        "storage",
        "00c9cea8",
        null,
        "pointer"
      ]
    ],
    [
      "00c55dbc",
      "PARAM",
      [
        "storage",
        "002b5dc7",
        null,
        "string"
      ]
    ],
    [
      "00c55dc4",
      "PARAM",
      [
        "storage",
        "002a9a61",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c55b3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55a64.md#insn-00c55b3c) · [`00c55b24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55a64.md#insn-00c55b24) · [`00c55b2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55a64.md#insn-00c55b2c)
- 新版 [`00c55dcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55cf4.md#insn-00c55dcc) · [`00c55db4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55cf4.md#insn-00c55db4) · [`00c55dbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55cf4.md#insn-00c55dbc)

~~~diff
- 00c55b3c ["INT_ADD", "register:40f0:8", ["const:c55b3c:8", "const:4:8"]]
- 00c55b3c ["CALL", null, ["callee:00c60270:8"]]
+ 00c55dcc ["INT_ADD", "register:40f0:8", ["const:c55dcc:8", "const:4:8"]]
+ 00c55dcc ["CALL", null, ["callee:00c60270:8"]]
- 00c55b3c bytes 29290094
+ 00c55dcc bytes 29290094
- 00c55b24 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c18:8"]]
- 00c55b24 ["LOAD", "register:4098:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c55db4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ea8:8"]]
+ 00c55db4 ["LOAD", "register:4098:8", ["const:1b1:8", "tmp:0:8"]]
- 00c55b24 bytes 730e46f9
+ 00c55db4 bytes 735647f9
- 00c55b2c ["COPY", "tmp:0:8", ["const:ee6:8"]]
- 00c55b2c ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
- 00c55b2c ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
- 00c55b2c ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
+ 00c55dbc ["COPY", "tmp:0:8", ["const:dc7:8"]]
+ 00c55dbc ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
+ 00c55dbc ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
+ 00c55dbc ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
- 00c55b2c bytes 42983b91
+ 00c55dbc bytes 421c3791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a3b10b1e5c0c8b883cf4e29a29b5aef4"></a>

### [`00c55cf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55cf8.md) → [`00c55f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55f88.md) FUN_00c55f88

採用 · 移動量 `+0x290` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c55230`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55230.md) · 呼出先 10件 [`00c554d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c554d0.md) [`00c564f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c56/00c564f4.md) [`00c582c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c582c8.md) [`00c5859c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c5859c.md) [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md)
- 新版 呼出元 1件 [`00c554c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c554c0.md) · 呼出先 10件 [`00c55760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55760.md) [`00c56784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c56/00c56784.md) [`00c58558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58558.md) [`00c5882c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c5882c.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.50% / 新版 96.50%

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
      "definition_site": "00c55fd8",
      "incomplete_value": false,
      "site": "00c55fe8",
      "value": [
        "leaf",
        "const:c5882c:8"
      ]
    },
    "old": {
      "definition_site": "00c55d48",
      "incomplete_value": false,
      "site": "00c55d58",
      "value": [
        "leaf",
        "const:c5859c:8"
      ]
    },
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c56014",
      "incomplete_value": false,
      "site": "00c56018",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:112a000:8"
          ],
          [
            "leaf",
            "const:34:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c55d84",
      "incomplete_value": false,
      "site": "00c55d88",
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
            "const:db4:8"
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
      "definition_site": "00c5605c",
      "incomplete_value": false,
      "site": "00c56060",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:112a000:8"
          ],
          [
            "leaf",
            "const:34:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c55dcc",
      "incomplete_value": false,
      "site": "00c55dd0",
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
            "const:db4:8"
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
      "00c55fd8",
      "PARAM",
      [
        "storage",
        "00c5859c",
        null,
        null
      ]
    ],
    [
      "00c56014",
      "PARAM",
      [
        "storage",
        "01129db4",
        null,
        null
      ]
    ],
    [
      "00c56024",
      "READ",
      [
        "storage",
        "00ca5948",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c55fd8",
      "PARAM",
      [
        "storage",
        "00c5882c",
        null,
        null
      ]
    ],
    [
      "00c56014",
      "PARAM",
      [
        "storage",
        "0112a034",
        null,
        null
      ]
    ],
    [
      "00c56024",
      "READ",
      [
        "storage",
        "00ca5bd8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c55d58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55cf8.md#insn-00c55d58) · [`00c55d88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55cf8.md#insn-00c55d88) · [`00c55dd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55cf8.md#insn-00c55dd0)
- 新版 [`00c55fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55f88.md#insn-00c55fe8) · [`00c56018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55f88.md#insn-00c56018) · [`00c56060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55f88.md#insn-00c56060)

~~~diff
- 00c55d58 ["INT_ADD", "register:40f0:8", ["const:c55d58:8", "const:4:8"]]
- 00c55d58 ["CALL", null, ["callee:00c602a0:8"]]
+ 00c55fe8 ["INT_ADD", "register:40f0:8", ["const:c55fe8:8", "const:4:8"]]
+ 00c55fe8 ["CALL", null, ["callee:00c602a0:8"]]
- 00c55d58 bytes ae280094
+ 00c55fe8 bytes ae280094
- 00c55d88 ["INT_ADD", "register:40f0:8", ["const:c55d88:8", "const:4:8"]]
- 00c55d88 ["CALL", null, ["callee:00c602b0:8"]]
+ 00c56018 ["INT_ADD", "register:40f0:8", ["const:c56018:8", "const:4:8"]]
+ 00c56018 ["CALL", null, ["callee:00c602b0:8"]]
- 00c55d88 bytes a6280094
+ 00c56018 bytes a6280094
- 00c55dd0 ["INT_ADD", "register:40f0:8", ["const:c55dd0:8", "const:4:8"]]
- 00c55dd0 ["CALL", null, ["callee:00c60290:8"]]
+ 00c56060 ["INT_ADD", "register:40f0:8", ["const:c56060:8", "const:4:8"]]
+ 00c56060 ["CALL", null, ["callee:00c60290:8"]]
- 00c55dd0 bytes 8c280094
+ 00c56060 bytes 8c280094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2a9c96a017f763f4bb00a31e26ba3ac2"></a>

### [`00c56060`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c56/00c56060.md) → [`00c562f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c56/00c562f0.md) FUN_00c562f0

採用 · 移動量 `+0x290` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c55b80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55b80.md) · 呼出先 11件 [`00c554d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c554d0.md) [`00c564f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c56/00c564f4.md) [`00c5706c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c57/00c5706c.md) [`00c571a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c57/00c571a0.md) [`00c57904`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c57/00c57904.md)
- 新版 呼出元 1件 [`00c55e10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55e10.md) · 呼出先 11件 [`00c55760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55760.md) [`00c56784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c56/00c56784.md) [`00c572fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c572fc.md) [`00c57430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c57430.md) [`00c57b94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c57b94.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.25% / 新版 96.25%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c56708",
      "incomplete_value": true,
      "site": "00c5670c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "00c56478",
      "incomplete_value": true,
      "site": "00c5647c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "ordinal": 12,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c56704",
      "incomplete_value": false,
      "site": "00c5670c",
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
            "const:58f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c56474",
      "incomplete_value": false,
      "site": "00c5647c",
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
            "const:61a:8"
          ]
        ]
      ]
    },
    "ordinal": 12,
    "slot": 4
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c5673c",
      "incomplete_value": true,
      "site": "00c56740",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "00c564ac",
      "incomplete_value": true,
      "site": "00c564b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "ordinal": 15,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c566f4",
      "READ",
      [
        "storage",
        "00c9cc18",
        null,
        "pointer"
      ]
    ],
    [
      "00c56704",
      "PARAM",
      [
        "storage",
        "002ad61a",
        null,
        "string"
      ]
    ],
    [
      "00c56728",
      "READ",
      [
        "storage",
        "00c9cc18",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c566f4",
      "READ",
      [
        "storage",
        "00c9cea8",
        null,
        "pointer"
      ]
    ],
    [
      "00c56704",
      "PARAM",
      [
        "storage",
        "002ad58f",
        null,
        "string"
      ]
    ],
    [
      "00c56728",
      "READ",
      [
        "storage",
        "00c9cea8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c5647c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c56/00c56060.md#insn-00c5647c) · [`00c564b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c56/00c56060.md#insn-00c564b0) · [`00c564e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c56/00c56060.md#insn-00c564e4)
- 新版 [`00c5670c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c56/00c562f0.md#insn-00c5670c) · [`00c56740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c56/00c562f0.md#insn-00c56740) · [`00c56774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c56/00c562f0.md#insn-00c56774)

~~~diff
- 00c5647c ["INT_ADD", "register:40f0:8", ["const:c5647c:8", "const:4:8"]]
- 00c5647c ["CALL", null, ["callee:00c60270:8"]]
+ 00c5670c ["INT_ADD", "register:40f0:8", ["const:c5670c:8", "const:4:8"]]
+ 00c5670c ["CALL", null, ["callee:00c60270:8"]]
- 00c5647c bytes d9260094
+ 00c5670c bytes d9260094
- 00c564b0 ["INT_ADD", "register:40f0:8", ["const:c564b0:8", "const:4:8"]]
- 00c564b0 ["CALL", null, ["callee:00c60270:8"]]
+ 00c56740 ["INT_ADD", "register:40f0:8", ["const:c56740:8", "const:4:8"]]
+ 00c56740 ["CALL", null, ["callee:00c60270:8"]]
- 00c564b0 bytes cc260094
+ 00c56740 bytes cc260094
- 00c564e4 ["INT_ADD", "register:40f0:8", ["const:c564e4:8", "const:4:8"]]
- 00c564e4 ["CALL", null, ["callee:00c60270:8"]]
+ 00c56774 ["INT_ADD", "register:40f0:8", ["const:c56774:8", "const:4:8"]]
+ 00c56774 ["CALL", null, ["callee:00c60270:8"]]
- 00c564e4 bytes bf260094
+ 00c56774 bytes bf260094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f64e189a685f38ecb016e46043682e7b"></a>

### [`00c564f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c56/00c564f4.md) → [`00c56784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c56/00c56784.md) FUN_00c56784

採用 · 移動量 `+0x290` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 3件 [`00c55cf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55cf8.md) [`00c56060`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c56/00c56060.md) [`00c582c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c582c8.md) · 呼出先 8件 [`00c573b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c57/00c573b0.md) [`00c5773c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c57/00c5773c.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5b250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b250.md) [`00c5b2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b2c0.md)
- 新版 呼出元 3件 [`00c55f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55f88.md) [`00c562f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c56/00c562f0.md) [`00c58558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58558.md) · 呼出先 8件 [`00c57640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c57640.md) [`00c579cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c579cc.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b4e0.md) [`00c5b550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b550.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 93.05% / 新版 93.05%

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
      "definition_site": "00c57164",
      "incomplete_value": true,
      "site": "00c57168",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "00c56ed4",
      "incomplete_value": true,
      "site": "00c56ed8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "ordinal": 26,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c57158",
      "incomplete_value": false,
      "site": "00c57168",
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
            "const:e7c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c56ec8",
      "incomplete_value": false,
      "site": "00c56ed8",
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
            "const:f07:8"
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
      "definition_site": "00c571fc",
      "incomplete_value": true,
      "site": "00c57200",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "00c56f6c",
      "incomplete_value": true,
      "site": "00c56f70",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "00c5685c",
      "DATA",
      [
        "storage",
        "00313e90",
        "switchD_00c565d4::switchdataD_00313e90",
        "ushort"
      ]
    ],
    [
      "00c57080",
      "PARAM",
      [
        "storage",
        "002bc3e3",
        null,
        "string"
      ]
    ],
    [
      "00c57090",
      "PARAM",
      [
        "storage",
        "002b7fd6",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c5685c",
      "DATA",
      [
        "storage",
        "00313e90",
        "switchD_00c56864::switchdataD_00313e90",
        "ushort"
      ]
    ],
    [
      "00c57080",
      "PARAM",
      [
        "storage",
        "002bc340",
        null,
        "string"
      ]
    ],
    [
      "00c57090",
      "PARAM",
      [
        "storage",
        "002b7f42",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c56d30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c56/00c564f4.md#insn-00c56d30) · [`00c56ed8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c56/00c564f4.md#insn-00c56ed8) · [`00c56f70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c56/00c564f4.md#insn-00c56f70)
- 新版 [`00c56fc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c56/00c56784.md#insn-00c56fc0) · [`00c57168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c56/00c56784.md#insn-00c57168) · [`00c57200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c56/00c56784.md#insn-00c57200)

~~~diff
- 00c56d30 ["INT_ADD", "register:40f0:8", ["const:c56d30:8", "const:4:8"]]
- 00c56d30 ["CALL", null, ["callee:00c579cc:8"]]
+ 00c56fc0 ["INT_ADD", "register:40f0:8", ["const:c56fc0:8", "const:4:8"]]
+ 00c56fc0 ["CALL", null, ["callee:00c579cc:8"]]
- 00c56d30 bytes 83020094
+ 00c56fc0 bytes 83020094
- 00c56ed8 ["INT_ADD", "register:40f0:8", ["const:c56ed8:8", "const:4:8"]]
- 00c56ed8 ["CALL", null, ["callee:00c60270:8"]]
+ 00c57168 ["INT_ADD", "register:40f0:8", ["const:c57168:8", "const:4:8"]]
+ 00c57168 ["CALL", null, ["callee:00c60270:8"]]
- 00c56ed8 bytes 42240094
+ 00c57168 bytes 42240094
- 00c56f70 ["INT_ADD", "register:40f0:8", ["const:c56f70:8", "const:4:8"]]
- 00c56f70 ["CALL", null, ["callee:00c5b4e0:8"]]
+ 00c57200 ["INT_ADD", "register:40f0:8", ["const:c57200:8", "const:4:8"]]
+ 00c57200 ["CALL", null, ["callee:00c5b4e0:8"]]
- 00c56f70 bytes b8100094
+ 00c57200 bytes b8100094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e2c3b48e1b9c19326e72541910bc92e0"></a>

### [`00c5706c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c57/00c5706c.md) → [`00c572fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c572fc.md) FUN_00c572fc

採用 · 移動量 `+0x290` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c56060`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c56/00c56060.md) · 呼出先 5件 [`00c57904`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c57/00c57904.md) [`00c5b250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b250.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md) [`00c5ffe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5ffe0.md) [`0112b8f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0112b/0112b8f0.md)
- 新版 呼出元 1件 [`00c562f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c56/00c562f0.md) · 呼出先 5件 [`00c57b94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c57b94.md) [`00c5b4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b4e0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md) [`00c60270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60270.md) [`0112b8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b8f0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 94.81% / 新版 94.81%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c5741c",
      "incomplete_value": true,
      "site": "00c57420",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "00c5718c",
      "incomplete_value": true,
      "site": "00c57190",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c57410",
      "incomplete_value": false,
      "site": "00c57420",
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
            "const:77a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c57180",
      "incomplete_value": false,
      "site": "00c57190",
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
            "const:805:8"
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
      "definition_site": "00c57418",
      "incomplete_value": false,
      "site": "00c57420",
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
            "const:a61:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c57188",
      "incomplete_value": false,
      "site": "00c57190",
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
            "const:aec:8"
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
      "00c57408",
      "READ",
      [
        "storage",
        "00c9cc18",
        null,
        "pointer"
      ]
    ],
    [
      "00c57410",
      "PARAM",
      [
        "storage",
        "002af805",
        null,
        "string"
      ]
    ],
    [
      "00c57418",
      "PARAM",
      [
        "storage",
        "002a9aec",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c57408",
      "READ",
      [
        "storage",
        "00c9cea8",
        null,
        "pointer"
      ]
    ],
    [
      "00c57410",
      "PARAM",
      [
        "storage",
        "002af77a",
        null,
        "string"
      ]
    ],
    [
      "00c57418",
      "PARAM",
      [
        "storage",
        "002a9a61",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c57190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c57/00c5706c.md#insn-00c57190) · [`00c57178`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c57/00c5706c.md#insn-00c57178) · [`00c57180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c57/00c5706c.md#insn-00c57180)
- 新版 [`00c57420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c572fc.md#insn-00c57420) · [`00c57408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c572fc.md#insn-00c57408) · [`00c57410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c572fc.md#insn-00c57410)

~~~diff
- 00c57190 ["INT_ADD", "register:40f0:8", ["const:c57190:8", "const:4:8"]]
- 00c57190 ["CALL", null, ["callee:00c60270:8"]]
+ 00c57420 ["INT_ADD", "register:40f0:8", ["const:c57420:8", "const:4:8"]]
+ 00c57420 ["CALL", null, ["callee:00c60270:8"]]
- 00c57190 bytes 94230094
+ 00c57420 bytes 94230094
- 00c57178 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c18:8"]]
- 00c57178 ["LOAD", "register:4098:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c57408 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ea8:8"]]
+ 00c57408 ["LOAD", "register:4098:8", ["const:1b1:8", "tmp:0:8"]]
- 00c57178 bytes 730e46f9
+ 00c57408 bytes 735647f9
- 00c57180 ["COPY", "tmp:0:8", ["const:805:8"]]
- 00c57180 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
- 00c57180 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
- 00c57180 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
+ 00c57410 ["COPY", "tmp:0:8", ["const:77a:8"]]
+ 00c57410 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
+ 00c57410 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
+ 00c57410 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
- 00c57180 bytes 42142091
+ 00c57410 bytes 42e81d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e459653325524424085e66c1ca177d61"></a>

### [`00c571a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c57/00c571a0.md) → [`00c57430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c57430.md) FUN_00c57430

採用 · 移動量 `+0x290` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c56060`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c56/00c56060.md) · 呼出先 5件 [`00c57904`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c57/00c57904.md) [`00c5b250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b250.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md) [`00c5ffe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5ffe0.md) [`0112b8f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0112b/0112b8f0.md)
- 新版 呼出元 1件 [`00c562f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c56/00c562f0.md) · 呼出先 5件 [`00c57b94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c57b94.md) [`00c5b4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b4e0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md) [`00c60270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60270.md) [`0112b8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b8f0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 93.94% / 新版 93.94%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c575f8",
      "incomplete_value": true,
      "site": "00c575fc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "00c57368",
      "incomplete_value": true,
      "site": "00c5736c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c575ec",
      "incomplete_value": false,
      "site": "00c575fc",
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
            "const:62d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c5735c",
      "incomplete_value": false,
      "site": "00c5736c",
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
            "const:6b8:8"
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
      "definition_site": "00c575f4",
      "incomplete_value": false,
      "site": "00c575fc",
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
            "const:a7c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c57364",
      "incomplete_value": false,
      "site": "00c5736c",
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
            "const:b07:8"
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
      "00c575e4",
      "READ",
      [
        "storage",
        "00c9cc18",
        null,
        "pointer"
      ]
    ],
    [
      "00c575ec",
      "PARAM",
      [
        "storage",
        "002ae6b8",
        null,
        "string"
      ]
    ],
    [
      "00c575f4",
      "PARAM",
      [
        "storage",
        "002a9b07",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c575e4",
      "READ",
      [
        "storage",
        "00c9cea8",
        null,
        "pointer"
      ]
    ],
    [
      "00c575ec",
      "PARAM",
      [
        "storage",
        "002ae62d",
        null,
        "string"
      ]
    ],
    [
      "00c575f4",
      "PARAM",
      [
        "storage",
        "002a9a7c",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c5736c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c57/00c571a0.md#insn-00c5736c) · [`00c573a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c57/00c571a0.md#insn-00c573a0) · [`00c57230`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c57/00c571a0.md#insn-00c57230)
- 新版 [`00c575fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c57430.md#insn-00c575fc) · [`00c57630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c57430.md#insn-00c57630) · [`00c574c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c57430.md#insn-00c574c0)

~~~diff
- 00c5736c ["INT_ADD", "register:40f0:8", ["const:c5736c:8", "const:4:8"]]
- 00c5736c ["CALL", null, ["callee:00c60270:8"]]
+ 00c575fc ["INT_ADD", "register:40f0:8", ["const:c575fc:8", "const:4:8"]]
+ 00c575fc ["CALL", null, ["callee:00c60270:8"]]
- 00c5736c bytes 1d230094
+ 00c575fc bytes 1d230094
- 00c573a0 ["INT_ADD", "register:40f0:8", ["const:c573a0:8", "const:4:8"]]
- 00c573a0 ["CALL", null, ["callee:00c60270:8"]]
+ 00c57630 ["INT_ADD", "register:40f0:8", ["const:c57630:8", "const:4:8"]]
+ 00c57630 ["CALL", null, ["callee:00c60270:8"]]
- 00c573a0 bytes 10230094
+ 00c57630 bytes 10230094
- 00c57230 ["INT_ADD", "register:40f0:8", ["const:c57230:8", "const:4:8"]]
- 00c57230 ["CALL", null, ["callee:00c57b94:8"]]
+ 00c574c0 ["INT_ADD", "register:40f0:8", ["const:c574c0:8", "const:4:8"]]
+ 00c574c0 ["CALL", null, ["callee:00c57b94:8"]]
- 00c57230 bytes b5010094
+ 00c574c0 bytes b5010094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6a21d02cbbcab439c30cd2defca65349"></a>

### [`00c573b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c57/00c573b0.md) → [`00c57640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c57640.md) FUN_00c57640

採用 · 移動量 `+0x290` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 6件 [`00c554d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c554d0.md) [`00c55660`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55660.md) [`00c564f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c56/00c564f4.md) [`00c586cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c586cc.md) [`00c587ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c587ec.md) · 呼出先 5件 [`00c5773c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c57/00c5773c.md) [`00c5b250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b250.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md) [`00c5ffe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5ffe0.md) [`0112b8f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0112b/0112b8f0.md)
- 新版 呼出元 6件 [`00c55760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55760.md) [`00c558f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c558f0.md) [`00c56784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c56/00c56784.md) [`00c5895c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c5895c.md) [`00c58a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58a7c.md) · 呼出先 5件 [`00c579cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c579cc.md) [`00c5b4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b4e0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md) [`00c60270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60270.md) [`0112b8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b8f0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 90.75% / 新版 90.75%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 14件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c57868",
      "incomplete_value": true,
      "site": "00c5786c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "00c575d8",
      "incomplete_value": true,
      "site": "00c575dc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c5785c",
      "incomplete_value": false,
      "site": "00c5786c",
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
            "const:84f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c575cc",
      "incomplete_value": false,
      "site": "00c575dc",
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
            "const:8da:8"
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
      "definition_site": "00c57864",
      "incomplete_value": false,
      "site": "00c5786c",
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
            "const:b9e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c575d4",
      "incomplete_value": false,
      "site": "00c575dc",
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
            "const:c29:8"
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
      "00c57854",
      "READ",
      [
        "storage",
        "00c9cc18",
        null,
        "pointer"
      ]
    ],
    [
      "00c5785c",
      "PARAM",
      [
        "storage",
        "002b38da",
        null,
        "string"
      ]
    ],
    [
      "00c57864",
      "PARAM",
      [
        "storage",
        "002aac29",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c57854",
      "READ",
      [
        "storage",
        "00c9cea8",
        null,
        "pointer"
      ]
    ],
    [
      "00c5785c",
      "PARAM",
      [
        "storage",
        "002b384f",
        null,
        "string"
      ]
    ],
    [
      "00c57864",
      "PARAM",
      [
        "storage",
        "002aab9e",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c575dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c57/00c573b0.md#insn-00c575dc) · [`00c57620`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c57/00c573b0.md#insn-00c57620) · [`00c5765c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c57/00c573b0.md#insn-00c5765c)
- 新版 [`00c5786c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c57640.md#insn-00c5786c) · [`00c578b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c57640.md#insn-00c578b0) · [`00c578ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c57640.md#insn-00c578ec)

~~~diff
- 00c575dc ["INT_ADD", "register:40f0:8", ["const:c575dc:8", "const:4:8"]]
- 00c575dc ["CALL", null, ["callee:00c60270:8"]]
+ 00c5786c ["INT_ADD", "register:40f0:8", ["const:c5786c:8", "const:4:8"]]
+ 00c5786c ["CALL", null, ["callee:00c60270:8"]]
- 00c575dc bytes 81220094
+ 00c5786c bytes 81220094
- 00c57620 ["INT_ADD", "register:40f0:8", ["const:c57620:8", "const:4:8"]]
- 00c57620 ["CALL", null, ["callee:00c60270:8"]]
+ 00c578b0 ["INT_ADD", "register:40f0:8", ["const:c578b0:8", "const:4:8"]]
+ 00c578b0 ["CALL", null, ["callee:00c60270:8"]]
- 00c57620 bytes 70220094
+ 00c578b0 bytes 70220094
- 00c5765c ["INT_ADD", "register:40f0:8", ["const:c5765c:8", "const:4:8"]]
- 00c5765c ["CALL", null, ["callee:00c60270:8"]]
+ 00c578ec ["INT_ADD", "register:40f0:8", ["const:c578ec:8", "const:4:8"]]
+ 00c578ec ["CALL", null, ["callee:00c60270:8"]]
- 00c5765c bytes 61220094
+ 00c578ec bytes 61220094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-43833c2d893287ee92c4ef31d2906681"></a>

### [`00c5773c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c57/00c5773c.md) → [`00c579cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c579cc.md) FUN_00c579cc

採用 · 移動量 `+0x290` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 6件 [`00c554d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c554d0.md) [`00c55660`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55660.md) [`00c564f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c56/00c564f4.md) [`00c573b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c57/00c573b0.md) [`00c57904`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c57/00c57904.md) · 呼出先 4件 [`00c5b250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b250.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md) [`00c5ffe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5ffe0.md) [`0112b8f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0112b/0112b8f0.md)
- 新版 呼出元 6件 [`00c55760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55760.md) [`00c558f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c558f0.md) [`00c56784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c56/00c56784.md) [`00c57640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c57640.md) [`00c57b94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c57b94.md) · 呼出先 4件 [`00c5b4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b4e0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md) [`00c60270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60270.md) [`0112b8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b8f0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 92.98% / 新版 92.98%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c57b4c",
      "incomplete_value": true,
      "site": "00c57b50",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "00c578bc",
      "incomplete_value": true,
      "site": "00c578c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c57b40",
      "incomplete_value": false,
      "site": "00c57b50",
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
            "const:3bd:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c578b0",
      "incomplete_value": false,
      "site": "00c578c0",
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
            "const:4d5:8"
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
      "definition_site": "00c57b48",
      "incomplete_value": false,
      "site": "00c57b50",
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
            "const:a69:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c578b8",
      "incomplete_value": false,
      "site": "00c578c0",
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
            "const:af4:8"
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
      "00c57b38",
      "READ",
      [
        "storage",
        "00c9cc18",
        null,
        "pointer"
      ]
    ],
    [
      "00c57b40",
      "PARAM",
      [
        "storage",
        "002a64d5",
        null,
        "string"
      ]
    ],
    [
      "00c57b48",
      "PARAM",
      [
        "storage",
        "002a8af4",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c57b38",
      "READ",
      [
        "storage",
        "00c9cea8",
        null,
        "pointer"
      ]
    ],
    [
      "00c57b40",
      "PARAM",
      [
        "storage",
        "002a63bd",
        null,
        "string"
      ]
    ],
    [
      "00c57b48",
      "PARAM",
      [
        "storage",
        "002a8a69",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c578c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c57/00c5773c.md#insn-00c578c0) · [`00c578f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c57/00c5773c.md#insn-00c578f4) · [`00c578a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c57/00c5773c.md#insn-00c578a8)
- 新版 [`00c57b50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c579cc.md#insn-00c57b50) · [`00c57b84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c579cc.md#insn-00c57b84) · [`00c57b38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c579cc.md#insn-00c57b38)

~~~diff
- 00c578c0 ["INT_ADD", "register:40f0:8", ["const:c578c0:8", "const:4:8"]]
- 00c578c0 ["CALL", null, ["callee:00c60270:8"]]
+ 00c57b50 ["INT_ADD", "register:40f0:8", ["const:c57b50:8", "const:4:8"]]
+ 00c57b50 ["CALL", null, ["callee:00c60270:8"]]
- 00c578c0 bytes c8210094
+ 00c57b50 bytes c8210094
- 00c578f4 ["INT_ADD", "register:40f0:8", ["const:c578f4:8", "const:4:8"]]
- 00c578f4 ["CALL", null, ["callee:00c60270:8"]]
+ 00c57b84 ["INT_ADD", "register:40f0:8", ["const:c57b84:8", "const:4:8"]]
+ 00c57b84 ["CALL", null, ["callee:00c60270:8"]]
- 00c578f4 bytes bb210094
+ 00c57b84 bytes bb210094
- 00c578a8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c18:8"]]
- 00c578a8 ["LOAD", "register:4098:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c57b38 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ea8:8"]]
+ 00c57b38 ["LOAD", "register:4098:8", ["const:1b1:8", "tmp:0:8"]]
- 00c578a8 bytes 730e46f9
+ 00c57b38 bytes 735647f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bdc326dbda687e5bd1fd0665bbca29ff"></a>

### [`00c57904`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c57/00c57904.md) → [`00c57b94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c57b94.md) FUN_00c57b94

採用 · 移動量 `+0x290` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 3件 [`00c56060`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c56/00c56060.md) [`00c5706c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c57/00c5706c.md) [`00c571a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c57/00c571a0.md) · 呼出先 5件 [`00c5773c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c57/00c5773c.md) [`00c5b250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b250.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md) [`00c5ffe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5ffe0.md) [`0112b8f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0112b/0112b8f0.md)
- 新版 呼出元 3件 [`00c562f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c56/00c562f0.md) [`00c572fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c572fc.md) [`00c57430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c57430.md) · 呼出先 5件 [`00c579cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c579cc.md) [`00c5b4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b4e0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md) [`00c60270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60270.md) [`0112b8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b8f0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 93.76% / 新版 93.76%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 29件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c58364",
      "incomplete_value": true,
      "site": "00c58368",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "00c580d4",
      "incomplete_value": true,
      "site": "00c580d8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c58358",
      "incomplete_value": false,
      "site": "00c58368",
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
            "const:84f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c580c8",
      "incomplete_value": false,
      "site": "00c580d8",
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
            "const:8da:8"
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
      "definition_site": "00c58360",
      "incomplete_value": false,
      "site": "00c58368",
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
            "const:b9e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c580d0",
      "incomplete_value": false,
      "site": "00c580d8",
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
            "const:c29:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c57c40",
      "DATA",
      [
        "storage",
        "00313ef0",
        "switchD_00c579b8::switchdataD_00313ef0",
        "ushort"
      ]
    ],
    [
      "00c58350",
      "READ",
      [
        "storage",
        "00c9cc18",
        null,
        "pointer"
      ]
    ],
    [
      "00c58358",
      "PARAM",
      [
        "storage",
        "002b38da",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c57c40",
      "DATA",
      [
        "storage",
        "00313ef0",
        "switchD_00c57c48::switchdataD_00313ef0",
        "ushort"
      ]
    ],
    [
      "00c58350",
      "READ",
      [
        "storage",
        "00c9cea8",
        null,
        "pointer"
      ]
    ],
    [
      "00c58358",
      "PARAM",
      [
        "storage",
        "002b384f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c580d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c57/00c57904.md#insn-00c580d8) · [`00c5810c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c57/00c57904.md#insn-00c5810c) · [`00c58140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c57/00c57904.md#insn-00c58140)
- 新版 [`00c58368`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c57b94.md#insn-00c58368) · [`00c5839c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c57b94.md#insn-00c5839c) · [`00c583d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c57b94.md#insn-00c583d0)

~~~diff
- 00c580d8 ["INT_ADD", "register:40f0:8", ["const:c580d8:8", "const:4:8"]]
- 00c580d8 ["CALL", null, ["callee:00c60270:8"]]
+ 00c58368 ["INT_ADD", "register:40f0:8", ["const:c58368:8", "const:4:8"]]
+ 00c58368 ["CALL", null, ["callee:00c60270:8"]]
- 00c580d8 bytes c21f0094
+ 00c58368 bytes c21f0094
- 00c5810c ["INT_ADD", "register:40f0:8", ["const:c5810c:8", "const:4:8"]]
- 00c5810c ["CALL", null, ["callee:00c60270:8"]]
+ 00c5839c ["INT_ADD", "register:40f0:8", ["const:c5839c:8", "const:4:8"]]
+ 00c5839c ["CALL", null, ["callee:00c60270:8"]]
- 00c5810c bytes b51f0094
+ 00c5839c bytes b51f0094
- 00c58140 ["INT_ADD", "register:40f0:8", ["const:c58140:8", "const:4:8"]]
- 00c58140 ["CALL", null, ["callee:00c60270:8"]]
+ 00c583d0 ["INT_ADD", "register:40f0:8", ["const:c583d0:8", "const:4:8"]]
+ 00c583d0 ["CALL", null, ["callee:00c60270:8"]]
- 00c58140 bytes a81f0094
+ 00c583d0 bytes a81f0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8584f0328a512f05b169e37f6f4a98c7"></a>

### [`00c582c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c582c8.md) → [`00c58558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58558.md) FUN_00c58558

採用 · 移動量 `+0x290` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c55cf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c55/00c55cf8.md) · 呼出先 10件 [`00c564f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c56/00c564f4.md) [`00c587ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c587ec.md) [`00c589b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c589b4.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md)
- 新版 呼出元 1件 [`00c55f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55f88.md) · 呼出先 10件 [`00c56784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c56/00c56784.md) [`00c58a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58a7c.md) [`00c58c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58c44.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 89.50% / 新版 89.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 3件, `call_argument_candidate` 5件, `store_destination` 3件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c587d0",
      "incomplete_value": true,
      "site": "00c587d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40d8:8"
          ],
          [
            "leaf",
            "const:bd8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c58540",
      "incomplete_value": true,
      "site": "00c58540",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40d8:8"
          ],
          [
            "leaf",
            "const:948:8"
          ]
        ]
      ]
    },
    "ordinal": 22,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c587d4",
      "incomplete_value": true,
      "site": "00c587d4",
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
            "const:be8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c58544",
      "incomplete_value": true,
      "site": "00c58544",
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
            "const:958:8"
          ]
        ]
      ]
    },
    "ordinal": 23,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c587f4",
      "incomplete_value": true,
      "site": "00c587f4",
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
            "const:be0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c58564",
      "incomplete_value": true,
      "site": "00c58564",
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
            "const:950:8"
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
      "00c585dc",
      "PARAM",
      [
        "storage",
        "01129db4",
        null,
        null
      ]
    ],
    [
      "00c585ec",
      "READ",
      [
        "storage",
        "00ca5948",
        null,
        "pointer"
      ]
    ],
    [
      "00c585f0",
      "READ",
      [
        "storage",
        "00ca5950",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c585dc",
      "PARAM",
      [
        "storage",
        "0112a034",
        null,
        null
      ]
    ],
    [
      "00c585ec",
      "READ",
      [
        "storage",
        "00ca5bd8",
        null,
        "pointer"
      ]
    ],
    [
      "00c585f0",
      "READ",
      [
        "storage",
        "00ca5be0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c58350`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c582c8.md#insn-00c58350) · [`00c583dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c582c8.md#insn-00c583dc) · [`00c58414`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c582c8.md#insn-00c58414)
- 新版 [`00c585e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58558.md#insn-00c585e0) · [`00c5866c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58558.md#insn-00c5866c) · [`00c586a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58558.md#insn-00c586a4)

~~~diff
- 00c58350 ["INT_ADD", "register:40f0:8", ["const:c58350:8", "const:4:8"]]
- 00c58350 ["CALL", null, ["callee:00c602b0:8"]]
+ 00c585e0 ["INT_ADD", "register:40f0:8", ["const:c585e0:8", "const:4:8"]]
+ 00c585e0 ["CALL", null, ["callee:00c602b0:8"]]
- 00c58350 bytes 341f0094
+ 00c585e0 bytes 341f0094
- 00c583dc ["INT_ADD", "register:40f0:8", ["const:c583dc:8", "const:4:8"]]
- 00c583dc ["CALL", null, ["callee:00c60290:8"]]
+ 00c5866c ["INT_ADD", "register:40f0:8", ["const:c5866c:8", "const:4:8"]]
+ 00c5866c ["CALL", null, ["callee:00c60290:8"]]
- 00c583dc bytes 091f0094
+ 00c5866c bytes 091f0094
- 00c58414 ["INT_ADD", "register:40f0:8", ["const:c58414:8", "const:4:8"]]
- 00c58414 ["CALL", null, ["callee:00c60290:8"]]
+ 00c586a4 ["INT_ADD", "register:40f0:8", ["const:c586a4:8", "const:4:8"]]
+ 00c586a4 ["CALL", null, ["callee:00c60290:8"]]
- 00c58414 bytes fb1e0094
+ 00c586a4 bytes fb1e0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c32b3b0d8d4f7df137d7bac0ae99a59a"></a>

### [`00c586cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c586cc.md) → [`00c5895c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c5895c.md) FUN_00c5895c

採用 · 移動量 `+0x290` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00c5859c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c5859c.md) [`00c589b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c589b4.md) · 呼出先 4件 [`00c573b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c57/00c573b0.md) [`00c5b250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b250.md) [`00c5ffe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5ffe0.md) [`0112b8f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0112b/0112b8f0.md)
- 新版 呼出元 2件 [`00c5882c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c5882c.md) [`00c58c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58c44.md) · 呼出先 4件 [`00c57640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c57640.md) [`00c5b4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b4e0.md) [`00c60270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60270.md) [`0112b8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b8f0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 91.67% / 新版 91.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c589a4",
      "incomplete_value": true,
      "site": "00c589a8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "00c58714",
      "incomplete_value": true,
      "site": "00c58718",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c58998",
      "incomplete_value": false,
      "site": "00c589a8",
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
            "const:b21:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c58708",
      "incomplete_value": false,
      "site": "00c58718",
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
            "const:c40:8"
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
      "definition_site": "00c58a28",
      "incomplete_value": true,
      "site": "00c58a2c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "00c58798",
      "incomplete_value": true,
      "site": "00c5879c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "00c58998",
      "PARAM",
      [
        "storage",
        "002b4c40",
        null,
        "string"
      ]
    ],
    [
      "00c5899c",
      "READ",
      [
        "storage",
        "00c9cc18",
        null,
        "pointer"
      ]
    ],
    [
      "00c58a18",
      "PARAM",
      [
        "storage",
        "002a8b11",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c58998",
      "PARAM",
      [
        "storage",
        "002b4b21",
        null,
        "string"
      ]
    ],
    [
      "00c5899c",
      "READ",
      [
        "storage",
        "00c9cea8",
        null,
        "pointer"
      ]
    ],
    [
      "00c58a18",
      "PARAM",
      [
        "storage",
        "002a8a86",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c58718`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c586cc.md#insn-00c58718) · [`00c5879c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c586cc.md#insn-00c5879c) · [`00c58708`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c586cc.md#insn-00c58708)
- 新版 [`00c589a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c5895c.md#insn-00c589a8) · [`00c58a2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c5895c.md#insn-00c58a2c) · [`00c58998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c5895c.md#insn-00c58998)

~~~diff
- 00c58718 ["INT_ADD", "register:40f0:8", ["const:c58718:8", "const:4:8"]]
- 00c58718 ["CALL", null, ["callee:00c60270:8"]]
+ 00c589a8 ["INT_ADD", "register:40f0:8", ["const:c589a8:8", "const:4:8"]]
+ 00c589a8 ["CALL", null, ["callee:00c60270:8"]]
- 00c58718 bytes 321e0094
+ 00c589a8 bytes 321e0094
- 00c5879c ["INT_ADD", "register:40f0:8", ["const:c5879c:8", "const:4:8"]]
- 00c5879c ["CALL", null, ["callee:00c60270:8"]]
+ 00c58a2c ["INT_ADD", "register:40f0:8", ["const:c58a2c:8", "const:4:8"]]
+ 00c58a2c ["CALL", null, ["callee:00c60270:8"]]
- 00c5879c bytes 111e0094
+ 00c58a2c bytes 111e0094
- 00c58708 ["COPY", "tmp:0:8", ["const:c40:8"]]
- 00c58708 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 00c58708 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 00c58708 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 00c58998 ["COPY", "tmp:0:8", ["const:b21:8"]]
+ 00c58998 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 00c58998 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 00c58998 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 00c58708 bytes 21003191
+ 00c58998 bytes 21842c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1ab6da3fb56642827386f4f6ddbff000"></a>

### [`00c58b1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58b1c.md) → [`00c58dac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58dac.md) FUN_00c58dac

採用 · 移動量 `+0x290` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c589b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c589b4.md) · 呼出先 4件 [`00c5b250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b250.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md) [`00c5ffe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5ffe0.md) [`0112b8f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0112b/0112b8f0.md)
- 新版 呼出元 1件 [`00c58c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58c44.md) · 呼出先 4件 [`00c5b4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b4e0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md) [`00c60270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60270.md) [`0112b8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b8f0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 87.30% / 新版 87.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c58e54",
      "incomplete_value": true,
      "site": "00c58e58",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "00c58bc4",
      "incomplete_value": true,
      "site": "00c58bc8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c58e48",
      "incomplete_value": false,
      "site": "00c58e58",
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
            "const:aa6:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c58bb8",
      "incomplete_value": false,
      "site": "00c58bc8",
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
            "const:b31:8"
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
      "definition_site": "00c58e50",
      "incomplete_value": false,
      "site": "00c58e58",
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
            "const:edd:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c58bc0",
      "incomplete_value": false,
      "site": "00c58bc8",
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
            "const:f80:8"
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
      "00c58e40",
      "READ",
      [
        "storage",
        "00c9cc18",
        null,
        "pointer"
      ]
    ],
    [
      "00c58e48",
      "PARAM",
      [
        "storage",
        "002a9b31",
        null,
        "string"
      ]
    ],
    [
      "00c58e50",
      "PARAM",
      [
        "storage",
        "002b9f80",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c58e40",
      "READ",
      [
        "storage",
        "00c9cea8",
        null,
        "pointer"
      ]
    ],
    [
      "00c58e48",
      "PARAM",
      [
        "storage",
        "002a9aa6",
        null,
        "string"
      ]
    ],
    [
      "00c58e50",
      "PARAM",
      [
        "storage",
        "002b9edd",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c58bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58b1c.md#insn-00c58bc8) · [`00c58c08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58b1c.md#insn-00c58c08) · [`00c58bb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58b1c.md#insn-00c58bb0)
- 新版 [`00c58e58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58dac.md#insn-00c58e58) · [`00c58e98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58dac.md#insn-00c58e98) · [`00c58e40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58dac.md#insn-00c58e40)

~~~diff
- 00c58bc8 ["INT_ADD", "register:40f0:8", ["const:c58bc8:8", "const:4:8"]]
- 00c58bc8 ["CALL", null, ["callee:00c60270:8"]]
+ 00c58e58 ["INT_ADD", "register:40f0:8", ["const:c58e58:8", "const:4:8"]]
+ 00c58e58 ["CALL", null, ["callee:00c60270:8"]]
- 00c58bc8 bytes 061d0094
+ 00c58e58 bytes 061d0094
- 00c58c08 ["INT_ADD", "register:40f0:8", ["const:c58c08:8", "const:4:8"]]
- 00c58c08 ["CALL", null, ["callee:00c60270:8"]]
+ 00c58e98 ["INT_ADD", "register:40f0:8", ["const:c58e98:8", "const:4:8"]]
+ 00c58e98 ["CALL", null, ["callee:00c60270:8"]]
- 00c58c08 bytes f61c0094
+ 00c58e98 bytes f61c0094
- 00c58bb0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c18:8"]]
- 00c58bb0 ["LOAD", "register:4098:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c58e40 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ea8:8"]]
+ 00c58e40 ["LOAD", "register:4098:8", ["const:1b1:8", "tmp:0:8"]]
- 00c58bb0 bytes 730e46f9
+ 00c58e40 bytes 735647f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2851fe9e21050a69538169d6b5abed39"></a>

### [`00c58d8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58d8c.md) → [`00c5901c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c5901c.md) _Znwm

採用 · 移動量 `+0x290` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) · 呼出先 6件 [`00c38c34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38c34.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md) [`00c59ae0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59ae0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) · 呼出先 6件 [`00c38eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38eb8.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c59d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59d70.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 92.59% / 新版 92.59%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c5907c",
      "incomplete_value": true,
      "site": "00c59084",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00c58dec",
      "incomplete_value": true,
      "site": "00c58df4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c59080",
      "incomplete_value": true,
      "site": "00c59084",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00c58df0",
      "incomplete_value": true,
      "site": "00c58df4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "00c5907c",
      "READ",
      [
        "storage",
        "00c9be88",
        null,
        "pointer"
      ]
    ],
    [
      "00c5907c",
      "PARAM",
      [
        "storage",
        "00c97738",
        "_ZTISt9bad_alloc",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00c59080",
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
      "00c5907c",
      "READ",
      [
        "storage",
        "00c9c118",
        null,
        "pointer"
      ]
    ],
    [
      "00c5907c",
      "PARAM",
      [
        "storage",
        "00c979c8",
        "_ZTISt9bad_alloc",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00c59080",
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

- 旧版 [`00c58df4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58d8c.md#insn-00c58df4) · [`00c58da8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58d8c.md#insn-00c58da8) · [`00c58db0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58d8c.md#insn-00c58db0)
- 新版 [`00c59084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c5901c.md#insn-00c59084) · [`00c59038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c5901c.md#insn-00c59038) · [`00c59040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c5901c.md#insn-00c59040)

~~~diff
- 00c58df4 ["INT_ADD", "register:40f0:8", ["const:c58df4:8", "const:4:8"]]
- 00c58df4 ["CALL", null, ["callee:00c59240:8"]]
+ 00c59084 ["INT_ADD", "register:40f0:8", ["const:c59084:8", "const:4:8"]]
+ 00c59084 ["CALL", null, ["callee:00c59240:8"]]
- 00c58df4 bytes 6f000094
+ 00c59084 bytes 6f000094
- 00c58da8 ["INT_ADD", "register:40f0:8", ["const:c58da8:8", "const:4:8"]]
- 00c58da8 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c59038 ["INT_ADD", "register:40f0:8", ["const:c59038:8", "const:4:8"]]
+ 00c59038 ["CALL", null, ["callee:00c5b350:8"]]
- 00c58da8 bytes c6080094
+ 00c59038 bytes c6080094
- 00c58db0 ["INT_ADD", "register:40f0:8", ["const:c58db0:8", "const:4:8"]]
- 00c58db0 ["CALL", null, ["callee:00c60110:8"]]
+ 00c59040 ["INT_ADD", "register:40f0:8", ["const:c59040:8", "const:4:8"]]
+ 00c59040 ["CALL", null, ["callee:00c60110:8"]]
- 00c58db0 bytes 341c0094
+ 00c59040 bytes 341c0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-032cc96026b8d97651c47f39f28185a1"></a>

### [`00c58e00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58e00.md) → [`00c59090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59090.md) _ZnwmSt11align_val_t

採用 · 移動量 `+0x290` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5ff60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5ff60.md) · 呼出先 6件 [`00c38c34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38c34.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md) [`00c59ae0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59ae0.md) [`00c5fe80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fe80.md)
- 新版 呼出元 1件 [`00c601f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c601f0.md) · 呼出先 6件 [`00c38eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38eb8.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c59d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59d70.md) [`00c60110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60110.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 94.44% / 新版 94.44%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c59114",
      "incomplete_value": true,
      "site": "00c5911c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00c58e84",
      "incomplete_value": true,
      "site": "00c58e8c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c59118",
      "incomplete_value": true,
      "site": "00c5911c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00c58e88",
      "incomplete_value": true,
      "site": "00c58e8c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "00c59114",
      "READ",
      [
        "storage",
        "00c9be88",
        null,
        "pointer"
      ]
    ],
    [
      "00c59114",
      "PARAM",
      [
        "storage",
        "00c97738",
        "_ZTISt9bad_alloc",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00c59118",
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
      "00c59114",
      "READ",
      [
        "storage",
        "00c9c118",
        null,
        "pointer"
      ]
    ],
    [
      "00c59114",
      "PARAM",
      [
        "storage",
        "00c979c8",
        "_ZTISt9bad_alloc",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00c59118",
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

- 旧版 [`00c58e8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58e00.md#insn-00c58e8c) · [`00c58e38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58e00.md#insn-00c58e38) · [`00c58e44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58e00.md#insn-00c58e44)
- 新版 [`00c5911c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59090.md#insn-00c5911c) · [`00c590c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59090.md#insn-00c590c8) · [`00c590d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59090.md#insn-00c590d4)

~~~diff
- 00c58e8c ["INT_ADD", "register:40f0:8", ["const:c58e8c:8", "const:4:8"]]
- 00c58e8c ["CALL", null, ["callee:00c59240:8"]]
+ 00c5911c ["INT_ADD", "register:40f0:8", ["const:c5911c:8", "const:4:8"]]
+ 00c5911c ["CALL", null, ["callee:00c59240:8"]]
- 00c58e8c bytes 49000094
+ 00c5911c bytes 49000094
- 00c58e38 ["INT_ADD", "register:40f0:8", ["const:c58e38:8", "const:4:8"]]
- 00c58e38 ["CALL", null, ["callee:00c60200:8"]]
+ 00c590c8 ["INT_ADD", "register:40f0:8", ["const:c590c8:8", "const:4:8"]]
+ 00c590c8 ["CALL", null, ["callee:00c60200:8"]]
- 00c58e38 bytes 4e1c0094
+ 00c590c8 bytes 4e1c0094
- 00c58e44 ["INT_ADD", "register:40f0:8", ["const:c58e44:8", "const:4:8"]]
- 00c58e44 ["CALL", null, ["callee:00c60110:8"]]
+ 00c590d4 ["INT_ADD", "register:40f0:8", ["const:c590d4:8", "const:4:8"]]
+ 00c590d4 ["CALL", null, ["callee:00c60110:8"]]
- 00c58e44 bytes 0f1c0094
+ 00c590d4 bytes 0f1c0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

