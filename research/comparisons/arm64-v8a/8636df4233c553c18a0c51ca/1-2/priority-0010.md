# v16.0.3 → v16.0.4 · 最優先の変更候補 (10)

[一覧の目次](README.md)

<a id="compare-b506bbab8b123f643fbb78f2f7f0e959"></a>

### [`004eeaa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ee/004eeaa0.md) → [`004eeab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004eeab0.md) _ZN5Botan5PKCS88load_keyERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERNS_21RandomNumberGeneratorE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 6件 [`004ed070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ed/004ed070.md) [`00545cd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00545/00545cd0.md) [`00545cd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00545/00545cd4.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5a700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a700.md)
- 新版 呼出元 0件  · 呼出先 6件 [`004ed080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ed/004ed080.md) [`00545ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545ce0.md) [`00545ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545ce4.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a990.md)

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
      "definition_site": "004eeae0",
      "incomplete_value": false,
      "site": "004eeae8",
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
      "definition_site": "004eead0",
      "incomplete_value": false,
      "site": "004eead8",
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
      "004eeae8",
      "DATA",
      [
        "storage",
        "00c6b650",
        null,
        "undefined *"
      ]
    ],
    [
      "004eeb28",
      "READ",
      [
        "storage",
        "00c6b670",
        null,
        "pointer"
      ]
    ],
    [
      "004eeb28",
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
      "004eeae8",
      "DATA",
      [
        "storage",
        "00c6b8e0",
        null,
        "undefined *"
      ]
    ],
    [
      "004eeb28",
      "READ",
      [
        "storage",
        "00c6b900",
        null,
        "pointer"
      ]
    ],
    [
      "004eeb28",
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

- 旧版 [`004eeac8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ee/004eeaa0.md#insn-004eeac8) · [`004eead0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ee/004eeaa0.md#insn-004eead0) · [`004eeaf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ee/004eeaa0.md#insn-004eeaf0)
- 新版 [`004eead8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004eeab0.md#insn-004eead8) · [`004eeae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004eeab0.md#insn-004eeae0) · [`004eeb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004eeab0.md#insn-004eeb00)

~~~diff
- 004eeac8 ["INT_ADD", "register:40f0:8", ["const:4eeac8:8", "const:4:8"]]
- 004eeac8 ["CALL", null, ["callee:00c5a990:8"]]
+ 004eead8 ["INT_ADD", "register:40f0:8", ["const:4eead8:8", "const:4:8"]]
+ 004eead8 ["CALL", null, ["callee:00c5a990:8"]]
- 004eeac8 bytes 0eaf1d94
+ 004eead8 bytes aeaf1d94
- 004eead0 ["COPY", "tmp:0:8", ["const:650:8"]]
- 004eead0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 004eead0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 004eead0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 004eeae0 ["COPY", "tmp:0:8", ["const:8e0:8"]]
+ 004eeae0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 004eeae0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 004eeae0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 004eead0 bytes 08411991
+ 004eeae0 bytes 08812391
- 004eeaf0 ["INT_ADD", "register:40f0:8", ["const:4eeaf0:8", "const:4:8"]]
- 004eeaf0 ["CALL", null, ["callee:004ed080:8"]]
+ 004eeb00 ["INT_ADD", "register:40f0:8", ["const:4eeb00:8", "const:4:8"]]
+ 004eeb00 ["CALL", null, ["callee:004ed080:8"]]
- 004eeaf0 bytes 60f9ff97
+ 004eeb00 bytes 60f9ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5a88d96afc4d619a547e2cc4d5456bd2"></a>

### [`004eebf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ee/004eebf4.md) → [`004eec04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004eec04.md) _ZNK5Botan12PK_Decryptor7decryptEPKhm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a290`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a290.md) · 呼出先 6件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 1件 [`00c5a520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a520.md) · 呼出先 6件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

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
      "definition_site": "004eecc4",
      "incomplete_value": true,
      "site": "004eecd0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004eecb4",
      "incomplete_value": true,
      "site": "004eecc0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 4,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004eecc0",
      "incomplete_value": false,
      "site": "004eecd0",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004eecb0",
      "incomplete_value": false,
      "site": "004eecc0",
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
      "004eecc0",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004eecc4",
      "READ",
      [
        "storage",
        "00c9bdf0",
        null,
        "pointer"
      ]
    ],
    [
      "004eecc4",
      "PARAM",
      [
        "storage",
        "00c67360",
        "_ZTIN5Botan14Decoding_ErrorE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "004eecc0",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004eecc4",
      "READ",
      [
        "storage",
        "00c9c080",
        null,
        "pointer"
      ]
    ],
    [
      "004eecc4",
      "PARAM",
      [
        "storage",
        "00c675f0",
        "_ZTIN5Botan14Decoding_ErrorE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004eecb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ee/004eebf4.md#insn-004eecb0) · [`004eecc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ee/004eebf4.md#insn-004eecc0) · [`004eec34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ee/004eebf4.md#insn-004eec34)
- 新版 [`004eecc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004eec04.md#insn-004eecc0) · [`004eecd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004eec04.md#insn-004eecd0) · [`004eec44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004eec04.md#insn-004eec44)

~~~diff
- 004eecb0 ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004eecc0 ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004eecb0 bytes c2782310
+ 004eecc0 bytes c2782310
- 004eecc0 ["INT_ADD", "register:40f0:8", ["const:4eecc0:8", "const:4:8"]]
- 004eecc0 ["CALL", null, ["callee:00c59240:8"]]
+ 004eecd0 ["INT_ADD", "register:40f0:8", ["const:4eecd0:8", "const:4:8"]]
+ 004eecd0 ["CALL", null, ["callee:00c59240:8"]]
- 004eecc0 bytes bca81d94
+ 004eecd0 bytes 5ca91d94
- 004eec34 ["COPY", "register:0:8", ["register:4048:8"]]
- 004eec34 ["INT_ADD", "register:40f0:8", ["const:4eec34:8", "const:4:8"]]
- 004eec34 ["CALLIND", null, ["register:0:8"]]
+ 004eec44 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004eec44 ["INT_ADD", "register:40f0:8", ["const:4eec44:8", "const:4:8"]]
+ 004eec44 ["CALLIND", null, ["register:0:8"]]
- 004eec34 bytes 20013fd6
+ 004eec44 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1ee990000e3007c75bf4269954c1a5e9"></a>

### [`004eed1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ee/004eed1c.md) → [`004eed2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004eed2c.md) _ZNK5Botan12PK_Decryptor17decrypt_or_randomEPKhmmRNS_21RandomNumberGeneratorES2_S2_m

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a720`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a720.md) · 呼出先 6件 [`004b3868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b3/004b3868.md) [`0054084c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/0054084c.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c596f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c596f0.md) [`00c59700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59700.md)
- 新版 呼出元 1件 [`00c5a9b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a9b0.md) · 呼出先 6件 [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md) [`0054085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/0054085c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59980.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 98.33% / 新版 98.33%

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
      "definition_site": "004eeee8",
      "incomplete_value": true,
      "site": "004eeee8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004eeed8",
      "incomplete_value": true,
      "site": "004eeed8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004eefd4",
      "incomplete_value": false,
      "site": "004eeff4",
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
            "const:8a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004eefc4",
      "incomplete_value": false,
      "site": "004eefe4",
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
            "const:92b:8"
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
      "definition_site": "004eefdc",
      "incomplete_value": false,
      "site": "004eeff4",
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
            "const:f4f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004eefcc",
      "incomplete_value": false,
      "site": "004eefe4",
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
            "const:fe3:8"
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
      "004eeed8",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004eefd4",
      "PARAM",
      [
        "storage",
        "002ae92b",
        null,
        "string"
      ]
    ],
    [
      "004eefdc",
      "PARAM",
      [
        "storage",
        "002b8fe3",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004eeed8",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004eefd4",
      "PARAM",
      [
        "storage",
        "002ae8a0",
        null,
        "string"
      ]
    ],
    [
      "004eefdc",
      "PARAM",
      [
        "storage",
        "002b8f4f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004eeec8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ee/004eed1c.md#insn-004eeec8) · [`004eeed8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ee/004eed1c.md#insn-004eeed8) · [`004eefe4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ee/004eed1c.md#insn-004eefe4)
- 新版 [`004eeed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004eed2c.md#insn-004eeed8) · [`004eeee8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004eed2c.md#insn-004eeee8) · [`004eeff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004eed2c.md#insn-004eeff4)

~~~diff
- 004eeec8 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:7d8:8"]]
- 004eeec8 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004eeed8 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:a68:8"]]
+ 004eeed8 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004eeec8 bytes 29ed43f9
+ 004eeed8 bytes 293545f9
- 004eeed8 ["COPY", "register:0:8", ["register:4048:8"]]
- 004eeed8 ["INT_ADD", "register:40f0:8", ["const:4eeed8:8", "const:4:8"]]
- 004eeed8 ["CALLIND", null, ["register:0:8"]]
+ 004eeee8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004eeee8 ["INT_ADD", "register:40f0:8", ["const:4eeee8:8", "const:4:8"]]
+ 004eeee8 ["CALLIND", null, ["register:0:8"]]
- 004eeed8 bytes 20013fd6
+ 004eeee8 bytes 20013fd6
- 004eefe4 ["INT_ADD", "register:40f0:8", ["const:4eefe4:8", "const:4:8"]]
- 004eefe4 ["CALL", null, ["callee:00c59980:8"]]
+ 004eeff4 ["INT_ADD", "register:40f0:8", ["const:4eeff4:8", "const:4:8"]]
+ 004eeff4 ["CALL", null, ["callee:00c59980:8"]]
- 004eefe4 bytes c3a91d94
+ 004eeff4 bytes 63aa1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-26a1b55ce868f512f6d5a8fa24324362"></a>

### [`004ef040`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ef/004ef040.md) → [`004ef050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004ef050.md) _ZN5Botan16PK_Encryptor_EMEC2ERKNS_10Public_KeyERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS6_11char_traitsIcEENS6_9allocatorI

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a270.md) · 呼出先 7件 [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md) [`00c59000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59000.md)
- 新版 呼出元 1件 [`00c5a500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a500.md) · 呼出先 7件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c59290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59290.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.74% / 新版 95.74%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004ef088",
      "incomplete_value": true,
      "site": "004ef088",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004ef078",
      "incomplete_value": true,
      "site": "004ef078",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004ef1b4",
      "incomplete_value": true,
      "site": "004ef1c0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004ef1a4",
      "incomplete_value": true,
      "site": "004ef1b0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 8,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004ef1b0",
      "incomplete_value": false,
      "site": "004ef1c0",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004ef1a0",
      "incomplete_value": false,
      "site": "004ef1b0",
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
      "004ef078",
      "READ",
      [
        "storage",
        "00c9c0a8",
        null,
        "pointer"
      ]
    ],
    [
      "004ef088",
      "DATA",
      [
        "storage",
        "00c68018",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "004ef1b0",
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
      "004ef078",
      "READ",
      [
        "storage",
        "00c9c338",
        null,
        "pointer"
      ]
    ],
    [
      "004ef088",
      "DATA",
      [
        "storage",
        "00c682a8",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "004ef1b0",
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

- 旧版 [`004ef068`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ef/004ef040.md#insn-004ef068) · [`004ef1a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ef/004ef040.md#insn-004ef1a0) · [`004ef1b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ef/004ef040.md#insn-004ef1b0)
- 新版 [`004ef078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004ef050.md#insn-004ef078) · [`004ef1b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004ef050.md#insn-004ef1b0) · [`004ef1c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004ef050.md#insn-004ef1c0)

~~~diff
- 004ef068 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:a8:8"]]
- 004ef068 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004ef078 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:338:8"]]
+ 004ef078 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004ef068 bytes 295540f9
+ 004ef078 bytes 299d41f9
- 004ef1a0 ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004ef1b0 ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004ef1a0 bytes 42512310
+ 004ef1b0 bytes 42512310
- 004ef1b0 ["INT_ADD", "register:40f0:8", ["const:4ef1b0:8", "const:4:8"]]
- 004ef1b0 ["CALL", null, ["callee:00c59240:8"]]
+ 004ef1c0 ["INT_ADD", "register:40f0:8", ["const:4ef1c0:8", "const:4:8"]]
+ 004ef1c0 ["CALL", null, ["callee:00c59240:8"]]
- 004ef1b0 bytes 80a71d94
+ 004ef1c0 bytes 20a81d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f30265ec497cf54f95d58f3fdedafa06"></a>

### [`004ef3fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ef/004ef3fc.md) → [`004ef40c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004ef40c.md) _ZN5Botan16PK_Decryptor_EMEC1ERKNS_11Private_KeyERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS6_11char_traitsIcEENS6_9allocator

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a280`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a280.md) · 呼出先 7件 [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md) [`00c59000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59000.md)
- 新版 呼出元 1件 [`00c5a510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a510.md) · 呼出先 7件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c59290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59290.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.79% / 新版 94.79%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004ef444",
      "incomplete_value": true,
      "site": "004ef444",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004ef434",
      "incomplete_value": true,
      "site": "004ef434",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004ef528",
      "incomplete_value": false,
      "site": "004ef530",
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
      "definition_site": "004ef518",
      "incomplete_value": false,
      "site": "004ef520",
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
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004ef578",
      "incomplete_value": true,
      "site": "004ef584",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004ef568",
      "incomplete_value": true,
      "site": "004ef574",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "004ef434",
      "READ",
      [
        "storage",
        "00c9c0b0",
        null,
        "pointer"
      ]
    ],
    [
      "004ef444",
      "DATA",
      [
        "storage",
        "00c68048",
        null,
        "undefined1[40]"
      ]
    ],
    [
      "004ef528",
      "PARAM",
      [
        "storage",
        "002b3b98",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004ef434",
      "READ",
      [
        "storage",
        "00c9c340",
        null,
        "pointer"
      ]
    ],
    [
      "004ef444",
      "DATA",
      [
        "storage",
        "00c682d8",
        null,
        "undefined1[40]"
      ]
    ],
    [
      "004ef528",
      "PARAM",
      [
        "storage",
        "002b3b0d",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004ef424`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ef/004ef3fc.md#insn-004ef424) · [`004ef520`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ef/004ef3fc.md#insn-004ef520) · [`004ef564`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ef/004ef3fc.md#insn-004ef564)
- 新版 [`004ef434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004ef40c.md#insn-004ef434) · [`004ef530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004ef40c.md#insn-004ef530) · [`004ef574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004ef40c.md#insn-004ef574)

~~~diff
- 004ef424 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:b0:8"]]
- 004ef424 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004ef434 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:340:8"]]
+ 004ef434 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004ef424 bytes 295940f9
+ 004ef434 bytes 29a141f9
- 004ef520 ["INT_ADD", "register:40f0:8", ["const:4ef520:8", "const:4:8"]]
- 004ef520 ["CALL", null, ["callee:00c592a0:8"]]
+ 004ef530 ["INT_ADD", "register:40f0:8", ["const:4ef530:8", "const:4:8"]]
+ 004ef530 ["CALL", null, ["callee:00c592a0:8"]]
- 004ef520 bytes bca61d94
+ 004ef530 bytes 5ca71d94
- 004ef564 ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004ef574 ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004ef564 bytes 22332310
+ 004ef574 bytes 22332310
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-68111815f2d9d97f6b6a8b6eb7e166db"></a>

### [`004ef694`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ef/004ef694.md) → [`004ef6a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004ef6a4.md) _ZN5Botan16PK_KEM_EncryptorC2ERKNS_10Public_KeyERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS6_11char_traitsIcEENS6_9allocatorI

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 7件 [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md) [`00c59000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59000.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c59290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59290.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.80% / 新版 97.80%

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
      "definition_site": "004ef7ac",
      "incomplete_value": false,
      "site": "004ef7b4",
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
      "definition_site": "004ef79c",
      "incomplete_value": false,
      "site": "004ef7a4",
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
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004ef7fc",
      "incomplete_value": true,
      "site": "004ef808",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004ef7ec",
      "incomplete_value": true,
      "site": "004ef7f8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 8,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004ef7f8",
      "incomplete_value": false,
      "site": "004ef808",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004ef7e8",
      "incomplete_value": false,
      "site": "004ef7f8",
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
      "004ef7ac",
      "PARAM",
      [
        "storage",
        "002b3b77",
        null,
        "string"
      ]
    ],
    [
      "004ef7f8",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004ef7fc",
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
      "004ef7ac",
      "PARAM",
      [
        "storage",
        "002b3aec",
        null,
        "string"
      ]
    ],
    [
      "004ef7f8",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004ef7fc",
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

- 旧版 [`004ef7a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ef/004ef694.md#insn-004ef7a4) · [`004ef7e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ef/004ef694.md#insn-004ef7e8) · [`004ef7f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ef/004ef694.md#insn-004ef7f8)
- 新版 [`004ef7b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004ef6a4.md#insn-004ef7b4) · [`004ef7f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004ef6a4.md#insn-004ef7f8) · [`004ef808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004ef6a4.md#insn-004ef808)

~~~diff
- 004ef7a4 ["INT_ADD", "register:40f0:8", ["const:4ef7a4:8", "const:4:8"]]
- 004ef7a4 ["CALL", null, ["callee:00c592a0:8"]]
+ 004ef7b4 ["INT_ADD", "register:40f0:8", ["const:4ef7b4:8", "const:4:8"]]
+ 004ef7b4 ["CALL", null, ["callee:00c592a0:8"]]
- 004ef7a4 bytes 1ba61d94
+ 004ef7b4 bytes bba61d94
- 004ef7e8 ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004ef7f8 ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004ef7e8 bytes 021f2310
+ 004ef7f8 bytes 021f2310
- 004ef7f8 ["INT_ADD", "register:40f0:8", ["const:4ef7f8:8", "const:4:8"]]
- 004ef7f8 ["CALL", null, ["callee:00c59240:8"]]
+ 004ef808 ["INT_ADD", "register:40f0:8", ["const:4ef808:8", "const:4:8"]]
+ 004ef808 ["CALL", null, ["callee:00c59240:8"]]
- 004ef7f8 bytes eea51d94
+ 004ef808 bytes 8ea61d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-85d61f830c0660a0a0b8547bdc5e0cae"></a>

### [`004ef8f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ef/004ef8f4.md) → [`004ef904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004ef904.md) _ZN5Botan16PK_KEM_DecryptorC1ERKNS_11Private_KeyERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS6_11char_traitsIcEENS6_9allocator

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 7件 [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md) [`00c59000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59000.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c59290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59290.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.85% / 新版 97.85%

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
      "definition_site": "004efa14",
      "incomplete_value": false,
      "site": "004efa1c",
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
      "definition_site": "004efa04",
      "incomplete_value": false,
      "site": "004efa0c",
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
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004efa64",
      "incomplete_value": true,
      "site": "004efa70",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004efa54",
      "incomplete_value": true,
      "site": "004efa60",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 8,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004efa60",
      "incomplete_value": false,
      "site": "004efa70",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004efa50",
      "incomplete_value": false,
      "site": "004efa60",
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
      "004efa14",
      "PARAM",
      [
        "storage",
        "002ba31d",
        null,
        "string"
      ]
    ],
    [
      "004efa60",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004efa64",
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
      "004efa14",
      "PARAM",
      [
        "storage",
        "002ba27a",
        null,
        "string"
      ]
    ],
    [
      "004efa60",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004efa64",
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

- 旧版 [`004efa0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ef/004ef8f4.md#insn-004efa0c) · [`004efa50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ef/004ef8f4.md#insn-004efa50) · [`004efa60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ef/004ef8f4.md#insn-004efa60)
- 新版 [`004efa1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004ef904.md#insn-004efa1c) · [`004efa60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004ef904.md#insn-004efa60) · [`004efa70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004ef904.md#insn-004efa70)

~~~diff
- 004efa0c ["INT_ADD", "register:40f0:8", ["const:4efa0c:8", "const:4:8"]]
- 004efa0c ["CALL", null, ["callee:00c592a0:8"]]
+ 004efa1c ["INT_ADD", "register:40f0:8", ["const:4efa1c:8", "const:4:8"]]
+ 004efa1c ["CALL", null, ["callee:00c592a0:8"]]
- 004efa0c bytes 81a51d94
+ 004efa1c bytes 21a61d94
- 004efa50 ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004efa60 ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004efa50 bytes c20b2310
+ 004efa60 bytes c20b2310
- 004efa60 ["INT_ADD", "register:40f0:8", ["const:4efa60:8", "const:4:8"]]
- 004efa60 ["CALL", null, ["callee:00c59240:8"]]
+ 004efa70 ["INT_ADD", "register:40f0:8", ["const:4efa70:8", "const:4:8"]]
+ 004efa70 ["CALL", null, ["callee:00c59240:8"]]
- 004efa60 bytes 54a51d94
+ 004efa70 bytes f4a51d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7b45be8c91de4d44e928451347df1e4a"></a>

### [`004efb5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ef/004efb5c.md) → [`004efb6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004efb6c.md) _ZN5Botan16PK_Key_AgreementC2ERKNS_11Private_KeyERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS6_11char_traitsIcEENS6_9allocator

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 7件 [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md) [`00c59000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59000.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c59290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59290.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.92% / 新版 98.92%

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
      "definition_site": "004efccc",
      "incomplete_value": true,
      "site": "004efcd8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004efcbc",
      "incomplete_value": true,
      "site": "004efcc8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 8,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004efcc8",
      "incomplete_value": false,
      "site": "004efcd8",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004efcb8",
      "incomplete_value": false,
      "site": "004efcc8",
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
      "004efcc8",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004efccc",
      "READ",
      [
        "storage",
        "00c9bdd0",
        null,
        "pointer"
      ]
    ],
    [
      "004efccc",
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
      "004efcc8",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004efccc",
      "READ",
      [
        "storage",
        "00c9c060",
        null,
        "pointer"
      ]
    ],
    [
      "004efccc",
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

- 旧版 [`004efcb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ef/004efb5c.md#insn-004efcb8) · [`004efcc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ef/004efb5c.md#insn-004efcc8) · [`004efba8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ef/004efb5c.md#insn-004efba8)
- 新版 [`004efcc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004efb6c.md#insn-004efcc8) · [`004efcd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004efb6c.md#insn-004efcd8) · [`004efbb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004efb6c.md#insn-004efbb8)

~~~diff
- 004efcb8 ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004efcc8 ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004efcb8 bytes 82f82210
+ 004efcc8 bytes 82f82210
- 004efcc8 ["INT_ADD", "register:40f0:8", ["const:4efcc8:8", "const:4:8"]]
- 004efcc8 ["CALL", null, ["callee:00c59240:8"]]
+ 004efcd8 ["INT_ADD", "register:40f0:8", ["const:4efcd8:8", "const:4:8"]]
+ 004efcd8 ["CALL", null, ["callee:00c59240:8"]]
- 004efcc8 bytes baa41d94
+ 004efcd8 bytes 5aa51d94
- 004efba8 ["COPY", "register:0:8", ["register:4048:8"]]
- 004efba8 ["INT_ADD", "register:40f0:8", ["const:4efba8:8", "const:4:8"]]
- 004efba8 ["CALLIND", null, ["register:0:8"]]
+ 004efbb8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004efbb8 ["INT_ADD", "register:40f0:8", ["const:4efbb8:8", "const:4:8"]]
+ 004efbb8 ["CALLIND", null, ["register:0:8"]]
- 004efba8 bytes 20013fd6
+ 004efbb8 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1311055107cefb2660fe169c83672350"></a>

### [`004efed8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ef/004efed8.md) → [`004efee8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004efee8.md) _ZN5Botan9PK_SignerC1ERKNS_11Private_KeyERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS6_11char_traitsIcEENS6_9allocatorIcEEEENS

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a2d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a2d0.md) · 呼出先 7件 [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md) [`00c59000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59000.md)
- 新版 呼出元 1件 [`00c5a560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a560.md) · 呼出先 7件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c59290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59290.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.08% / 新版 99.08%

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
      "definition_site": "004f0088",
      "incomplete_value": true,
      "site": "004f0094",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004f0078",
      "incomplete_value": true,
      "site": "004f0084",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 10,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004f0084",
      "incomplete_value": false,
      "site": "004f0094",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004f0074",
      "incomplete_value": false,
      "site": "004f0084",
      "value": [
        "leaf",
        "const:535bc8:8"
      ]
    },
    "ordinal": 10,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004f0084",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004f0088",
      "READ",
      [
        "storage",
        "00c9bdd0",
        null,
        "pointer"
      ]
    ],
    [
      "004f0088",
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
      "004f0084",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004f0088",
      "READ",
      [
        "storage",
        "00c9c060",
        null,
        "pointer"
      ]
    ],
    [
      "004f0088",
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

- 旧版 [`004f0074`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ef/004efed8.md#insn-004f0074) · [`004f0084`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ef/004efed8.md#insn-004f0084) · [`004eff28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ef/004efed8.md#insn-004eff28)
- 新版 [`004f0084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004efee8.md#insn-004f0084) · [`004f0094`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004efee8.md#insn-004f0094) · [`004eff38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004efee8.md#insn-004eff38)

~~~diff
- 004f0074 ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004f0084 ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004f0074 bytes a2da2210
+ 004f0084 bytes a2da2210
- 004f0084 ["INT_ADD", "register:40f0:8", ["const:4f0084:8", "const:4:8"]]
- 004f0084 ["CALL", null, ["callee:00c59240:8"]]
+ 004f0094 ["INT_ADD", "register:40f0:8", ["const:4f0094:8", "const:4:8"]]
+ 004f0094 ["CALL", null, ["callee:00c59240:8"]]
- 004f0084 bytes cba31d94
+ 004f0094 bytes 6ba41d94
- 004eff28 ["COPY", "register:0:8", ["register:4048:8"]]
- 004eff28 ["INT_ADD", "register:40f0:8", ["const:4eff28:8", "const:4:8"]]
- 004eff28 ["CALLIND", null, ["register:0:8"]]
+ 004eff38 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004eff38 ["INT_ADD", "register:40f0:8", ["const:4eff38:8", "const:4:8"]]
+ 004eff38 ["CALLIND", null, ["register:0:8"]]
- 004eff28 bytes 20013fd6
+ 004eff38 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-405672ccc0be9ad16dc26780d9e2f905"></a>

### [`004f0184`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f0/004f0184.md) → [`004f0194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f0/004f0194.md) _ZN5Botan9PK_Signer9signatureERNS_21RandomNumberGeneratorE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a2f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a2f0.md) · 呼出先 21件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`0049f78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f78c.md) [`004a7110`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a7/004a7110.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00535ee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535ee0.md)
- 新版 呼出元 1件 [`00c5a580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a580.md) · 呼出先 21件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`004a7120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a7/004a7120.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00535ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535ef0.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 98.20% / 新版 98.20%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `call_target` 1件

アドレスに依存する影響 `call_argument_candidate` 2件, `call_target` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004f025c",
      "incomplete_value": true,
      "site": "004f025c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004f024c",
      "incomplete_value": true,
      "site": "004f024c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004f0438",
      "incomplete_value": true,
      "site": "004f0438",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004f0428",
      "incomplete_value": true,
      "site": "004f0428",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "kind": "call_target",
    "new": {
      "definition_site": "004f049c",
      "incomplete_value": true,
      "site": "004f049c",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004f048c",
      "incomplete_value": true,
      "site": "004f048c",
      "value": [
        "LOAD",
        "8",
        [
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
      "004f024c",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004f0428",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004f048c",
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
      "004f024c",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004f0428",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004f048c",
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

- 旧版 [`004f023c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f0/004f0184.md#insn-004f023c) · [`004f024c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f0/004f0184.md#insn-004f024c) · [`004f0418`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f0/004f0184.md#insn-004f0418)
- 新版 [`004f024c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f0/004f0194.md#insn-004f024c) · [`004f025c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f0/004f0194.md#insn-004f025c) · [`004f0428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f0/004f0194.md#insn-004f0428)

~~~diff
- 004f023c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:7d8:8"]]
- 004f023c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004f024c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:a68:8"]]
+ 004f024c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004f023c bytes 29ed43f9
+ 004f024c bytes 293545f9
- 004f024c ["COPY", "register:0:8", ["register:4048:8"]]
- 004f024c ["INT_ADD", "register:40f0:8", ["const:4f024c:8", "const:4:8"]]
- 004f024c ["CALLIND", null, ["register:0:8"]]
+ 004f025c ["COPY", "register:0:8", ["register:4048:8"]]
+ 004f025c ["INT_ADD", "register:40f0:8", ["const:4f025c:8", "const:4:8"]]
+ 004f025c ["CALLIND", null, ["register:0:8"]]
- 004f024c bytes 20013fd6
+ 004f025c bytes 20013fd6
- 004f0418 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:7d8:8"]]
- 004f0418 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004f0428 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:a68:8"]]
+ 004f0428 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004f0418 bytes 29ed43f9
+ 004f0428 bytes 293545f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-63ba43d2d79b0db0ed0580208086ae0d"></a>

### [`004f06c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f0/004f06c4.md) → [`004f06d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f0/004f06d4.md) _ZN5Botan11PK_VerifierC2ERKNS_10Public_KeyERKNSt6__ndk112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEENS_16Signature_FormatESC_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a2e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a2e0.md) · 呼出先 7件 [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md) [`00c59000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59000.md)
- 新版 呼出元 1件 [`00c5a570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a570.md) · 呼出先 7件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c59290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59290.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.02% / 新版 99.02%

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
      "definition_site": "004f0858",
      "incomplete_value": true,
      "site": "004f0864",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004f0848",
      "incomplete_value": true,
      "site": "004f0854",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 10,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004f0854",
      "incomplete_value": false,
      "site": "004f0864",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004f0844",
      "incomplete_value": false,
      "site": "004f0854",
      "value": [
        "leaf",
        "const:535bc8:8"
      ]
    },
    "ordinal": 10,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004f0854",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004f0858",
      "READ",
      [
        "storage",
        "00c9bdd0",
        null,
        "pointer"
      ]
    ],
    [
      "004f0858",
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
      "004f0854",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004f0858",
      "READ",
      [
        "storage",
        "00c9c060",
        null,
        "pointer"
      ]
    ],
    [
      "004f0858",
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

- 旧版 [`004f0844`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f0/004f06c4.md#insn-004f0844) · [`004f0854`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f0/004f06c4.md#insn-004f0854) · [`004f0710`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f0/004f06c4.md#insn-004f0710)
- 新版 [`004f0854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f0/004f06d4.md#insn-004f0854) · [`004f0864`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f0/004f06d4.md#insn-004f0864) · [`004f0720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f0/004f06d4.md#insn-004f0720)

~~~diff
- 004f0844 ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004f0854 ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004f0844 bytes 229c2210
+ 004f0854 bytes 229c2210
- 004f0854 ["INT_ADD", "register:40f0:8", ["const:4f0854:8", "const:4:8"]]
- 004f0854 ["CALL", null, ["callee:00c59240:8"]]
+ 004f0864 ["INT_ADD", "register:40f0:8", ["const:4f0864:8", "const:4:8"]]
+ 004f0864 ["CALL", null, ["callee:00c59240:8"]]
- 004f0854 bytes d7a11d94
+ 004f0864 bytes 77a21d94
- 004f0710 ["COPY", "register:0:8", ["register:4048:8"]]
- 004f0710 ["INT_ADD", "register:40f0:8", ["const:4f0710:8", "const:4:8"]]
- 004f0710 ["CALLIND", null, ["register:0:8"]]
+ 004f0720 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004f0720 ["INT_ADD", "register:40f0:8", ["const:4f0720:8", "const:4:8"]]
+ 004f0720 ["CALLIND", null, ["register:0:8"]]
- 004f0710 bytes 20013fd6
+ 004f0720 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a66d04e139ecac6f7ee977476f0791b7"></a>

### [`004f0944`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f0/004f0944.md) → [`004f0954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f0/004f0954.md) _ZN5Botan11PK_Verifier16set_input_formatENS_16Signature_FormatE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 6件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.87% / 新版 97.87%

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
      "definition_site": "004f09fc",
      "incomplete_value": true,
      "site": "004f0a08",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004f09ec",
      "incomplete_value": true,
      "site": "004f09f8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004f09f8",
      "incomplete_value": false,
      "site": "004f0a08",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004f09e8",
      "incomplete_value": false,
      "site": "004f09f8",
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
      "004f09f8",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004f09fc",
      "READ",
      [
        "storage",
        "00c9bdd0",
        null,
        "pointer"
      ]
    ],
    [
      "004f09fc",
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
      "004f09f8",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004f09fc",
      "READ",
      [
        "storage",
        "00c9c060",
        null,
        "pointer"
      ]
    ],
    [
      "004f09fc",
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

- 旧版 [`004f09e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f0/004f0944.md#insn-004f09e8) · [`004f09f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f0/004f0944.md#insn-004f09f8) · [`004f09a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f0/004f0944.md#insn-004f09a4)
- 新版 [`004f09f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f0/004f0954.md#insn-004f09f8) · [`004f0a08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f0/004f0954.md#insn-004f0a08) · [`004f09b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f0/004f0954.md#insn-004f09b4)

~~~diff
- 004f09e8 ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004f09f8 ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004f09e8 bytes 028f2210
+ 004f09f8 bytes 028f2210
- 004f09f8 ["INT_ADD", "register:40f0:8", ["const:4f09f8:8", "const:4:8"]]
- 004f09f8 ["CALL", null, ["callee:00c59240:8"]]
+ 004f0a08 ["INT_ADD", "register:40f0:8", ["const:4f0a08:8", "const:4:8"]]
+ 004f0a08 ["CALL", null, ["callee:00c59240:8"]]
- 004f09f8 bytes 6ea11d94
+ 004f0a08 bytes 0ea21d94
- 004f09a4 ["INT_ADD", "register:40f0:8", ["const:4f09a4:8", "const:4:8"]]
- 004f09a4 ["CALL", null, ["callee:00c59220:8"]]
+ 004f09b4 ["INT_ADD", "register:40f0:8", ["const:4f09b4:8", "const:4:8"]]
+ 004f09b4 ["CALL", null, ["callee:00c59220:8"]]
- 004f09a4 bytes 7ba11d94
+ 004f09b4 bytes 1ba21d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f4a290ec5e9c2c57b76603fd911200a5"></a>

### [`004f0aa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f0/004f0aa4.md) → [`004f0ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f0/004f0ab4.md) _ZN5Botan11PK_Verifier15check_signatureEPKhm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a300.md) · 呼出先 16件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`004b3868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b3/004b3868.md) [`004f0ee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f0/004f0ee0.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00c5a590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a590.md) · 呼出先 16件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md) [`004f0ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f0/004f0ef0.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 93.72% / 新版 93.72%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `call_target` 4件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004f0bd8",
      "incomplete_value": true,
      "site": "004f0bd8",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004f0bc8",
      "incomplete_value": true,
      "site": "004f0bc8",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 9,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004f0c04",
      "incomplete_value": true,
      "site": "004f0c04",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004f0bf4",
      "incomplete_value": true,
      "site": "004f0bf4",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 11,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004f0c6c",
      "incomplete_value": true,
      "site": "004f0c6c",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004f0c5c",
      "incomplete_value": true,
      "site": "004f0c5c",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 14,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004f0bc8",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004f0bf4",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004f0c5c",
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
      "004f0bc8",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004f0bf4",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004f0c5c",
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

- 旧版 [`004f0bb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f0/004f0aa4.md#insn-004f0bb8) · [`004f0bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f0/004f0aa4.md#insn-004f0bc8) · [`004f0be4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f0/004f0aa4.md#insn-004f0be4)
- 新版 [`004f0bc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f0/004f0ab4.md#insn-004f0bc8) · [`004f0bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f0/004f0ab4.md#insn-004f0bd8) · [`004f0bf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f0/004f0ab4.md#insn-004f0bf4)

~~~diff
- 004f0bb8 ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:7d8:8"]]
- 004f0bb8 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004f0bc8 ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:a68:8"]]
+ 004f0bc8 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004f0bb8 bytes c9ee43f9
+ 004f0bc8 bytes c93645f9
- 004f0bc8 ["COPY", "register:0:8", ["register:4048:8"]]
- 004f0bc8 ["INT_ADD", "register:40f0:8", ["const:4f0bc8:8", "const:4:8"]]
- 004f0bc8 ["CALLIND", null, ["register:0:8"]]
+ 004f0bd8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004f0bd8 ["INT_ADD", "register:40f0:8", ["const:4f0bd8:8", "const:4:8"]]
+ 004f0bd8 ["CALLIND", null, ["register:0:8"]]
- 004f0bc8 bytes 20013fd6
+ 004f0bd8 bytes 20013fd6
- 004f0be4 ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:7d8:8"]]
- 004f0be4 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004f0bf4 ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:a68:8"]]
+ 004f0bf4 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004f0be4 bytes c9ee43f9
+ 004f0bf4 bytes c93645f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5102d30f33e092ae29ab68554436a195"></a>

### [`004f123c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f123c.md) → [`004f124c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f124c.md) _ZN5Botan4X5098load_keyERNS_10DataSourceE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5a770`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a770.md) · 呼出先 20件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`004a5adc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a5/004a5adc.md) [`004a72fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a7/004a72fc.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00540604`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/00540604.md)
- 新版 呼出元 1件 [`00c5aa00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aa00.md) · 呼出先 20件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004a5aec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a5/004a5aec.md) [`004a730c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a7/004a730c.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00540614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540614.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.55% / 新版 94.55%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `call_target` 4件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件, `call_target` 2件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004f1280",
      "incomplete_value": true,
      "site": "004f1280",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004f1270",
      "incomplete_value": true,
      "site": "004f1270",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004f1338",
      "incomplete_value": true,
      "site": "004f1338",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004f1328",
      "incomplete_value": true,
      "site": "004f1328",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "ordinal": 24,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004f1374",
      "incomplete_value": true,
      "site": "004f1374",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004f1364",
      "incomplete_value": true,
      "site": "004f1364",
      "value": [
        "LOAD",
        "8",
        [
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
      "004f1270",
      "READ",
      [
        "storage",
        "00c9bdd8",
        null,
        "pointer"
      ]
    ],
    [
      "004f1280",
      "DATA",
      [
        "storage",
        "00c67248",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "004f1328",
      "READ",
      [
        "storage",
        "00c9be80",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004f1270",
      "READ",
      [
        "storage",
        "00c9c068",
        null,
        "pointer"
      ]
    ],
    [
      "004f1280",
      "DATA",
      [
        "storage",
        "00c674d8",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "004f1328",
      "READ",
      [
        "storage",
        "00c9c110",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004f1260`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f123c.md#insn-004f1260) · [`004f1318`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f123c.md#insn-004f1318) · [`004f1338`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f123c.md#insn-004f1338)
- 新版 [`004f1270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f124c.md#insn-004f1270) · [`004f1328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f124c.md#insn-004f1328) · [`004f1348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f124c.md#insn-004f1348)

~~~diff
- 004f1260 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:dd8:8"]]
- 004f1260 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004f1270 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:68:8"]]
+ 004f1270 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004f1260 bytes 08ed46f9
+ 004f1270 bytes 083540f9
- 004f1318 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e80:8"]]
- 004f1318 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004f1328 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:110:8"]]
+ 004f1328 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004f1318 bytes 084147f9
+ 004f1328 bytes 088940f9
- 004f1338 ["INT_ADD", "register:40f0:8", ["const:4f1338:8", "const:4:8"]]
- 004f1338 ["CALL", null, ["callee:00540614:8"]]
+ 004f1348 ["INT_ADD", "register:40f0:8", ["const:4f1348:8", "const:4:8"]]
+ 004f1348 ["CALL", null, ["callee:00540614:8"]]
- 004f1338 bytes b33c0194
+ 004f1348 bytes b33c0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-82d5e6acd9dd9e22e4065d4b12ee2e09"></a>

### [`004f1934`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f1934.md) → [`004f1944`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1944.md) _ZN5Botan4X5098load_keyERKNSt6__ndk16vectorIhNS1_9allocatorIhEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a790`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a790.md) · 呼出先 5件 [`00537064`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00537/00537064.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59700.md) [`00c5a770`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a770.md) [`0112b058`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0112b/0112b058.md)
- 新版 呼出元 1件 [`00c5aa20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aa20.md) · 呼出先 5件 [`00537074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00537/00537074.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`00c5aa00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aa00.md) [`0112b058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b058.md)

変更の種類 call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.56% / 新版 95.56%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004f1974",
      "incomplete_value": true,
      "site": "004f1974",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004f1964",
      "incomplete_value": true,
      "site": "004f1964",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "kind": "call_target",
    "new": {
      "definition_site": "004f19c0",
      "incomplete_value": true,
      "site": "004f19c0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004f19b0",
      "incomplete_value": true,
      "site": "004f19b0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "004f1960",
      "READ",
      [
        "storage",
        "00c9be80",
        null,
        "pointer"
      ]
    ],
    [
      "004f1974",
      "DATA",
      [
        "storage",
        "00c68428",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004f19b0",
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
      "004f1960",
      "READ",
      [
        "storage",
        "00c9c110",
        null,
        "pointer"
      ]
    ],
    [
      "004f1974",
      "DATA",
      [
        "storage",
        "00c686b8",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004f19b0",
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

- 旧版 [`004f19a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f1934.md#insn-004f19a0) · [`004f19b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f1934.md#insn-004f19b0) · [`004f194c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f1934.md#insn-004f194c)
- 新版 [`004f19b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1944.md#insn-004f19b0) · [`004f19c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1944.md#insn-004f19c0) · [`004f195c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1944.md#insn-004f195c)

~~~diff
- 004f19a0 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:7d8:8"]]
- 004f19a0 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004f19b0 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:a68:8"]]
+ 004f19b0 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004f19a0 bytes 29ed43f9
+ 004f19b0 bytes 293545f9
- 004f19b0 ["COPY", "register:0:8", ["register:4048:8"]]
- 004f19b0 ["INT_ADD", "register:40f0:8", ["const:4f19b0:8", "const:4:8"]]
- 004f19b0 ["CALLIND", null, ["register:0:8"]]
+ 004f19c0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004f19c0 ["INT_ADD", "register:40f0:8", ["const:4f19c0:8", "const:4:8"]]
+ 004f19c0 ["CALLIND", null, ["register:0:8"]]
- 004f19b0 bytes 20013fd6
+ 004f19c0 bytes 20013fd6
- 004f194c ["COPY", "register:4040:8", ["const:c9b000:8"]]
+ 004f195c ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 004f194c bytes 483d00d0
+ 004f195c bytes 483d00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-82de6c4295f8af173b90d6349aa6fbb4"></a>

### [`004f1a10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f1a10.md) → [`004f1a20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1a20.md) _ZN5Botan4X5098copy_keyERKNS_10Public_KeyE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 7件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59700.md) [`00c5a560`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a560.md) [`00c5a760`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a760.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`00c5a7f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a7f0.md) [`00c5a9f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a9f0.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 95.35% / 新版 95.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004f1a94",
      "incomplete_value": true,
      "site": "004f1a94",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004f1a84",
      "incomplete_value": true,
      "site": "004f1a84",
      "value": [
        "LOAD",
        "8",
        [
          [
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004f1a84",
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
      "004f1a84",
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

- 旧版 [`004f1a74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f1a10.md#insn-004f1a74) · [`004f1a84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f1a10.md#insn-004f1a84) · [`004f1a34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f1a10.md#insn-004f1a34)
- 新版 [`004f1a84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1a20.md#insn-004f1a84) · [`004f1a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1a20.md#insn-004f1a94) · [`004f1a44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1a20.md#insn-004f1a44)

~~~diff
- 004f1a74 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:7d8:8"]]
- 004f1a74 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004f1a84 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:a68:8"]]
+ 004f1a84 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004f1a74 bytes 29ed43f9
+ 004f1a84 bytes 293545f9
- 004f1a84 ["COPY", "register:0:8", ["register:4048:8"]]
- 004f1a84 ["INT_ADD", "register:40f0:8", ["const:4f1a84:8", "const:4:8"]]
- 004f1a84 ["CALLIND", null, ["register:0:8"]]
+ 004f1a94 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004f1a94 ["INT_ADD", "register:40f0:8", ["const:4f1a94:8", "const:4:8"]]
+ 004f1a94 ["CALLIND", null, ["register:0:8"]]
- 004f1a84 bytes 20013fd6
+ 004f1a94 bytes 20013fd6
- 004f1a34 ["INT_ADD", "register:40f0:8", ["const:4f1a34:8", "const:4:8"]]
- 004f1a34 ["CALL", null, ["callee:00c5a9f0:8"]]
+ 004f1a44 ["INT_ADD", "register:40f0:8", ["const:4f1a44:8", "const:4:8"]]
+ 004f1a44 ["CALL", null, ["callee:00c5a9f0:8"]]
- 004f1a34 bytes 4ba31d94
+ 004f1a44 bytes eba31d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e45f2ae8adba6b1bddce757fb5e3ce12"></a>

### [`004f1e98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f1e98.md) → [`004f1ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1ea8.md) _ZN5Botan21RandomNumberGenerator8make_rngEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 6件 [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.50% / 新版 97.50%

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
      "definition_site": "004f1f34",
      "incomplete_value": true,
      "site": "004f1f40",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004f1f24",
      "incomplete_value": true,
      "site": "004f1f30",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 3,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004f1f30",
      "incomplete_value": false,
      "site": "004f1f40",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004f1f20",
      "incomplete_value": false,
      "site": "004f1f30",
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
      "004f1f30",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004f1f34",
      "READ",
      [
        "storage",
        "00c9be28",
        null,
        "pointer"
      ]
    ],
    [
      "004f1f34",
      "PARAM",
      [
        "storage",
        "00c672e8",
        "_ZTIN5Botan9ExceptionE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "004f1f30",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004f1f34",
      "READ",
      [
        "storage",
        "00c9c0b8",
        null,
        "pointer"
      ]
    ],
    [
      "004f1f34",
      "PARAM",
      [
        "storage",
        "00c67578",
        "_ZTIN5Botan9ExceptionE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004f1f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f1e98.md#insn-004f1f20) · [`004f1f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f1e98.md#insn-004f1f30) · [`004f1ebc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f1e98.md#insn-004f1ebc)
- 新版 [`004f1f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1ea8.md#insn-004f1f30) · [`004f1f40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1ea8.md#insn-004f1f40) · [`004f1ecc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1ea8.md#insn-004f1ecc)

~~~diff
- 004f1f20 ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004f1f30 ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004f1f20 bytes 42e52110
+ 004f1f30 bytes 42e52110
- 004f1f30 ["INT_ADD", "register:40f0:8", ["const:4f1f30:8", "const:4:8"]]
- 004f1f30 ["CALL", null, ["callee:00c59240:8"]]
+ 004f1f40 ["INT_ADD", "register:40f0:8", ["const:4f1f40:8", "const:4:8"]]
+ 004f1f40 ["CALL", null, ["callee:00c59240:8"]]
- 004f1f30 bytes 209c1d94
+ 004f1f40 bytes c09c1d94
- 004f1ebc ["INT_ADD", "register:40f0:8", ["const:4f1ebc:8", "const:4:8"]]
- 004f1ebc ["CALL", null, ["callee:00c59220:8"]]
+ 004f1ecc ["INT_ADD", "register:40f0:8", ["const:4f1ecc:8", "const:4:8"]]
+ 004f1ecc ["CALL", null, ["callee:00c59220:8"]]
- 004f1ebc bytes 359c1d94
+ 004f1ecc bytes d59c1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-89dc9dd6b340663a19318863a33c490d"></a>

### [`004f1f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f1f80.md) → [`004f1f90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1f90.md) _ZN5Botan14Serialized_RNGC1Ev

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 6件 [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 77.36% / 新版 77.36%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 6件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004f1fc4",
      "incomplete_value": true,
      "site": "004f1fcc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004f1fb4",
      "incomplete_value": true,
      "site": "004f1fbc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004f1ffc",
      "incomplete_value": true,
      "site": "004f2010",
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
      "definition_site": "004f1fec",
      "incomplete_value": true,
      "site": "004f2000",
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
    "ordinal": 15,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004f1ffc",
      "incomplete_value": true,
      "site": "004f2010",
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
      "definition_site": "004f1fec",
      "incomplete_value": true,
      "site": "004f2000",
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
    "ordinal": 16,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004f1fb4",
      "READ",
      [
        "storage",
        "00c9c0b8",
        null,
        "pointer"
      ]
    ],
    [
      "004f1fcc",
      "DATA",
      [
        "storage",
        "00c68070",
        null,
        "undefined1[104]"
      ]
    ],
    [
      "004f1ffc",
      "READ",
      [
        "storage",
        "002bb465",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004f1fb4",
      "READ",
      [
        "storage",
        "00c9c348",
        null,
        "pointer"
      ]
    ],
    [
      "004f1fcc",
      "DATA",
      [
        "storage",
        "00c68300",
        null,
        "undefined1[104]"
      ]
    ],
    [
      "004f1ffc",
      "READ",
      [
        "storage",
        "002bb3c2",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004f203c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f1f80.md#insn-004f203c) · [`004f204c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f1f80.md#insn-004f204c) · [`004f1fa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f1f80.md#insn-004f1fa4)
- 新版 [`004f204c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1f90.md#insn-004f204c) · [`004f205c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1f90.md#insn-004f205c) · [`004f1fb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1f90.md#insn-004f1fb4)

~~~diff
- 004f203c ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004f204c ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004f203c bytes 62dc2110
+ 004f204c bytes 62dc2110
- 004f204c ["INT_ADD", "register:40f0:8", ["const:4f204c:8", "const:4:8"]]
- 004f204c ["CALL", null, ["callee:00c59240:8"]]
+ 004f205c ["INT_ADD", "register:40f0:8", ["const:4f205c:8", "const:4:8"]]
+ 004f205c ["CALL", null, ["callee:00c59240:8"]]
- 004f204c bytes d99b1d94
+ 004f205c bytes 799c1d94
- 004f1fa4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:b8:8"]]
- 004f1fa4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004f1fb4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:348:8"]]
+ 004f1fb4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004f1fa4 bytes 085d40f9
+ 004f1fb4 bytes 08a541f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-31de3859edf2a367ffedb16245a8fb39"></a>

### [`004f2560`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f2/004f2560.md) → [`004f2570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f2570.md) _ZN5Botan13RSA_PublicKeyC2ERKNS_19AlgorithmIdentifierERKNSt6__ndk16vectorIhNS4_9allocatorIhEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 7件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59700.md) [`00c597a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c597a0.md) [`00c597b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c597b0.md) [`00c59920`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59920.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`00c59a30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59a30.md) [`00c59a40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59a40.md) [`00c59bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59bb0.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 95.40% / 新版 95.40%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004f2654",
      "incomplete_value": true,
      "site": "004f2654",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004f2644",
      "incomplete_value": true,
      "site": "004f2644",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004f2698",
      "incomplete_value": true,
      "site": "004f2698",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004f2688",
      "incomplete_value": true,
      "site": "004f2688",
      "value": [
        "LOAD",
        "8",
        [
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
      "004f2644",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004f2688",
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
      "004f2644",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004f2688",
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

- 旧版 [`004f2634`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f2/004f2560.md#insn-004f2634) · [`004f2644`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f2/004f2560.md#insn-004f2644) · [`004f2678`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f2/004f2560.md#insn-004f2678)
- 新版 [`004f2644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f2570.md#insn-004f2644) · [`004f2654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f2570.md#insn-004f2654) · [`004f2688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f2570.md#insn-004f2688)

~~~diff
- 004f2634 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:7d8:8"]]
- 004f2634 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004f2644 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a68:8"]]
+ 004f2644 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004f2634 bytes 89ee43f9
+ 004f2644 bytes 893645f9
- 004f2644 ["COPY", "register:0:8", ["register:4048:8"]]
- 004f2644 ["INT_ADD", "register:40f0:8", ["const:4f2644:8", "const:4:8"]]
- 004f2644 ["CALLIND", null, ["register:0:8"]]
+ 004f2654 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004f2654 ["INT_ADD", "register:40f0:8", ["const:4f2654:8", "const:4:8"]]
+ 004f2654 ["CALLIND", null, ["register:0:8"]]
- 004f2644 bytes 20013fd6
+ 004f2654 bytes 20013fd6
- 004f2678 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:7d8:8"]]
- 004f2678 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004f2688 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a68:8"]]
+ 004f2688 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004f2678 bytes 89ee43f9
+ 004f2688 bytes 893645f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-22ae9f962dadf5965a4ae421679aa396"></a>

### [`004f286c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f2/004f286c.md) → [`004f287c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f287c.md) _ZNK5Botan14RSA_PrivateKey16private_key_bitsEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 10件 [`00535ee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535ee0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59700.md) [`00c59750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59750.md)
- 新版 呼出元 0件  · 呼出先 10件 [`00535ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535ef0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`00c599e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599e0.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 96.69% / 新版 96.69%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004f2908",
      "incomplete_value": true,
      "site": "004f2908",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004f28f8",
      "incomplete_value": true,
      "site": "004f28f8",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004f2a28",
      "incomplete_value": true,
      "site": "004f2a28",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004f2a18",
      "incomplete_value": true,
      "site": "004f2a18",
      "value": [
        "LOAD",
        "8",
        [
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
      "004f28f8",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004f2a18",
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
      "004f28f8",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004f2a18",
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

- 旧版 [`004f28e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f2/004f286c.md#insn-004f28e8) · [`004f28f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f2/004f286c.md#insn-004f28f8) · [`004f2a08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f2/004f286c.md#insn-004f2a08)
- 新版 [`004f28f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f287c.md#insn-004f28f8) · [`004f2908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f287c.md#insn-004f2908) · [`004f2a18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f287c.md#insn-004f2a18)

~~~diff
- 004f28e8 ["INT_ADD", "tmp:0:8", ["register:40b8:8", "const:7d8:8"]]
- 004f28e8 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004f28f8 ["INT_ADD", "tmp:0:8", ["register:40b8:8", "const:a68:8"]]
+ 004f28f8 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004f28e8 bytes e9ee43f9
+ 004f28f8 bytes e93645f9
- 004f28f8 ["COPY", "register:0:8", ["register:4048:8"]]
- 004f28f8 ["INT_ADD", "register:40f0:8", ["const:4f28f8:8", "const:4:8"]]
- 004f28f8 ["CALLIND", null, ["register:0:8"]]
+ 004f2908 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004f2908 ["INT_ADD", "register:40f0:8", ["const:4f2908:8", "const:4:8"]]
+ 004f2908 ["CALLIND", null, ["register:0:8"]]
- 004f28f8 bytes 20013fd6
+ 004f2908 bytes 20013fd6
- 004f2a08 ["INT_ADD", "tmp:0:8", ["register:40b8:8", "const:7d8:8"]]
- 004f2a08 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004f2a18 ["INT_ADD", "tmp:0:8", ["register:40b8:8", "const:a68:8"]]
+ 004f2a18 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004f2a08 bytes e9ee43f9
+ 004f2a18 bytes e93645f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3e763f86c66f9cbac90d6a751f256218"></a>

### [`004f2a8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f2/004f2a8c.md) → [`004f2a9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f2a9c.md) _ZN5Botan14RSA_PrivateKeyC2ERKNS_19AlgorithmIdentifierERKNSt6__ndk16vectorIhNS_16secure_allocatorIhEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 14件 [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md)
- 新版 呼出元 0件  · 呼出先 14件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 95.36% / 新版 95.36%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `call_target` 2件, `store_value` 2件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004f2bd4",
      "incomplete_value": true,
      "site": "004f2bf0",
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
      "definition_site": "004f2bc4",
      "incomplete_value": true,
      "site": "004f2be0",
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
    "ordinal": 57,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004f2bd4",
      "incomplete_value": true,
      "site": "004f2bf0",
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
      "definition_site": "004f2bc4",
      "incomplete_value": true,
      "site": "004f2be0",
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
    "ordinal": 58,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004f2cdc",
      "incomplete_value": true,
      "site": "004f2cdc",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004f2ccc",
      "incomplete_value": true,
      "site": "004f2ccc",
      "value": [
        "LOAD",
        "8",
        [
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
      "004f2bd4",
      "READ",
      [
        "storage",
        "002b4ee5",
        null,
        "string"
      ]
    ],
    [
      "004f2bd4",
      "READ",
      [
        "storage",
        "002b4ef5",
        null,
        "string"
      ]
    ],
    [
      "004f2ccc",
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
      "004f2bd4",
      "READ",
      [
        "storage",
        "002b4dc6",
        null,
        "string"
      ]
    ],
    [
      "004f2bd4",
      "READ",
      [
        "storage",
        "002b4dd6",
        null,
        "string"
      ]
    ],
    [
      "004f2ccc",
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

- 旧版 [`004f2cbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f2/004f2a8c.md#insn-004f2cbc) · [`004f2ccc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f2/004f2a8c.md#insn-004f2ccc) · [`004f2d00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f2/004f2a8c.md#insn-004f2d00)
- 新版 [`004f2ccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f2a9c.md#insn-004f2ccc) · [`004f2cdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f2a9c.md#insn-004f2cdc) · [`004f2d10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f2a9c.md#insn-004f2d10)

~~~diff
- 004f2cbc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:7d8:8"]]
- 004f2cbc ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004f2ccc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a68:8"]]
+ 004f2ccc ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004f2cbc bytes 89ee43f9
+ 004f2ccc bytes 893645f9
- 004f2ccc ["COPY", "register:0:8", ["register:4048:8"]]
- 004f2ccc ["INT_ADD", "register:40f0:8", ["const:4f2ccc:8", "const:4:8"]]
- 004f2ccc ["CALLIND", null, ["register:0:8"]]
+ 004f2cdc ["COPY", "register:0:8", ["register:4048:8"]]
+ 004f2cdc ["INT_ADD", "register:40f0:8", ["const:4f2cdc:8", "const:4:8"]]
+ 004f2cdc ["CALLIND", null, ["register:0:8"]]
- 004f2ccc bytes 20013fd6
+ 004f2cdc bytes 20013fd6
- 004f2d00 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:7d8:8"]]
- 004f2d00 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004f2d10 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a68:8"]]
+ 004f2d10 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004f2d00 bytes 89ee43f9
+ 004f2d10 bytes 893645f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dc45d0db3fdcabd5dc8c764ef1f92642"></a>

### [`004f2e40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f2/004f2e40.md) → [`004f2e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f2e50.md) FUN_004f2e50

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59700.md) [`0112b058`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0112b/0112b058.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`0112b058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b058.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 90.00% / 新版 90.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004f2e9c",
      "incomplete_value": true,
      "site": "004f2e9c",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004f2e8c",
      "incomplete_value": true,
      "site": "004f2e8c",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004f2ec8",
      "incomplete_value": true,
      "site": "004f2ec8",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004f2eb8",
      "incomplete_value": true,
      "site": "004f2eb8",
      "value": [
        "LOAD",
        "8",
        [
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004f2e8c",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004f2eb8",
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
      "004f2e8c",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004f2eb8",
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

- 旧版 [`004f2e7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f2/004f2e40.md#insn-004f2e7c) · [`004f2e8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f2/004f2e40.md#insn-004f2e8c) · [`004f2ea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f2/004f2e40.md#insn-004f2ea8)
- 新版 [`004f2e8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f2e50.md#insn-004f2e8c) · [`004f2e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f2e50.md#insn-004f2e9c) · [`004f2eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f2e50.md#insn-004f2eb8)

~~~diff
- 004f2e7c ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:7d8:8"]]
- 004f2e7c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004f2e8c ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:a68:8"]]
+ 004f2e8c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004f2e7c bytes a9ee43f9
+ 004f2e8c bytes a93645f9
- 004f2e8c ["COPY", "register:0:8", ["register:4048:8"]]
- 004f2e8c ["INT_ADD", "register:40f0:8", ["const:4f2e8c:8", "const:4:8"]]
- 004f2e8c ["CALLIND", null, ["register:0:8"]]
+ 004f2e9c ["COPY", "register:0:8", ["register:4048:8"]]
+ 004f2e9c ["INT_ADD", "register:40f0:8", ["const:4f2e9c:8", "const:4:8"]]
+ 004f2e9c ["CALLIND", null, ["register:0:8"]]
- 004f2e8c bytes 20013fd6
+ 004f2e9c bytes 20013fd6
- 004f2ea8 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:7d8:8"]]
- 004f2ea8 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004f2eb8 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:a68:8"]]
+ 004f2eb8 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004f2ea8 bytes a9ee43f9
+ 004f2eb8 bytes a93645f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9b81ef0ada369f6124a595788809e185"></a>

### [`004f2ee8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f2/004f2ee8.md) → [`004f2ef8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f2ef8.md) _ZN5Botan14RSA_PrivateKeyC2ERKNS_6BigIntES3_S3_S3_S3_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 12件 [`00543a3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00543/00543a3c.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59700.md) [`00c599c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c599c0.md) [`00c59bc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59bc0.md)
- 新版 呼出元 0件  · 呼出先 12件 [`00543a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543a4c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`00c59c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59c50.md) [`00c59e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59e50.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 93.14% / 新版 93.14%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 14件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004f30b0",
      "incomplete_value": true,
      "site": "004f30b0",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004f30a0",
      "incomplete_value": true,
      "site": "004f30a0",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 7,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004f3120",
      "incomplete_value": true,
      "site": "004f3120",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004f3110",
      "incomplete_value": true,
      "site": "004f3110",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 12,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004f3198",
      "incomplete_value": true,
      "site": "004f3198",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004f3188",
      "incomplete_value": true,
      "site": "004f3188",
      "value": [
        "LOAD",
        "8",
        [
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
      "004f30a0",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004f3110",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004f3188",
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
      "004f30a0",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004f3110",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004f3188",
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

- 旧版 [`004f3090`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f2/004f2ee8.md#insn-004f3090) · [`004f30a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f2/004f2ee8.md#insn-004f30a0) · [`004f3100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f2/004f2ee8.md#insn-004f3100)
- 新版 [`004f30a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f2ef8.md#insn-004f30a0) · [`004f30b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f2ef8.md#insn-004f30b0) · [`004f3110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f2ef8.md#insn-004f3110)

~~~diff
- 004f3090 ["INT_ADD", "tmp:0:8", ["register:40e0:8", "const:7d8:8"]]
- 004f3090 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004f30a0 ["INT_ADD", "tmp:0:8", ["register:40e0:8", "const:a68:8"]]
+ 004f30a0 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004f3090 bytes 89ef43f9
+ 004f30a0 bytes 893745f9
- 004f30a0 ["COPY", "register:0:8", ["register:4048:8"]]
- 004f30a0 ["INT_ADD", "register:40f0:8", ["const:4f30a0:8", "const:4:8"]]
- 004f30a0 ["CALLIND", null, ["register:0:8"]]
+ 004f30b0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004f30b0 ["INT_ADD", "register:40f0:8", ["const:4f30b0:8", "const:4:8"]]
+ 004f30b0 ["CALLIND", null, ["register:0:8"]]
- 004f30a0 bytes 20013fd6
+ 004f30b0 bytes 20013fd6
- 004f3100 ["INT_ADD", "tmp:0:8", ["register:40e0:8", "const:7d8:8"]]
- 004f3100 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004f3110 ["INT_ADD", "tmp:0:8", ["register:40e0:8", "const:a68:8"]]
+ 004f3110 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004f3100 bytes 89ef43f9
+ 004f3110 bytes 893745f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2f6d5b299a968575fe678ea809579ebf"></a>

### [`004f36f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f3/004f36f8.md) → [`004f3708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f3/004f3708.md) _ZN5Botan14RSA_PrivateKeyC1ERKNS_6BigIntES3_S3_S3_S3_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 12件 [`00543a3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00543/00543a3c.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59700.md) [`00c599c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c599c0.md) [`00c59bc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59bc0.md)
- 新版 呼出元 0件  · 呼出先 12件 [`00543a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543a4c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`00c59c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59c50.md) [`00c59e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59e50.md)

変更の種類 call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.73% / 新版 91.73%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 14件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004f3774",
      "incomplete_value": true,
      "site": "004f3774",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004f3764",
      "incomplete_value": true,
      "site": "004f3764",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004f376c",
      "incomplete_value": true,
      "site": "004f3788",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004f375c",
      "incomplete_value": true,
      "site": "004f3778",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "ordinal": 22,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004f388c",
      "incomplete_value": true,
      "site": "004f388c",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004f387c",
      "incomplete_value": true,
      "site": "004f387c",
      "value": [
        "LOAD",
        "8",
        [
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004f3738",
      "READ",
      [
        "storage",
        "00c9c080",
        null,
        "pointer"
      ]
    ],
    [
      "004f3774",
      "DATA",
      [
        "storage",
        "00c68358",
        null,
        "undefined1[528]"
      ]
    ],
    [
      "004f3788",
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
      "004f3738",
      "READ",
      [
        "storage",
        "00c9c310",
        null,
        "pointer"
      ]
    ],
    [
      "004f3774",
      "DATA",
      [
        "storage",
        "00c685e8",
        null,
        "undefined1[528]"
      ]
    ],
    [
      "004f3788",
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

- 旧版 [`004f386c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f3/004f36f8.md#insn-004f386c) · [`004f387c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f3/004f36f8.md#insn-004f387c) · [`004f38dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f3/004f36f8.md#insn-004f38dc)
- 新版 [`004f387c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f3/004f3708.md#insn-004f387c) · [`004f388c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f3/004f3708.md#insn-004f388c) · [`004f38ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f3/004f3708.md#insn-004f38ec)

~~~diff
- 004f386c ["INT_ADD", "tmp:0:8", ["register:40d8:8", "const:7d8:8"]]
- 004f386c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004f387c ["INT_ADD", "tmp:0:8", ["register:40d8:8", "const:a68:8"]]
+ 004f387c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004f386c bytes 69ef43f9
+ 004f387c bytes 693745f9
- 004f387c ["COPY", "register:0:8", ["register:4048:8"]]
- 004f387c ["INT_ADD", "register:40f0:8", ["const:4f387c:8", "const:4:8"]]
- 004f387c ["CALLIND", null, ["register:0:8"]]
+ 004f388c ["COPY", "register:0:8", ["register:4048:8"]]
+ 004f388c ["INT_ADD", "register:40f0:8", ["const:4f388c:8", "const:4:8"]]
+ 004f388c ["CALLIND", null, ["register:0:8"]]
- 004f387c bytes 20013fd6
+ 004f388c bytes 20013fd6
- 004f38dc ["INT_ADD", "tmp:0:8", ["register:40d8:8", "const:7d8:8"]]
- 004f38dc ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004f38ec ["INT_ADD", "tmp:0:8", ["register:40d8:8", "const:a68:8"]]
+ 004f38ec ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004f38dc bytes 69ef43f9
+ 004f38ec bytes 693745f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f2783f2fdbfe6c364c13492b4d60daec"></a>

### [`004f3ed4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f3/004f3ed4.md) → [`004f3ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f3/004f3ee4.md) _ZN5Botan14RSA_PrivateKeyC2ERNS_21RandomNumberGeneratorEmm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 17件 [`004a6bac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a6/004a6bac.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 0件  · 呼出先 17件 [`004a6bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a6/004a6bbc.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 99.22% / 新版 99.22%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件

アドレスに依存する影響 `call_argument_candidate` 2件, `call_target` 17件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004f4084",
      "incomplete_value": true,
      "site": "004f4084",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004f4074",
      "incomplete_value": true,
      "site": "004f4074",
      "value": [
        "LOAD",
        "8",
        [
          [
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
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004f4128",
      "incomplete_value": true,
      "site": "004f4128",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004f4118",
      "incomplete_value": true,
      "site": "004f4118",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004f4224",
      "incomplete_value": true,
      "site": "004f4224",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004f4214",
      "incomplete_value": true,
      "site": "004f4214",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "004f4074",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004f4118",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004f4214",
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
      "004f4074",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004f4118",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004f4214",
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

- 旧版 [`004f4064`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f3/004f3ed4.md#insn-004f4064) · [`004f4074`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f3/004f3ed4.md#insn-004f4074) · [`004f4108`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f3/004f3ed4.md#insn-004f4108)
- 新版 [`004f4074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f3/004f3ee4.md#insn-004f4074) · [`004f4084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f3/004f3ee4.md#insn-004f4084) · [`004f4118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f3/004f3ee4.md#insn-004f4118)

~~~diff
- 004f4064 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:7d8:8"]]
- 004f4064 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004f4074 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:a68:8"]]
+ 004f4074 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004f4064 bytes 29ed43f9
+ 004f4074 bytes 293545f9
- 004f4074 ["COPY", "register:0:8", ["register:4048:8"]]
- 004f4074 ["INT_ADD", "register:40f0:8", ["const:4f4074:8", "const:4:8"]]
- 004f4074 ["CALLIND", null, ["register:0:8"]]
+ 004f4084 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004f4084 ["INT_ADD", "register:40f0:8", ["const:4f4084:8", "const:4:8"]]
+ 004f4084 ["CALLIND", null, ["register:0:8"]]
- 004f4074 bytes 20013fd6
+ 004f4084 bytes 20013fd6
- 004f4108 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:7d8:8"]]
- 004f4108 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004f4118 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:a68:8"]]
+ 004f4118 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004f4108 bytes 29ed43f9
+ 004f4118 bytes 293545f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-61eb22882dfef9e04e09dd02b1039bf6"></a>

### [`004f4b3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f4/004f4b3c.md) → [`004f4b4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f4/004f4b4c.md) _ZNK5Botan14RSA_PrivateKey9check_keyERNS_21RandomNumberGeneratorEb

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5a7f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a7f0.md) · 呼出先 13件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59700.md) [`00c599c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c599c0.md) [`00c59bc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59bc0.md)
- 新版 呼出元 1件 [`00c5aa80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aa80.md) · 呼出先 13件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`00c59c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59c50.md) [`00c59e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59e50.md)

変更の種類 call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.60% / 新版 95.60%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 5件, `store_value` 2件

アドレスに依存する影響 `call_target` 16件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004f5220",
      "incomplete_value": true,
      "site": "004f5220",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:bcd:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f5210",
      "incomplete_value": true,
      "site": "004f5210",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:c58:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 34,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004f5224",
      "incomplete_value": true,
      "site": "004f5224",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "004f5214",
      "incomplete_value": true,
      "site": "004f5214",
      "value": [
        "LOAD",
        "8",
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
    "ordinal": 35,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004f4c84",
      "incomplete_value": true,
      "site": "004f4c84",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004f4c74",
      "incomplete_value": true,
      "site": "004f4c74",
      "value": [
        "LOAD",
        "8",
        [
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
      "004f4c74",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004f4ca0",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004f4ccc",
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
      "004f4c74",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004f4ca0",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004f4ccc",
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

- 旧版 [`004f4c64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f4/004f4b3c.md#insn-004f4c64) · [`004f4c74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f4/004f4b3c.md#insn-004f4c74) · [`004f4c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f4/004f4b3c.md#insn-004f4c90)
- 新版 [`004f4c74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f4/004f4b4c.md#insn-004f4c74) · [`004f4c84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f4/004f4b4c.md#insn-004f4c84) · [`004f4ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f4/004f4b4c.md#insn-004f4ca0)

~~~diff
- 004f4c64 ["INT_ADD", "tmp:0:8", ["register:40c0:8", "const:7d8:8"]]
- 004f4c64 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004f4c74 ["INT_ADD", "tmp:0:8", ["register:40c0:8", "const:a68:8"]]
+ 004f4c74 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004f4c64 bytes 09ef43f9
+ 004f4c74 bytes 093745f9
- 004f4c74 ["COPY", "register:0:8", ["register:4048:8"]]
- 004f4c74 ["INT_ADD", "register:40f0:8", ["const:4f4c74:8", "const:4:8"]]
- 004f4c74 ["CALLIND", null, ["register:0:8"]]
+ 004f4c84 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004f4c84 ["INT_ADD", "register:40f0:8", ["const:4f4c84:8", "const:4:8"]]
+ 004f4c84 ["CALLIND", null, ["register:0:8"]]
- 004f4c74 bytes 20013fd6
+ 004f4c84 bytes 20013fd6
- 004f4c90 ["INT_ADD", "tmp:0:8", ["register:40c0:8", "const:7d8:8"]]
- 004f4c90 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004f4ca0 ["INT_ADD", "tmp:0:8", ["register:40c0:8", "const:a68:8"]]
+ 004f4ca0 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004f4c90 bytes 09ef43f9
+ 004f4ca0 bytes 093745f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e14b32f3e6526c334885e28721c94b68"></a>

### [`004f5408`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f5/004f5408.md) → [`004f5418`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5418.md) _ZNK5Botan13RSA_PublicKey20create_encryption_opERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorI

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a800`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a800.md) · 呼出先 6件 [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md) [`00c5a040`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a040.md)
- 新版 呼出元 1件 [`00c5aa90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aa90.md) · 呼出先 6件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c5a2d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a2d0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.01% / 新版 97.01%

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
      "definition_site": "004f54ac",
      "incomplete_value": true,
      "site": "004f54b4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004f549c",
      "incomplete_value": true,
      "site": "004f54a4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004f54a8",
      "incomplete_value": false,
      "site": "004f54b4",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004f5498",
      "incomplete_value": false,
      "site": "004f54a4",
      "value": [
        "leaf",
        "const:535bc8:8"
      ]
    },
    "ordinal": 2,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004f5510",
      "incomplete_value": true,
      "site": "004f551c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:350:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f5500",
      "incomplete_value": true,
      "site": "004f550c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:c0:8"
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
      "004f54a8",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004f54ac",
      "READ",
      [
        "storage",
        "00c9bf70",
        null,
        "pointer"
      ]
    ],
    [
      "004f54ac",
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
      "004f54a8",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004f54ac",
      "READ",
      [
        "storage",
        "00c9c200",
        null,
        "pointer"
      ]
    ],
    [
      "004f54ac",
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

- 旧版 [`004f54a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f5/004f5408.md#insn-004f54a4) · [`004f54b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f5/004f5408.md#insn-004f54b4) · [`004f54fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f5/004f5408.md#insn-004f54fc)
- 新版 [`004f54b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5418.md#insn-004f54b4) · [`004f54c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5418.md#insn-004f54c4) · [`004f550c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5418.md#insn-004f550c)

~~~diff
- 004f54a4 ["INT_ADD", "register:40f0:8", ["const:4f54a4:8", "const:4:8"]]
- 004f54a4 ["CALL", null, ["callee:00c59240:8"]]
+ 004f54b4 ["INT_ADD", "register:40f0:8", ["const:4f54b4:8", "const:4:8"]]
+ 004f54b4 ["CALL", null, ["callee:00c59240:8"]]
- 004f54a4 bytes c38e1d94
+ 004f54b4 bytes 638f1d94
- 004f54b4 ["INT_ADD", "register:40f0:8", ["const:4f54b4:8", "const:4:8"]]
- 004f54b4 ["CALL", null, ["callee:00c59220:8"]]
+ 004f54c4 ["INT_ADD", "register:40f0:8", ["const:4f54c4:8", "const:4:8"]]
+ 004f54c4 ["CALL", null, ["callee:00c59220:8"]]
- 004f54b4 bytes b78e1d94
+ 004f54c4 bytes 578f1d94
- 004f54fc ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004f550c ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004f54fc bytes 62362010
+ 004f550c bytes 62362010
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0ee11e1a23aff2ae9c42fe6f1dd292aa"></a>

### [`004f5580`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f5/004f5580.md) → [`004f5590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5590.md) _ZNK5Botan13RSA_PublicKey24create_kem_encryption_opERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9alloca

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a820`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a820.md) · 呼出先 8件 [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 1件 [`00c5aab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aab0.md) · 呼出先 8件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.98% / 新版 93.98%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 2件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004f5614",
      "incomplete_value": false,
      "site": "004f5614",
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
            "const:248:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f5604",
      "incomplete_value": false,
      "site": "004f5604",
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
            "const:fb8:8"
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
      "definition_site": "004f563c",
      "incomplete_value": false,
      "site": "004f5644",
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
            "const:218:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f562c",
      "incomplete_value": false,
      "site": "004f5634",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6a000:8"
          ],
          [
            "leaf",
            "const:f88:8"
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
      "definition_site": "004f56c8",
      "incomplete_value": true,
      "site": "004f56d4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:350:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f56b8",
      "incomplete_value": true,
      "site": "004f56c4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:c0:8"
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
      "004f5614",
      "DATA",
      [
        "storage",
        "00c67fb8",
        null,
        "undefined *"
      ]
    ],
    [
      "004f5644",
      "DATA",
      [
        "storage",
        "00c6af88",
        null,
        "undefined *"
      ]
    ],
    [
      "004f56c4",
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
      "004f5614",
      "DATA",
      [
        "storage",
        "00c68248",
        null,
        "undefined *"
      ]
    ],
    [
      "004f5644",
      "DATA",
      [
        "storage",
        "00c6b218",
        null,
        "undefined *"
      ]
    ],
    [
      "004f56c4",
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

- 旧版 [`004f55f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f5/004f5580.md#insn-004f55f4) · [`004f5624`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f5/004f5580.md#insn-004f5624) · [`004f56b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f5/004f5580.md#insn-004f56b4)
- 新版 [`004f5604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5590.md#insn-004f5604) · [`004f5634`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5590.md#insn-004f5634) · [`004f56c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5590.md#insn-004f56c4)

~~~diff
- 004f55f4 ["INT_ADD", "register:40f0:8", ["const:4f55f4:8", "const:4:8"]]
- 004f55f4 ["CALL", null, ["callee:00c591c0:8"]]
+ 004f5604 ["INT_ADD", "register:40f0:8", ["const:4f5604:8", "const:4:8"]]
+ 004f5604 ["CALL", null, ["callee:00c591c0:8"]]
- 004f55f4 bytes 4f8e1d94
+ 004f5604 bytes ef8e1d94
- 004f5624 ["INT_ADD", "register:40f0:8", ["const:4f5624:8", "const:4:8"]]
- 004f5624 ["CALL", null, ["callee:00c5a600:8"]]
+ 004f5634 ["INT_ADD", "register:40f0:8", ["const:4f5634:8", "const:4:8"]]
+ 004f5634 ["CALL", null, ["callee:00c5a600:8"]]
- 004f5624 bytes 53931d94
+ 004f5634 bytes f3931d94
- 004f56b4 ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004f56c4 ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004f56b4 bytes a2282010
+ 004f56c4 bytes a2282010
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-97f62493a0c0972e33a3a9106b82bd71"></a>

### [`004f5760`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f5/004f5760.md) → [`004f5770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5770.md) _ZNK5Botan13RSA_PublicKey22create_verification_opERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a830`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a830.md) · 呼出先 8件 [`004eb7c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004eb/004eb7c8.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md)
- 新版 呼出元 1件 [`00c5aac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aac0.md) · 呼出先 8件 [`004eb7d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004eb7d8.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.25% / 新版 96.25%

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
      "definition_site": "004f5810",
      "incomplete_value": false,
      "site": "004f5818",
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
            "const:280:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f5800",
      "incomplete_value": false,
      "site": "004f5808",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6a000:8"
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
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004f589c",
      "incomplete_value": true,
      "site": "004f58a8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:350:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f588c",
      "incomplete_value": true,
      "site": "004f5898",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:c0:8"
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
      "definition_site": "004f5898",
      "incomplete_value": false,
      "site": "004f58a8",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004f5888",
      "incomplete_value": false,
      "site": "004f5898",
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
      "004f5818",
      "DATA",
      [
        "storage",
        "00c6aff0",
        null,
        "undefined *"
      ]
    ],
    [
      "004f5898",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004f589c",
      "READ",
      [
        "storage",
        "00c9c0c0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004f5818",
      "DATA",
      [
        "storage",
        "00c6b280",
        null,
        "undefined *"
      ]
    ],
    [
      "004f5898",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004f589c",
      "READ",
      [
        "storage",
        "00c9c350",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004f57f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f5/004f5760.md#insn-004f57f8) · [`004f5888`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f5/004f5760.md#insn-004f5888) · [`004f5898`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f5/004f5760.md#insn-004f5898)
- 新版 [`004f5808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5770.md#insn-004f5808) · [`004f5898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5770.md#insn-004f5898) · [`004f58a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5770.md#insn-004f58a8)

~~~diff
- 004f57f8 ["INT_ADD", "register:40f0:8", ["const:4f57f8:8", "const:4:8"]]
- 004f57f8 ["CALL", null, ["callee:00c5a600:8"]]
+ 004f5808 ["INT_ADD", "register:40f0:8", ["const:4f5808:8", "const:4:8"]]
+ 004f5808 ["CALL", null, ["callee:00c5a600:8"]]
- 004f57f8 bytes de921d94
+ 004f5808 bytes 7e931d94
- 004f5888 ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004f5898 ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004f5888 bytes 021a2010
+ 004f5898 bytes 021a2010
- 004f5898 ["INT_ADD", "register:40f0:8", ["const:4f5898:8", "const:4:8"]]
- 004f5898 ["CALL", null, ["callee:00c59240:8"]]
+ 004f58a8 ["INT_ADD", "register:40f0:8", ["const:4f58a8:8", "const:4:8"]]
+ 004f58a8 ["CALL", null, ["callee:00c59240:8"]]
- 004f5898 bytes c68d1d94
+ 004f58a8 bytes 668e1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f5ec716daf60404b74978101b1894788"></a>

### [`004f5918`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f5/004f5918.md) → [`004f5928`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5928.md) _ZNK5Botan14RSA_PrivateKey20create_decryption_opERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9allocator

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 6件 [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md) [`00c5a040`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a040.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c5a2d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a2d0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.92% / 新版 96.92%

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
      "definition_site": "004f59c0",
      "incomplete_value": true,
      "site": "004f59c8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004f59b0",
      "incomplete_value": true,
      "site": "004f59b8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004f59bc",
      "incomplete_value": false,
      "site": "004f59c8",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004f59ac",
      "incomplete_value": false,
      "site": "004f59b8",
      "value": [
        "leaf",
        "const:535bc8:8"
      ]
    },
    "ordinal": 2,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004f5a18",
      "incomplete_value": true,
      "site": "004f5a24",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:350:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f5a08",
      "incomplete_value": true,
      "site": "004f5a14",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:c0:8"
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
      "004f59bc",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004f59c0",
      "READ",
      [
        "storage",
        "00c9bf70",
        null,
        "pointer"
      ]
    ],
    [
      "004f59c0",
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
      "004f59bc",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004f59c0",
      "READ",
      [
        "storage",
        "00c9c200",
        null,
        "pointer"
      ]
    ],
    [
      "004f59c0",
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

- 旧版 [`004f59b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f5/004f5918.md#insn-004f59b8) · [`004f5a04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f5/004f5918.md#insn-004f5a04) · [`004f5a14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f5/004f5918.md#insn-004f5a14)
- 新版 [`004f59c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5928.md#insn-004f59c8) · [`004f5a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5928.md#insn-004f5a14) · [`004f5a24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5928.md#insn-004f5a24)

~~~diff
- 004f59b8 ["INT_ADD", "register:40f0:8", ["const:4f59b8:8", "const:4:8"]]
- 004f59b8 ["CALL", null, ["callee:00c59240:8"]]
+ 004f59c8 ["INT_ADD", "register:40f0:8", ["const:4f59c8:8", "const:4:8"]]
+ 004f59c8 ["CALL", null, ["callee:00c59240:8"]]
- 004f59b8 bytes 7e8d1d94
+ 004f59c8 bytes 1e8e1d94
- 004f5a04 ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004f5a14 ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004f5a04 bytes 220e2010
+ 004f5a14 bytes 220e2010
- 004f5a14 ["INT_ADD", "register:40f0:8", ["const:4f5a14:8", "const:4:8"]]
- 004f5a14 ["CALL", null, ["callee:00c59240:8"]]
+ 004f5a24 ["INT_ADD", "register:40f0:8", ["const:4f5a24:8", "const:4:8"]]
+ 004f5a24 ["CALL", null, ["callee:00c59240:8"]]
- 004f5a14 bytes 678d1d94
+ 004f5a24 bytes 078e1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9921962a09471fecd4b612c1a426d7ab"></a>

### [`004f5a68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f5/004f5a68.md) → [`004f5a78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5a78.md) _ZNK5Botan14RSA_PrivateKey24create_kem_decryption_opERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9alloc

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 8件 [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00537a74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00537/00537a74.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md)
- 新版 呼出元 0件  · 呼出先 8件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00537a84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00537/00537a84.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.98% / 新版 93.98%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 2件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004f5b04",
      "incomplete_value": false,
      "site": "004f5b04",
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
            "const:278:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f5af4",
      "incomplete_value": false,
      "site": "004f5af4",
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
            "const:fe8:8"
          ]
        ]
      ]
    },
    "ordinal": 10,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004f5b28",
      "incomplete_value": false,
      "site": "004f5b30",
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
            "const:4e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f5b18",
      "incomplete_value": false,
      "site": "004f5b20",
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
            "const:250:8"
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
      "definition_site": "004f5bb0",
      "incomplete_value": true,
      "site": "004f5bbc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:350:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f5ba0",
      "incomplete_value": true,
      "site": "004f5bac",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:c0:8"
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
      "004f5b04",
      "DATA",
      [
        "storage",
        "00c67fe8",
        null,
        "undefined *"
      ]
    ],
    [
      "004f5b30",
      "DATA",
      [
        "storage",
        "00c6b250",
        null,
        "undefined *"
      ]
    ],
    [
      "004f5b84",
      "DATA",
      [
        "storage",
        "00415352",
        null,
        "byte[35]"
      ]
    ]
  ],
  "added": [
    [
      "004f5b04",
      "DATA",
      [
        "storage",
        "00c68278",
        null,
        "undefined *"
      ]
    ],
    [
      "004f5b30",
      "DATA",
      [
        "storage",
        "00c6b4e0",
        null,
        "undefined *"
      ]
    ],
    [
      "004f5b84",
      "DATA",
      [
        "storage",
        "00415352",
        null,
        "dword"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004f5ae4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f5/004f5a68.md#insn-004f5ae4) · [`004f5b10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f5/004f5a68.md#insn-004f5b10) · [`004f5b9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f5/004f5a68.md#insn-004f5b9c)
- 新版 [`004f5af4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5a78.md#insn-004f5af4) · [`004f5b20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5a78.md#insn-004f5b20) · [`004f5bac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5a78.md#insn-004f5bac)

~~~diff
- 004f5ae4 ["INT_ADD", "register:40f0:8", ["const:4f5ae4:8", "const:4:8"]]
- 004f5ae4 ["CALL", null, ["callee:00c591c0:8"]]
+ 004f5af4 ["INT_ADD", "register:40f0:8", ["const:4f5af4:8", "const:4:8"]]
+ 004f5af4 ["CALL", null, ["callee:00c591c0:8"]]
- 004f5ae4 bytes 138d1d94
+ 004f5af4 bytes b38d1d94
- 004f5b10 ["INT_ADD", "register:40f0:8", ["const:4f5b10:8", "const:4:8"]]
- 004f5b10 ["CALL", null, ["callee:00537a84:8"]]
+ 004f5b20 ["INT_ADD", "register:40f0:8", ["const:4f5b20:8", "const:4:8"]]
+ 004f5b20 ["CALL", null, ["callee:00537a84:8"]]
- 004f5b10 bytes d9070194
+ 004f5b20 bytes d9070194
- 004f5b9c ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004f5bac ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004f5b9c bytes 62012010
+ 004f5bac bytes 62012010
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-116d0aacea0ab8c6878af72a139b3e42"></a>

### [`004f5c30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f5/004f5c30.md) → [`004f5c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5c40.md) _ZNK5Botan14RSA_PrivateKey19create_signature_opERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorI

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 8件 [`004eb484`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004eb/004eb484.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00537a74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00537/00537a74.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 8件 [`004eb494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004eb494.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00537a84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00537/00537a84.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.10% / 新版 96.10%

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
      "definition_site": "004f5cdc",
      "incomplete_value": false,
      "site": "004f5ce4",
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
            "const:548:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f5ccc",
      "incomplete_value": false,
      "site": "004f5cd4",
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
            "const:2b8:8"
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
      "definition_site": "004f5d60",
      "incomplete_value": true,
      "site": "004f5d6c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:350:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f5d50",
      "incomplete_value": true,
      "site": "004f5d5c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:c0:8"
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
      "definition_site": "004f5d5c",
      "incomplete_value": false,
      "site": "004f5d6c",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004f5d4c",
      "incomplete_value": false,
      "site": "004f5d5c",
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
      "004f5ce4",
      "DATA",
      [
        "storage",
        "00c6b2b8",
        null,
        "undefined *"
      ]
    ],
    [
      "004f5d34",
      "DATA",
      [
        "storage",
        "00415352",
        null,
        "byte[35]"
      ]
    ],
    [
      "004f5d5c",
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
      "004f5ce4",
      "DATA",
      [
        "storage",
        "00c6b548",
        null,
        "undefined *"
      ]
    ],
    [
      "004f5d34",
      "DATA",
      [
        "storage",
        "00415352",
        null,
        "dword"
      ]
    ],
    [
      "004f5d5c",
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

- 旧版 [`004f5cc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f5/004f5c30.md#insn-004f5cc4) · [`004f5d4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f5/004f5c30.md#insn-004f5d4c) · [`004f5d5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f5/004f5c30.md#insn-004f5d5c)
- 新版 [`004f5cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5c40.md#insn-004f5cd4) · [`004f5d5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5c40.md#insn-004f5d5c) · [`004f5d6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5c40.md#insn-004f5d6c)

~~~diff
- 004f5cc4 ["INT_ADD", "register:40f0:8", ["const:4f5cc4:8", "const:4:8"]]
- 004f5cc4 ["CALL", null, ["callee:00537a84:8"]]
+ 004f5cd4 ["INT_ADD", "register:40f0:8", ["const:4f5cd4:8", "const:4:8"]]
+ 004f5cd4 ["CALL", null, ["callee:00537a84:8"]]
- 004f5cc4 bytes 6c070194
+ 004f5cd4 bytes 6c070194
- 004f5d4c ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004f5d5c ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004f5d4c bytes e2f31f10
+ 004f5d5c bytes e2f31f10
- 004f5d5c ["INT_ADD", "register:40f0:8", ["const:4f5d5c:8", "const:4:8"]]
- 004f5d5c ["CALL", null, ["callee:00c59240:8"]]
+ 004f5d6c ["INT_ADD", "register:40f0:8", ["const:4f5d6c:8", "const:4:8"]]
+ 004f5d6c ["CALL", null, ["callee:00c59240:8"]]
- 004f5d5c bytes 958c1d94
+ 004f5d6c bytes 358d1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0b5ba4ba6407b904a5c42b2fc538259b"></a>

### [`004f5dc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f5/004f5dc4.md) → [`004f5dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5dd4.md) _ZNK5Botan7SHA_16010copy_stateEv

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
      "definition_site": "004f5e08",
      "incomplete_value": true,
      "site": "004f5e0c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004f5df8",
      "incomplete_value": true,
      "site": "004f5dfc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004f5e34",
      "incomplete_value": true,
      "site": "004f5e3c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004f5e24",
      "incomplete_value": true,
      "site": "004f5e2c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "004f5dfc",
      "READ",
      [
        "storage",
        "00c9bfd8",
        null,
        "pointer"
      ]
    ],
    [
      "004f5e0c",
      "DATA",
      [
        "storage",
        "00c67d78",
        null,
        "undefined1[128]"
      ]
    ],
    [
      "004f5e24",
      "READ",
      [
        "storage",
        "00c9bfe0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004f5dfc",
      "READ",
      [
        "storage",
        "00c9c268",
        null,
        "pointer"
      ]
    ],
    [
      "004f5e0c",
      "DATA",
      [
        "storage",
        "00c68008",
        null,
        "undefined1[128]"
      ]
    ],
    [
      "004f5e24",
      "READ",
      [
        "storage",
        "00c9c270",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004f5dec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f5/004f5dc4.md#insn-004f5dec) · [`004f5e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f5/004f5dc4.md#insn-004f5e0c) · [`004f5de0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f5/004f5dc4.md#insn-004f5de0)
- 新版 [`004f5dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5dd4.md#insn-004f5dfc) · [`004f5e1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5dd4.md#insn-004f5e1c) · [`004f5df0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5dd4.md#insn-004f5df0)

~~~diff
- 004f5dec ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:fd8:8"]]
- 004f5dec ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004f5dfc ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:268:8"]]
+ 004f5dfc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004f5dec bytes 08ed47f9
+ 004f5dfc bytes 083541f9
- 004f5e0c ["COPY", "register:4040:8", ["const:c9b000:8"]]
+ 004f5e1c ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 004f5e0c bytes 283d00d0
+ 004f5e1c bytes 283d00f0
- 004f5de0 ["INT_ADD", "register:40f0:8", ["const:4f5de0:8", "const:4:8"]]
- 004f5de0 ["CALL", null, ["callee:00c591c0:8"]]
+ 004f5df0 ["INT_ADD", "register:40f0:8", ["const:4f5df0:8", "const:4:8"]]
+ 004f5df0 ["CALL", null, ["callee:00c591c0:8"]]
- 004f5de0 bytes 548c1d94
+ 004f5df0 bytes f48c1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-89ce7192f90cd4695c5c8f487ad7d1ba"></a>

### [`004f6d24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f6/004f6d24.md) → [`004f6d34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f6/004f6d34.md) _ZNK5Botan7SHA_22410copy_stateEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`0053650c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00536/0053650c.md) [`00540604`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/00540604.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0053651c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/0053651c.md) [`00540614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540614.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 83.33% / 新版 83.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004f6d68",
      "incomplete_value": true,
      "site": "004f6d6c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004f6d58",
      "incomplete_value": true,
      "site": "004f6d5c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004f6d94",
      "incomplete_value": true,
      "site": "004f6d9c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004f6d84",
      "incomplete_value": true,
      "site": "004f6d8c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004f6d5c",
      "READ",
      [
        "storage",
        "00c9bfd8",
        null,
        "pointer"
      ]
    ],
    [
      "004f6d6c",
      "DATA",
      [
        "storage",
        "00c67d78",
        null,
        "undefined1[128]"
      ]
    ],
    [
      "004f6d84",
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
      "004f6d5c",
      "READ",
      [
        "storage",
        "00c9c268",
        null,
        "pointer"
      ]
    ],
    [
      "004f6d6c",
      "DATA",
      [
        "storage",
        "00c68008",
        null,
        "undefined1[128]"
      ]
    ],
    [
      "004f6d84",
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

- 旧版 [`004f6d4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f6/004f6d24.md#insn-004f6d4c) · [`004f6d6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f6/004f6d24.md#insn-004f6d6c) · [`004f6d9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f6/004f6d24.md#insn-004f6d9c)
- 新版 [`004f6d5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f6/004f6d34.md#insn-004f6d5c) · [`004f6d7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f6/004f6d34.md#insn-004f6d7c) · [`004f6dac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f6/004f6d34.md#insn-004f6dac)

~~~diff
- 004f6d4c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:fd8:8"]]
- 004f6d4c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004f6d5c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:268:8"]]
+ 004f6d5c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004f6d4c bytes 08ed47f9
+ 004f6d5c bytes 083541f9
- 004f6d6c ["COPY", "register:4040:8", ["const:c9b000:8"]]
+ 004f6d7c ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 004f6d6c bytes 283d00b0
+ 004f6d7c bytes 283d00d0
- 004f6d9c ["INT_ADD", "register:40f0:8", ["const:4f6d9c:8", "const:4:8"]]
- 004f6d9c ["CALL", null, ["callee:0053651c:8"]]
+ 004f6dac ["INT_ADD", "register:40f0:8", ["const:4f6dac:8", "const:4:8"]]
+ 004f6dac ["CALL", null, ["callee:0053651c:8"]]
- 004f6d9c bytes dcfd0094
+ 004f6dac bytes dcfd0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-976eef53c9ea0eb68582c9cd88d2854d"></a>

### [`004f6dd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f6/004f6dd8.md) → [`004f6de8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f6/004f6de8.md) _ZNK5Botan7SHA_25610copy_stateEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`0053650c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00536/0053650c.md) [`00540604`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/00540604.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0053651c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/0053651c.md) [`00540614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540614.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 83.33% / 新版 83.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004f6e1c",
      "incomplete_value": true,
      "site": "004f6e20",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004f6e0c",
      "incomplete_value": true,
      "site": "004f6e10",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004f6e48",
      "incomplete_value": true,
      "site": "004f6e50",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004f6e38",
      "incomplete_value": true,
      "site": "004f6e40",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004f6e10",
      "READ",
      [
        "storage",
        "00c9bfd8",
        null,
        "pointer"
      ]
    ],
    [
      "004f6e20",
      "DATA",
      [
        "storage",
        "00c67d78",
        null,
        "undefined1[128]"
      ]
    ],
    [
      "004f6e38",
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
      "004f6e10",
      "READ",
      [
        "storage",
        "00c9c268",
        null,
        "pointer"
      ]
    ],
    [
      "004f6e20",
      "DATA",
      [
        "storage",
        "00c68008",
        null,
        "undefined1[128]"
      ]
    ],
    [
      "004f6e38",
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

- 旧版 [`004f6e00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f6/004f6dd8.md#insn-004f6e00) · [`004f6e20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f6/004f6dd8.md#insn-004f6e20) · [`004f6e50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f6/004f6dd8.md#insn-004f6e50)
- 新版 [`004f6e10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f6/004f6de8.md#insn-004f6e10) · [`004f6e30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f6/004f6de8.md#insn-004f6e30) · [`004f6e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f6/004f6de8.md#insn-004f6e60)

~~~diff
- 004f6e00 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:fd8:8"]]
- 004f6e00 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004f6e10 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:268:8"]]
+ 004f6e10 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004f6e00 bytes 08ed47f9
+ 004f6e10 bytes 083541f9
- 004f6e20 ["COPY", "register:4040:8", ["const:c9b000:8"]]
+ 004f6e30 ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 004f6e20 bytes 283d00b0
+ 004f6e30 bytes 283d00d0
- 004f6e50 ["INT_ADD", "register:40f0:8", ["const:4f6e50:8", "const:4:8"]]
- 004f6e50 ["CALL", null, ["callee:0053651c:8"]]
+ 004f6e60 ["INT_ADD", "register:40f0:8", ["const:4f6e60:8", "const:4:8"]]
+ 004f6e60 ["CALL", null, ["callee:0053651c:8"]]
- 004f6e50 bytes affd0094
+ 004f6e60 bytes affd0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c6fa0ccdc3e0397aa91172e615faad57"></a>

### [`004f9108`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f9/004f9108.md) → [`004f9118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9118.md) _ZN5Botan10system_rngEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a850`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a850.md) · 呼出先 5件 [`004f9190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f9/004f9190.md) [`004f92cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f9/004f92cc.md) [`00c58ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ed0.md) [`00c58ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ef0.md) [`00c58f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f10.md)
- 新版 呼出元 1件 [`00c5aae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aae0.md) · 呼出先 5件 [`004f91a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f91a0.md) [`004f92dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f92dc.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `return_value_candidate` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004f914c",
      "incomplete_value": false,
      "site": "004f9150",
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
            "const:5d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f913c",
      "incomplete_value": false,
      "site": "004f9140",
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
            "const:350:8"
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
      "definition_site": "004f9160",
      "incomplete_value": false,
      "site": "004f9174",
      "value": [
        "leaf",
        "const:4f92dc:8"
      ]
    },
    "old": {
      "definition_site": "004f9150",
      "incomplete_value": false,
      "site": "004f9164",
      "value": [
        "leaf",
        "const:4f92cc:8"
      ]
    },
    "ordinal": 2,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004f9168",
      "incomplete_value": false,
      "site": "004f9174",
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
            "const:5c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f9158",
      "incomplete_value": false,
      "site": "004f9164",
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
            "const:340:8"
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
      "004f912c",
      "READ",
      [
        "storage",
        "00ca6350",
        null,
        "undefined1"
      ]
    ],
    [
      "004f9138",
      "DATA",
      [
        "storage",
        "00ca6340",
        null,
        "undefined8"
      ]
    ],
    [
      "004f914c",
      "PARAM",
      [
        "storage",
        "00ca6350",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "004f912c",
      "READ",
      [
        "storage",
        "00ca65d0",
        null,
        "undefined1"
      ]
    ],
    [
      "004f9138",
      "DATA",
      [
        "storage",
        "00ca65c0",
        null,
        "undefined8"
      ]
    ],
    [
      "004f914c",
      "PARAM",
      [
        "storage",
        "00ca65d0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004f9140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f9/004f9108.md#insn-004f9140) · [`004f9150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f9/004f9108.md#insn-004f9150) · [`004f9160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f9/004f9108.md#insn-004f9160)
- 新版 [`004f9150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9118.md#insn-004f9150) · [`004f9160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9118.md#insn-004f9160) · [`004f9170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9118.md#insn-004f9170)

~~~diff
- 004f9140 ["INT_ADD", "register:40f0:8", ["const:4f9140:8", "const:4:8"]]
- 004f9140 ["CALL", null, ["callee:00c59180:8"]]
+ 004f9150 ["INT_ADD", "register:40f0:8", ["const:4f9150:8", "const:4:8"]]
+ 004f9150 ["CALL", null, ["callee:00c59180:8"]]
- 004f9140 bytes 6c7f1d94
+ 004f9150 bytes 0c801d94
- 004f9150 ["COPY", "register:4000:8", ["const:4f92cc:8"]]
+ 004f9160 ["COPY", "register:4000:8", ["const:4f92dc:8"]]
- 004f9150 bytes e00b0010
+ 004f9160 bytes e00b0010
- 004f9160 ["COPY", "tmp:0:8", ["const:30:8"]]
- 004f9160 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
- 004f9160 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
- 004f9160 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
+ 004f9170 ["COPY", "tmp:0:8", ["const:2c0:8"]]
+ 004f9170 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
+ 004f9170 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
+ 004f9170 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
- 004f9160 bytes 42c00091
+ 004f9170 bytes 42000b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0c1ace222229891abb59da3161e0a90b"></a>

### [`004f9190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f9/004f9190.md) → [`004f91a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f91a0.md) FUN_004f91a0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`004f9108`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f9/004f9108.md) [`005362c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00536/005362c4.md) · 呼出先 7件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 2件 [`004f9118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9118.md) [`005362d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/005362d4.md) · 呼出先 7件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 88.33% / 新版 88.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_destination` 1件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "004f91dc",
      "incomplete_value": false,
      "site": "004f91dc",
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
            "const:5c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f91cc",
      "incomplete_value": false,
      "site": "004f91cc",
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
            "const:340:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004f91d8",
      "incomplete_value": false,
      "site": "004f91dc",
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
            "const:5d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f91c8",
      "incomplete_value": false,
      "site": "004f91cc",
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
            "const:340:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "004f9200",
      "incomplete_value": false,
      "site": "004f9200",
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
            "const:5c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f91f0",
      "incomplete_value": false,
      "site": "004f91f0",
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
            "const:348:8"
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
      "004f91c8",
      "PARAM",
      [
        "storage",
        "002b8e98",
        null,
        "string"
      ]
    ],
    [
      "004f91dc",
      "WRITE",
      [
        "storage",
        "00ca6340",
        null,
        "undefined8"
      ]
    ],
    [
      "004f91dc",
      "DATA",
      [
        "storage",
        "00c6b340",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004f91c8",
      "PARAM",
      [
        "storage",
        "002b8e04",
        null,
        "string"
      ]
    ],
    [
      "004f91dc",
      "WRITE",
      [
        "storage",
        "00ca65c0",
        null,
        "undefined8"
      ]
    ],
    [
      "004f91dc",
      "DATA",
      [
        "storage",
        "00c6b5d0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004f91d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f9/004f9190.md#insn-004f91d0) · [`004f91e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f9/004f9190.md#insn-004f91e0) · [`004f91e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f9/004f9190.md#insn-004f91e8)
- 新版 [`004f91e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f91a0.md#insn-004f91e0) · [`004f91f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f91a0.md#insn-004f91f0) · [`004f91f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f91a0.md#insn-004f91f8)

~~~diff
- 004f91d0 ["INT_ADD", "register:40f0:8", ["const:4f91d0:8", "const:4:8"]]
- 004f91d0 ["CALL", null, ["callee:00c5aaf0:8"]]
+ 004f91e0 ["INT_ADD", "register:40f0:8", ["const:4f91e0:8", "const:4:8"]]
+ 004f91e0 ["CALL", null, ["callee:00c5aaf0:8"]]
- 004f91d0 bytes a4851d94
+ 004f91e0 bytes 44861d94
- 004f91e0 ["COPY", "tmp:0:8", ["const:e98:8"]]
- 004f91e0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 004f91e0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 004f91e0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 004f91f0 ["COPY", "tmp:0:8", ["const:e04:8"]]
+ 004f91f0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 004f91f0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 004f91f0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 004f91e0 bytes 00603a91
+ 004f91f0 bytes 00103891
- 004f91e8 ["INT_ADD", "register:40f0:8", ["const:4f91e8:8", "const:4:8"]]
- 004f91e8 ["CALL", null, ["callee:00c5aaf0:8"]]
+ 004f91f8 ["INT_ADD", "register:40f0:8", ["const:4f91f8:8", "const:4:8"]]
+ 004f91f8 ["CALL", null, ["callee:00c5aaf0:8"]]
- 004f91e8 bytes 9e851d94
+ 004f91f8 bytes 3e861d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7dd16bb0f0557c03292a049c3a4bd757"></a>

### [`004f92fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f9/004f92fc.md) → [`004f930c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f930c.md) _ZNK5Botan14calendar_point9to_stringEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 12件 [`00451c10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00451/00451c10.md) [`00459830`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/00459830.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59040`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59040.md)
- 新版 呼出元 0件  · 呼出先 12件 [`00451c20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451c20.md) [`00459840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459840.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592d0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 96.35% / 新版 96.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件

アドレスに依存する影響 `store_destination` 1件, `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004f94b0",
      "incomplete_value": true,
      "site": "004f94b8",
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
      "definition_site": "004f94a0",
      "incomplete_value": true,
      "site": "004f94a8",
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
    "ordinal": 16,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "004f94c0",
      "incomplete_value": true,
      "site": "004f94c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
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
      "definition_site": "004f94b0",
      "incomplete_value": true,
      "site": "004f94b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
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
    "ordinal": 17,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004f94c0",
      "incomplete_value": true,
      "site": "004f94c0",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "004f94b0",
      "incomplete_value": true,
      "site": "004f94b0",
      "value": [
        "LOAD",
        "8",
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
      "004f9374",
      "READ",
      [
        "storage",
        "00c9bcd0",
        null,
        "pointer"
      ]
    ],
    [
      "004f9374",
      "PARAM",
      [
        "storage",
        "01128ed8",
        "_ZNSt6__ndk15ctypeIcE2idE",
        "undefined8"
      ]
    ],
    [
      "004f93c0",
      "PARAM",
      [
        "storage",
        "002b8fda",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "004f9374",
      "READ",
      [
        "storage",
        "00c9bf60",
        null,
        "pointer"
      ]
    ],
    [
      "004f9374",
      "PARAM",
      [
        "storage",
        "01129158",
        "_ZNSt6__ndk15ctypeIcE2idE",
        "undefined8"
      ]
    ],
    [
      "004f93c0",
      "PARAM",
      [
        "storage",
        "002b8f46",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004f9358`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f9/004f92fc.md#insn-004f9358) · [`004f9368`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f9/004f92fc.md#insn-004f9368) · [`004f9378`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f9/004f92fc.md#insn-004f9378)
- 新版 [`004f9368`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f930c.md#insn-004f9368) · [`004f9378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f930c.md#insn-004f9378) · [`004f9388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f930c.md#insn-004f9388)

~~~diff
- 004f9358 ["INT_ADD", "register:40f0:8", ["const:4f9358:8", "const:4:8"]]
- 004f9358 ["CALL", null, ["callee:00c595a0:8"]]
+ 004f9368 ["INT_ADD", "register:40f0:8", ["const:4f9368:8", "const:4:8"]]
+ 004f9368 ["CALL", null, ["callee:00c595a0:8"]]
- 004f9358 bytes ee7f1d94
+ 004f9368 bytes 8e801d94
- 004f9368 ["INT_ADD", "register:40f0:8", ["const:4f9368:8", "const:4:8"]]
- 004f9368 ["CALL", null, ["callee:00c595b0:8"]]
+ 004f9378 ["INT_ADD", "register:40f0:8", ["const:4f9378:8", "const:4:8"]]
+ 004f9378 ["CALL", null, ["callee:00c595b0:8"]]
- 004f9368 bytes ee7f1d94
+ 004f9378 bytes 8e801d94
- 004f9378 ["COPY", "register:0:8", ["register:4040:8"]]
- 004f9378 ["INT_ADD", "register:40f0:8", ["const:4f9378:8", "const:4:8"]]
- 004f9378 ["CALLIND", null, ["register:0:8"]]
+ 004f9388 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004f9388 ["INT_ADD", "register:40f0:8", ["const:4f9388:8", "const:4:8"]]
+ 004f9388 ["CALLIND", null, ["register:0:8"]]
- 004f9378 bytes 00013fd6
+ 004f9388 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fee9e2ce2a3d34b1f176b9daaf9c716e"></a>

### [`004f9570`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f9/004f9570.md) → [`004f9580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9580.md) FUN_004f9580

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`004add0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ad/004add0c.md) [`004ade44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ad/004ade44.md) · 呼出先 7件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 2件 [`004add1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ad/004add1c.md) [`004ade54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ad/004ade54.md) · 呼出先 7件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.52% / 新版 96.52%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004f96a8",
      "incomplete_value": false,
      "site": "004f96b0",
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
            "const:185:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f9698",
      "incomplete_value": false,
      "site": "004f96a0",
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
            "const:2a4:8"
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
      "definition_site": "004f96e0",
      "incomplete_value": true,
      "site": "004f96ec",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004f96d0",
      "incomplete_value": true,
      "site": "004f96dc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004f96dc",
      "incomplete_value": false,
      "site": "004f96ec",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004f96cc",
      "incomplete_value": false,
      "site": "004f96dc",
      "value": [
        "leaf",
        "const:535bc8:8"
      ]
    },
    "ordinal": 9,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004f96a8",
      "PARAM",
      [
        "storage",
        "002b62a4",
        null,
        "string"
      ]
    ],
    [
      "004f96dc",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004f96e0",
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
      "004f96a8",
      "PARAM",
      [
        "storage",
        "002b6185",
        null,
        "string"
      ]
    ],
    [
      "004f96dc",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004f96e0",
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

- 旧版 [`004f96a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f9/004f9570.md#insn-004f96a0) · [`004f96b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f9/004f9570.md#insn-004f96b0) · [`004f96cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f9/004f9570.md#insn-004f96cc)
- 新版 [`004f96b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9580.md#insn-004f96b0) · [`004f96c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9580.md#insn-004f96c0) · [`004f96dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9580.md#insn-004f96dc)

~~~diff
- 004f96a0 ["INT_ADD", "register:40f0:8", ["const:4f96a0:8", "const:4:8"]]
- 004f96a0 ["CALL", null, ["callee:0043e148:8"]]
+ 004f96b0 ["INT_ADD", "register:40f0:8", ["const:4f96b0:8", "const:4:8"]]
+ 004f96b0 ["CALL", null, ["callee:0043e148:8"]]
- 004f96a0 bytes a612fd97
+ 004f96b0 bytes a612fd97
- 004f96b0 ["INT_ADD", "register:40f0:8", ["const:4f96b0:8", "const:4:8"]]
- 004f96b0 ["CALL", null, ["callee:00c59a80:8"]]
+ 004f96c0 ["INT_ADD", "register:40f0:8", ["const:4f96c0:8", "const:4:8"]]
+ 004f96c0 ["CALL", null, ["callee:00c59a80:8"]]
- 004f96b0 bytes 50801d94
+ 004f96c0 bytes f0801d94
- 004f96cc ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004f96dc ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004f96cc bytes e2271e10
+ 004f96dc bytes e2271e10
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b175aaa2ffac5ce5a5ce6eb71ccf7742"></a>

### [`004f9788`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f9/004f9788.md) → [`004f9798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9798.md) _ZN5Botan7Charset9transcodeERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEENS_13Character_SetESA_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 14件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`004a6bac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a6/004a6bac.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 14件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004a6bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a6/004a6bbc.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.03% / 新版 97.03%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 7件

アドレスに依存する影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004f99dc",
      "incomplete_value": false,
      "site": "004f99e4",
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
            "const:9d7:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f99cc",
      "incomplete_value": false,
      "site": "004f99d4",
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
            "const:a62:8"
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
      "definition_site": "004f9a14",
      "incomplete_value": true,
      "site": "004f9a20",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004f9a04",
      "incomplete_value": true,
      "site": "004f9a10",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004f9a10",
      "incomplete_value": false,
      "site": "004f9a20",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004f9a00",
      "incomplete_value": false,
      "site": "004f9a10",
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
      "004f99dc",
      "PARAM",
      [
        "storage",
        "002aea62",
        null,
        "string"
      ]
    ],
    [
      "004f9a10",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004f9a14",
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
      "004f99dc",
      "PARAM",
      [
        "storage",
        "002ae9d7",
        null,
        "string"
      ]
    ],
    [
      "004f9a10",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004f9a14",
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

- 旧版 [`004f99d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f9/004f9788.md#insn-004f99d4) · [`004f99e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f9/004f9788.md#insn-004f99e4) · [`004f9a00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f9/004f9788.md#insn-004f9a00)
- 新版 [`004f99e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9798.md#insn-004f99e4) · [`004f99f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9798.md#insn-004f99f4) · [`004f9a10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9798.md#insn-004f9a10)

~~~diff
- 004f99d4 ["INT_ADD", "register:40f0:8", ["const:4f99d4:8", "const:4:8"]]
- 004f99d4 ["CALL", null, ["callee:0043e148:8"]]
+ 004f99e4 ["INT_ADD", "register:40f0:8", ["const:4f99e4:8", "const:4:8"]]
+ 004f99e4 ["CALL", null, ["callee:0043e148:8"]]
- 004f99d4 bytes d911fd97
+ 004f99e4 bytes d911fd97
- 004f99e4 ["INT_ADD", "register:40f0:8", ["const:4f99e4:8", "const:4:8"]]
- 004f99e4 ["CALL", null, ["callee:00c59a80:8"]]
+ 004f99f4 ["INT_ADD", "register:40f0:8", ["const:4f99f4:8", "const:4:8"]]
+ 004f99f4 ["CALL", null, ["callee:00c59a80:8"]]
- 004f99e4 bytes 837f1d94
+ 004f99f4 bytes 23801d94
- 004f9a00 ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004f9a10 ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004f9a00 bytes 420e1e10
+ 004f9a10 bytes 420e1e10
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-21a37378b4a676066bf09fcab4dd8702"></a>

### [`004f9e68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f9/004f9e68.md) → [`004f9e78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9e78.md) _ZN5Botan17DataSource_MemoryC2ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a560`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a560.md) · 呼出先 1件 [`00540728`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/00540728.md)
- 新版 呼出元 1件 [`00c5a7f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a7f0.md) · 呼出先 1件 [`00540738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540738.md)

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
      "definition_site": "004f9e90",
      "incomplete_value": true,
      "site": "004f9e94",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004f9e80",
      "incomplete_value": true,
      "site": "004f9e84",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "004f9e8c",
      "READ",
      [
        "storage",
        "00c9be80",
        null,
        "pointer"
      ]
    ],
    [
      "004f9e94",
      "DATA",
      [
        "storage",
        "00c68428",
        null,
        "undefined1[80]"
      ]
    ]
  ],
  "added": [
    [
      "004f9e8c",
      "READ",
      [
        "storage",
        "00c9c110",
        null,
        "pointer"
      ]
    ],
    [
      "004f9e94",
      "DATA",
      [
        "storage",
        "00c686b8",
        null,
        "undefined1[80]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004f9e74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f9/004f9e68.md#insn-004f9e74) · [`004f9e7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f9/004f9e68.md#insn-004f9e7c) · [`004f9eb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f9/004f9e68.md#insn-004f9eb0)
- 新版 [`004f9e84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9e78.md#insn-004f9e84) · [`004f9e8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9e78.md#insn-004f9e8c) · [`004f9ec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9e78.md#insn-004f9ec0)

~~~diff
- 004f9e74 ["COPY", "register:4040:8", ["const:c9b000:8"]]
+ 004f9e84 ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 004f9e74 bytes 083d00d0
+ 004f9e84 bytes 083d00f0
- 004f9e7c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e80:8"]]
- 004f9e7c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004f9e8c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:110:8"]]
+ 004f9e8c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004f9e7c bytes 084147f9
+ 004f9e8c bytes 088940f9
- 004f9eb0 ["INT_ADD", "register:40f0:8", ["const:4f9eb0:8", "const:4:8"]]
- 004f9eb0 ["CALL", null, ["callee:00540738:8"]]
+ 004f9ec0 ["INT_ADD", "register:40f0:8", ["const:4f9ec0:8", "const:4:8"]]
+ 004f9ec0 ["CALL", null, ["callee:00540738:8"]]
- 004f9eb0 bytes 1e1a0194
+ 004f9ec0 bytes 1e1a0194
~~~


<a id="compare-bb0a3e5ccdd5eba06cd9e1751a6e570b"></a>

### [`004f9ec4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f9/004f9ec4.md) → [`004f9ed4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9ed4.md) _ZN5Botan17DataSource_Stream4readEPhm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 7件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 0件  · 呼出先 7件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.36% / 新版 96.36%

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
      "definition_site": "004f9f60",
      "incomplete_value": false,
      "site": "004f9f68",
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
            "const:7c4:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f9f50",
      "incomplete_value": false,
      "site": "004f9f58",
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
            "const:84f:8"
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
      "definition_site": "004f9f9c",
      "incomplete_value": true,
      "site": "004f9fa8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f9f8c",
      "incomplete_value": true,
      "site": "004f9f98",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e20:8"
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
      "definition_site": "004f9f98",
      "incomplete_value": false,
      "site": "004f9fa8",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004f9f88",
      "incomplete_value": false,
      "site": "004f9f98",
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
      "004f9f60",
      "PARAM",
      [
        "storage",
        "002ad84f",
        null,
        "string"
      ]
    ],
    [
      "004f9f98",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004f9f9c",
      "READ",
      [
        "storage",
        "00c9be20",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004f9f60",
      "PARAM",
      [
        "storage",
        "002ad7c4",
        null,
        "string"
      ]
    ],
    [
      "004f9f98",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004f9f9c",
      "READ",
      [
        "storage",
        "00c9c0b0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004f9f58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f9/004f9ec4.md#insn-004f9f58) · [`004f9f68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f9/004f9ec4.md#insn-004f9f68) · [`004f9f88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f9/004f9ec4.md#insn-004f9f88)
- 新版 [`004f9f68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9ed4.md#insn-004f9f68) · [`004f9f78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9ed4.md#insn-004f9f78) · [`004f9f98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9ed4.md#insn-004f9f98)

~~~diff
- 004f9f58 ["INT_ADD", "register:40f0:8", ["const:4f9f58:8", "const:4:8"]]
- 004f9f58 ["CALL", null, ["callee:0043e148:8"]]
+ 004f9f68 ["INT_ADD", "register:40f0:8", ["const:4f9f68:8", "const:4:8"]]
+ 004f9f68 ["CALL", null, ["callee:0043e148:8"]]
- 004f9f58 bytes 7810fd97
+ 004f9f68 bytes 7810fd97
- 004f9f68 ["INT_ADD", "register:40f0:8", ["const:4f9f68:8", "const:4:8"]]
- 004f9f68 ["CALL", null, ["callee:00c59ae0:8"]]
+ 004f9f78 ["INT_ADD", "register:40f0:8", ["const:4f9f78:8", "const:4:8"]]
+ 004f9f78 ["CALL", null, ["callee:00c59ae0:8"]]
- 004f9f68 bytes 3a7e1d94
+ 004f9f78 bytes da7e1d94
- 004f9f88 ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004f9f98 ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004f9f88 bytes 02e21d10
+ 004f9f98 bytes 02e21d10
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5d913f50c2871be1846eb30251383892"></a>

### [`004fa058`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fa/004fa058.md) → [`004fa068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa068.md) _ZNK5Botan17DataSource_Stream4peekEPhmm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 13件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`004aefc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ae/004aefc4.md) [`004b3868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b3/004b3868.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 13件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004aefd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ae/004aefd4.md) [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 96.15% / 新版 96.15%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件

アドレスに依存する影響 `call_argument_candidate` 3件, `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004fa118",
      "incomplete_value": true,
      "site": "004fa118",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004fa108",
      "incomplete_value": true,
      "site": "004fa108",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004fa1dc",
      "incomplete_value": false,
      "site": "004fa1e4",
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
            "const:8b8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fa1cc",
      "incomplete_value": false,
      "site": "004fa1d4",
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
            "const:943:8"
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
      "definition_site": "004fa214",
      "incomplete_value": true,
      "site": "004fa220",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:78:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fa204",
      "incomplete_value": true,
      "site": "004fa210",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:de8:8"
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
      "004fa108",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004fa1dc",
      "PARAM",
      [
        "storage",
        "002ae943",
        null,
        "string"
      ]
    ],
    [
      "004fa210",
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
      "004fa108",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004fa1dc",
      "PARAM",
      [
        "storage",
        "002ae8b8",
        null,
        "string"
      ]
    ],
    [
      "004fa210",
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

- 旧版 [`004fa0f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fa/004fa058.md#insn-004fa0f8) · [`004fa108`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fa/004fa058.md#insn-004fa108) · [`004fa1d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fa/004fa058.md#insn-004fa1d4)
- 新版 [`004fa108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa068.md#insn-004fa108) · [`004fa118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa068.md#insn-004fa118) · [`004fa1e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa068.md#insn-004fa1e4)

~~~diff
- 004fa0f8 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:7d8:8"]]
- 004fa0f8 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004fa108 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:a68:8"]]
+ 004fa108 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004fa0f8 bytes 29ed43f9
+ 004fa108 bytes 293545f9
- 004fa108 ["COPY", "register:0:8", ["register:4048:8"]]
- 004fa108 ["INT_ADD", "register:40f0:8", ["const:4fa108:8", "const:4:8"]]
- 004fa108 ["CALLIND", null, ["register:0:8"]]
+ 004fa118 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004fa118 ["INT_ADD", "register:40f0:8", ["const:4fa118:8", "const:4:8"]]
+ 004fa118 ["CALLIND", null, ["register:0:8"]]
- 004fa108 bytes 20013fd6
+ 004fa118 bytes 20013fd6
- 004fa1d4 ["INT_ADD", "register:40f0:8", ["const:4fa1d4:8", "const:4:8"]]
- 004fa1d4 ["CALL", null, ["callee:0043e148:8"]]
+ 004fa1e4 ["INT_ADD", "register:40f0:8", ["const:4fa1e4:8", "const:4:8"]]
+ 004fa1e4 ["CALL", null, ["callee:0043e148:8"]]
- 004fa1d4 bytes d90ffd97
+ 004fa1e4 bytes d90ffd97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d6345e199e5c19b8024b1d506be23945"></a>

### [`004fa3b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fa/004fa3b4.md) → [`004fa3c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa3c4.md) _ZN5Botan17DataSource_StreamC2ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEb

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a700.md) · 呼出先 9件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`004fa570`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fa/004fa570.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00c5a990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a990.md) · 呼出先 9件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`004fa580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa580.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.51% / 新版 93.51%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fa404",
      "incomplete_value": true,
      "site": "004fa404",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fa3f4",
      "incomplete_value": true,
      "site": "004fa3f4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004fa4a8",
      "incomplete_value": false,
      "site": "004fa4b4",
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
            "const:8e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fa498",
      "incomplete_value": false,
      "site": "004fa4a4",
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
            "const:973:8"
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
      "definition_site": "004fa4e4",
      "incomplete_value": true,
      "site": "004fa4f0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fa4d4",
      "incomplete_value": true,
      "site": "004fa4e0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e20:8"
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
      "004fa3e8",
      "READ",
      [
        "storage",
        "00c9c0c8",
        null,
        "pointer"
      ]
    ],
    [
      "004fa404",
      "DATA",
      [
        "storage",
        "00c68478",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004fa4a8",
      "PARAM",
      [
        "storage",
        "002ae973",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004fa3e8",
      "READ",
      [
        "storage",
        "00c9c358",
        null,
        "pointer"
      ]
    ],
    [
      "004fa404",
      "DATA",
      [
        "storage",
        "00c68708",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004fa4a8",
      "PARAM",
      [
        "storage",
        "002ae8e8",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004fa4a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fa/004fa3b4.md#insn-004fa4a4) · [`004fa4b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fa/004fa3b4.md#insn-004fa4b4) · [`004fa4d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fa/004fa3b4.md#insn-004fa4d0)
- 新版 [`004fa4b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa3c4.md#insn-004fa4b4) · [`004fa4c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa3c4.md#insn-004fa4c4) · [`004fa4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa3c4.md#insn-004fa4e0)

~~~diff
- 004fa4a4 ["INT_ADD", "register:40f0:8", ["const:4fa4a4:8", "const:4:8"]]
- 004fa4a4 ["CALL", null, ["callee:00c593e0:8"]]
+ 004fa4b4 ["INT_ADD", "register:40f0:8", ["const:4fa4b4:8", "const:4:8"]]
+ 004fa4b4 ["CALL", null, ["callee:00c593e0:8"]]
- 004fa4a4 bytes 2b7b1d94
+ 004fa4b4 bytes cb7b1d94
- 004fa4b4 ["INT_ADD", "register:40f0:8", ["const:4fa4b4:8", "const:4:8"]]
- 004fa4b4 ["CALL", null, ["callee:00c59ae0:8"]]
+ 004fa4c4 ["INT_ADD", "register:40f0:8", ["const:4fa4c4:8", "const:4:8"]]
+ 004fa4c4 ["CALL", null, ["callee:00c59ae0:8"]]
- 004fa4b4 bytes e77c1d94
+ 004fa4c4 bytes 877d1d94
- 004fa4d0 ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004fa4e0 ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004fa4d0 bytes c2b71d10
+ 004fa4e0 bytes c2b71d10
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d6fd11fa4950773a9b1b658a17695aab"></a>

### [`004fa570`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fa/004fa570.md) → [`004fa580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa580.md) FUN_004fa580

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`004fa3b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fa/004fa3b4.md) · 呼出先 4件 [`00c59280`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59280.md) [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c59fa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59fa0.md) [`00c59fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59fb0.md)
- 新版 呼出元 1件 [`004fa3c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa3c4.md) · 呼出先 4件 [`00c59510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59510.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5a230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a230.md) [`00c5a240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a240.md)

変更の種類 constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件, `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fa5c4",
      "incomplete_value": true,
      "site": "004fa5c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fa5b4",
      "incomplete_value": true,
      "site": "004fa5b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "ordinal": 11,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fa5bc",
      "incomplete_value": true,
      "site": "004fa5c8",
      "value": [
        "LOAD",
        "8",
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
                "const:8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fa5ac",
      "incomplete_value": true,
      "site": "004fa5b8",
      "value": [
        "LOAD",
        "8",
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
                "const:8:8"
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
    "kind": "store_destination",
    "new": {
      "definition_site": "004fa5d4",
      "incomplete_value": true,
      "site": "004fa5d4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4000:8"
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
      "definition_site": "004fa5c4",
      "incomplete_value": true,
      "site": "004fa5c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4000:8"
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
    "ordinal": 14,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004fa5a4",
      "READ",
      [
        "storage",
        "00c9c0d0",
        null,
        "pointer"
      ]
    ],
    [
      "004fa5a8",
      "READ",
      [
        "storage",
        "00c9c0d8",
        null,
        "pointer"
      ]
    ],
    [
      "004fa5bc",
      "READ",
      [
        "storage",
        "00c94150",
        null,
        "pointer __((offset(0x18)))"
      ]
    ]
  ],
  "added": [
    [
      "004fa5a4",
      "READ",
      [
        "storage",
        "00c9c360",
        null,
        "pointer"
      ]
    ],
    [
      "004fa5a8",
      "READ",
      [
        "storage",
        "00c9c368",
        null,
        "pointer"
      ]
    ],
    [
      "004fa5bc",
      "READ",
      [
        "storage",
        "00c943e0",
        null,
        "pointer __((offset(0x18)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004fa594`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fa/004fa570.md#insn-004fa594) · [`004fa598`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fa/004fa570.md#insn-004fa598) · [`004fa5dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fa/004fa570.md#insn-004fa5dc)
- 新版 [`004fa5a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa580.md#insn-004fa5a4) · [`004fa5a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa580.md#insn-004fa5a8) · [`004fa5ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa580.md#insn-004fa5ec)

~~~diff
- 004fa594 ["INT_ADD", "tmp:0:8", ["register:40c8:8", "const:d0:8"]]
- 004fa594 ["LOAD", "register:40c8:8", ["const:1b1:8", "tmp:0:8"]]
+ 004fa5a4 ["INT_ADD", "tmp:0:8", ["register:40c8:8", "const:360:8"]]
+ 004fa5a4 ["LOAD", "register:40c8:8", ["const:1b1:8", "tmp:0:8"]]
- 004fa594 bytes 396b40f9
+ 004fa5a4 bytes 39b341f9
- 004fa598 ["INT_ADD", "tmp:0:8", ["register:40c0:8", "const:d8:8"]]
- 004fa598 ["LOAD", "register:40c0:8", ["const:1b1:8", "tmp:0:8"]]
+ 004fa5a8 ["INT_ADD", "tmp:0:8", ["register:40c0:8", "const:368:8"]]
+ 004fa5a8 ["LOAD", "register:40c0:8", ["const:1b1:8", "tmp:0:8"]]
- 004fa598 bytes 186f40f9
+ 004fa5a8 bytes 18b741f9
- 004fa5dc ["INT_ADD", "register:40f0:8", ["const:4fa5dc:8", "const:4:8"]]
- 004fa5dc ["CALL", null, ["callee:00c59510:8"]]
+ 004fa5ec ["INT_ADD", "register:40f0:8", ["const:4fa5ec:8", "const:4:8"]]
+ 004fa5ec ["CALL", null, ["callee:00c59510:8"]]
- 004fa5dc bytes 297b1d94
+ 004fa5ec bytes c97b1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-82a07dffc4170bcf82e0e611914afcc1"></a>

### [`004fa688`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fa/004fa688.md) → [`004fa698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa698.md) _ZN5Botan17DataSource_StreamC2ERNSt6__ndk113basic_istreamIcNS1_11char_traitsIcEEEERKNS1_12basic_stringIcS4_NS1_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md)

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
      "definition_site": "004fa6b8",
      "incomplete_value": true,
      "site": "004fa6b8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fa6a8",
      "incomplete_value": true,
      "site": "004fa6a8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "004fa6b0",
      "READ",
      [
        "storage",
        "00c9c0c8",
        null,
        "pointer"
      ]
    ],
    [
      "004fa6b8",
      "DATA",
      [
        "storage",
        "00c68478",
        null,
        "undefined1[80]"
      ]
    ]
  ],
  "added": [
    [
      "004fa6b0",
      "READ",
      [
        "storage",
        "00c9c358",
        null,
        "pointer"
      ]
    ],
    [
      "004fa6b8",
      "DATA",
      [
        "storage",
        "00c68708",
        null,
        "undefined1[80]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004fa6a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fa/004fa688.md#insn-004fa6a0) · [`004fa6cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fa/004fa688.md#insn-004fa6cc)
- 新版 [`004fa6b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa698.md#insn-004fa6b0) · [`004fa6dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa698.md#insn-004fa6dc)

~~~diff
- 004fa6a0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:c8:8"]]
- 004fa6a0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004fa6b0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:358:8"]]
+ 004fa6b0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004fa6a0 bytes 086540f9
+ 004fa6b0 bytes 08ad41f9
- 004fa6cc ["INT_ADD", "register:40f0:8", ["const:4fa6cc:8", "const:4:8"]]
- 004fa6cc ["CALL", null, ["callee:0043be90:8"]]
+ 004fa6dc ["INT_ADD", "register:40f0:8", ["const:4fa6dc:8", "const:4:8"]]
+ 004fa6dc ["CALL", null, ["callee:0043be90:8"]]
- 004fa6cc bytes ed05fd97
+ 004fa6dc bytes ed05fd97
~~~


<a id="compare-962ddec6871eb55322b928fe75d98f71"></a>

### [`004fa754`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fa/004fa754.md) → [`004fa764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa764.md) _ZN5Botan9ExceptionC1ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c59860`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59860.md) · 呼出先 1件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md)
- 新版 呼出元 1件 [`00c59af0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59af0.md) · 呼出先 1件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md)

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
      "definition_site": "004fa780",
      "incomplete_value": true,
      "site": "004fa780",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fa770",
      "incomplete_value": true,
      "site": "004fa770",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "004fa778",
      "READ",
      [
        "storage",
        "00c9be70",
        null,
        "pointer"
      ]
    ],
    [
      "004fa780",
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
      "004fa778",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "004fa780",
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

- 旧版 [`004fa760`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fa/004fa754.md#insn-004fa760) · [`004fa768`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fa/004fa754.md#insn-004fa768) · [`004fa798`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fa/004fa754.md#insn-004fa798)
- 新版 [`004fa770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa764.md#insn-004fa770) · [`004fa778`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa764.md#insn-004fa778) · [`004fa7a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa764.md#insn-004fa7a8)

~~~diff
- 004fa760 ["COPY", "register:4040:8", ["const:c9b000:8"]]
+ 004fa770 ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 004fa760 bytes 083d00b0
+ 004fa770 bytes 083d00d0
- 004fa768 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e70:8"]]
- 004fa768 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004fa778 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:100:8"]]
+ 004fa778 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004fa768 bytes 083947f9
+ 004fa778 bytes 088140f9
- 004fa798 ["INT_ADD", "register:40f0:8", ["const:4fa798:8", "const:4:8"]]
- 004fa798 ["CALL", null, ["callee:0043be90:8"]]
+ 004fa7a8 ["INT_ADD", "register:40f0:8", ["const:4fa7a8:8", "const:4:8"]]
+ 004fa7a8 ["CALL", null, ["callee:0043be90:8"]]
- 004fa798 bytes ba05fd97
+ 004fa7a8 bytes ba05fd97
~~~


<a id="compare-1638608bb06b649e31989c304ff1cd20"></a>

### [`004fa7bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fa/004fa7bc.md) → [`004fa7cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa7cc.md) _ZN5Botan9ExceptionC1EPKcRKNSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c59820`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59820.md) · 呼出先 8件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59010.md)
- 新版 呼出元 1件 [`00c59ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59ab0.md) · 呼出先 8件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.94% / 新版 96.94%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fa814",
      "incomplete_value": true,
      "site": "004fa814",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fa804",
      "incomplete_value": true,
      "site": "004fa804",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004fa7f8",
      "READ",
      [
        "storage",
        "00c9be70",
        null,
        "pointer"
      ]
    ],
    [
      "004fa814",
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
      "004fa7f8",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "004fa814",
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

- 旧版 [`004fa7dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fa/004fa7bc.md#insn-004fa7dc) · [`004fa7e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fa/004fa7bc.md#insn-004fa7e8) · [`004fa808`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fa/004fa7bc.md#insn-004fa808)
- 新版 [`004fa7ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa7cc.md#insn-004fa7ec) · [`004fa7f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa7cc.md#insn-004fa7f8) · [`004fa818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa7cc.md#insn-004fa818)

~~~diff
- 004fa7dc ["COPY", "register:4048:8", ["const:c9b000:8"]]
+ 004fa7ec ["COPY", "register:4048:8", ["const:c9c000:8"]]
- 004fa7dc bytes 093d00b0
+ 004fa7ec bytes 093d00d0
- 004fa7e8 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:e70:8"]]
- 004fa7e8 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004fa7f8 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:100:8"]]
+ 004fa7f8 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004fa7e8 bytes 293947f9
+ 004fa7f8 bytes 298140f9
- 004fa808 ["INT_ADD", "register:40f0:8", ["const:4fa808:8", "const:4:8"]]
- 004fa808 ["CALL", null, ["callee:00c59310:8"]]
+ 004fa818 ["INT_ADD", "register:40f0:8", ["const:4fa818:8", "const:4:8"]]
+ 004fa818 ["CALL", null, ["callee:00c59310:8"]]
- 004fa808 bytes 1e7a1d94
+ 004fa818 bytes be7a1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-32bc6b3e07fc111cea9c58ae143ca364"></a>

### [`004fa998`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fa/004fa998.md) → [`004fa9a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa9a8.md) _ZN5Botan16Invalid_ArgumentC2ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c59710`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59710.md) · 呼出先 1件 [`00c59820`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59820.md)
- 新版 呼出元 1件 [`00c599a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599a0.md) · 呼出先 1件 [`00c59ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59ab0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.33% / 新版 93.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fa9d0",
      "incomplete_value": true,
      "site": "004fa9d4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fa9c0",
      "incomplete_value": true,
      "site": "004fa9c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004fa9bc",
      "incomplete_value": false,
      "site": "004fa9c4",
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
            "const:432:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fa9ac",
      "incomplete_value": false,
      "site": "004fa9b4",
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
            "const:54a:8"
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
      "004fa9bc",
      "PARAM",
      [
        "storage",
        "002a654a",
        null,
        "string"
      ]
    ],
    [
      "004fa9cc",
      "READ",
      [
        "storage",
        "00c9be00",
        null,
        "pointer"
      ]
    ],
    [
      "004fa9d4",
      "DATA",
      [
        "storage",
        "00c684f0",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "004fa9bc",
      "PARAM",
      [
        "storage",
        "002a6432",
        null,
        "string"
      ]
    ],
    [
      "004fa9cc",
      "READ",
      [
        "storage",
        "00c9c090",
        null,
        "pointer"
      ]
    ],
    [
      "004fa9d4",
      "DATA",
      [
        "storage",
        "00c68780",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004fa9b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fa/004fa998.md#insn-004fa9b4) · [`004fa9ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fa/004fa998.md#insn-004fa9ac) · [`004fa9b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fa/004fa998.md#insn-004fa9b8)
- 新版 [`004fa9c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa9a8.md#insn-004fa9c4) · [`004fa9bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa9a8.md#insn-004fa9bc) · [`004fa9c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa9a8.md#insn-004fa9c8)

~~~diff
- 004fa9b4 ["INT_ADD", "register:40f0:8", ["const:4fa9b4:8", "const:4:8"]]
- 004fa9b4 ["CALL", null, ["callee:00c59ab0:8"]]
+ 004fa9c4 ["INT_ADD", "register:40f0:8", ["const:4fa9c4:8", "const:4:8"]]
+ 004fa9c4 ["CALL", null, ["callee:00c59ab0:8"]]
- 004fa9b4 bytes 9b7b1d94
+ 004fa9c4 bytes 3b7c1d94
- 004fa9ac ["COPY", "tmp:0:8", ["const:54a:8"]]
- 004fa9ac ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 004fa9ac ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 004fa9ac ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 004fa9bc ["COPY", "tmp:0:8", ["const:432:8"]]
+ 004fa9bc ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 004fa9bc ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 004fa9bc ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 004fa9ac bytes 21281591
+ 004fa9bc bytes 21c81091
- 004fa9b8 ["COPY", "register:4040:8", ["const:c9b000:8"]]
+ 004fa9c8 ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 004fa9b8 bytes 083d00b0
+ 004fa9c8 bytes 083d00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-905714fbc3e526bc0e38b5b06d287f21"></a>

### [`004fa9d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fa/004fa9d4.md) → [`004fa9e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa9e4.md) _ZN5Botan16Invalid_ArgumentC2ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 7件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 0件  · 呼出先 7件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 99.05% / 新版 99.05%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fab34",
      "incomplete_value": true,
      "site": "004fab38",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fab24",
      "incomplete_value": true,
      "site": "004fab28",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "ordinal": 26,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004faafc",
      "incomplete_value": false,
      "site": "004fab08",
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
            "const:432:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004faaec",
      "incomplete_value": false,
      "site": "004faaf8",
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
            "const:54a:8"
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
      "004faafc",
      "PARAM",
      [
        "storage",
        "002a654a",
        null,
        "string"
      ]
    ],
    [
      "004fab30",
      "READ",
      [
        "storage",
        "00c9be00",
        null,
        "pointer"
      ]
    ],
    [
      "004fab38",
      "DATA",
      [
        "storage",
        "00c684f0",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "004faafc",
      "PARAM",
      [
        "storage",
        "002a6432",
        null,
        "string"
      ]
    ],
    [
      "004fab30",
      "READ",
      [
        "storage",
        "00c9c090",
        null,
        "pointer"
      ]
    ],
    [
      "004fab38",
      "DATA",
      [
        "storage",
        "00c68780",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004faaf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fa/004fa9d4.md#insn-004faaf8) · [`004fab08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fa/004fa9d4.md#insn-004fab08) · [`004fab18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fa/004fa9d4.md#insn-004fab18)
- 新版 [`004fab08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa9e4.md#insn-004fab08) · [`004fab18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa9e4.md#insn-004fab18) · [`004fab28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa9e4.md#insn-004fab28)

~~~diff
- 004faaf8 ["INT_ADD", "register:40f0:8", ["const:4faaf8:8", "const:4:8"]]
- 004faaf8 ["CALL", null, ["callee:00c59ab0:8"]]
+ 004fab08 ["INT_ADD", "register:40f0:8", ["const:4fab08:8", "const:4:8"]]
+ 004fab08 ["CALL", null, ["callee:00c59ab0:8"]]
- 004faaf8 bytes 4a7b1d94
+ 004fab08 bytes ea7b1d94
- 004fab08 ["INT_ADD", "register:40f0:8", ["const:4fab08:8", "const:4:8"]]
- 004fab08 ["CALL", null, ["callee:00c591e0:8"]]
+ 004fab18 ["INT_ADD", "register:40f0:8", ["const:4fab18:8", "const:4:8"]]
+ 004fab18 ["CALL", null, ["callee:00c591e0:8"]]
- 004fab08 bytes 12791d94
+ 004fab18 bytes b2791d94
- 004fab18 ["INT_ADD", "register:40f0:8", ["const:4fab18:8", "const:4:8"]]
- 004fab18 ["CALL", null, ["callee:00c591e0:8"]]
+ 004fab28 ["INT_ADD", "register:40f0:8", ["const:4fab28:8", "const:4:8"]]
+ 004fab28 ["CALL", null, ["callee:00c591e0:8"]]
- 004fab18 bytes 0e791d94
+ 004fab28 bytes ae791d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-038b15baa6deda845d0617f0edf67c17"></a>

### [`004fabbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fa/004fabbc.md) → [`004fabcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fabcc.md) _ZN5Botan12Lookup_ErrorC1ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_S9_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c59df0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59df0.md) · 呼出先 6件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59010.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md)
- 新版 呼出元 1件 [`00c5a080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a080.md) · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.77% / 新版 96.77%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004facf0",
      "incomplete_value": true,
      "site": "004facf0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004face0",
      "incomplete_value": true,
      "site": "004face0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "ordinal": 23,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fad48",
      "incomplete_value": true,
      "site": "004fad4c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fad38",
      "incomplete_value": true,
      "site": "004fad3c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "ordinal": 29,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004fac84",
      "incomplete_value": false,
      "site": "004fac90",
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
            "const:826:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fac74",
      "incomplete_value": false,
      "site": "004fac80",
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
            "const:8b1:8"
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
      "004fac84",
      "PARAM",
      [
        "storage",
        "002ac8b1",
        null,
        "string"
      ]
    ],
    [
      "004facdc",
      "READ",
      [
        "storage",
        "00c9be70",
        null,
        "pointer"
      ]
    ],
    [
      "004facf0",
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
      "004fac84",
      "PARAM",
      [
        "storage",
        "002ac826",
        null,
        "string"
      ]
    ],
    [
      "004facdc",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "004facf0",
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

- 旧版 [`004fac80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fa/004fabbc.md#insn-004fac80) · [`004fad2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fa/004fabbc.md#insn-004fad2c) · [`004fabf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fa/004fabbc.md#insn-004fabf4)
- 新版 [`004fac90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fabcc.md#insn-004fac90) · [`004fad3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fabcc.md#insn-004fad3c) · [`004fac04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fabcc.md#insn-004fac04)

~~~diff
- 004fac80 ["INT_ADD", "register:40f0:8", ["const:4fac80:8", "const:4:8"]]
- 004fac80 ["CALL", null, ["callee:00c593e0:8"]]
+ 004fac90 ["INT_ADD", "register:40f0:8", ["const:4fac90:8", "const:4:8"]]
+ 004fac90 ["CALL", null, ["callee:00c593e0:8"]]
- 004fac80 bytes 34791d94
+ 004fac90 bytes d4791d94
- 004fad2c ["INT_ADD", "register:40f0:8", ["const:4fad2c:8", "const:4:8"]]
- 004fad2c ["CALL", null, ["callee:00c591e0:8"]]
+ 004fad3c ["INT_ADD", "register:40f0:8", ["const:4fad3c:8", "const:4:8"]]
+ 004fad3c ["CALL", null, ["callee:00c591e0:8"]]
- 004fad2c bytes 89781d94
+ 004fad3c bytes 29791d94
- 004fabf4 ["INT_ADD", "register:40f0:8", ["const:4fabf4:8", "const:4:8"]]
- 004fabf4 ["CALL", null, ["callee:00c593e0:8"]]
+ 004fac04 ["INT_ADD", "register:40f0:8", ["const:4fac04:8", "const:4:8"]]
+ 004fac04 ["CALL", null, ["callee:00c593e0:8"]]
- 004fabf4 bytes 57791d94
+ 004fac04 bytes f7791d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6178f0713a9320bb1826b34f72d3cb23"></a>

### [`004fae6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fa/004fae6c.md) → [`004fae7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fae7c.md) _ZN5Botan14Internal_ErrorC1ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00c59ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59ba0.md) [`00c5a8c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a8c0.md) · 呼出先 4件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59150.md)
- 新版 呼出元 2件 [`00c59e30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59e30.md) [`00c5ab50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ab50.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.11% / 新版 91.11%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004faec4",
      "incomplete_value": true,
      "site": "004faec4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004faeb4",
      "incomplete_value": true,
      "site": "004faeb4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004faf00",
      "incomplete_value": true,
      "site": "004faf04",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004faef0",
      "incomplete_value": true,
      "site": "004faef4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004fae9c",
      "incomplete_value": false,
      "site": "004faeac",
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
            "const:c22:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fae8c",
      "incomplete_value": false,
      "site": "004fae9c",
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
            "const:cad:8"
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
      "004fae9c",
      "PARAM",
      [
        "storage",
        "002b0cad",
        null,
        "string"
      ]
    ],
    [
      "004faeb8",
      "READ",
      [
        "storage",
        "00c9be70",
        null,
        "pointer"
      ]
    ],
    [
      "004faec4",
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
      "004fae9c",
      "PARAM",
      [
        "storage",
        "002b0c22",
        null,
        "string"
      ]
    ],
    [
      "004faeb8",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "004faec4",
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

- 旧版 [`004fae8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fa/004fae6c.md#insn-004fae8c) · [`004fae9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fa/004fae6c.md#insn-004fae9c) · [`004faee4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fa/004fae6c.md#insn-004faee4)
- 新版 [`004fae9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fae7c.md#insn-004fae9c) · [`004faeac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fae7c.md#insn-004faeac) · [`004faef4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fae7c.md#insn-004faef4)

~~~diff
- 004fae8c ["COPY", "tmp:0:8", ["const:cad:8"]]
- 004fae8c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 004fae8c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 004fae8c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 004fae9c ["COPY", "tmp:0:8", ["const:c22:8"]]
+ 004fae9c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 004fae9c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 004fae9c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 004fae8c bytes 00b43291
+ 004fae9c bytes 00883091
- 004fae9c ["INT_ADD", "register:40f0:8", ["const:4fae9c:8", "const:4:8"]]
- 004fae9c ["CALL", null, ["callee:00c593e0:8"]]
+ 004faeac ["INT_ADD", "register:40f0:8", ["const:4faeac:8", "const:4:8"]]
+ 004faeac ["CALL", null, ["callee:00c593e0:8"]]
- 004fae9c bytes ad781d94
+ 004faeac bytes 4d791d94
- 004faee4 ["INT_ADD", "register:40f0:8", ["const:4faee4:8", "const:4:8"]]
- 004faee4 ["CALL", null, ["callee:00c591e0:8"]]
+ 004faef4 ["INT_ADD", "register:40f0:8", ["const:4faef4:8", "const:4:8"]]
+ 004faef4 ["CALL", null, ["callee:00c591e0:8"]]
- 004faee4 bytes 1b781d94
+ 004faef4 bytes bb781d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aaaba5e98d844e8392b9e4986717c586"></a>

### [`004faf54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fa/004faf54.md) → [`004faf64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004faf64.md) _ZN5Botan18Invalid_Key_LengthC2ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c59e20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59e20.md) · 呼出先 8件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`00c5a0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a0b0.md) · 呼出先 8件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.20% / 新版 95.20%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 2件

アドレスに依存する影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fb038",
      "incomplete_value": true,
      "site": "004fb044",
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
                "const:1e6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fb028",
      "incomplete_value": true,
      "site": "004fb034",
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
                "const:271:8"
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
      "definition_site": "004fb03c",
      "incomplete_value": true,
      "site": "004fb048",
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
                "const:f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fb02c",
      "incomplete_value": true,
      "site": "004fb038",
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
                "const:f:8"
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
      "definition_site": "004fb0b4",
      "incomplete_value": true,
      "site": "004fb0b8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fb0a4",
      "incomplete_value": true,
      "site": "004fb0a8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "004fb038",
      "READ",
      [
        "storage",
        "002a4271",
        null,
        "string"
      ]
    ],
    [
      "004fb03c",
      "READ",
      [
        "storage",
        "002a4280",
        null,
        "string"
      ]
    ],
    [
      "004fb098",
      "PARAM",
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
      "004fb038",
      "READ",
      [
        "storage",
        "002a41e6",
        null,
        "string"
      ]
    ],
    [
      "004fb03c",
      "READ",
      [
        "storage",
        "002a41f5",
        null,
        "string"
      ]
    ],
    [
      "004fb098",
      "PARAM",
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

- 旧版 [`004fb048`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fa/004faf54.md#insn-004fb048) · [`004fb094`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fa/004faf54.md#insn-004fb094) · [`004fb098`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fa/004faf54.md#insn-004fb098)
- 新版 [`004fb058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004faf64.md#insn-004fb058) · [`004fb0a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004faf64.md#insn-004fb0a4) · [`004fb0a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004faf64.md#insn-004fb0a8)

~~~diff
- 004fb048 ["INT_ADD", "register:40f0:8", ["const:4fb048:8", "const:4:8"]]
- 004fb048 ["CALL", null, ["callee:00c59490:8"]]
+ 004fb058 ["INT_ADD", "register:40f0:8", ["const:4fb058:8", "const:4:8"]]
+ 004fb058 ["CALL", null, ["callee:00c59490:8"]]
- 004fb048 bytes 6e781d94
+ 004fb058 bytes 0e791d94
- 004fb094 ["INT_ADD", "register:40f0:8", ["const:4fb094:8", "const:4:8"]]
- 004fb094 ["CALL", null, ["callee:00c59ab0:8"]]
+ 004fb0a4 ["INT_ADD", "register:40f0:8", ["const:4fb0a4:8", "const:4:8"]]
+ 004fb0a4 ["CALL", null, ["callee:00c59ab0:8"]]
- 004fb094 bytes e3791d94
+ 004fb0a4 bytes 837a1d94
- 004fb098 ["COPY", "register:4040:8", ["const:c9b000:8"]]
+ 004fb0a8 ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 004fb098 bytes 083d0090
+ 004fb0a8 bytes 083d00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7a8e2fb1120fc67f4827d242c51a8512"></a>

### [`004fb1c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fb/004fb1c8.md) → [`004fb1d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb1d8.md) _ZN5Botan17Invalid_IV_LengthC2ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c59e30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59e30.md) · 呼出先 7件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59000.md) [`00c59010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59010.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md)
- 新版 呼出元 1件 [`00c5a0c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a0c0.md) · 呼出先 7件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59290.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.81% / 新版 96.81%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

アドレスに依存する影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fb2b8",
      "incomplete_value": true,
      "site": "004fb2bc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fb2a8",
      "incomplete_value": true,
      "site": "004fb2ac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "kind": "store_value",
    "new": {
      "definition_site": "004fb2ec",
      "incomplete_value": true,
      "site": "004fb2f0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fb2dc",
      "incomplete_value": true,
      "site": "004fb2e0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fb210",
      "incomplete_value": false,
      "site": "004fb21c",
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
            "const:ded:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fb200",
      "incomplete_value": false,
      "site": "004fb20c",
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
            "const:f0c:8"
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
      "004fb210",
      "PARAM",
      [
        "storage",
        "002b4f0c",
        null,
        "string"
      ]
    ],
    [
      "004fb23c",
      "PARAM",
      [
        "storage",
        "002ae995",
        null,
        "string"
      ]
    ],
    [
      "004fb29c",
      "PARAM",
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
      "004fb210",
      "PARAM",
      [
        "storage",
        "002b4ded",
        null,
        "string"
      ]
    ],
    [
      "004fb23c",
      "PARAM",
      [
        "storage",
        "002ae90a",
        null,
        "string"
      ]
    ],
    [
      "004fb29c",
      "PARAM",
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

- 旧版 [`004fb20c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fb/004fb1c8.md#insn-004fb20c) · [`004fb234`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fb/004fb1c8.md#insn-004fb234) · [`004fb298`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fb/004fb1c8.md#insn-004fb298)
- 新版 [`004fb21c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb1d8.md#insn-004fb21c) · [`004fb244`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb1d8.md#insn-004fb244) · [`004fb2a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb1d8.md#insn-004fb2a8)

~~~diff
- 004fb20c ["INT_ADD", "register:40f0:8", ["const:4fb20c:8", "const:4:8"]]
- 004fb20c ["CALL", null, ["callee:00c59290:8"]]
+ 004fb21c ["INT_ADD", "register:40f0:8", ["const:4fb21c:8", "const:4:8"]]
+ 004fb21c ["CALL", null, ["callee:00c59290:8"]]
- 004fb20c bytes 7d771d94
+ 004fb21c bytes 1d781d94
- 004fb234 ["INT_ADD", "register:40f0:8", ["const:4fb234:8", "const:4:8"]]
- 004fb234 ["CALL", null, ["callee:00c592a0:8"]]
+ 004fb244 ["INT_ADD", "register:40f0:8", ["const:4fb244:8", "const:4:8"]]
+ 004fb244 ["CALL", null, ["callee:00c592a0:8"]]
- 004fb234 bytes 77771d94
+ 004fb244 bytes 17781d94
- 004fb298 ["INT_ADD", "register:40f0:8", ["const:4fb298:8", "const:4:8"]]
- 004fb298 ["CALL", null, ["callee:00c59ab0:8"]]
+ 004fb2a8 ["INT_ADD", "register:40f0:8", ["const:4fb2a8:8", "const:4:8"]]
+ 004fb2a8 ["CALL", null, ["callee:00c59ab0:8"]]
- 004fb298 bytes 62791d94
+ 004fb2a8 bytes 027a1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ab8a0251ed45e4ac7d992977cd76a1bc"></a>

### [`004fb3e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fb/004fb3e8.md) → [`004fb3f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb3f8.md) _ZN5Botan11Key_Not_SetC2ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c596e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c596e0.md) · 呼出先 4件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59150.md)
- 新版 呼出元 1件 [`00c59970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59970.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 86.79% / 新版 86.79%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 2件

アドレスに依存する影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fb440",
      "incomplete_value": true,
      "site": "004fb440",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fb430",
      "incomplete_value": true,
      "site": "004fb430",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fb45c",
      "incomplete_value": true,
      "site": "004fb464",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fb44c",
      "incomplete_value": true,
      "site": "004fb454",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fb480",
      "incomplete_value": true,
      "site": "004fb484",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fb470",
      "incomplete_value": true,
      "site": "004fb474",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "004fb418",
      "PARAM",
      [
        "storage",
        "002a9d0d",
        null,
        "string"
      ]
    ],
    [
      "004fb434",
      "READ",
      [
        "storage",
        "00c9be70",
        null,
        "pointer"
      ]
    ],
    [
      "004fb440",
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
      "004fb418",
      "PARAM",
      [
        "storage",
        "002a9c82",
        null,
        "string"
      ]
    ],
    [
      "004fb434",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "004fb440",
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

- 旧版 [`004fb408`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fb/004fb3e8.md#insn-004fb408) · [`004fb418`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fb/004fb3e8.md#insn-004fb418) · [`004fb444`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fb/004fb3e8.md#insn-004fb444)
- 新版 [`004fb418`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb3f8.md#insn-004fb418) · [`004fb428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb3f8.md#insn-004fb428) · [`004fb454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb3f8.md#insn-004fb454)

~~~diff
- 004fb408 ["COPY", "tmp:0:8", ["const:d0d:8"]]
- 004fb408 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 004fb408 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 004fb408 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 004fb418 ["COPY", "tmp:0:8", ["const:c82:8"]]
+ 004fb418 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 004fb418 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 004fb418 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 004fb408 bytes 00343491
+ 004fb418 bytes 00083291
- 004fb418 ["INT_ADD", "register:40f0:8", ["const:4fb418:8", "const:4:8"]]
- 004fb418 ["CALL", null, ["callee:00c593e0:8"]]
+ 004fb428 ["INT_ADD", "register:40f0:8", ["const:4fb428:8", "const:4:8"]]
+ 004fb428 ["CALL", null, ["callee:00c593e0:8"]]
- 004fb418 bytes 4e771d94
+ 004fb428 bytes ee771d94
- 004fb444 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:e78:8"]]
- 004fb444 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004fb454 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:108:8"]]
+ 004fb454 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004fb444 bytes 293d47f9
+ 004fb454 bytes 298540f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d5f71faa4b0735621152218d78565dd2"></a>

### [`004fb4f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fb/004fb4f0.md) → [`004fb500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb500.md) _ZN5Botan16Policy_ViolationC1ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59150.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 86.79% / 新版 86.79%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 2件

アドレスに依存する影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fb548",
      "incomplete_value": true,
      "site": "004fb548",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fb538",
      "incomplete_value": true,
      "site": "004fb538",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fb564",
      "incomplete_value": true,
      "site": "004fb56c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fb554",
      "incomplete_value": true,
      "site": "004fb55c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fb588",
      "incomplete_value": true,
      "site": "004fb58c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fb578",
      "incomplete_value": true,
      "site": "004fb57c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "004fb520",
      "PARAM",
      [
        "storage",
        "002ba36c",
        null,
        "string"
      ]
    ],
    [
      "004fb53c",
      "READ",
      [
        "storage",
        "00c9be70",
        null,
        "pointer"
      ]
    ],
    [
      "004fb548",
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
      "004fb520",
      "PARAM",
      [
        "storage",
        "002ba2c9",
        null,
        "string"
      ]
    ],
    [
      "004fb53c",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "004fb548",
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

- 旧版 [`004fb510`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fb/004fb4f0.md#insn-004fb510) · [`004fb520`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fb/004fb4f0.md#insn-004fb520) · [`004fb54c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fb/004fb4f0.md#insn-004fb54c)
- 新版 [`004fb520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb500.md#insn-004fb520) · [`004fb530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb500.md#insn-004fb530) · [`004fb55c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb500.md#insn-004fb55c)

~~~diff
- 004fb510 ["COPY", "tmp:0:8", ["const:36c:8"]]
- 004fb510 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 004fb510 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 004fb510 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 004fb520 ["COPY", "tmp:0:8", ["const:2c9:8"]]
+ 004fb520 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 004fb520 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 004fb520 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 004fb510 bytes 00b00d91
+ 004fb520 bytes 00240b91
- 004fb520 ["INT_ADD", "register:40f0:8", ["const:4fb520:8", "const:4:8"]]
- 004fb520 ["CALL", null, ["callee:00c593e0:8"]]
+ 004fb530 ["INT_ADD", "register:40f0:8", ["const:4fb530:8", "const:4:8"]]
+ 004fb530 ["CALL", null, ["callee:00c593e0:8"]]
- 004fb520 bytes 0c771d94
+ 004fb530 bytes ac771d94
- 004fb54c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:e78:8"]]
- 004fb54c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004fb55c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:108:8"]]
+ 004fb55c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004fb54c bytes 293d47f9
+ 004fb55c bytes 298540f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ada3df2812b786a31c7418e4a260e7ab"></a>

### [`004fb5f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fb/004fb5f8.md) → [`004fb608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb608.md) _ZN5Botan13PRNG_UnseededC2ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5b020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b020.md) · 呼出先 4件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59150.md)
- 新版 呼出元 1件 [`00c5b2b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b2b0.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.68% / 新版 88.68%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

アドレスに依存する影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fb650",
      "incomplete_value": true,
      "site": "004fb650",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fb640",
      "incomplete_value": true,
      "site": "004fb640",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fb66c",
      "incomplete_value": true,
      "site": "004fb674",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fb65c",
      "incomplete_value": true,
      "site": "004fb664",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fb690",
      "incomplete_value": true,
      "site": "004fb694",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fb680",
      "incomplete_value": true,
      "site": "004fb684",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "004fb644",
      "READ",
      [
        "storage",
        "00c9be70",
        null,
        "pointer"
      ]
    ],
    [
      "004fb650",
      "DATA",
      [
        "storage",
        "00c684c8",
        null,
        "undefined1[40]"
      ]
    ],
    [
      "004fb664",
      "READ",
      [
        "storage",
        "00c9be78",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004fb644",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "004fb650",
      "DATA",
      [
        "storage",
        "00c68758",
        null,
        "undefined1[40]"
      ]
    ],
    [
      "004fb664",
      "READ",
      [
        "storage",
        "00c9c108",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004fb654`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fb/004fb5f8.md#insn-004fb654) · [`004fb674`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fb/004fb5f8.md#insn-004fb674) · [`004fb690`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fb/004fb5f8.md#insn-004fb690)
- 新版 [`004fb664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb608.md#insn-004fb664) · [`004fb684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb608.md#insn-004fb684) · [`004fb6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb608.md#insn-004fb6a0)

~~~diff
- 004fb654 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:e78:8"]]
- 004fb654 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004fb664 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:108:8"]]
+ 004fb664 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004fb654 bytes 293d47f9
+ 004fb664 bytes 298540f9
- 004fb674 ["COPY", "register:4040:8", ["const:c9b000:8"]]
+ 004fb684 ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 004fb674 bytes 083d0090
+ 004fb684 bytes 083d00b0
- 004fb690 ["INT_ADD", "register:40f0:8", ["const:4fb690:8", "const:4:8"]]
- 004fb690 ["CALL", null, ["callee:00c591e0:8"]]
+ 004fb6a0 ["INT_ADD", "register:40f0:8", ["const:4fb6a0:8", "const:4:8"]]
+ 004fb6a0 ["CALL", null, ["callee:00c591e0:8"]]
- 004fb690 bytes 30761d94
+ 004fb6a0 bytes d0761d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a409718a7fdce0146677b25b915dcd7e"></a>

### [`004fb700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fb/004fb700.md) → [`004fb710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb710.md) _ZN5Botan19Algorithm_Not_FoundC2ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a040`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a040.md) · 呼出先 5件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59010.md) [`00c59150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59150.md)
- 新版 呼出元 1件 [`00c5a2d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a2d0.md) · 呼出先 5件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.73% / 新版 88.73%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

アドレスに依存する影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fb784",
      "incomplete_value": true,
      "site": "004fb784",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fb774",
      "incomplete_value": true,
      "site": "004fb774",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fb7ac",
      "incomplete_value": true,
      "site": "004fb7b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fb79c",
      "incomplete_value": true,
      "site": "004fb7a0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fb7cc",
      "incomplete_value": true,
      "site": "004fb7d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fb7bc",
      "incomplete_value": true,
      "site": "004fb7c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004fb730",
      "PARAM",
      [
        "storage",
        "002b1d1e",
        null,
        "string"
      ]
    ],
    [
      "004fb748",
      "PARAM",
      [
        "storage",
        "002b5f9c",
        null,
        null
      ]
    ],
    [
      "004fb770",
      "READ",
      [
        "storage",
        "00c9be70",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004fb730",
      "PARAM",
      [
        "storage",
        "002b1c93",
        null,
        "string"
      ]
    ],
    [
      "004fb748",
      "PARAM",
      [
        "storage",
        "002b5e7d",
        null,
        null
      ]
    ],
    [
      "004fb770",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004fb720`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fb/004fb700.md#insn-004fb720) · [`004fb730`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fb/004fb700.md#insn-004fb730) · [`004fb740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fb/004fb700.md#insn-004fb740)
- 新版 [`004fb730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb710.md#insn-004fb730) · [`004fb740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb710.md#insn-004fb740) · [`004fb750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb710.md#insn-004fb750)

~~~diff
- 004fb720 ["COPY", "tmp:0:8", ["const:d1e:8"]]
- 004fb720 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 004fb720 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 004fb720 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 004fb730 ["COPY", "tmp:0:8", ["const:c93:8"]]
+ 004fb730 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 004fb730 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 004fb730 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 004fb720 bytes 00783491
+ 004fb730 bytes 004c3291
- 004fb730 ["INT_ADD", "register:40f0:8", ["const:4fb730:8", "const:4:8"]]
- 004fb730 ["CALL", null, ["callee:00c593e0:8"]]
+ 004fb740 ["INT_ADD", "register:40f0:8", ["const:4fb740:8", "const:4:8"]]
+ 004fb740 ["CALL", null, ["callee:00c593e0:8"]]
- 004fb730 bytes 88761d94
+ 004fb740 bytes 28771d94
- 004fb740 ["INT_ADD", "register:40f0:8", ["const:4fb740:8", "const:4:8"]]
- 004fb740 ["CALL", null, ["callee:00c592a0:8"]]
+ 004fb750 ["INT_ADD", "register:40f0:8", ["const:4fb750:8", "const:4:8"]]
+ 004fb750 ["CALL", null, ["callee:00c592a0:8"]]
- 004fb740 bytes 34761d94
+ 004fb750 bytes d4761d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c1ebee21d324f0952bbc7c925d7bf0cb"></a>

### [`004fb860`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fb/004fb860.md) → [`004fb870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb870.md) _ZN5Botan17No_Provider_FoundC1ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59010.md) [`00c59150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59150.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.06% / 新版 92.06%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 1件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fb8e4",
      "incomplete_value": true,
      "site": "004fb8e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fb8d4",
      "incomplete_value": true,
      "site": "004fb8d4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fb91c",
      "incomplete_value": true,
      "site": "004fb920",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fb90c",
      "incomplete_value": true,
      "site": "004fb910",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004fb890",
      "incomplete_value": false,
      "site": "004fb8a0",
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
            "const:563:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fb880",
      "incomplete_value": false,
      "site": "004fb890",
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
            "const:67b:8"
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
      "004fb890",
      "PARAM",
      [
        "storage",
        "002a567b",
        null,
        "string"
      ]
    ],
    [
      "004fb8a8",
      "PARAM",
      [
        "storage",
        "002b5f9c",
        null,
        null
      ]
    ],
    [
      "004fb8d0",
      "READ",
      [
        "storage",
        "00c9be70",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004fb890",
      "PARAM",
      [
        "storage",
        "002a5563",
        null,
        "string"
      ]
    ],
    [
      "004fb8a8",
      "PARAM",
      [
        "storage",
        "002b5e7d",
        null,
        null
      ]
    ],
    [
      "004fb8d0",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004fb880`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fb/004fb860.md#insn-004fb880) · [`004fb890`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fb/004fb860.md#insn-004fb890) · [`004fb8a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fb/004fb860.md#insn-004fb8a0)
- 新版 [`004fb890`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb870.md#insn-004fb890) · [`004fb8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb870.md#insn-004fb8a0) · [`004fb8b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb870.md#insn-004fb8b0)

~~~diff
- 004fb880 ["COPY", "tmp:0:8", ["const:67b:8"]]
- 004fb880 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 004fb880 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 004fb880 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 004fb890 ["COPY", "tmp:0:8", ["const:563:8"]]
+ 004fb890 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 004fb890 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 004fb890 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 004fb880 bytes 00ec1991
+ 004fb890 bytes 008c1591
- 004fb890 ["INT_ADD", "register:40f0:8", ["const:4fb890:8", "const:4:8"]]
- 004fb890 ["CALL", null, ["callee:00c593e0:8"]]
+ 004fb8a0 ["INT_ADD", "register:40f0:8", ["const:4fb8a0:8", "const:4:8"]]
+ 004fb8a0 ["CALL", null, ["callee:00c593e0:8"]]
- 004fb890 bytes 30761d94
+ 004fb8a0 bytes d0761d94
- 004fb8a0 ["INT_ADD", "register:40f0:8", ["const:4fb8a0:8", "const:4:8"]]
- 004fb8a0 ["CALL", null, ["callee:00c592a0:8"]]
+ 004fb8b0 ["INT_ADD", "register:40f0:8", ["const:4fb8b0:8", "const:4:8"]]
+ 004fb8b0 ["CALL", null, ["callee:00c592a0:8"]]
- 004fb8a0 bytes dc751d94
+ 004fb8b0 bytes 7c761d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a62b8d88e210cac211d58cfb684a8686"></a>

### [`004fb9a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fb/004fb9a0.md) → [`004fb9b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb9b0.md) _ZN5Botan18Provider_Not_FoundC1ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a810`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a810.md) · 呼出先 6件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59010.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md)
- 新版 呼出元 1件 [`00c5aaa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aaa0.md) · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.31% / 新版 92.31%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 2件

アドレスに依存する影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fba64",
      "incomplete_value": true,
      "site": "004fba64",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fba54",
      "incomplete_value": true,
      "site": "004fba54",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fba8c",
      "incomplete_value": true,
      "site": "004fba90",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fba7c",
      "incomplete_value": true,
      "site": "004fba80",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "ordinal": 23,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fbabc",
      "incomplete_value": true,
      "site": "004fbac0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fbaac",
      "incomplete_value": true,
      "site": "004fbab0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "004fb9f0",
      "PARAM",
      [
        "storage",
        "002ac8c0",
        null,
        "string"
      ]
    ],
    [
      "004fba50",
      "READ",
      [
        "storage",
        "00c9be70",
        null,
        "pointer"
      ]
    ],
    [
      "004fba64",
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
      "004fb9f0",
      "PARAM",
      [
        "storage",
        "002ac835",
        null,
        "string"
      ]
    ],
    [
      "004fba50",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "004fba64",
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

- 旧版 [`004fb9d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fb/004fb9a0.md#insn-004fb9d8) · [`004fb9e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fb/004fb9a0.md#insn-004fb9e8) · [`004fba70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fb/004fb9a0.md#insn-004fba70)
- 新版 [`004fb9e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb9b0.md#insn-004fb9e8) · [`004fb9f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb9b0.md#insn-004fb9f8) · [`004fba80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb9b0.md#insn-004fba80)

~~~diff
- 004fb9d8 ["INT_ADD", "register:40f0:8", ["const:4fb9d8:8", "const:4:8"]]
- 004fb9d8 ["CALL", null, ["callee:00c593e0:8"]]
+ 004fb9e8 ["INT_ADD", "register:40f0:8", ["const:4fb9e8:8", "const:4:8"]]
+ 004fb9e8 ["CALL", null, ["callee:00c593e0:8"]]
- 004fb9d8 bytes de751d94
+ 004fb9e8 bytes 7e761d94
- 004fb9e8 ["INT_ADD", "register:40f0:8", ["const:4fb9e8:8", "const:4:8"]]
- 004fb9e8 ["CALL", null, ["callee:00c592a0:8"]]
+ 004fb9f8 ["INT_ADD", "register:40f0:8", ["const:4fb9f8:8", "const:4:8"]]
+ 004fb9f8 ["CALL", null, ["callee:00c592a0:8"]]
- 004fb9e8 bytes 8a751d94
+ 004fb9f8 bytes 2a761d94
- 004fba70 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:90:8"]]
- 004fba70 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004fba80 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:320:8"]]
+ 004fba80 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004fba70 bytes 084940f9
+ 004fba80 bytes 089141f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eaac58fcaa295af22c1a45c38fe133ac"></a>

### [`004fbb68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fb/004fbb68.md) → [`004fbb78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fbb78.md) _ZN5Botan22Invalid_Algorithm_NameC2ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a340.md) · 呼出先 4件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59150.md) [`00c59820`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59820.md)
- 新版 呼出元 1件 [`00c5a5d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a5d0.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md) [`00c59ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59ab0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.74% / 新版 94.74%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fbbc8",
      "incomplete_value": true,
      "site": "004fbbcc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fbbb8",
      "incomplete_value": true,
      "site": "004fbbbc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "kind": "store_value",
    "new": {
      "definition_site": "004fbbe4",
      "incomplete_value": true,
      "site": "004fbbe8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fbbd4",
      "incomplete_value": true,
      "site": "004fbbd8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fbb94",
      "incomplete_value": false,
      "site": "004fbba4",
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
            "const:9b8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fbb84",
      "incomplete_value": false,
      "site": "004fbb94",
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
            "const:a43:8"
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
      "004fbb94",
      "PARAM",
      [
        "storage",
        "002afa43",
        null,
        "string"
      ]
    ],
    [
      "004fbbac",
      "PARAM",
      [
        "storage",
        "002a654a",
        null,
        "string"
      ]
    ],
    [
      "004fbbc0",
      "READ",
      [
        "storage",
        "00c9be00",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004fbb94",
      "PARAM",
      [
        "storage",
        "002af9b8",
        null,
        "string"
      ]
    ],
    [
      "004fbbac",
      "PARAM",
      [
        "storage",
        "002a6432",
        null,
        "string"
      ]
    ],
    [
      "004fbbc0",
      "READ",
      [
        "storage",
        "00c9c090",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004fbb84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fb/004fbb68.md#insn-004fbb84) · [`004fbb94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fb/004fbb68.md#insn-004fbb94) · [`004fbba8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fb/004fbb68.md#insn-004fbba8)
- 新版 [`004fbb94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fbb78.md#insn-004fbb94) · [`004fbba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fbb78.md#insn-004fbba4) · [`004fbbb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fbb78.md#insn-004fbbb8)

~~~diff
- 004fbb84 ["COPY", "tmp:0:8", ["const:a43:8"]]
- 004fbb84 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 004fbb84 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 004fbb84 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 004fbb94 ["COPY", "tmp:0:8", ["const:9b8:8"]]
+ 004fbb94 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 004fbb94 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 004fbb94 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 004fbb84 bytes 000c2991
+ 004fbb94 bytes 00e02691
- 004fbb94 ["INT_ADD", "register:40f0:8", ["const:4fbb94:8", "const:4:8"]]
- 004fbb94 ["CALL", null, ["callee:00c593e0:8"]]
+ 004fbba4 ["INT_ADD", "register:40f0:8", ["const:4fbba4:8", "const:4:8"]]
+ 004fbba4 ["CALL", null, ["callee:00c593e0:8"]]
- 004fbb94 bytes 6f751d94
+ 004fbba4 bytes 0f761d94
- 004fbba8 ["INT_ADD", "register:40f0:8", ["const:4fbba8:8", "const:4:8"]]
- 004fbba8 ["CALL", null, ["callee:00c59ab0:8"]]
+ 004fbbb8 ["INT_ADD", "register:40f0:8", ["const:4fbbb8:8", "const:4:8"]]
+ 004fbbb8 ["CALL", null, ["callee:00c59ab0:8"]]
- 004fbba8 bytes 1e771d94
+ 004fbbb8 bytes be771d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c29f739df6658877cba2ae5e7d7d1f60"></a>

### [`004fbc2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fb/004fbc2c.md) → [`004fbc3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fbc3c.md) _ZN5Botan14Encoding_ErrorC2ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c598d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c598d0.md) · 呼出先 4件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59150.md) [`00c59820`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59820.md)
- 新版 呼出元 1件 [`00c59b60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59b60.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md) [`00c59ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59ab0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.74% / 新版 94.74%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fbc8c",
      "incomplete_value": true,
      "site": "004fbc90",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fbc7c",
      "incomplete_value": true,
      "site": "004fbc80",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "kind": "store_value",
    "new": {
      "definition_site": "004fbca8",
      "incomplete_value": true,
      "site": "004fbcac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fbc98",
      "incomplete_value": true,
      "site": "004fbc9c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fbc58",
      "incomplete_value": false,
      "site": "004fbc68",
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
            "const:d0d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fbc48",
      "incomplete_value": false,
      "site": "004fbc58",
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
            "const:d98:8"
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
      "004fbc58",
      "PARAM",
      [
        "storage",
        "002a8d98",
        null,
        "string"
      ]
    ],
    [
      "004fbc70",
      "PARAM",
      [
        "storage",
        "002a654a",
        null,
        "string"
      ]
    ],
    [
      "004fbc84",
      "READ",
      [
        "storage",
        "00c9be00",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004fbc58",
      "PARAM",
      [
        "storage",
        "002a8d0d",
        null,
        "string"
      ]
    ],
    [
      "004fbc70",
      "PARAM",
      [
        "storage",
        "002a6432",
        null,
        "string"
      ]
    ],
    [
      "004fbc84",
      "READ",
      [
        "storage",
        "00c9c090",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004fbc48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fb/004fbc2c.md#insn-004fbc48) · [`004fbc58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fb/004fbc2c.md#insn-004fbc58) · [`004fbc6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fb/004fbc2c.md#insn-004fbc6c)
- 新版 [`004fbc58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fbc3c.md#insn-004fbc58) · [`004fbc68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fbc3c.md#insn-004fbc68) · [`004fbc7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fbc3c.md#insn-004fbc7c)

~~~diff
- 004fbc48 ["COPY", "tmp:0:8", ["const:d98:8"]]
- 004fbc48 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 004fbc48 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 004fbc48 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 004fbc58 ["COPY", "tmp:0:8", ["const:d0d:8"]]
+ 004fbc58 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 004fbc58 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 004fbc58 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 004fbc48 bytes 00603691
+ 004fbc58 bytes 00343491
- 004fbc58 ["INT_ADD", "register:40f0:8", ["const:4fbc58:8", "const:4:8"]]
- 004fbc58 ["CALL", null, ["callee:00c593e0:8"]]
+ 004fbc68 ["INT_ADD", "register:40f0:8", ["const:4fbc68:8", "const:4:8"]]
+ 004fbc68 ["CALL", null, ["callee:00c593e0:8"]]
- 004fbc58 bytes 3e751d94
+ 004fbc68 bytes de751d94
- 004fbc6c ["INT_ADD", "register:40f0:8", ["const:4fbc6c:8", "const:4:8"]]
- 004fbc6c ["CALL", null, ["callee:00c59ab0:8"]]
+ 004fbc7c ["INT_ADD", "register:40f0:8", ["const:4fbc7c:8", "const:4:8"]]
+ 004fbc7c ["CALL", null, ["callee:00c59ab0:8"]]
- 004fbc6c bytes ed761d94
+ 004fbc7c bytes 8d771d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e0d52b5b2456271d26a9f341ab313143"></a>

### [`004fbcf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fb/004fbcf0.md) → [`004fbd00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fbd00.md) _ZN5Botan14Decoding_ErrorC1ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPKc

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5ae90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5ae90.md) · 呼出先 5件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59010.md) [`00c59150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59150.md) [`00c59820`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59820.md)
- 新版 呼出元 1件 [`00c5b120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b120.md) · 呼出先 5件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md) [`00c59ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59ab0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.63% / 新版 98.63%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

アドレスに依存する影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fbda4",
      "incomplete_value": true,
      "site": "004fbda8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fbd94",
      "incomplete_value": true,
      "site": "004fbd98",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "kind": "store_value",
    "new": {
      "definition_site": "004fbdd0",
      "incomplete_value": true,
      "site": "004fbdd4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fbdc0",
      "incomplete_value": true,
      "site": "004fbdc4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004fbd88",
      "incomplete_value": false,
      "site": "004fbd94",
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
            "const:432:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fbd78",
      "incomplete_value": false,
      "site": "004fbd84",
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
            "const:54a:8"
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
      "004fbd88",
      "PARAM",
      [
        "storage",
        "002a654a",
        null,
        "string"
      ]
    ],
    [
      "004fbd9c",
      "READ",
      [
        "storage",
        "00c9be00",
        null,
        "pointer"
      ]
    ],
    [
      "004fbda8",
      "DATA",
      [
        "storage",
        "00c684f0",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "004fbd88",
      "PARAM",
      [
        "storage",
        "002a6432",
        null,
        "string"
      ]
    ],
    [
      "004fbd9c",
      "READ",
      [
        "storage",
        "00c9c090",
        null,
        "pointer"
      ]
    ],
    [
      "004fbda8",
      "DATA",
      [
        "storage",
        "00c68780",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004fbd84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fb/004fbcf0.md#insn-004fbd84) · [`004fbd88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fb/004fbcf0.md#insn-004fbd88) · [`004fbdb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fb/004fbcf0.md#insn-004fbdb4)
- 新版 [`004fbd94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fbd00.md#insn-004fbd94) · [`004fbd98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fbd00.md#insn-004fbd98) · [`004fbdc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fbd00.md#insn-004fbdc4)

~~~diff
- 004fbd84 ["INT_ADD", "register:40f0:8", ["const:4fbd84:8", "const:4:8"]]
- 004fbd84 ["CALL", null, ["callee:00c59ab0:8"]]
+ 004fbd94 ["INT_ADD", "register:40f0:8", ["const:4fbd94:8", "const:4:8"]]
+ 004fbd94 ["CALL", null, ["callee:00c59ab0:8"]]
- 004fbd84 bytes a7761d94
+ 004fbd94 bytes 47771d94
- 004fbd88 ["COPY", "register:4040:8", ["const:c9b000:8"]]
+ 004fbd98 ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 004fbd88 bytes 083d0090
+ 004fbd98 bytes 083d00b0
- 004fbdb4 ["INT_ADD", "register:40f0:8", ["const:4fbdb4:8", "const:4:8"]]
- 004fbdb4 ["CALL", null, ["callee:00c591e0:8"]]
+ 004fbdc4 ["INT_ADD", "register:40f0:8", ["const:4fbdc4:8", "const:4:8"]]
+ 004fbdc4 ["CALL", null, ["callee:00c591e0:8"]]
- 004fbdb4 bytes 67741d94
+ 004fbdc4 bytes 07751d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b67b13054093b89f0ea4672d94dfdeba"></a>

### [`004fbe94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fb/004fbe94.md) → [`004fbea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fbea4.md) _ZN5Botan17Integrity_FailureC1ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59150.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.11% / 新版 91.11%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fbeec",
      "incomplete_value": true,
      "site": "004fbeec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fbedc",
      "incomplete_value": true,
      "site": "004fbedc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fbf28",
      "incomplete_value": true,
      "site": "004fbf2c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fbf18",
      "incomplete_value": true,
      "site": "004fbf1c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004fbec4",
      "incomplete_value": false,
      "site": "004fbed4",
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
            "const:670:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fbeb4",
      "incomplete_value": false,
      "site": "004fbec4",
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
            "const:788:8"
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
      "004fbec4",
      "PARAM",
      [
        "storage",
        "002a6788",
        null,
        "string"
      ]
    ],
    [
      "004fbee0",
      "READ",
      [
        "storage",
        "00c9be70",
        null,
        "pointer"
      ]
    ],
    [
      "004fbeec",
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
      "004fbec4",
      "PARAM",
      [
        "storage",
        "002a6670",
        null,
        "string"
      ]
    ],
    [
      "004fbee0",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "004fbeec",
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

- 旧版 [`004fbeb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fb/004fbe94.md#insn-004fbeb4) · [`004fbec4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fb/004fbe94.md#insn-004fbec4) · [`004fbf0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fb/004fbe94.md#insn-004fbf0c)
- 新版 [`004fbec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fbea4.md#insn-004fbec4) · [`004fbed4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fbea4.md#insn-004fbed4) · [`004fbf1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fbea4.md#insn-004fbf1c)

~~~diff
- 004fbeb4 ["COPY", "tmp:0:8", ["const:788:8"]]
- 004fbeb4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 004fbeb4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 004fbeb4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 004fbec4 ["COPY", "tmp:0:8", ["const:670:8"]]
+ 004fbec4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 004fbec4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 004fbec4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 004fbeb4 bytes 00201e91
+ 004fbec4 bytes 00c01991
- 004fbec4 ["INT_ADD", "register:40f0:8", ["const:4fbec4:8", "const:4:8"]]
- 004fbec4 ["CALL", null, ["callee:00c593e0:8"]]
+ 004fbed4 ["INT_ADD", "register:40f0:8", ["const:4fbed4:8", "const:4:8"]]
+ 004fbed4 ["CALL", null, ["callee:00c593e0:8"]]
- 004fbec4 bytes a3741d94
+ 004fbed4 bytes 43751d94
- 004fbf0c ["INT_ADD", "register:40f0:8", ["const:4fbf0c:8", "const:4:8"]]
- 004fbf0c ["CALL", null, ["callee:00c591e0:8"]]
+ 004fbf1c ["INT_ADD", "register:40f0:8", ["const:4fbf1c:8", "const:4:8"]]
+ 004fbf1c ["CALL", null, ["callee:00c591e0:8"]]
- 004fbf0c bytes 11741d94
+ 004fbf1c bytes b1741d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-59dbfcf7af795f7fc3a1440b3fd5cebb"></a>

### [`004fbf7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fb/004fbf7c.md) → [`004fbf8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fbf8c.md) _ZN5Botan11Invalid_OIDC2ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c59880`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59880.md) · 呼出先 4件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59150.md) [`00c59820`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59820.md)
- 新版 呼出元 1件 [`00c59b10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59b10.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md) [`00c59ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59ab0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.08% / 新版 96.08%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fbff0",
      "incomplete_value": true,
      "site": "004fbff4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fbfe0",
      "incomplete_value": true,
      "site": "004fbfe4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "kind": "store_value",
    "new": {
      "definition_site": "004fc010",
      "incomplete_value": true,
      "site": "004fc014",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fc000",
      "incomplete_value": true,
      "site": "004fc004",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fc02c",
      "incomplete_value": true,
      "site": "004fc030",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fc01c",
      "incomplete_value": true,
      "site": "004fc020",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "004fbfa8",
      "PARAM",
      [
        "storage",
        "002ba37f",
        null,
        "string"
      ]
    ],
    [
      "004fbfd4",
      "PARAM",
      [
        "storage",
        "002a654a",
        null,
        "string"
      ]
    ],
    [
      "004fbfe8",
      "READ",
      [
        "storage",
        "00c9be00",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004fbfa8",
      "PARAM",
      [
        "storage",
        "002ba2dc",
        null,
        "string"
      ]
    ],
    [
      "004fbfd4",
      "PARAM",
      [
        "storage",
        "002a6432",
        null,
        "string"
      ]
    ],
    [
      "004fbfe8",
      "READ",
      [
        "storage",
        "00c9c090",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004fbf98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fb/004fbf7c.md#insn-004fbf98) · [`004fbfa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fb/004fbf7c.md#insn-004fbfa8) · [`004fbfd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fb/004fbf7c.md#insn-004fbfd0)
- 新版 [`004fbfa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fbf8c.md#insn-004fbfa8) · [`004fbfb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fbf8c.md#insn-004fbfb8) · [`004fbfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fbf8c.md#insn-004fbfe0)

~~~diff
- 004fbf98 ["COPY", "tmp:0:8", ["const:37f:8"]]
- 004fbf98 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 004fbf98 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 004fbf98 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 004fbfa8 ["COPY", "tmp:0:8", ["const:2dc:8"]]
+ 004fbfa8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 004fbfa8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 004fbfa8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 004fbf98 bytes 00fc0d91
+ 004fbfa8 bytes 00700b91
- 004fbfa8 ["INT_ADD", "register:40f0:8", ["const:4fbfa8:8", "const:4:8"]]
- 004fbfa8 ["CALL", null, ["callee:00c593e0:8"]]
+ 004fbfb8 ["INT_ADD", "register:40f0:8", ["const:4fbfb8:8", "const:4:8"]]
+ 004fbfb8 ["CALL", null, ["callee:00c593e0:8"]]
- 004fbfa8 bytes 6a741d94
+ 004fbfb8 bytes 0a751d94
- 004fbfd0 ["INT_ADD", "register:40f0:8", ["const:4fbfd0:8", "const:4:8"]]
- 004fbfd0 ["CALL", null, ["callee:00c59ab0:8"]]
+ 004fbfe0 ["INT_ADD", "register:40f0:8", ["const:4fbfe0:8", "const:4:8"]]
+ 004fbfe0 ["CALL", null, ["callee:00c59ab0:8"]]
- 004fbfd0 bytes 14761d94
+ 004fbfe0 bytes b4761d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-14a33c393d8b6b6eb169befc09948fbb"></a>

### [`004fc08c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fc/004fc08c.md) → [`004fc09c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fc09c.md) _ZN5Botan15Stream_IO_ErrorC2ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c59850`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59850.md) · 呼出先 4件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59150.md)
- 新版 呼出元 1件 [`00c59ae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59ae0.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.11% / 新版 91.11%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fc0e4",
      "incomplete_value": true,
      "site": "004fc0e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fc0d4",
      "incomplete_value": true,
      "site": "004fc0d4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fc120",
      "incomplete_value": true,
      "site": "004fc124",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fc110",
      "incomplete_value": true,
      "site": "004fc114",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004fc0bc",
      "incomplete_value": false,
      "site": "004fc0cc",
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
            "const:df8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fc0ac",
      "incomplete_value": false,
      "site": "004fc0bc",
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
            "const:f17:8"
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
      "004fc0bc",
      "PARAM",
      [
        "storage",
        "002b4f17",
        null,
        "string"
      ]
    ],
    [
      "004fc0d8",
      "READ",
      [
        "storage",
        "00c9be70",
        null,
        "pointer"
      ]
    ],
    [
      "004fc0e4",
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
      "004fc0bc",
      "PARAM",
      [
        "storage",
        "002b4df8",
        null,
        "string"
      ]
    ],
    [
      "004fc0d8",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "004fc0e4",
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

- 旧版 [`004fc0ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fc/004fc08c.md#insn-004fc0ac) · [`004fc0bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fc/004fc08c.md#insn-004fc0bc) · [`004fc104`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fc/004fc08c.md#insn-004fc104)
- 新版 [`004fc0bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fc09c.md#insn-004fc0bc) · [`004fc0cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fc09c.md#insn-004fc0cc) · [`004fc114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fc09c.md#insn-004fc114)

~~~diff
- 004fc0ac ["COPY", "tmp:0:8", ["const:f17:8"]]
- 004fc0ac ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 004fc0ac ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 004fc0ac ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 004fc0bc ["COPY", "tmp:0:8", ["const:df8:8"]]
+ 004fc0bc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 004fc0bc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 004fc0bc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 004fc0ac bytes 005c3c91
+ 004fc0bc bytes 00e03791
- 004fc0bc ["INT_ADD", "register:40f0:8", ["const:4fc0bc:8", "const:4:8"]]
- 004fc0bc ["CALL", null, ["callee:00c593e0:8"]]
+ 004fc0cc ["INT_ADD", "register:40f0:8", ["const:4fc0cc:8", "const:4:8"]]
+ 004fc0cc ["CALL", null, ["callee:00c593e0:8"]]
- 004fc0bc bytes 25741d94
+ 004fc0cc bytes c5741d94
- 004fc104 ["INT_ADD", "register:40f0:8", ["const:4fc104:8", "const:4:8"]]
- 004fc104 ["CALL", null, ["callee:00c591e0:8"]]
+ 004fc114 ["INT_ADD", "register:40f0:8", ["const:4fc114:8", "const:4:8"]]
+ 004fc114 ["CALL", null, ["callee:00c591e0:8"]]
- 004fc104 bytes 93731d94
+ 004fc114 bytes 33741d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8c9ee14c4fd82e78b41f78b673e5e04d"></a>

### [`004fc174`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fc/004fc174.md) → [`004fc184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fc184.md) _ZN5Botan17Self_Test_FailureC1ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59150.md) [`00c5a8c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a8c0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md) [`00c5ab50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ab50.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.88% / 新版 96.88%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fc1d8",
      "incomplete_value": true,
      "site": "004fc1dc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fc1c8",
      "incomplete_value": true,
      "site": "004fc1cc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004fc1a0",
      "incomplete_value": false,
      "site": "004fc1b0",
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
            "const:cb8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fc190",
      "incomplete_value": false,
      "site": "004fc1a0",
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
            "const:d43:8"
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
      "004fc1a0",
      "PARAM",
      [
        "storage",
        "002b1d43",
        null,
        "string"
      ]
    ],
    [
      "004fc1d4",
      "READ",
      [
        "storage",
        "00c9c150",
        null,
        "pointer"
      ]
    ],
    [
      "004fc1dc",
      "DATA",
      [
        "storage",
        "00c68798",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "004fc1a0",
      "PARAM",
      [
        "storage",
        "002b1cb8",
        null,
        "string"
      ]
    ],
    [
      "004fc1d4",
      "READ",
      [
        "storage",
        "00c9c3e0",
        null,
        "pointer"
      ]
    ],
    [
      "004fc1dc",
      "DATA",
      [
        "storage",
        "00c68a28",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004fc190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fc/004fc174.md#insn-004fc190) · [`004fc1a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fc/004fc174.md#insn-004fc1a0) · [`004fc1bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fc/004fc174.md#insn-004fc1bc)
- 新版 [`004fc1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fc184.md#insn-004fc1a0) · [`004fc1b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fc184.md#insn-004fc1b0) · [`004fc1cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fc184.md#insn-004fc1cc)

~~~diff
- 004fc190 ["COPY", "tmp:0:8", ["const:d43:8"]]
- 004fc190 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 004fc190 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 004fc190 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 004fc1a0 ["COPY", "tmp:0:8", ["const:cb8:8"]]
+ 004fc1a0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 004fc1a0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 004fc1a0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 004fc190 bytes 000c3591
+ 004fc1a0 bytes 00e03291
- 004fc1a0 ["INT_ADD", "register:40f0:8", ["const:4fc1a0:8", "const:4:8"]]
- 004fc1a0 ["CALL", null, ["callee:00c593e0:8"]]
+ 004fc1b0 ["INT_ADD", "register:40f0:8", ["const:4fc1b0:8", "const:4:8"]]
+ 004fc1b0 ["CALL", null, ["callee:00c593e0:8"]]
- 004fc1a0 bytes ec731d94
+ 004fc1b0 bytes 8c741d94
- 004fc1bc ["INT_ADD", "register:40f0:8", ["const:4fc1bc:8", "const:4:8"]]
- 004fc1bc ["CALL", null, ["callee:00c591e0:8"]]
+ 004fc1cc ["INT_ADD", "register:40f0:8", ["const:4fc1cc:8", "const:4:8"]]
+ 004fc1cc ["CALL", null, ["callee:00c591e0:8"]]
- 004fc1bc bytes 65731d94
+ 004fc1cc bytes 05741d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9a5b2de48262d321c86b07c595bcc4db"></a>

### [`004fc220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fc/004fc220.md) → [`004fc230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fc230.md) _ZN5Botan15Not_ImplementedC2ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a580`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a580.md) · 呼出先 1件 [`00c59820`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59820.md)
- 新版 呼出元 1件 [`00c5a810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a810.md) · 呼出先 1件 [`00c59ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59ab0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.33% / 新版 93.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fc258",
      "incomplete_value": true,
      "site": "004fc25c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fc248",
      "incomplete_value": true,
      "site": "004fc24c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004fc244",
      "incomplete_value": false,
      "site": "004fc24c",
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
            "const:9d1:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fc234",
      "incomplete_value": false,
      "site": "004fc23c",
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
            "const:a5c:8"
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
      "004fc244",
      "PARAM",
      [
        "storage",
        "002afa5c",
        null,
        "string"
      ]
    ],
    [
      "004fc254",
      "READ",
      [
        "storage",
        "00c9c158",
        null,
        "pointer"
      ]
    ],
    [
      "004fc25c",
      "DATA",
      [
        "storage",
        "00c687c0",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "004fc244",
      "PARAM",
      [
        "storage",
        "002af9d1",
        null,
        "string"
      ]
    ],
    [
      "004fc254",
      "READ",
      [
        "storage",
        "00c9c3e8",
        null,
        "pointer"
      ]
    ],
    [
      "004fc25c",
      "DATA",
      [
        "storage",
        "00c68a50",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004fc23c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fc/004fc220.md#insn-004fc23c) · [`004fc234`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fc/004fc220.md#insn-004fc234) · [`004fc244`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fc/004fc220.md#insn-004fc244)
- 新版 [`004fc24c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fc230.md#insn-004fc24c) · [`004fc244`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fc230.md#insn-004fc244) · [`004fc254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fc230.md#insn-004fc254)

~~~diff
- 004fc23c ["INT_ADD", "register:40f0:8", ["const:4fc23c:8", "const:4:8"]]
- 004fc23c ["CALL", null, ["callee:00c59ab0:8"]]
+ 004fc24c ["INT_ADD", "register:40f0:8", ["const:4fc24c:8", "const:4:8"]]
+ 004fc24c ["CALL", null, ["callee:00c59ab0:8"]]
- 004fc23c bytes 79751d94
+ 004fc24c bytes 19761d94
- 004fc234 ["COPY", "tmp:0:8", ["const:a5c:8"]]
- 004fc234 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 004fc234 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 004fc234 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 004fc244 ["COPY", "tmp:0:8", ["const:9d1:8"]]
+ 004fc244 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 004fc244 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 004fc244 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 004fc234 bytes 21702991
+ 004fc244 bytes 21442791
- 004fc244 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:158:8"]]
- 004fc244 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004fc254 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:3e8:8"]]
+ 004fc254 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004fc244 bytes 08ad40f9
+ 004fc254 bytes 08f541f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6514808de153d8c1c75174decb59517d"></a>

### [`004fc25c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fc/004fc25c.md) → [`004fc26c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fc26c.md) _ZN5Botan19get_files_recursiveERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a8d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a8d0.md) · 呼出先 20件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`0053a27c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053a/0053a27c.md) [`0053a414`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053a/0053a414.md)
- 新版 呼出元 1件 [`00c5ab60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ab60.md) · 呼出先 20件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`0053a28c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053a28c.md) [`0053a424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053a424.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 99.11% / 新版 99.11%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004fc490",
      "incomplete_value": false,
      "site": "004fc490",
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
            "const:678:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fc480",
      "incomplete_value": false,
      "site": "004fc480",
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
            "const:3e8:8"
          ]
        ]
      ]
    },
    "ordinal": 36,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fc4a4",
      "incomplete_value": true,
      "site": "004fc4a4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:3f0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fc494",
      "incomplete_value": true,
      "site": "004fc494",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:160:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 38,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004fc490",
      "DATA",
      [
        "storage",
        "00c6b3e8",
        null,
        "undefined *"
      ]
    ],
    [
      "004fc4a0",
      "READ",
      [
        "storage",
        "00c9c160",
        null,
        "pointer"
      ]
    ],
    [
      "004fc7fc",
      "READ",
      [
        "storage",
        "00c6b418",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004fc490",
      "DATA",
      [
        "storage",
        "00c6b678",
        null,
        "undefined *"
      ]
    ],
    [
      "004fc4a0",
      "READ",
      [
        "storage",
        "00c9c3f0",
        null,
        "pointer"
      ]
    ],
    [
      "004fc7fc",
      "READ",
      [
        "storage",
        "00c6b6a8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004fc470`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fc/004fc25c.md#insn-004fc470) · [`004fc490`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fc/004fc25c.md#insn-004fc490) · [`004fc4a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fc/004fc25c.md#insn-004fc4a4)
- 新版 [`004fc480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fc26c.md#insn-004fc480) · [`004fc4a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fc26c.md#insn-004fc4a0) · [`004fc4b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fc26c.md#insn-004fc4b4)

~~~diff
- 004fc470 ["INT_ADD", "register:40f0:8", ["const:4fc470:8", "const:4:8"]]
- 004fc470 ["CALL", null, ["callee:00c5ab70:8"]]
+ 004fc480 ["INT_ADD", "register:40f0:8", ["const:4fc480:8", "const:4:8"]]
+ 004fc480 ["CALL", null, ["callee:00c5ab70:8"]]
- 004fc470 bytes 1c791d94
+ 004fc480 bytes bc791d94
- 004fc490 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:160:8"]]
- 004fc490 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004fc4a0 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:3f0:8"]]
+ 004fc4a0 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004fc490 bytes 29b140f9
+ 004fc4a0 bytes 29f941f9
- 004fc4a4 ["INT_ADD", "register:40f0:8", ["const:4fc4a4:8", "const:4:8"]]
- 004fc4a4 ["CALL", null, ["callee:00c5ab80:8"]]
+ 004fc4b4 ["INT_ADD", "register:40f0:8", ["const:4fc4b4:8", "const:4:8"]]
+ 004fc4b4 ["CALL", null, ["callee:00c5ab80:8"]]
- 004fc4a4 bytes 13791d94
+ 004fc4b4 bytes b3791d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-26d9065120e825691549e42e592922c2"></a>

### [`004fcad4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fc/004fcad4.md) → [`004fcae4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fcae4.md) _ZN5Botan15allocate_memoryEmm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a910`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a910.md) · 呼出先 5件 [`00c38c34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38c34.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md) [`00c59ad0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59ad0.md) [`00c59ae0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59ae0.md)
- 新版 呼出元 1件 [`00c5aba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aba0.md) · 呼出先 5件 [`00c38eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38eb8.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c59d60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59d60.md) [`00c59d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59d70.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 88.89% / 新版 88.89%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004fcb20",
      "incomplete_value": true,
      "site": "004fcb28",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004fcb10",
      "incomplete_value": true,
      "site": "004fcb18",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 3,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004fcb24",
      "incomplete_value": true,
      "site": "004fcb28",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004fcb14",
      "incomplete_value": true,
      "site": "004fcb18",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "004fcb20",
      "READ",
      [
        "storage",
        "00c9be88",
        null,
        "pointer"
      ]
    ],
    [
      "004fcb20",
      "PARAM",
      [
        "storage",
        "00c97738",
        "_ZTISt9bad_alloc",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "004fcb24",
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
      "004fcb20",
      "READ",
      [
        "storage",
        "00c9c118",
        null,
        "pointer"
      ]
    ],
    [
      "004fcb20",
      "PARAM",
      [
        "storage",
        "00c979c8",
        "_ZTISt9bad_alloc",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "004fcb24",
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

- 旧版 [`004fcb08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fc/004fcad4.md#insn-004fcb08) · [`004fcb18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fc/004fcad4.md#insn-004fcb18) · [`004fcae0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fc/004fcad4.md#insn-004fcae0)
- 新版 [`004fcb18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fcae4.md#insn-004fcb18) · [`004fcb28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fcae4.md#insn-004fcb28) · [`004fcaf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fcae4.md#insn-004fcaf0)

~~~diff
- 004fcb08 ["COPY", "register:4010:8", ["const:c9b000:8"]]
+ 004fcb18 ["COPY", "register:4010:8", ["const:c9c000:8"]]
- 004fcb08 bytes e23c00f0
+ 004fcb18 bytes 023d0090
- 004fcb18 ["INT_ADD", "register:40f0:8", ["const:4fcb18:8", "const:4:8"]]
- 004fcb18 ["CALL", null, ["callee:00c59240:8"]]
+ 004fcb28 ["INT_ADD", "register:40f0:8", ["const:4fcb28:8", "const:4:8"]]
+ 004fcb28 ["CALL", null, ["callee:00c59240:8"]]
- 004fcb18 bytes 26711d94
+ 004fcb28 bytes c6711d94
- 004fcae0 ["INT_ADD", "register:40f0:8", ["const:4fcae0:8", "const:4:8"]]
- 004fcae0 ["CALL", null, ["callee:00c59d60:8"]]
+ 004fcaf0 ["INT_ADD", "register:40f0:8", ["const:4fcaf0:8", "const:4:8"]]
+ 004fcaf0 ["CALL", null, ["callee:00c59d60:8"]]
- 004fcae0 bytes fc731d94
+ 004fcaf0 bytes 9c741d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7a352e768e66878b8c80579b8d4720bf"></a>

### [`004fcb1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fc/004fcb1c.md) → [`004fcb2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fcb2c.md) _ZN5Botan17deallocate_memoryEPvmm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a920`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a920.md) · 呼出先 2件 [`00c59700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59700.md) [`0112b058`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0112b/0112b058.md)
- 新版 呼出元 1件 [`00c5abb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5abb0.md) · 呼出先 2件 [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`0112b058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b058.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 86.67% / 新版 86.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004fcb50",
      "incomplete_value": true,
      "site": "004fcb50",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004fcb40",
      "incomplete_value": true,
      "site": "004fcb40",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "004fcb48",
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
      "004fcb48",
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

- 旧版 [`004fcb40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fc/004fcb1c.md#insn-004fcb40) · [`004fcb38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fc/004fcb1c.md#insn-004fcb38)
- 新版 [`004fcb50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fcb2c.md#insn-004fcb50) · [`004fcb48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fcb2c.md#insn-004fcb48)

~~~diff
- 004fcb40 ["COPY", "register:0:8", ["register:4040:8"]]
- 004fcb40 ["INT_ADD", "register:40f0:8", ["const:4fcb40:8", "const:4:8"]]
- 004fcb40 ["CALLIND", null, ["register:0:8"]]
+ 004fcb50 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004fcb50 ["INT_ADD", "register:40f0:8", ["const:4fcb50:8", "const:4:8"]]
+ 004fcb50 ["CALLIND", null, ["register:0:8"]]
- 004fcb40 bytes 00013fd6
+ 004fcb50 bytes 00013fd6
- 004fcb38 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:7d8:8"]]
- 004fcb38 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004fcb48 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:a68:8"]]
+ 004fcb48 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004fcb38 bytes 08ed43f9
+ 004fcb48 bytes 083545f9
~~~


<a id="compare-a8b9d628e8f00da6772ad3f576e608a4"></a>

### [`004fcb78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fc/004fcb78.md) → [`004fcb88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fcb88.md) _ZN5Botan2OS25run_cpu_instruction_probeENSt6__ndk18functionIFivEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 11件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`004fcd78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fc/004fcd78.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 11件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`004fcd88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fcd88.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.28% / 新版 95.28%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件

アドレスに依存する影響 `call_argument_candidate` 2件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004fcbbc",
      "incomplete_value": false,
      "site": "004fcbc4",
      "value": [
        "leaf",
        "const:4fcd88:8"
      ]
    },
    "old": {
      "definition_site": "004fcbac",
      "incomplete_value": false,
      "site": "004fcbb4",
      "value": [
        "leaf",
        "const:4fcd78:8"
      ]
    },
    "ordinal": 8,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004fcbe8",
      "incomplete_value": false,
      "site": "004fcbf0",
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
            "const:5d8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fcbd8",
      "incomplete_value": false,
      "site": "004fcbe0",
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
            "const:358:8"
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
      "definition_site": "004fcc74",
      "incomplete_value": false,
      "site": "004fcc7c",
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
            "const:9e1:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fcc64",
      "incomplete_value": false,
      "site": "004fcc6c",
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
            "const:a6c:8"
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
      "004fcbc4",
      "DATA",
      [
        "storage",
        "004fcd78",
        null,
        null
      ]
    ],
    [
      "004fcbe8",
      "PARAM",
      [
        "storage",
        "00ca6358",
        null,
        null
      ]
    ],
    [
      "004fcc74",
      "PARAM",
      [
        "storage",
        "002afa6c",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004fcbc4",
      "DATA",
      [
        "storage",
        "004fcd88",
        null,
        null
      ]
    ],
    [
      "004fcbe8",
      "PARAM",
      [
        "storage",
        "00ca65d8",
        null,
        null
      ]
    ],
    [
      "004fcc74",
      "PARAM",
      [
        "storage",
        "002af9e1",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004fcbe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fc/004fcb78.md#insn-004fcbe0) · [`004fcc6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fc/004fcb78.md#insn-004fcc6c) · [`004fcc7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fc/004fcb78.md#insn-004fcc7c)
- 新版 [`004fcbf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fcb88.md#insn-004fcbf0) · [`004fcc7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fcb88.md#insn-004fcc7c) · [`004fcc8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fcb88.md#insn-004fcc8c)

~~~diff
- 004fcbe0 ["INT_ADD", "register:40f0:8", ["const:4fcbe0:8", "const:4:8"]]
- 004fcbe0 ["CALL", null, ["callee:00c5ac00:8"]]
+ 004fcbf0 ["INT_ADD", "register:40f0:8", ["const:4fcbf0:8", "const:4:8"]]
+ 004fcbf0 ["CALL", null, ["callee:00c5ac00:8"]]
- 004fcbe0 bytes 64771d94
+ 004fcbf0 bytes 04781d94
- 004fcc6c ["INT_ADD", "register:40f0:8", ["const:4fcc6c:8", "const:4:8"]]
- 004fcc6c ["CALL", null, ["callee:0043e148:8"]]
+ 004fcc7c ["INT_ADD", "register:40f0:8", ["const:4fcc7c:8", "const:4:8"]]
+ 004fcc7c ["CALL", null, ["callee:0043e148:8"]]
- 004fcc6c bytes 3305fd97
+ 004fcc7c bytes 3305fd97
- 004fcc7c ["INT_ADD", "register:40f0:8", ["const:4fcc7c:8", "const:4:8"]]
- 004fcc7c ["CALL", null, ["callee:00c59af0:8"]]
+ 004fcc8c ["INT_ADD", "register:40f0:8", ["const:4fcc8c:8", "const:4:8"]]
+ 004fcc8c ["CALL", null, ["callee:00c59af0:8"]]
- 004fcc7c bytes f9721d94
+ 004fcc8c bytes 99731d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f1c596cc3ec79c18f6cc81fb25017d87"></a>

### [`004fcd90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fc/004fcd90.md) → [`004fcda0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fcda0.md) _ZN5Botan9to_uint16ERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 7件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 0件  · 呼出先 7件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.56% / 新版 95.56%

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
      "definition_site": "004fce04",
      "incomplete_value": false,
      "site": "004fce0c",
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
            "const:1d5:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fcdf4",
      "incomplete_value": false,
      "site": "004fcdfc",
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
            "const:260:8"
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
      "definition_site": "004fce40",
      "incomplete_value": true,
      "site": "004fce4c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004fce30",
      "incomplete_value": true,
      "site": "004fce3c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004fce3c",
      "incomplete_value": false,
      "site": "004fce4c",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004fce2c",
      "incomplete_value": false,
      "site": "004fce3c",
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
      "004fce04",
      "PARAM",
      [
        "storage",
        "002a3260",
        null,
        "string"
      ]
    ],
    [
      "004fce3c",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004fce40",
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
      "004fce04",
      "PARAM",
      [
        "storage",
        "002a31d5",
        null,
        "string"
      ]
    ],
    [
      "004fce3c",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004fce40",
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

- 旧版 [`004fcdfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fc/004fcd90.md#insn-004fcdfc) · [`004fce0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fc/004fcd90.md#insn-004fce0c) · [`004fce2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fc/004fcd90.md#insn-004fce2c)
- 新版 [`004fce0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fcda0.md#insn-004fce0c) · [`004fce1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fcda0.md#insn-004fce1c) · [`004fce3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fcda0.md#insn-004fce3c)

~~~diff
- 004fcdfc ["INT_ADD", "register:40f0:8", ["const:4fcdfc:8", "const:4:8"]]
- 004fcdfc ["CALL", null, ["callee:0043e148:8"]]
+ 004fce0c ["INT_ADD", "register:40f0:8", ["const:4fce0c:8", "const:4:8"]]
+ 004fce0c ["CALL", null, ["callee:0043e148:8"]]
- 004fcdfc bytes cf04fd97
+ 004fce0c bytes cf04fd97
- 004fce0c ["INT_ADD", "register:40f0:8", ["const:4fce0c:8", "const:4:8"]]
- 004fce0c ["CALL", null, ["callee:00c599a0:8"]]
+ 004fce1c ["INT_ADD", "register:40f0:8", ["const:4fce1c:8", "const:4:8"]]
+ 004fce1c ["CALL", null, ["callee:00c599a0:8"]]
- 004fce0c bytes 41721d94
+ 004fce1c bytes e1721d94
- 004fce2c ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004fce3c ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004fce2c bytes e26c1c10
+ 004fce3c bytes e26c1c10
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-11742ec8756e93051cc4c89cc3172cd4"></a>

### [`004fce90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fc/004fce90.md) → [`004fcea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fcea0.md) _ZN5Botan18timespec_to_u32bitERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 12件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 12件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.51% / 新版 98.51%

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
      "definition_site": "004fd068",
      "incomplete_value": false,
      "site": "004fd074",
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
            "const:e04:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fd058",
      "incomplete_value": false,
      "site": "004fd064",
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
            "const:f23:8"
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
      "definition_site": "004fd0a4",
      "incomplete_value": true,
      "site": "004fd0b0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004fd094",
      "incomplete_value": true,
      "site": "004fd0a0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004fd0a0",
      "incomplete_value": false,
      "site": "004fd0b0",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004fd090",
      "incomplete_value": false,
      "site": "004fd0a0",
      "value": [
        "leaf",
        "const:535bc8:8"
      ]
    },
    "ordinal": 9,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004fd068",
      "PARAM",
      [
        "storage",
        "002b4f23",
        null,
        "string"
      ]
    ],
    [
      "004fd0a0",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004fd0a4",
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
      "004fd068",
      "PARAM",
      [
        "storage",
        "002b4e04",
        null,
        "string"
      ]
    ],
    [
      "004fd0a0",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004fd0a4",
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

- 旧版 [`004fd064`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fc/004fce90.md#insn-004fd064) · [`004fd074`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fc/004fce90.md#insn-004fd074) · [`004fd090`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fc/004fce90.md#insn-004fd090)
- 新版 [`004fd074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fcea0.md#insn-004fd074) · [`004fd084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fcea0.md#insn-004fd084) · [`004fd0a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fcea0.md#insn-004fd0a0)

~~~diff
- 004fd064 ["INT_ADD", "register:40f0:8", ["const:4fd064:8", "const:4:8"]]
- 004fd064 ["CALL", null, ["callee:00c593e0:8"]]
+ 004fd074 ["INT_ADD", "register:40f0:8", ["const:4fd074:8", "const:4:8"]]
+ 004fd074 ["CALL", null, ["callee:00c593e0:8"]]
- 004fd064 bytes 3b701d94
+ 004fd074 bytes db701d94
- 004fd074 ["INT_ADD", "register:40f0:8", ["const:4fd074:8", "const:4:8"]]
- 004fd074 ["CALL", null, ["callee:00c59a80:8"]]
+ 004fd084 ["INT_ADD", "register:40f0:8", ["const:4fd084:8", "const:4:8"]]
+ 004fd084 ["CALL", null, ["callee:00c59a80:8"]]
- 004fd074 bytes df711d94
+ 004fd084 bytes 7f721d94
- 004fd090 ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004fd0a0 ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004fd090 bytes c2591c10
+ 004fd0a0 bytes c2591c10
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0765948cf0f6fb4dd76f605d37f3210e"></a>

### [`004fd108`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fd/004fd108.md) → [`004fd118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fd/004fd118.md) _ZN5Botan13split_on_predERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS0_8functionIFbcEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a050.md) · 呼出先 11件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`005410dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00541/005410dc.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00c5a2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a2e0.md) · 呼出先 11件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`005410ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/005410ec.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.68% / 新版 98.68%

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
      "definition_site": "004fd328",
      "incomplete_value": false,
      "site": "004fd334",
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
            "const:802:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fd318",
      "incomplete_value": false,
      "site": "004fd324",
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
            "const:88d:8"
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004fd364",
      "incomplete_value": true,
      "site": "004fd370",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004fd354",
      "incomplete_value": true,
      "site": "004fd360",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 11,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004fd360",
      "incomplete_value": false,
      "site": "004fd370",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004fd350",
      "incomplete_value": false,
      "site": "004fd360",
      "value": [
        "leaf",
        "const:535bc8:8"
      ]
    },
    "ordinal": 11,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004fd328",
      "PARAM",
      [
        "storage",
        "002ad88d",
        null,
        "string"
      ]
    ],
    [
      "004fd360",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004fd364",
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
      "004fd328",
      "PARAM",
      [
        "storage",
        "002ad802",
        null,
        "string"
      ]
    ],
    [
      "004fd360",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004fd364",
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

- 旧版 [`004fd324`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fd/004fd108.md#insn-004fd324) · [`004fd334`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fd/004fd108.md#insn-004fd334) · [`004fd350`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fd/004fd108.md#insn-004fd350)
- 新版 [`004fd334`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fd/004fd118.md#insn-004fd334) · [`004fd344`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fd/004fd118.md#insn-004fd344) · [`004fd360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fd/004fd118.md#insn-004fd360)

~~~diff
- 004fd324 ["INT_ADD", "register:40f0:8", ["const:4fd324:8", "const:4:8"]]
- 004fd324 ["CALL", null, ["callee:00c593e0:8"]]
+ 004fd334 ["INT_ADD", "register:40f0:8", ["const:4fd334:8", "const:4:8"]]
+ 004fd334 ["CALL", null, ["callee:00c593e0:8"]]
- 004fd324 bytes 8b6f1d94
+ 004fd334 bytes 2b701d94
- 004fd334 ["INT_ADD", "register:40f0:8", ["const:4fd334:8", "const:4:8"]]
- 004fd334 ["CALL", null, ["callee:00c599a0:8"]]
+ 004fd344 ["INT_ADD", "register:40f0:8", ["const:4fd344:8", "const:4:8"]]
+ 004fd344 ["CALL", null, ["callee:00c599a0:8"]]
- 004fd334 bytes f7701d94
+ 004fd344 bytes 97711d94
- 004fd350 ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004fd360 ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004fd350 bytes c2431c10
+ 004fd360 bytes c2431c10
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-795d6cd28e0cdeef8647d2e93e31299e"></a>

### [`004fd6ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fd/004fd6ac.md) → [`004fd6bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fd/004fd6bc.md) _ZN5Botan14string_to_ipv4ERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a9a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a9a0.md) · 呼出先 11件 [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00547ecc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00547/00547ecc.md) [`00547ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00547/00547ed0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00c5ac30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ac30.md) · 呼出先 11件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00547edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547edc.md) [`00547ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547ee0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.28% / 新版 95.28%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004fd6e0",
      "incomplete_value": false,
      "site": "004fd6f4",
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
      "definition_site": "004fd6d0",
      "incomplete_value": false,
      "site": "004fd6e4",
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
      "definition_site": "004fd80c",
      "incomplete_value": false,
      "site": "004fd818",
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
            "const:b6e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fd7fc",
      "incomplete_value": false,
      "site": "004fd808",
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
            "const:bf9:8"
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
      "definition_site": "004fd848",
      "incomplete_value": true,
      "site": "004fd854",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004fd838",
      "incomplete_value": true,
      "site": "004fd844",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "004fd6f4",
      "DATA",
      [
        "storage",
        "00c6b750",
        null,
        "undefined *"
      ]
    ],
    [
      "004fd730",
      "READ",
      [
        "storage",
        "00c6b770",
        null,
        "pointer"
      ]
    ],
    [
      "004fd730",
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
      "004fd6f4",
      "DATA",
      [
        "storage",
        "00c6b9e0",
        null,
        "undefined *"
      ]
    ],
    [
      "004fd730",
      "READ",
      [
        "storage",
        "00c6ba00",
        null,
        "pointer"
      ]
    ],
    [
      "004fd730",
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

- 旧版 [`004fd808`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fd/004fd6ac.md#insn-004fd808) · [`004fd818`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fd/004fd6ac.md#insn-004fd818) · [`004fd834`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fd/004fd6ac.md#insn-004fd834)
- 新版 [`004fd818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fd/004fd6bc.md#insn-004fd818) · [`004fd828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fd/004fd6bc.md#insn-004fd828) · [`004fd844`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fd/004fd6bc.md#insn-004fd844)

~~~diff
- 004fd808 ["INT_ADD", "register:40f0:8", ["const:4fd808:8", "const:4:8"]]
- 004fd808 ["CALL", null, ["callee:00c593e0:8"]]
+ 004fd818 ["INT_ADD", "register:40f0:8", ["const:4fd818:8", "const:4:8"]]
+ 004fd818 ["CALL", null, ["callee:00c593e0:8"]]
- 004fd808 bytes 526e1d94
+ 004fd818 bytes f26e1d94
- 004fd818 ["INT_ADD", "register:40f0:8", ["const:4fd818:8", "const:4:8"]]
- 004fd818 ["CALL", null, ["callee:00c59a80:8"]]
+ 004fd828 ["INT_ADD", "register:40f0:8", ["const:4fd828:8", "const:4:8"]]
+ 004fd828 ["CALL", null, ["callee:00c59a80:8"]]
- 004fd818 bytes f66f1d94
+ 004fd828 bytes 96701d94
- 004fd834 ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004fd844 ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004fd834 bytes a21c1c10
+ 004fd844 bytes a21c1c10
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7f5dfb2648d476e77a871815f5c495b1"></a>

### [`004fdcdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fd/004fdcdc.md) → [`004fdcec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fd/004fdcec.md) _ZN5Botan19host_wildcard_matchERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a9c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a9c0.md) · 呼出先 15件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`00440e60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00440/00440e60.md) [`00442120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442120.md) [`004421f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/004421f4.md)
- 新版 呼出元 1件 [`00c5ac50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ac50.md) · 呼出先 15件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00440e70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00440/00440e70.md) [`00442130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442130.md) [`00442204`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442204.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.42% / 新版 99.42%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004fe164",
      "incomplete_value": false,
      "site": "004fe170",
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
            "const:37a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fe154",
      "incomplete_value": false,
      "site": "004fe160",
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
            "const:499:8"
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
      "definition_site": "004fe1b8",
      "incomplete_value": false,
      "site": "004fe1c4",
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
      "definition_site": "004fe1a8",
      "incomplete_value": false,
      "site": "004fe1b4",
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
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004fe238",
      "incomplete_value": false,
      "site": "004fe240",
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
      "definition_site": "004fe228",
      "incomplete_value": false,
      "site": "004fe230",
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
    "ordinal": 13,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004fe164",
      "PARAM",
      [
        "storage",
        "002b7499",
        null,
        null
      ]
    ],
    [
      "004fe1b8",
      "PARAM",
      [
        "storage",
        "002a64e6",
        null,
        "undefined1"
      ]
    ],
    [
      "004fe238",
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
      "004fe164",
      "PARAM",
      [
        "storage",
        "002b737a",
        null,
        null
      ]
    ],
    [
      "004fe1b8",
      "PARAM",
      [
        "storage",
        "002a63ce",
        null,
        "undefined1"
      ]
    ],
    [
      "004fe238",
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

- 旧版 [`004fe160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fd/004fdcdc.md#insn-004fe160) · [`004fe1b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fd/004fdcdc.md#insn-004fe1b4) · [`004fe220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fd/004fdcdc.md#insn-004fe220)
- 新版 [`004fe170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fd/004fdcec.md#insn-004fe170) · [`004fe1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fd/004fdcec.md#insn-004fe1c4) · [`004fe230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fd/004fdcec.md#insn-004fe230)

~~~diff
- 004fe160 ["INT_ADD", "register:40f0:8", ["const:4fe160:8", "const:4:8"]]
- 004fe160 ["CALL", null, ["callee:00442204:8"]]
+ 004fe170 ["INT_ADD", "register:40f0:8", ["const:4fe170:8", "const:4:8"]]
+ 004fe170 ["CALL", null, ["callee:00442204:8"]]
- 004fe160 bytes 2510fd97
+ 004fe170 bytes 2510fd97
- 004fe1b4 ["INT_ADD", "register:40f0:8", ["const:4fe1b4:8", "const:4:8"]]
- 004fe1b4 ["CALL", null, ["callee:0043e148:8"]]
+ 004fe1c4 ["INT_ADD", "register:40f0:8", ["const:4fe1c4:8", "const:4:8"]]
+ 004fe1c4 ["CALL", null, ["callee:0043e148:8"]]
- 004fe1b4 bytes e1fffc97
+ 004fe1c4 bytes e1fffc97
- 004fe220 ["INT_ADD", "register:40f0:8", ["const:4fe220:8", "const:4:8"]]
- 004fe220 ["CALL", null, ["callee:00442130:8"]]
+ 004fe230 ["INT_ADD", "register:40f0:8", ["const:4fe230:8", "const:4:8"]]
+ 004fe230 ["CALL", null, ["callee:00442130:8"]]
- 004fe220 bytes c00ffd97
+ 004fe230 bytes c00ffd97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-baced8f4e30a13446adec32b21e0418f"></a>

### [`004fe788`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fe/004fe788.md) → [`004fe798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fe/004fe798.md) _ZN5Botan8read_cfgERNSt6__ndk113basic_istreamIcNS0_11char_traitsIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 23件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00442c7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c7c.md) [`00494fdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494fdc.md) [`004a6bac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a6/004a6bac.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md)
- 新版 呼出元 0件  · 呼出先 23件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00442c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442c8c.md) [`00494fec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494fec.md) [`004a6bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a6/004a6bbc.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.13% / 新版 99.13%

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
      "definition_site": "004febf8",
      "incomplete_value": false,
      "site": "004fec04",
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
            "const:595:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004febe8",
      "incomplete_value": false,
      "site": "004febf4",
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
            "const:6ad:8"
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
      "definition_site": "004fec7c",
      "incomplete_value": true,
      "site": "004fec88",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004fec6c",
      "incomplete_value": true,
      "site": "004fec78",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 31,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004fec78",
      "incomplete_value": false,
      "site": "004fec88",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004fec68",
      "incomplete_value": false,
      "site": "004fec78",
      "value": [
        "leaf",
        "const:535bc8:8"
      ]
    },
    "ordinal": 31,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004fe850",
      "READ",
      [
        "storage",
        "00c9bcd0",
        null,
        "pointer"
      ]
    ],
    [
      "004fe884",
      "PARAM",
      [
        "storage",
        "01128ed8",
        "_ZNSt6__ndk15ctypeIcE2idE",
        "undefined8"
      ]
    ],
    [
      "004febf8",
      "PARAM",
      [
        "storage",
        "002a56ad",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004fe850",
      "READ",
      [
        "storage",
        "00c9bf60",
        null,
        "pointer"
      ]
    ],
    [
      "004fe884",
      "PARAM",
      [
        "storage",
        "01129158",
        "_ZNSt6__ndk15ctypeIcE2idE",
        "undefined8"
      ]
    ],
    [
      "004febf8",
      "PARAM",
      [
        "storage",
        "002a5595",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004febf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fe/004fe788.md#insn-004febf4) · [`004fec04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fe/004fe788.md#insn-004fec04) · [`004fec68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fe/004fe788.md#insn-004fec68)
- 新版 [`004fec04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fe/004fe798.md#insn-004fec04) · [`004fec14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fe/004fe798.md#insn-004fec14) · [`004fec78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fe/004fe798.md#insn-004fec78)

~~~diff
- 004febf4 ["INT_ADD", "register:40f0:8", ["const:4febf4:8", "const:4:8"]]
- 004febf4 ["CALL", null, ["callee:00c593e0:8"]]
+ 004fec04 ["INT_ADD", "register:40f0:8", ["const:4fec04:8", "const:4:8"]]
+ 004fec04 ["CALL", null, ["callee:00c593e0:8"]]
- 004febf4 bytes 57691d94
+ 004fec04 bytes f7691d94
- 004fec04 ["INT_ADD", "register:40f0:8", ["const:4fec04:8", "const:4:8"]]
- 004fec04 ["CALL", null, ["callee:00c592a0:8"]]
+ 004fec14 ["INT_ADD", "register:40f0:8", ["const:4fec14:8", "const:4:8"]]
+ 004fec14 ["CALL", null, ["callee:00c592a0:8"]]
- 004fec04 bytes 03691d94
+ 004fec14 bytes a3691d94
- 004fec68 ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004fec78 ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004fec68 bytes 027b1b10
+ 004fec78 bytes 027b1b10
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-10f4910a7b514c19f667981eb394b4b5"></a>

### [`004fee78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fe/004fee78.md) → [`004fee88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fe/004fee88.md) _ZN5Botan18short_version_cstrEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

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
      "definition_site": "004fee8c",
      "incomplete_value": false,
      "site": "004fee90",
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
            "const:a0c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fee7c",
      "incomplete_value": false,
      "site": "004fee80",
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
            "const:a97:8"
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
      "004fee8c",
      "DATA",
      [
        "storage",
        "002afa97",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004fee8c",
      "DATA",
      [
        "storage",
        "002afa0c",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004fee7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fe/004fee78.md#insn-004fee7c)
- 新版 [`004fee8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fe/004fee88.md#insn-004fee8c)

~~~diff
- 004fee7c ["COPY", "tmp:0:8", ["const:a97:8"]]
- 004fee7c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 004fee7c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 004fee7c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 004fee8c ["COPY", "tmp:0:8", ["const:a0c:8"]]
+ 004fee8c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 004fee8c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 004fee8c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 004fee7c bytes 005c2a91
+ 004fee8c bytes 00302891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-72fe34d0107ec8722f883662d9dd8465"></a>

### [`004fee84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fe/004fee84.md) → [`004fee94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fe/004fee94.md) _ZN5Botan12version_cstrEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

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
      "definition_site": "004fee98",
      "incomplete_value": false,
      "site": "004fee9c",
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
            "const:5b5:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fee88",
      "incomplete_value": false,
      "site": "004fee8c",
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
            "const:658:8"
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
      "004fee98",
      "DATA",
      [
        "storage",
        "002bc658",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004fee98",
      "DATA",
      [
        "storage",
        "002bc5b5",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004fee88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fe/004fee84.md#insn-004fee88)
- 新版 [`004fee98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fe/004fee94.md#insn-004fee98)

~~~diff
- 004fee88 ["COPY", "tmp:0:8", ["const:658:8"]]
- 004fee88 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 004fee88 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 004fee88 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 004fee98 ["COPY", "tmp:0:8", ["const:5b5:8"]]
+ 004fee98 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 004fee98 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 004fee98 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 004fee88 bytes 00601991
+ 004fee98 bytes 00d41691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f19a4e49532345369ec3fbc6942fe77c"></a>

### [`004fee90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fe/004fee90.md) → [`004feea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fe/004feea0.md) _ZN5Botan14version_stringEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 53.85% / 新版 53.85%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004feec4",
      "incomplete_value": true,
      "site": "004feed8",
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
      "definition_site": "004feeb4",
      "incomplete_value": true,
      "site": "004feec8",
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
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004feec4",
      "incomplete_value": true,
      "site": "004feed8",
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
      "definition_site": "004feeb4",
      "incomplete_value": true,
      "site": "004feec8",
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
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004feedc",
      "incomplete_value": true,
      "site": "004feee0",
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
                "const:60:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004feecc",
      "incomplete_value": true,
      "site": "004feed0",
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
                "const:60:8"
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
      "004feec4",
      "READ",
      [
        "storage",
        "002bc698",
        null,
        "string"
      ]
    ],
    [
      "004feec4",
      "READ",
      [
        "storage",
        "002bc6a8",
        null,
        "string"
      ]
    ],
    [
      "004feecc",
      "READ",
      [
        "storage",
        "002bc6c6",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004feec4",
      "READ",
      [
        "storage",
        "002bc5f5",
        null,
        "string"
      ]
    ],
    [
      "004feec4",
      "READ",
      [
        "storage",
        "002bc605",
        null,
        "string"
      ]
    ],
    [
      "004feecc",
      "READ",
      [
        "storage",
        "002bc623",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004feea4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fe/004fee90.md#insn-004feea4) · [`004feeac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fe/004fee90.md#insn-004feeac) · [`004feeb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fe/004fee90.md#insn-004feeb0)
- 新版 [`004feeb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fe/004feea0.md#insn-004feeb4) · [`004feebc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fe/004feea0.md#insn-004feebc)

~~~diff
- 004feea4 ["INT_ADD", "register:40f0:8", ["const:4feea4:8", "const:4:8"]]
- 004feea4 ["CALL", null, ["callee:00c591c0:8"]]
+ 004feeb4 ["INT_ADD", "register:40f0:8", ["const:4feeb4:8", "const:4:8"]]
+ 004feeb4 ["CALL", null, ["callee:00c591c0:8"]]
- 004feea4 bytes 23681d94
+ 004feeb4 bytes c3681d94
- 004feeac ["COPY", "tmp:0:8", ["const:658:8"]]
- 004feeac ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 004feeac ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 004feeac ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 004feebc ["COPY", "tmp:0:8", ["const:5b5:8"]]
+ 004feebc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 004feebc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 004feebc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 004feeac bytes 08611991
+ 004feebc bytes 08d51691
- 004feeb0 ["COPY", "register:4048:8", ["const:2c2000:8"]]
- 004feeb0 bytes 29eeff90
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6a6eab047f6104872fd59277f4131d69"></a>

### [`004fef3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fe/004fef3c.md) → [`004fef4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fe/004fef4c.md) _ZN5Botan21runtime_version_checkEjjj

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 10件 [`00459830`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/00459830.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59040`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59040.md) [`00c59050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59050.md)
- 新版 呼出元 0件  · 呼出先 10件 [`00459840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459840.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592d0.md) [`00c592e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 89.36% / 新版 89.36%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_destination` 1件, `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fef94",
      "incomplete_value": true,
      "site": "004fefa4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fef84",
      "incomplete_value": true,
      "site": "004fef94",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "ordinal": 14,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fef9c",
      "incomplete_value": true,
      "site": "004fefac",
      "value": [
        "LOAD",
        "8",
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
                "const:8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fef8c",
      "incomplete_value": true,
      "site": "004fef9c",
      "value": [
        "LOAD",
        "8",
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
                "const:8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 15,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "004fefb4",
      "incomplete_value": true,
      "site": "004fefb4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              "INT_SUB",
              [
                "leaf",
                "const:28:8"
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
      "definition_site": "004fefa4",
      "incomplete_value": true,
      "site": "004fefa4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              "INT_SUB",
              [
                "leaf",
                "const:28:8"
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
      "004fef80",
      "READ",
      [
        "storage",
        "00c9bd28",
        null,
        "pointer"
      ]
    ],
    [
      "004fef84",
      "READ",
      [
        "storage",
        "00c9bc58",
        null,
        "pointer"
      ]
    ],
    [
      "004fef9c",
      "READ",
      [
        "storage",
        "00c942a8",
        null,
        "pointer __((offset(0x18)))"
      ]
    ]
  ],
  "added": [
    [
      "004fef80",
      "READ",
      [
        "storage",
        "00c9bfb8",
        null,
        "pointer"
      ]
    ],
    [
      "004fef84",
      "READ",
      [
        "storage",
        "00c9bee8",
        null,
        "pointer"
      ]
    ],
    [
      "004fef9c",
      "READ",
      [
        "storage",
        "00c94538",
        null,
        "pointer __((offset(0x18)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004ff024`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fe/004fef3c.md#insn-004ff024) · [`004ff050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fe/004fef3c.md#insn-004ff050) · [`004ff060`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fe/004fef3c.md#insn-004ff060)
- 新版 [`004ff034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fe/004fef4c.md#insn-004ff034) · [`004ff060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fe/004fef4c.md#insn-004ff060) · [`004ff070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fe/004fef4c.md#insn-004ff070)

~~~diff
- 004ff024 ["INT_ADD", "register:40f0:8", ["const:4ff024:8", "const:4:8"]]
- 004ff024 ["CALL", null, ["callee:00459840:8"]]
+ 004ff034 ["INT_ADD", "register:40f0:8", ["const:4ff034:8", "const:4:8"]]
+ 004ff034 ["CALL", null, ["callee:00459840:8"]]
- 004ff024 bytes 036afd97
+ 004ff034 bytes 036afd97
- 004ff050 ["INT_ADD", "register:40f0:8", ["const:4ff050:8", "const:4:8"]]
- 004ff050 ["CALL", null, ["callee:00459840:8"]]
+ 004ff060 ["INT_ADD", "register:40f0:8", ["const:4ff060:8", "const:4:8"]]
+ 004ff060 ["CALL", null, ["callee:00459840:8"]]
- 004ff050 bytes f869fd97
+ 004ff060 bytes f869fd97
- 004ff060 ["INT_ADD", "register:40f0:8", ["const:4ff060:8", "const:4:8"]]
- 004ff060 ["CALL", null, ["callee:00459840:8"]]
+ 004ff070 ["INT_ADD", "register:40f0:8", ["const:4ff070:8", "const:4:8"]]
+ 004ff070 ["CALL", null, ["callee:00459840:8"]]
- 004ff060 bytes f469fd97
+ 004ff070 bytes f469fd97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-64b6b832969f93c526f372a2e689ad2d"></a>

### [`004ff1d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ff1d0.md) → [`004ff1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff1e0.md) _ZN5Botan15AlternativeNameC1ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_S9_S9_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5abb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5abb0.md) · 呼出先 3件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5a9f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a9f0.md)
- 新版 呼出元 1件 [`00c5ae40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ae40.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5ac80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ac80.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.88% / 新版 96.88%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004ff22c",
      "incomplete_value": true,
      "site": "004ff254",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004ff21c",
      "incomplete_value": true,
      "site": "004ff244",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "004ff210",
      "READ",
      [
        "storage",
        "00c9c168",
        null,
        "pointer"
      ]
    ],
    [
      "004ff254",
      "DATA",
      [
        "storage",
        "00c68808",
        null,
        "undefined1[48]"
      ]
    ]
  ],
  "added": [
    [
      "004ff210",
      "READ",
      [
        "storage",
        "00c9c3f8",
        null,
        "pointer"
      ]
    ],
    [
      "004ff254",
      "DATA",
      [
        "storage",
        "00c68a98",
        null,
        "undefined1[48]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004ff200`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ff1d0.md#insn-004ff200) · [`004ff26c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ff1d0.md#insn-004ff26c) · [`004ff27c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ff1d0.md#insn-004ff27c)
- 新版 [`004ff210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff1e0.md#insn-004ff210) · [`004ff27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff1e0.md#insn-004ff27c) · [`004ff28c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff1e0.md#insn-004ff28c)

~~~diff
- 004ff200 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:168:8"]]
- 004ff200 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004ff210 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:3f8:8"]]
+ 004ff210 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004ff200 bytes 29b540f9
+ 004ff210 bytes 29fd41f9
- 004ff26c ["INT_ADD", "register:40f0:8", ["const:4ff26c:8", "const:4:8"]]
- 004ff26c ["CALL", null, ["callee:00c5ac80:8"]]
+ 004ff27c ["INT_ADD", "register:40f0:8", ["const:4ff27c:8", "const:4:8"]]
+ 004ff27c ["CALL", null, ["callee:00c5ac80:8"]]
- 004ff26c bytes e16d1d94
+ 004ff27c bytes 816e1d94
- 004ff27c ["INT_ADD", "register:40f0:8", ["const:4ff27c:8", "const:4:8"]]
- 004ff27c ["CALL", null, ["callee:00c591e0:8"]]
+ 004ff28c ["INT_ADD", "register:40f0:8", ["const:4ff28c:8", "const:4:8"]]
+ 004ff28c ["CALL", null, ["callee:00c591e0:8"]]
- 004ff27c bytes 35671d94
+ 004ff28c bytes d5671d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cb5801af2638e3f71a0cb5b0a7029cc2"></a>

### [`004ffe0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ffe0c.md) → [`004ffe1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ffe1c.md) FUN_004ffe1c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`004ffb98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ffb98.md) · 呼出先 13件 [`0050891c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00508/0050891c.md) [`00515104`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00515/00515104.md) [`0053b2f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053b2f0.md) [`005483f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00548/005483f8.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`004ffba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ffba8.md) · 呼出先 13件 [`0050892c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00508/0050892c.md) [`00515114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/00515114.md) [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md) [`00548408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548408.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 94.15% / 新版 94.15%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 4件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004ffea0",
      "incomplete_value": true,
      "site": "004ffea0",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "004ffe90",
      "incomplete_value": true,
      "site": "004ffe90",
      "value": [
        "LOAD",
        "8",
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
    "ordinal": 14,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004ffea0",
      "incomplete_value": true,
      "site": "004ffea0",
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
      "definition_site": "004ffe90",
      "incomplete_value": true,
      "site": "004ffe90",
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
    "ordinal": 15,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004ffe94",
      "incomplete_value": true,
      "site": "004ffea8",
      "value": [
        "LOAD",
        "8",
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
                "const:8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004ffe84",
      "incomplete_value": true,
      "site": "004ffe98",
      "value": [
        "LOAD",
        "8",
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
                "const:8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 16,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004ffe78",
      "READ",
      [
        "storage",
        "00c9bcb0",
        null,
        "pointer"
      ]
    ],
    [
      "004ffe90",
      "READ",
      [
        "storage",
        "00c94188",
        "_ZTTNSt6__ndk118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE",
        "pointer __((offset(0x18)))"
      ]
    ],
    [
      "004ffe94",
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
      "004ffe78",
      "READ",
      [
        "storage",
        "00c9bf40",
        null,
        "pointer"
      ]
    ],
    [
      "004ffe90",
      "READ",
      [
        "storage",
        "00c94418",
        "_ZTTNSt6__ndk118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE",
        "pointer __((offset(0x18)))"
      ]
    ],
    [
      "004ffe94",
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

- 旧版 [`004ffea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ffe0c.md#insn-004ffea0) · [`004ffea4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ffe0c.md#insn-004ffea4)
- 新版 [`004ffeb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ffe1c.md#insn-004ffeb0) · [`004ffeb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ffe1c.md#insn-004ffeb4) · [`004ffeac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ffe1c.md#insn-004ffeac)

~~~diff
- 004ffea0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:170:8"]]
- 004ffea0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004ffeb0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:400:8"]]
+ 004ffeb0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004ffea0 bytes 08b940f9
+ 004ffeb0 bytes 080142f9
- 004ffea4 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:c60:8"]]
- 004ffea4 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004ffeb4 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:ef0:8"]]
+ 004ffeb4 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004ffea4 bytes 293146f9
+ 004ffeb4 bytes 297947f9
+ 004ffeac ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 004ffeac bytes e83c00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8832aab61c9ee54fae0fbaae0b949314"></a>

### [`00500180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00500/00500180.md) → [`00500190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00500/00500190.md) _ZN5Botan15AlternativeName11decode_fromERNS_11BER_DecoderE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 28件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`00451c10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00451/00451c10.md) [`004ff6dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ff6dc.md) [`005072f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00507/005072f0.md)
- 新版 呼出元 0件  · 呼出先 28件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00451c20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451c20.md) [`004ff6ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff6ec.md) [`00507300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00507/00507300.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.29% / 新版 96.29%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `call_target` 7件, `store_value` 4件

アドレスに依存する影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00500200",
      "incomplete_value": true,
      "site": "00500204",
      "value": [
        "LOAD",
        "8",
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
                "const:8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005001f0",
      "incomplete_value": true,
      "site": "005001f4",
      "value": [
        "LOAD",
        "8",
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
                "const:8:8"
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
      "definition_site": "00500210",
      "incomplete_value": true,
      "site": "00500210",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00500200",
      "incomplete_value": true,
      "site": "00500200",
      "value": [
        "LOAD",
        "8",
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
    "ordinal": 15,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00500210",
      "incomplete_value": true,
      "site": "00500210",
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
      "definition_site": "00500200",
      "incomplete_value": true,
      "site": "00500200",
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
    "ordinal": 16,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005001e4",
      "READ",
      [
        "storage",
        "00c9bcb0",
        null,
        "pointer"
      ]
    ],
    [
      "005001fc",
      "READ",
      [
        "storage",
        "00c94188",
        "_ZTTNSt6__ndk118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE",
        "pointer __((offset(0x18)))"
      ]
    ],
    [
      "00500200",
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
      "005001e4",
      "READ",
      [
        "storage",
        "00c9bf40",
        null,
        "pointer"
      ]
    ],
    [
      "005001fc",
      "READ",
      [
        "storage",
        "00c94418",
        "_ZTTNSt6__ndk118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE",
        "pointer __((offset(0x18)))"
      ]
    ],
    [
      "00500200",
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

- 旧版 [`00500220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00500/00500180.md#insn-00500220) · [`00500240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00500/00500180.md#insn-00500240) · [`005005d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00500/00500180.md#insn-005005d4)
- 新版 [`00500230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00500/00500190.md#insn-00500230) · [`00500250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00500/00500190.md#insn-00500250) · [`005005e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00500/00500190.md#insn-005005e4)

~~~diff
- 00500220 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:c60:8"]]
- 00500220 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 00500230 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:ef0:8"]]
+ 00500230 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 00500220 bytes 293146f9
+ 00500230 bytes 297947f9
- 00500240 ["COPY", "register:0:8", ["register:4040:8"]]
- 00500240 ["INT_ADD", "register:40f0:8", ["const:500240:8", "const:4:8"]]
- 00500240 ["CALLIND", null, ["register:0:8"]]
+ 00500250 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00500250 ["INT_ADD", "register:40f0:8", ["const:500250:8", "const:4:8"]]
+ 00500250 ["CALLIND", null, ["register:0:8"]]
- 00500240 bytes 00013fd6
+ 00500250 bytes 00013fd6
- 005005d4 ["INT_ADD", "register:40f0:8", ["const:5005d4:8", "const:4:8"]]
- 005005d4 ["CALL", null, ["callee:00c594f0:8"]]
+ 005005e4 ["INT_ADD", "register:40f0:8", ["const:5005e4:8", "const:4:8"]]
+ 005005e4 ["CALL", null, ["callee:00c594f0:8"]]
- 005005d4 bytes 23631d94
+ 005005e4 bytes c3631d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d881cd00da9e01e150be8e43c579b48f"></a>

### [`00500e5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00500/00500e5c.md) → [`00500e6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00500/00500e6c.md) _ZN5BotanlsERNSt6__ndk113basic_ostreamIcNS0_11char_traitsIcEEEERKNS_7X509_DNE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5aa40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aa40.md) · 呼出先 6件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00459830`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/00459830.md) [`0046d7f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d7f0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00c5acd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5acd0.md) · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00459840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459840.md) [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 97.51% / 新版 97.51%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005011ac",
      "incomplete_value": false,
      "site": "005011b4",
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
            "const:acd:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0050119c",
      "incomplete_value": false,
      "site": "005011a4",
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
            "const:b58:8"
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
      "005010d8",
      "PARAM",
      [
        "storage",
        "002b905f",
        null,
        null
      ]
    ],
    [
      "0050112c",
      "PARAM",
      [
        "storage",
        "002a684e",
        null,
        null
      ]
    ],
    [
      "0050115c",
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
      "005010d8",
      "PARAM",
      [
        "storage",
        "002b8fcb",
        null,
        null
      ]
    ],
    [
      "0050112c",
      "PARAM",
      [
        "storage",
        "002a6736",
        null,
        null
      ]
    ],
    [
      "0050115c",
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

- 旧版 [`005011a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00500/00500e5c.md#insn-005011a4) · [`00500e9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00500/00500e5c.md#insn-00500e9c) · [`00500eb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00500/00500e5c.md#insn-00500eb4)
- 新版 [`005011b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00500/00500e6c.md#insn-005011b4) · [`00500eac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00500/00500e6c.md#insn-00500eac) · [`00500ec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00500/00500e6c.md#insn-00500ec4)

~~~diff
- 005011a4 ["INT_ADD", "register:40f0:8", ["const:5011a4:8", "const:4:8"]]
- 005011a4 ["CALL", null, ["callee:00459840:8"]]
+ 005011b4 ["INT_ADD", "register:40f0:8", ["const:5011b4:8", "const:4:8"]]
+ 005011b4 ["CALL", null, ["callee:00459840:8"]]
- 005011a4 bytes a361fd97
+ 005011b4 bytes a361fd97
- 00500e9c ["INT_ADD", "register:40f0:8", ["const:500e9c:8", "const:4:8"]]
- 00500e9c ["CALL", null, ["callee:00c5ace0:8"]]
+ 00500eac ["INT_ADD", "register:40f0:8", ["const:500eac:8", "const:4:8"]]
+ 00500eac ["CALL", null, ["callee:00c5ace0:8"]]
- 00500e9c bytes ed661d94
+ 00500eac bytes 8d671d94
- 00500eb4 ["COPY", "register:40a0:8", ["const:2b9000:8"]]
+ 00500ec4 ["COPY", "register:40a0:8", ["const:2b8000:8"]]
- 00500eb4 bytes d4edffb0
+ 00500ec4 bytes d4edff90
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-34bc6afdca2eeae464179f0ab417df7e"></a>

### [`005012a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00501/005012a0.md) → [`005012b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/005012b0.md) _ZN5Botan9to_stringENS_23Certificate_Status_CodeE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5aa60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aa60.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00c5acf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5acf0.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 85.66% / 新版 85.66%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 39件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00501304",
      "incomplete_value": false,
      "site": "00501308",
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
            "const:a1d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005012f4",
      "incomplete_value": false,
      "site": "005012f8",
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
            "const:aa8:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00501374",
      "incomplete_value": false,
      "site": "00501378",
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
            "const:6e6:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00501364",
      "incomplete_value": false,
      "site": "00501368",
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
            "const:7fe:8"
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "005013a8",
      "incomplete_value": false,
      "site": "005013ac",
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
            "const:c46:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00501398",
      "incomplete_value": false,
      "site": "0050139c",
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
            "const:cd1:8"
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
      "00501304",
      "DATA",
      [
        "storage",
        "002afaa8",
        null,
        "string"
      ]
    ],
    [
      "00501374",
      "DATA",
      [
        "storage",
        "002a67fe",
        null,
        "string"
      ]
    ],
    [
      "005013a8",
      "DATA",
      [
        "storage",
        "002b0cd1",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00501304",
      "DATA",
      [
        "storage",
        "002afa1d",
        null,
        "string"
      ]
    ],
    [
      "00501374",
      "DATA",
      [
        "storage",
        "002a66e6",
        null,
        "string"
      ]
    ],
    [
      "005013a8",
      "DATA",
      [
        "storage",
        "002b0c46",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00501574`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00501/005012a0.md#insn-00501574) · [`00501580`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00501/005012a0.md#insn-00501580) · [`0050158c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00501/005012a0.md#insn-0050158c)
- 新版 [`00501584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/005012b0.md#insn-00501584) · [`00501590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/005012b0.md#insn-00501590) · [`0050159c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/005012b0.md#insn-0050159c)

~~~diff
- 00501574 ["COPY", "tmp:0:8", ["const:291:8"]]
- 00501574 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00501574 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00501574 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00501584 ["COPY", "tmp:0:8", ["const:206:8"]]
+ 00501584 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00501584 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00501584 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00501574 bytes 00440a91
+ 00501584 bytes 00180891
- 00501580 ["COPY", "tmp:0:8", ["const:6cf:8"]]
- 00501580 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00501580 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00501580 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00501590 ["COPY", "tmp:0:8", ["const:62c:8"]]
+ 00501590 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00501590 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00501590 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00501580 bytes 003c1b91
+ 00501590 bytes 00b01891
- 0050158c ["COPY", "tmp:0:8", ["const:286:8"]]
- 0050158c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 0050158c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 0050158c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 0050159c ["COPY", "tmp:0:8", ["const:1fb:8"]]
+ 0050159c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 0050159c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 0050159c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 0050158c bytes 00180a91
+ 0050159c bytes 00ec0791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9d5c07cb5e403845ed4a21b633bcd329"></a>

### [`005016e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00501/005016e8.md) → [`005016f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/005016f8.md) _ZN5Botan27Certificate_Store_In_Memory15add_certificateERKNS_16X509_CertificateE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5aa70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aa70.md) · 呼出先 10件 [`0053b360`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053b360.md) [`00548708`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00548/00548708.md) [`00548718`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00548/00548718.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md)
- 新版 呼出元 1件 [`00c5ad00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad00.md) · 呼出先 10件 [`0053b370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b370.md) [`00548718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548718.md) [`00548728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548728.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.20% / 新版 97.20%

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
      "definition_site": "005017d4",
      "incomplete_value": true,
      "site": "005017d8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "005017c4",
      "incomplete_value": true,
      "site": "005017c8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "kind": "store_value",
    "new": {
      "definition_site": "005017f0",
      "incomplete_value": true,
      "site": "005017f8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "005017e0",
      "incomplete_value": true,
      "site": "005017e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "005017cc",
      "READ",
      [
        "storage",
        "00c9c178",
        null,
        "pointer"
      ]
    ],
    [
      "005017d8",
      "DATA",
      [
        "storage",
        "00c6b7e0",
        null,
        "undefined1[56]"
      ]
    ],
    [
      "005017ec",
      "READ",
      [
        "storage",
        "00c9c180",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005017cc",
      "READ",
      [
        "storage",
        "00c9c408",
        null,
        "pointer"
      ]
    ],
    [
      "005017d8",
      "DATA",
      [
        "storage",
        "00c6ba70",
        null,
        "undefined1[56]"
      ]
    ],
    [
      "005017ec",
      "READ",
      [
        "storage",
        "00c9c410",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0050176c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00501/005016e8.md#insn-0050176c) · [`0050177c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00501/005016e8.md#insn-0050177c) · [`0050179c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00501/005016e8.md#insn-0050179c)
- 新版 [`0050177c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/005016f8.md#insn-0050177c) · [`0050178c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/005016f8.md#insn-0050178c) · [`005017ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/005016f8.md#insn-005017ac)

~~~diff
- 0050176c ["INT_ADD", "register:40f0:8", ["const:50176c:8", "const:4:8"]]
- 0050176c ["CALL", null, ["callee:00c59380:8"]]
+ 0050177c ["INT_ADD", "register:40f0:8", ["const:50177c:8", "const:4:8"]]
+ 0050177c ["CALL", null, ["callee:00c59380:8"]]
- 0050176c bytes 615e1d94
+ 0050177c bytes 015f1d94
- 0050177c ["INT_ADD", "register:40f0:8", ["const:50177c:8", "const:4:8"]]
- 0050177c ["CALL", null, ["callee:00c599d0:8"]]
+ 0050178c ["INT_ADD", "register:40f0:8", ["const:50178c:8", "const:4:8"]]
+ 0050178c ["CALL", null, ["callee:00c599d0:8"]]
- 0050177c bytes f15f1d94
+ 0050178c bytes 91601d94
- 0050179c ["INT_ADD", "register:40f0:8", ["const:50179c:8", "const:4:8"]]
- 0050179c ["CALL", null, ["callee:00c59380:8"]]
+ 005017ac ["INT_ADD", "register:40f0:8", ["const:5017ac:8", "const:4:8"]]
+ 005017ac ["CALL", null, ["callee:00c59380:8"]]
- 0050179c bytes 555e1d94
+ 005017ac bytes f55e1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e2e771c6a887d6738353e4db9f694b6e"></a>

### [`005021b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/005021b0.md) → [`005021c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/005021c0.md) _ZNK5Botan27Certificate_Store_In_Memory24find_cert_by_pubkey_sha1ERKNSt6__ndk16vectorIhNS1_9allocatorIhEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 14件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`0049f78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f78c.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 14件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.69% / 新版 98.69%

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
      "definition_site": "005023d8",
      "incomplete_value": false,
      "site": "005023e0",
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
            "const:b19:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005023c8",
      "incomplete_value": false,
      "site": "005023d0",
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
            "const:ba4:8"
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
      "definition_site": "00502410",
      "incomplete_value": true,
      "site": "0050241c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00502400",
      "incomplete_value": true,
      "site": "0050240c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 14,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0050240c",
      "incomplete_value": false,
      "site": "0050241c",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "005023fc",
      "incomplete_value": false,
      "site": "0050240c",
      "value": [
        "leaf",
        "const:535bc8:8"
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
      "005023d8",
      "PARAM",
      [
        "storage",
        "002b2ba4",
        null,
        "string"
      ]
    ],
    [
      "0050240c",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "00502410",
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
      "005023d8",
      "PARAM",
      [
        "storage",
        "002b2b19",
        null,
        "string"
      ]
    ],
    [
      "0050240c",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "00502410",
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

- 旧版 [`005023d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/005021b0.md#insn-005023d0) · [`005023e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/005021b0.md#insn-005023e0) · [`005023fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/005021b0.md#insn-005023fc)
- 新版 [`005023e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/005021c0.md#insn-005023e0) · [`005023f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/005021c0.md#insn-005023f0) · [`0050240c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/005021c0.md#insn-0050240c)

~~~diff
- 005023d0 ["INT_ADD", "register:40f0:8", ["const:5023d0:8", "const:4:8"]]
- 005023d0 ["CALL", null, ["callee:0043e148:8"]]
+ 005023e0 ["INT_ADD", "register:40f0:8", ["const:5023e0:8", "const:4:8"]]
+ 005023e0 ["CALL", null, ["callee:0043e148:8"]]
- 005023d0 bytes 5aeffc97
+ 005023e0 bytes 5aeffc97
- 005023e0 ["INT_ADD", "register:40f0:8", ["const:5023e0:8", "const:4:8"]]
- 005023e0 ["CALL", null, ["callee:00c599a0:8"]]
+ 005023f0 ["INT_ADD", "register:40f0:8", ["const:5023f0:8", "const:4:8"]]
+ 005023f0 ["CALL", null, ["callee:00c599a0:8"]]
- 005023e0 bytes cc5c1d94
+ 005023f0 bytes 6c5d1d94
- 005023fc ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 0050240c ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 005023fc bytes 62be1910
+ 0050240c bytes 62be1910
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3c1790a2067b69eee4cfafc4759a881f"></a>

### [`005024c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/005024c8.md) → [`005024d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/005024d8.md) _ZNK5Botan27Certificate_Store_In_Memory34find_cert_by_raw_subject_dn_sha256ERKNSt6__ndk16vectorIhNS1_9allocatorIhEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 14件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`0049f78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f78c.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 14件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.71% / 新版 98.71%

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
      "definition_site": "005026f8",
      "incomplete_value": false,
      "site": "00502700",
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
            "const:5c5:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005026e8",
      "incomplete_value": false,
      "site": "005026f0",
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
            "const:6dd:8"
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
      "definition_site": "00502730",
      "incomplete_value": true,
      "site": "0050273c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00502720",
      "incomplete_value": true,
      "site": "0050272c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 14,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0050272c",
      "incomplete_value": false,
      "site": "0050273c",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "0050271c",
      "incomplete_value": false,
      "site": "0050272c",
      "value": [
        "leaf",
        "const:535bc8:8"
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
      "005026f8",
      "PARAM",
      [
        "storage",
        "002a56dd",
        null,
        "string"
      ]
    ],
    [
      "0050272c",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "00502730",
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
      "005026f8",
      "PARAM",
      [
        "storage",
        "002a55c5",
        null,
        "string"
      ]
    ],
    [
      "0050272c",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "00502730",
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

- 旧版 [`005026f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/005024c8.md#insn-005026f0) · [`00502700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/005024c8.md#insn-00502700) · [`0050271c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/005024c8.md#insn-0050271c)
- 新版 [`00502700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/005024d8.md#insn-00502700) · [`00502710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/005024d8.md#insn-00502710) · [`0050272c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/005024d8.md#insn-0050272c)

~~~diff
- 005026f0 ["INT_ADD", "register:40f0:8", ["const:5026f0:8", "const:4:8"]]
- 005026f0 ["CALL", null, ["callee:0043e148:8"]]
+ 00502700 ["INT_ADD", "register:40f0:8", ["const:502700:8", "const:4:8"]]
+ 00502700 ["CALL", null, ["callee:0043e148:8"]]
- 005026f0 bytes 92eefc97
+ 00502700 bytes 92eefc97
- 00502700 ["INT_ADD", "register:40f0:8", ["const:502700:8", "const:4:8"]]
- 00502700 ["CALL", null, ["callee:00c599a0:8"]]
+ 00502710 ["INT_ADD", "register:40f0:8", ["const:502710:8", "const:4:8"]]
+ 00502710 ["CALL", null, ["callee:00c599a0:8"]]
- 00502700 bytes 045c1d94
+ 00502710 bytes a45c1d94
- 0050271c ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 0050272c ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 0050271c bytes 62a51910
+ 0050272c bytes 62a51910
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bd5600a45ae796a82644934acdf3a812"></a>

### [`005027e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/005027e8.md) → [`005027f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/005027f8.md) _ZN5Botan27Certificate_Store_In_Memory7add_crlERKNS_8X509_CRLE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 8件 [`0053b360`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053b360.md) [`00548e28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00548/00548e28.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 8件 [`0053b370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b370.md) [`00548e38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548e38.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.05% / 新版 96.05%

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
      "definition_site": "00502840",
      "incomplete_value": true,
      "site": "00502844",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "00502830",
      "incomplete_value": true,
      "site": "00502834",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "kind": "store_value",
    "new": {
      "definition_site": "0050285c",
      "incomplete_value": true,
      "site": "00502864",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "0050284c",
      "incomplete_value": true,
      "site": "00502854",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00502838",
      "READ",
      [
        "storage",
        "00c9c188",
        null,
        "pointer"
      ]
    ],
    [
      "00502844",
      "DATA",
      [
        "storage",
        "00c6b830",
        null,
        "undefined1[56]"
      ]
    ],
    [
      "00502858",
      "READ",
      [
        "storage",
        "00c9c190",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00502838",
      "READ",
      [
        "storage",
        "00c9c418",
        null,
        "pointer"
      ]
    ],
    [
      "00502844",
      "DATA",
      [
        "storage",
        "00c6bac0",
        null,
        "undefined1[56]"
      ]
    ],
    [
      "00502858",
      "READ",
      [
        "storage",
        "00c9c420",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00502818`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/005027e8.md#insn-00502818) · [`00502828`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/005027e8.md#insn-00502828) · [`00502840`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/005027e8.md#insn-00502840)
- 新版 [`00502828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/005027f8.md#insn-00502828) · [`00502838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/005027f8.md#insn-00502838) · [`00502850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/005027f8.md#insn-00502850)

~~~diff
- 00502818 ["INT_ADD", "register:40f0:8", ["const:502818:8", "const:4:8"]]
- 00502818 ["CALL", null, ["callee:00c591c0:8"]]
+ 00502828 ["INT_ADD", "register:40f0:8", ["const:502828:8", "const:4:8"]]
+ 00502828 ["CALL", null, ["callee:00c591c0:8"]]
- 00502818 bytes c6591d94
+ 00502828 bytes 665a1d94
- 00502828 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:188:8"]]
- 00502828 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00502838 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:418:8"]]
+ 00502838 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00502828 bytes 08c540f9
+ 00502838 bytes 080d42f9
- 00502840 ["INT_ADD", "register:40f0:8", ["const:502840:8", "const:4:8"]]
- 00502840 ["CALL", null, ["callee:0053b370:8"]]
+ 00502850 ["INT_ADD", "register:40f0:8", ["const:502850:8", "const:4:8"]]
+ 00502850 ["CALL", null, ["callee:0053b370:8"]]
- 00502840 bytes c8e20094
+ 00502850 bytes c8e20094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3a45f309410bce452ba5d98968d3bb32"></a>

### [`00502b58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/00502b58.md) → [`00502b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502b68.md) FUN_00502b68

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 5件 [`00501aa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00501/00501aa0.md) [`0050295c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/0050295c.md) [`00529694`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00529/00529694.md) [`0052a118`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052a/0052a118.md) [`00548a54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00548/00548a54.md) · 呼出先 4件 [`0049f78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f78c.md) [`0053ae04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053a/0053ae04.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 5件 [`00501ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501ab0.md) [`0050296c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/0050296c.md) [`005296a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00529/005296a4.md) [`0052a128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052a/0052a128.md) [`00548a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548a64.md) · 呼出先 4件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`0053ae14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053ae14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.16% / 新版 95.16%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00502ba8",
      "incomplete_value": true,
      "site": "00502bb0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "00502b98",
      "incomplete_value": true,
      "site": "00502ba0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00502b98",
      "READ",
      [
        "storage",
        "00c9c170",
        null,
        "pointer"
      ]
    ],
    [
      "00502bb0",
      "DATA",
      [
        "storage",
        "00c68a98",
        null,
        "undefined1[48]"
      ]
    ]
  ],
  "added": [
    [
      "00502b98",
      "READ",
      [
        "storage",
        "00c9c400",
        null,
        "pointer"
      ]
    ],
    [
      "00502bb0",
      "DATA",
      [
        "storage",
        "00c68d28",
        null,
        "undefined1[48]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00502b88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/00502b58.md#insn-00502b88) · [`00502bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/00502b58.md#insn-00502bc8) · [`00502be0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/00502b58.md#insn-00502be0)
- 新版 [`00502b98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502b68.md#insn-00502b98) · [`00502bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502b68.md#insn-00502bd8) · [`00502bf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502b68.md#insn-00502bf0)

~~~diff
- 00502b88 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:170:8"]]
- 00502b88 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00502b98 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:400:8"]]
+ 00502b98 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00502b88 bytes 08b940f9
+ 00502b98 bytes 080142f9
- 00502bc8 ["INT_ADD", "register:40f0:8", ["const:502bc8:8", "const:4:8"]]
- 00502bc8 ["CALL", null, ["callee:00c591c0:8"]]
+ 00502bd8 ["INT_ADD", "register:40f0:8", ["const:502bd8:8", "const:4:8"]]
+ 00502bd8 ["CALL", null, ["callee:00c591c0:8"]]
- 00502bc8 bytes da581d94
+ 00502bd8 bytes 7a591d94
- 00502be0 ["INT_ADD", "register:40f0:8", ["const:502be0:8", "const:4:8"]]
- 00502be0 ["CALL", null, ["callee:00c59330:8"]]
+ 00502bf0 ["INT_ADD", "register:40f0:8", ["const:502bf0:8", "const:4:8"]]
+ 00502bf0 ["CALL", null, ["callee:00c59330:8"]]
- 00502be0 bytes 30591d94
+ 00502bf0 bytes d0591d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7352d6142ea97c861ef9520763bbc95f"></a>

### [`00502e9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/00502e9c.md) → [`00502eac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502eac.md) _ZN5Botan27Certificate_Store_In_MemoryC1ERKNS_16X509_CertificateE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5aa70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aa70.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ad00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad00.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 78.95% / 新版 78.95%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00502ed0",
      "incomplete_value": true,
      "site": "00502ed4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "00502ec0",
      "incomplete_value": true,
      "site": "00502ec4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "00502ec8",
      "READ",
      [
        "storage",
        "00c9c198",
        null,
        "pointer"
      ]
    ],
    [
      "00502ed4",
      "DATA",
      [
        "storage",
        "00c68838",
        null,
        "undefined1[80]"
      ]
    ]
  ],
  "added": [
    [
      "00502ec8",
      "READ",
      [
        "storage",
        "00c9c428",
        null,
        "pointer"
      ]
    ],
    [
      "00502ed4",
      "DATA",
      [
        "storage",
        "00c68ac8",
        null,
        "undefined1[80]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00502ed4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/00502e9c.md#insn-00502ed4) · [`00502eb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/00502e9c.md#insn-00502eb8) · [`00502ebc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/00502e9c.md#insn-00502ebc)
- 新版 [`00502ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502eac.md#insn-00502ee4) · [`00502ec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502eac.md#insn-00502ec8)

~~~diff
- 00502ed4 ["INT_ADD", "register:40f0:8", ["const:502ed4:8", "const:4:8"]]
- 00502ed4 ["CALL", null, ["callee:00c5ad00:8"]]
+ 00502ee4 ["INT_ADD", "register:40f0:8", ["const:502ee4:8", "const:4:8"]]
+ 00502ee4 ["CALL", null, ["callee:00c5ad00:8"]]
- 00502ed4 bytes e75e1d94
+ 00502ee4 bytes 875f1d94
- 00502eb8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:198:8"]]
- 00502eb8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00502ec8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:428:8"]]
+ 00502ec8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00502eb8 bytes 08cd40f9
+ 00502ec8 bytes 081542f9
- 00502ebc ["COPY", "register:40a0:8", ["register:4000:8"]]
- 00502ebc bytes f40300aa
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-44eb1d8916fb6ad79110108662a4e80d"></a>

### [`00502f9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/00502f9c.md) → [`00502fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502fac.md) _ZN5Botan27Certificate_Store_In_MemoryC1ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 9件 [`00548718`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00548/00548718.md) [`005490d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00549/005490d8.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 9件 [`00548728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548728.md) [`005490e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/005490e8.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.58% / 新版 97.58%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00502fe4",
      "incomplete_value": true,
      "site": "00502fec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "00502fd4",
      "incomplete_value": true,
      "site": "00502fdc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "00502fd8",
      "READ",
      [
        "storage",
        "00c9c198",
        null,
        "pointer"
      ]
    ],
    [
      "00502fec",
      "DATA",
      [
        "storage",
        "00c68838",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "00503034",
      "READ",
      [
        "storage",
        "00c9c1a0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00502fd8",
      "READ",
      [
        "storage",
        "00c9c428",
        null,
        "pointer"
      ]
    ],
    [
      "00502fec",
      "DATA",
      [
        "storage",
        "00c68ac8",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "00503034",
      "READ",
      [
        "storage",
        "00c9c430",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00502fc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/00502f9c.md#insn-00502fc8) · [`00503010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/00502f9c.md#insn-00503010) · [`00503024`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/00502f9c.md#insn-00503024)
- 新版 [`00502fd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502fac.md#insn-00502fd8) · [`00503020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502fac.md#insn-00503020) · [`00503034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502fac.md#insn-00503034)

~~~diff
- 00502fc8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:198:8"]]
- 00502fc8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00502fd8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:428:8"]]
+ 00502fd8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00502fc8 bytes 08cd40f9
+ 00502fd8 bytes 081542f9
- 00503010 ["INT_ADD", "register:40f0:8", ["const:503010:8", "const:4:8"]]
- 00503010 ["CALL", null, ["callee:00c5ab60:8"]]
+ 00503020 ["INT_ADD", "register:40f0:8", ["const:503020:8", "const:4:8"]]
+ 00503020 ["CALL", null, ["callee:00c5ab60:8"]]
- 00503010 bytes 305e1d94
+ 00503020 bytes d05e1d94
- 00503024 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:1a0:8"]]
- 00503024 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00503034 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:430:8"]]
+ 00503034 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00503024 bytes 08d140f9
+ 00503034 bytes 081942f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8c84b9592ea3b7694cd5c63d9fcdd9d6"></a>

### [`00503270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00503/00503270.md) → [`00503280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503280.md) _ZN5Botan9CRL_EntryC2ERKNS_16X509_CertificateENS_8CRL_CodeE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 7件 [`005491c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00549/005491c8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59620`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59620.md) [`00c5aa90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aa90.md)
- 新版 呼出元 0件  · 呼出先 7件 [`005491d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/005491d8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c598b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c598b0.md) [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.30% / 新版 91.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

アドレスに依存する影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005032b8",
      "incomplete_value": true,
      "site": "005032c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "005032a8",
      "incomplete_value": true,
      "site": "005032b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005032ec",
      "incomplete_value": true,
      "site": "005032ec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "005032dc",
      "incomplete_value": true,
      "site": "005032dc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "kind": "store_value",
    "new": {
      "definition_site": "00503310",
      "incomplete_value": true,
      "site": "00503310",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "00503300",
      "incomplete_value": true,
      "site": "00503300",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "005032a8",
      "READ",
      [
        "storage",
        "00c9c1a8",
        null,
        "pointer"
      ]
    ],
    [
      "005032c0",
      "DATA",
      [
        "storage",
        "00c68888",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "005032dc",
      "READ",
      [
        "storage",
        "00c9be50",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005032a8",
      "READ",
      [
        "storage",
        "00c9c438",
        null,
        "pointer"
      ]
    ],
    [
      "005032c0",
      "DATA",
      [
        "storage",
        "00c68b18",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "005032dc",
      "READ",
      [
        "storage",
        "00c9c0e0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005032c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00503/00503270.md#insn-005032c0) · [`005032cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00503/00503270.md#insn-005032cc) · [`005032ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00503/00503270.md#insn-005032ec)
- 新版 [`005032d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503280.md#insn-005032d0) · [`005032dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503280.md#insn-005032dc) · [`005032fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503280.md#insn-005032fc)

~~~diff
- 005032c0 ["INT_ADD", "register:40f0:8", ["const:5032c0:8", "const:4:8"]]
- 005032c0 ["CALL", null, ["callee:00c591c0:8"]]
+ 005032d0 ["INT_ADD", "register:40f0:8", ["const:5032d0:8", "const:4:8"]]
+ 005032d0 ["CALL", null, ["callee:00c591c0:8"]]
- 005032c0 bytes 1c571d94
+ 005032d0 bytes bc571d94
- 005032cc ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e50:8"]]
- 005032cc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 005032dc ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e0:8"]]
+ 005032dc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 005032cc bytes 082947f9
+ 005032dc bytes 087140f9
- 005032ec ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:1b0:8"]]
- 005032ec ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 005032fc ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:440:8"]]
+ 005032fc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 005032ec bytes 08d940f9
+ 005032fc bytes 082142f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8055e753e86a1e54d9ad8e4b243fd025"></a>

### [`00503424`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00503/00503424.md) → [`00503434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503434.md) _ZN5Botan10Extensions3addEPNS_21Certificate_ExtensionEb

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5ab20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5ab20.md) · 呼出先 17件 [`00516f24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00516/00516f24.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00535ecc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535ecc.md) [`0053da88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053d/0053da88.md) [`0054bca4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0054b/0054bca4.md)
- 新版 呼出元 1件 [`00c5adb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5adb0.md) · 呼出先 17件 [`00516f34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00516/00516f34.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00535edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535edc.md) [`0053da98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053d/0053da98.md) [`0054bcb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054b/0054bcb4.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.75% / 新版 97.75%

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
      "definition_site": "00503608",
      "incomplete_value": true,
      "site": "00503608",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "005035f8",
      "incomplete_value": true,
      "site": "005035f8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "ordinal": 20,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0050364c",
      "incomplete_value": true,
      "site": "00503650",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "0050363c",
      "incomplete_value": true,
      "site": "00503640",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "ordinal": 26,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0050355c",
      "incomplete_value": false,
      "site": "00503564",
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
            "const:c8c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0050354c",
      "incomplete_value": false,
      "site": "00503554",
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
            "const:d17:8"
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
      "0050355c",
      "PARAM",
      [
        "storage",
        "002b0d17",
        null,
        "string"
      ]
    ],
    [
      "005035a8",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "005035ac",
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
      "0050355c",
      "PARAM",
      [
        "storage",
        "002b0c8c",
        null,
        "string"
      ]
    ],
    [
      "005035a8",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "005035ac",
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

- 旧版 [`00503544`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00503/00503424.md#insn-00503544) · [`00503554`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00503/00503424.md#insn-00503554) · [`00503598`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00503/00503424.md#insn-00503598)
- 新版 [`00503554`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503434.md#insn-00503554) · [`00503564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503434.md#insn-00503564) · [`005035a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503434.md#insn-005035a8)

~~~diff
- 00503544 ["COPY", "register:0:8", ["register:4048:8"]]
- 00503544 ["INT_ADD", "register:40f0:8", ["const:503544:8", "const:4:8"]]
- 00503544 ["CALLIND", null, ["register:0:8"]]
+ 00503554 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00503554 ["INT_ADD", "register:40f0:8", ["const:503554:8", "const:4:8"]]
+ 00503554 ["CALLIND", null, ["register:0:8"]]
- 00503544 bytes 20013fd6
+ 00503554 bytes 20013fd6
- 00503554 ["INT_ADD", "register:40f0:8", ["const:503554:8", "const:4:8"]]
- 00503554 ["CALL", null, ["callee:00c592a0:8"]]
+ 00503564 ["INT_ADD", "register:40f0:8", ["const:503564:8", "const:4:8"]]
+ 00503564 ["CALL", null, ["callee:00c592a0:8"]]
- 00503554 bytes af561d94
+ 00503564 bytes 4f571d94
- 00503598 ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 005035a8 ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 00503598 bytes 82311910
+ 005035a8 bytes 82311910
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7671f2a20301fcfcd65ca776bf317adc"></a>

### [`00503acc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00503/00503acc.md) → [`00503adc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503adc.md) _ZN5Botan9CRL_Entry11decode_fromERNS_11BER_DecoderE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5ab50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5ab50.md) · 呼出先 16件 [`004aedd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ae/004aedd4.md) [`00503e40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00503/00503e40.md) [`005179b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00517/005179b0.md) [`00549134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00549/00549134.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md)
- 新版 呼出元 1件 [`00c5ade0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ade0.md) · 呼出先 16件 [`004aede4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ae/004aede4.md) [`00503e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503e50.md) [`005179c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/005179c0.md) [`00549144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/00549144.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)

変更の種類 call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.94% / 新版 94.94%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件, `store_value` 2件

アドレスに依存する影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00503b30",
      "incomplete_value": true,
      "site": "00503b30",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "00503b20",
      "incomplete_value": true,
      "site": "00503b20",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00503b54",
      "incomplete_value": true,
      "site": "00503b54",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "00503b44",
      "incomplete_value": true,
      "site": "00503b44",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "kind": "store_value",
    "new": {
      "definition_site": "00503c3c",
      "incomplete_value": true,
      "site": "00503c3c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:558:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00503c2c",
      "incomplete_value": true,
      "site": "00503c2c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:670:8"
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
      "00503b20",
      "READ",
      [
        "storage",
        "00c9be50",
        null,
        "pointer"
      ]
    ],
    [
      "00503b30",
      "DATA",
      [
        "storage",
        "00c67418",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "00503b40",
      "READ",
      [
        "storage",
        "00c9c1b0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00503b20",
      "READ",
      [
        "storage",
        "00c9c0e0",
        null,
        "pointer"
      ]
    ],
    [
      "00503b30",
      "DATA",
      [
        "storage",
        "00c676a8",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "00503b40",
      "READ",
      [
        "storage",
        "00c9c440",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00503b10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00503/00503acc.md#insn-00503b10) · [`00503b30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00503/00503acc.md#insn-00503b30) · [`00503c3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00503/00503acc.md#insn-00503c3c)
- 新版 [`00503b20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503adc.md#insn-00503b20) · [`00503b40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503adc.md#insn-00503b40) · [`00503c4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503adc.md#insn-00503c4c)

~~~diff
- 00503b10 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e50:8"]]
- 00503b10 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00503b20 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e0:8"]]
+ 00503b20 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00503b10 bytes 082947f9
+ 00503b20 bytes 087140f9
- 00503b30 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:1b0:8"]]
- 00503b30 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00503b40 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:440:8"]]
+ 00503b40 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00503b30 bytes 08d940f9
+ 00503b40 bytes 082142f9
- 00503c3c ["INT_ADD", "register:40f0:8", ["const:503c3c:8", "const:4:8"]]
- 00503c3c ["CALL", null, ["callee:00c599c0:8"]]
+ 00503c4c ["INT_ADD", "register:40f0:8", ["const:503c4c:8", "const:4:8"]]
+ 00503c4c ["CALL", null, ["callee:00c599c0:8"]]
- 00503c3c bytes bd561d94
+ 00503c4c bytes 5d571d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0da246ffbbce1b45d0af4ead96799ecf"></a>

### [`00503e40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00503/00503e40.md) → [`00503e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503e50.md) FUN_00503e50

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00503acc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00503/00503acc.md) · 呼出先 7件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 1件 [`00503adc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503adc.md) · 呼出先 7件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition

命令の説明率　旧版 96.00% / 新版 96.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00503e8c",
      "incomplete_value": true,
      "site": "00503e8c",
      "value": [
        "BOOL_NEGATE",
        "1",
        [
          [
            "INT_EQUAL",
            "1",
            [
              "INT_SUB",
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
      "definition_site": "00503e7c",
      "incomplete_value": true,
      "site": "00503e7c",
      "value": [
        "BOOL_NEGATE",
        "1",
        [
          [
            "INT_EQUAL",
            "1",
            [
              "INT_SUB",
              [
                "leaf",
                "const:0:8"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00503ec8",
      "incomplete_value": false,
      "site": "00503ed0",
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
            "const:303:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00503eb8",
      "incomplete_value": false,
      "site": "00503ec0",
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
            "const:38e:8"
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
      "definition_site": "00503f04",
      "incomplete_value": true,
      "site": "00503f10",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00503ef4",
      "incomplete_value": true,
      "site": "00503f00",
      "value": [
        "LOAD",
        "8",
        [
          [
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00503e7c",
      "READ",
      [
        "storage",
        "00c9c1b8",
        null,
        "pointer"
      ]
    ],
    [
      "00503ec8",
      "PARAM",
      [
        "storage",
        "002a438e",
        null,
        "string"
      ]
    ],
    [
      "00503f00",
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
      "00503e7c",
      "READ",
      [
        "storage",
        "00c9c448",
        null,
        "pointer"
      ]
    ],
    [
      "00503ec8",
      "PARAM",
      [
        "storage",
        "002a4303",
        null,
        "string"
      ]
    ],
    [
      "00503f00",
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

- 旧版 [`00503e6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00503/00503e40.md#insn-00503e6c) · [`00503eb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00503/00503e40.md#insn-00503eb8) · [`00503ec0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00503/00503e40.md#insn-00503ec0)
- 新版 [`00503e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503e50.md#insn-00503e7c) · [`00503ec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503e50.md#insn-00503ec8) · [`00503ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503e50.md#insn-00503ed0)

~~~diff
- 00503e6c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:1b8:8"]]
- 00503e6c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00503e7c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:448:8"]]
+ 00503e7c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00503e6c bytes 08dd40f9
+ 00503e7c bytes 082542f9
- 00503eb8 ["COPY", "tmp:0:8", ["const:38e:8"]]
- 00503eb8 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 00503eb8 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 00503eb8 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 00503ec8 ["COPY", "tmp:0:8", ["const:303:8"]]
+ 00503ec8 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 00503ec8 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 00503ec8 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 00503eb8 bytes 21380e91
+ 00503ec8 bytes 210c0c91
- 00503ec0 ["INT_ADD", "register:40f0:8", ["const:503ec0:8", "const:4:8"]]
- 00503ec0 ["CALL", null, ["callee:0043e148:8"]]
+ 00503ed0 ["INT_ADD", "register:40f0:8", ["const:503ed0:8", "const:4:8"]]
+ 00503ed0 ["CALL", null, ["callee:0043e148:8"]]
- 00503ec0 bytes 9ee8fc97
+ 00503ed0 bytes 9ee8fc97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1a37d183da0895bbefc843331f9f8d8e"></a>

### [`00503ffc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00503/00503ffc.md) → [`0050400c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/0050400c.md) _ZNK5Botan9CRL_Entry4dataEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5ab40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5ab40.md) · 呼出先 6件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`004aefc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ae/004aefc4.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md)
- 新版 呼出元 1件 [`00c5add0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5add0.md) · 呼出先 6件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004aefd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ae/004aefd4.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.73% / 新版 97.73%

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
      "definition_site": "005040a8",
      "incomplete_value": true,
      "site": "005040b4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:78:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00504098",
      "incomplete_value": true,
      "site": "005040a4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:de8:8"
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
      "definition_site": "005040a4",
      "incomplete_value": false,
      "site": "005040b4",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "00504094",
      "incomplete_value": false,
      "site": "005040a4",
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
      "005040a4",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "005040a8",
      "READ",
      [
        "storage",
        "00c9bde8",
        null,
        "pointer"
      ]
    ],
    [
      "005040a8",
      "PARAM",
      [
        "storage",
        "00c67438",
        "_ZTIN5Botan13Invalid_StateE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "005040a4",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "005040a8",
      "READ",
      [
        "storage",
        "00c9c078",
        null,
        "pointer"
      ]
    ],
    [
      "005040a8",
      "PARAM",
      [
        "storage",
        "00c676c8",
        "_ZTIN5Botan13Invalid_StateE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00504094`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00503/00503ffc.md#insn-00504094) · [`005040a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00503/00503ffc.md#insn-005040a4) · [`00504050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00503/00503ffc.md#insn-00504050)
- 新版 [`005040a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/0050400c.md#insn-005040a4) · [`005040b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/0050400c.md#insn-005040b4) · [`00504060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/0050400c.md#insn-00504060)

~~~diff
- 00504094 ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 005040a4 ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 00504094 bytes a2d91810
+ 005040a4 bytes a2d91810
- 005040a4 ["INT_ADD", "register:40f0:8", ["const:5040a4:8", "const:4:8"]]
- 005040a4 ["CALL", null, ["callee:00c59240:8"]]
+ 005040b4 ["INT_ADD", "register:40f0:8", ["const:5040b4:8", "const:4:8"]]
+ 005040b4 ["CALL", null, ["callee:00c59240:8"]]
- 005040a4 bytes c3531d94
+ 005040b4 bytes 63541d94
- 00504050 ["INT_ADD", "register:40f0:8", ["const:504050:8", "const:4:8"]]
- 00504050 ["CALL", null, ["callee:00c59220:8"]]
+ 00504060 ["INT_ADD", "register:40f0:8", ["const:504060:8", "const:4:8"]]
+ 00504060 ["CALL", null, ["callee:00c59220:8"]]
- 00504050 bytes d0531d94
+ 00504060 bytes 70541d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9d03937183654a4ffde348cd83ba68a5"></a>

### [`00504618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00504/00504618.md) → [`00504628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/00504628.md) _ZNK5Botan10Data_Store4get1ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 9件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`004aefc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ae/004aefc4.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 9件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`004aefd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ae/004aefd4.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.26% / 新版 96.26%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00504728",
      "incomplete_value": false,
      "site": "00504734",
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
            "const:230:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00504718",
      "incomplete_value": false,
      "site": "00504724",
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
            "const:2bb:8"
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
      "definition_site": "00504764",
      "incomplete_value": true,
      "site": "00504770",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:78:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00504754",
      "incomplete_value": true,
      "site": "00504760",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:de8:8"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00504760",
      "incomplete_value": false,
      "site": "00504770",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "00504750",
      "incomplete_value": false,
      "site": "00504760",
      "value": [
        "leaf",
        "const:535bc8:8"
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
      "00504728",
      "PARAM",
      [
        "storage",
        "002a42bb",
        null,
        "string"
      ]
    ],
    [
      "00504760",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "00504764",
      "READ",
      [
        "storage",
        "00c9bde8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00504728",
      "PARAM",
      [
        "storage",
        "002a4230",
        null,
        "string"
      ]
    ],
    [
      "00504760",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "00504764",
      "READ",
      [
        "storage",
        "00c9c078",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00504724`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00504/00504618.md#insn-00504724) · [`00504734`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00504/00504618.md#insn-00504734) · [`00504750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00504/00504618.md#insn-00504750)
- 新版 [`00504734`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/00504628.md#insn-00504734) · [`00504744`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/00504628.md#insn-00504744) · [`00504760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/00504628.md#insn-00504760)

~~~diff
- 00504724 ["INT_ADD", "register:40f0:8", ["const:504724:8", "const:4:8"]]
- 00504724 ["CALL", null, ["callee:00c593e0:8"]]
+ 00504734 ["INT_ADD", "register:40f0:8", ["const:504734:8", "const:4:8"]]
+ 00504734 ["CALL", null, ["callee:00c593e0:8"]]
- 00504724 bytes 8b521d94
+ 00504734 bytes 2b531d94
- 00504734 ["INT_ADD", "register:40f0:8", ["const:504734:8", "const:4:8"]]
- 00504734 ["CALL", null, ["callee:004aefd4:8"]]
+ 00504744 ["INT_ADD", "register:40f0:8", ["const:504744:8", "const:4:8"]]
+ 00504744 ["CALL", null, ["callee:004aefd4:8"]]
- 00504734 bytes 24aafe97
+ 00504744 bytes 24aafe97
- 00504750 ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 00504760 ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 00504750 bytes c2a31810
+ 00504760 bytes c2a31810
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

