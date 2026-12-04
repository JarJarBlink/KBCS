# v16.0.3 → v16.0.4 · 最優先の変更候補 (3)

[一覧の目次](README.md)

<a id="compare-2b55c414c1c04c5bf4d71d44e35f9db8"></a>

### [`0045adec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045adec.md) → [`0045adfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045adfc.md) FUN_0045adfc

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`0045212c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00452/0045212c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0045213c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/0045213c.md)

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
      "definition_site": "0045ae04",
      "incomplete_value": false,
      "site": "0045ae04",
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
            "const:cb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045adf4",
      "incomplete_value": false,
      "site": "0045adf4",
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
            "const:a20:8"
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
      "0045ae04",
      "DATA",
      [
        "storage",
        "00c64a20",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045ae04",
      "DATA",
      [
        "storage",
        "00c64cb0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045adf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045adec.md#insn-0045adf0)
- 新版 [`0045ae00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045adfc.md#insn-0045ae00)

~~~diff
- 0045adf0 ["COPY", "tmp:0:8", ["const:a20:8"]]
- 0045adf0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045adf0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045adf0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0045ae00 ["COPY", "tmp:0:8", ["const:cb0:8"]]
+ 0045ae00 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0045ae00 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0045ae00 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045adf0 bytes 08812891
+ 0045ae00 bytes 08c13291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e1dbf29b185293ea74007833756cc8e7"></a>

### [`0045adfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045adfc.md) → [`0045ae0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045ae0c.md) FUN_0045ae0c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`0045212c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00452/0045212c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0045213c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/0045213c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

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
      "definition_site": "0045ae24",
      "incomplete_value": false,
      "site": "0045ae24",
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
            "const:cb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045ae14",
      "incomplete_value": false,
      "site": "0045ae14",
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
            "const:a20:8"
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
      "0045ae24",
      "DATA",
      [
        "storage",
        "00c64a20",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045ae24",
      "DATA",
      [
        "storage",
        "00c64cb0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045ae0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045adfc.md#insn-0045ae0c) · [`0045ae18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045adfc.md#insn-0045ae18)
- 新版 [`0045ae1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045ae0c.md#insn-0045ae1c) · [`0045ae28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045ae0c.md#insn-0045ae28)

~~~diff
- 0045ae0c ["COPY", "tmp:0:8", ["const:a20:8"]]
- 0045ae0c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045ae0c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045ae0c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0045ae1c ["COPY", "tmp:0:8", ["const:cb0:8"]]
+ 0045ae1c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0045ae1c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0045ae1c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045ae0c bytes 08812891
+ 0045ae1c bytes 08c13291
- 0045ae18 ["INT_ADD", "register:40f0:8", ["const:45ae18:8", "const:4:8"]]
- 0045ae18 ["CALL", null, ["callee:0045213c:8"]]
+ 0045ae28 ["INT_ADD", "register:40f0:8", ["const:45ae28:8", "const:4:8"]]
+ 0045ae28 ["CALL", null, ["callee:0045213c:8"]]
- 0045ae18 bytes c5dcff97
+ 0045ae28 bytes c5dcff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-67e6f7e9145c58f7f78a996c5d1c7649"></a>

### [`0045ae2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045ae2c.md) → [`0045ae3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045ae3c.md) FUN_0045ae3c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`0045b650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045b/0045b650.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0045b660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045b660.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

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
      "definition_site": "0045ae60",
      "incomplete_value": false,
      "site": "0045ae60",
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
            "const:cb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045ae50",
      "incomplete_value": false,
      "site": "0045ae50",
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
            "const:a20:8"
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
      "0045ae60",
      "DATA",
      [
        "storage",
        "00c64a20",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045ae60",
      "DATA",
      [
        "storage",
        "00c64cb0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045ae40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045ae2c.md#insn-0045ae40) · [`0045ae4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045ae2c.md#insn-0045ae4c) · [`0045ae58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045ae2c.md#insn-0045ae58)
- 新版 [`0045ae50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045ae3c.md#insn-0045ae50) · [`0045ae5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045ae3c.md#insn-0045ae5c) · [`0045ae68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045ae3c.md#insn-0045ae68)

~~~diff
- 0045ae40 ["INT_ADD", "register:40f0:8", ["const:45ae40:8", "const:4:8"]]
- 0045ae40 ["CALL", null, ["callee:00c591c0:8"]]
+ 0045ae50 ["INT_ADD", "register:40f0:8", ["const:45ae50:8", "const:4:8"]]
+ 0045ae50 ["CALL", null, ["callee:00c591c0:8"]]
- 0045ae40 bytes 3cf81f94
+ 0045ae50 bytes dcf81f94
- 0045ae4c ["COPY", "tmp:0:8", ["const:a20:8"]]
- 0045ae4c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045ae4c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045ae4c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0045ae5c ["COPY", "tmp:0:8", ["const:cb0:8"]]
+ 0045ae5c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0045ae5c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0045ae5c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045ae4c bytes 08812891
+ 0045ae5c bytes 08c13291
- 0045ae58 ["INT_ADD", "register:40f0:8", ["const:45ae58:8", "const:4:8"]]
- 0045ae58 ["CALL", null, ["callee:0045b660:8"]]
+ 0045ae68 ["INT_ADD", "register:40f0:8", ["const:45ae68:8", "const:4:8"]]
+ 0045ae68 ["CALL", null, ["callee:0045b660:8"]]
- 0045ae58 bytes fe010094
+ 0045ae68 bytes fe010094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eafaf7df0ff7002fd60daddb4ef013d9"></a>

### [`0045ae80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045ae80.md) → [`0045ae90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045ae90.md) FUN_0045ae90

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`0045b650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045b/0045b650.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0045b660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045b660.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 71.43% / 新版 71.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045ae9c",
      "incomplete_value": false,
      "site": "0045ae9c",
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
            "const:cb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045ae8c",
      "incomplete_value": false,
      "site": "0045ae8c",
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
            "const:a20:8"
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
      "0045ae9c",
      "DATA",
      [
        "storage",
        "00c64a20",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045ae9c",
      "DATA",
      [
        "storage",
        "00c64cb0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045ae88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045ae80.md#insn-0045ae88)
- 新版 [`0045ae98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045ae90.md#insn-0045ae98)

~~~diff
- 0045ae88 ["COPY", "tmp:0:8", ["const:a20:8"]]
- 0045ae88 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0045ae88 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0045ae88 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0045ae98 ["COPY", "tmp:0:8", ["const:cb0:8"]]
+ 0045ae98 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0045ae98 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0045ae98 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0045ae88 bytes 29812891
+ 0045ae98 bytes 29c13291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d00b62505e3420bd445ee36f20aae2ff"></a>

### [`0045aecc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045aecc.md) → [`0045aedc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aedc.md) FUN_0045aedc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 18件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00450ab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00450/00450ab0.md) [`00452fb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00452/00452fb4.md) [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`0045bc0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045b/0045bc0c.md)
- 新版 呼出元 0件  · 呼出先 18件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00450ac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/00450ac0.md) [`00452fc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/00452fc4.md) [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`0045bc1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045bc1c.md)

変更の種類 call, call_argument_candidate, call_count, call_target, constant, operands_and_dependencies, operation_sequence, store_value, unresolved_call_alignment

命令の説明率　旧版 96.35% / 新版 96.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `call_target` 3件, `store_value` 1件, `unresolved_call_alignment` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045b1c4",
      "incomplete_value": false,
      "site": "0045b1c4",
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
            "const:d20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045b1b4",
      "incomplete_value": false,
      "site": "0045b1b4",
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
            "const:a90:8"
          ]
        ]
      ]
    },
    "ordinal": 30,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "0045affc",
      "value": [
        "leaf",
        "ram:769504:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "0045afec",
      "value": [
        "leaf",
        "ram:7694f8:8"
      ]
    },
    "ordinal": 6,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "0045b054"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0045affc",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "007694f8"
      ]
    ],
    [
      "0045b05c",
      "READ",
      [
        "storage",
        "00ca5b60",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:0045b054",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00852654"
      ]
    ]
  ],
  "added": [
    [
      "0045affc",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00769504"
      ]
    ],
    [
      "0045b05c",
      "READ",
      [
        "storage",
        "00ca5de0",
        null,
        "undefined1"
      ]
    ],
    [
      "0045b064",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00852654"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045afec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045aecc.md#insn-0045afec) · [`0045b054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045aecc.md#insn-0045b054) · [`0045b05c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045aecc.md#insn-0045b05c)
- 新版 [`0045affc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aedc.md#insn-0045affc) · [`0045b06c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aedc.md#insn-0045b06c)

~~~diff
- 0045afec ["INT_ADD", "register:40f0:8", ["const:45afec:8", "const:4:8"]]
- 0045afec ["CALL", null, ["ram:7694f8:8"]]
+ 0045affc ["INT_ADD", "register:40f0:8", ["const:45affc:8", "const:4:8"]]
+ 0045affc ["CALL", null, ["ram:769504:8"]]
- 0045afec bytes 43390c94
+ 0045affc bytes 42390c94
- 0045b054 ["INT_ADD", "register:40f0:8", ["const:45b054:8", "const:4:8"]]
- 0045b054 ["CALL", null, ["callee:00852654:8"]]
- 0045b054 bytes 2add0f94
- 0045b05c ["INT_ADD", "register:40f0:8", ["const:45b05c:8", "const:4:8"]]
- 0045b05c ["CALL", null, ["ram:7647b8:8"]]
+ 0045b06c ["INT_ADD", "register:40f0:8", ["const:45b06c:8", "const:4:8"]]
+ 0045b06c ["CALL", null, ["ram:7647c4:8"]]
- 0045b05c bytes d7250c94
+ 0045b06c bytes d6250c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3e363bde2ea6263473b1ca01ed9def60"></a>

### [`0045b9c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045b/0045b9c0.md) → [`0045b9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045b9d0.md) FUN_0045b9d0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.61% / 新版 96.61%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045b9e8",
      "incomplete_value": false,
      "site": "0045b9f4",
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
            "const:d20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045b9d8",
      "incomplete_value": false,
      "site": "0045b9e4",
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
            "const:a90:8"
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
      "0045b9f4",
      "DATA",
      [
        "storage",
        "00c64a90",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045b9f4",
      "DATA",
      [
        "storage",
        "00c64d20",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045b9d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045b/0045b9c0.md#insn-0045b9d8) · [`0045ba08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045b/0045b9c0.md#insn-0045ba08) · [`0045ba38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045b/0045b9c0.md#insn-0045ba38)
- 新版 [`0045b9e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045b9d0.md#insn-0045b9e8) · [`0045ba18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045b9d0.md#insn-0045ba18) · [`0045ba48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045b9d0.md#insn-0045ba48)

~~~diff
- 0045b9d8 ["COPY", "tmp:0:8", ["const:a90:8"]]
- 0045b9d8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045b9d8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045b9d8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0045b9e8 ["COPY", "tmp:0:8", ["const:d20:8"]]
+ 0045b9e8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0045b9e8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0045b9e8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045b9d8 bytes 08412a91
+ 0045b9e8 bytes 08813491
- 0045ba08 ["COPY", "register:0:8", ["register:4040:8"]]
- 0045ba08 ["INT_ADD", "register:40f0:8", ["const:45ba08:8", "const:4:8"]]
- 0045ba08 ["CALLIND", null, ["register:0:8"]]
+ 0045ba18 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045ba18 ["INT_ADD", "register:40f0:8", ["const:45ba18:8", "const:4:8"]]
+ 0045ba18 ["CALLIND", null, ["register:0:8"]]
- 0045ba08 bytes 00013fd6
+ 0045ba18 bytes 00013fd6
- 0045ba38 ["COPY", "register:0:8", ["register:4040:8"]]
- 0045ba38 ["INT_ADD", "register:40f0:8", ["const:45ba38:8", "const:4:8"]]
- 0045ba38 ["CALLIND", null, ["register:0:8"]]
+ 0045ba48 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045ba48 ["INT_ADD", "register:40f0:8", ["const:45ba48:8", "const:4:8"]]
+ 0045ba48 ["CALLIND", null, ["register:0:8"]]
- 0045ba38 bytes 00013fd6
+ 0045ba48 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ce314c9df98d6984680dbd67bd345d83"></a>

### [`0045baac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045b/0045baac.md) → [`0045babc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045babc.md) FUN_0045babc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.55% / 新版 96.55%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045bad4",
      "incomplete_value": false,
      "site": "0045bae0",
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
            "const:d20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045bac4",
      "incomplete_value": false,
      "site": "0045bad0",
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
            "const:a90:8"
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
      "0045bae0",
      "DATA",
      [
        "storage",
        "00c64a90",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045bae0",
      "DATA",
      [
        "storage",
        "00c64d20",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045b/0045baac.md#insn-0045bac4) · [`0045baf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045b/0045baac.md#insn-0045baf4) · [`0045bb24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045b/0045baac.md#insn-0045bb24)
- 新版 [`0045bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045babc.md#insn-0045bad4) · [`0045bb04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045babc.md#insn-0045bb04) · [`0045bb34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045babc.md#insn-0045bb34)

~~~diff
- 0045bac4 ["COPY", "tmp:0:8", ["const:a90:8"]]
- 0045bac4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045bac4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045bac4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0045bad4 ["COPY", "tmp:0:8", ["const:d20:8"]]
+ 0045bad4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0045bad4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0045bad4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045bac4 bytes 08412a91
+ 0045bad4 bytes 08813491
- 0045baf4 ["COPY", "register:0:8", ["register:4040:8"]]
- 0045baf4 ["INT_ADD", "register:40f0:8", ["const:45baf4:8", "const:4:8"]]
- 0045baf4 ["CALLIND", null, ["register:0:8"]]
+ 0045bb04 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045bb04 ["INT_ADD", "register:40f0:8", ["const:45bb04:8", "const:4:8"]]
+ 0045bb04 ["CALLIND", null, ["register:0:8"]]
- 0045baf4 bytes 00013fd6
+ 0045bb04 bytes 00013fd6
- 0045bb24 ["COPY", "register:0:8", ["register:4040:8"]]
- 0045bb24 ["INT_ADD", "register:40f0:8", ["const:45bb24:8", "const:4:8"]]
- 0045bb24 ["CALLIND", null, ["register:0:8"]]
+ 0045bb34 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045bb34 ["INT_ADD", "register:40f0:8", ["const:45bb34:8", "const:4:8"]]
+ 0045bb34 ["CALLIND", null, ["register:0:8"]]
- 0045bb24 bytes 00013fd6
+ 0045bb34 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c66b6b7949f901c5b7315ad714364b71"></a>

### [`0045bb94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045b/0045bb94.md) → [`0045bba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045bba4.md) FUN_0045bba4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`0045be5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045b/0045be5c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0045be6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045be6c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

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
      "definition_site": "0045bbc8",
      "incomplete_value": false,
      "site": "0045bbc8",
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
            "const:d20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045bbb8",
      "incomplete_value": false,
      "site": "0045bbb8",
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
            "const:a90:8"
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
      "0045bbc8",
      "DATA",
      [
        "storage",
        "00c64a90",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045bbc8",
      "DATA",
      [
        "storage",
        "00c64d20",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045bba8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045b/0045bb94.md#insn-0045bba8) · [`0045bbb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045b/0045bb94.md#insn-0045bbb4) · [`0045bbc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045b/0045bb94.md#insn-0045bbc0)
- 新版 [`0045bbb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045bba4.md#insn-0045bbb8) · [`0045bbc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045bba4.md#insn-0045bbc4) · [`0045bbd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045bba4.md#insn-0045bbd0)

~~~diff
- 0045bba8 ["INT_ADD", "register:40f0:8", ["const:45bba8:8", "const:4:8"]]
- 0045bba8 ["CALL", null, ["callee:00c591c0:8"]]
+ 0045bbb8 ["INT_ADD", "register:40f0:8", ["const:45bbb8:8", "const:4:8"]]
+ 0045bbb8 ["CALL", null, ["callee:00c591c0:8"]]
- 0045bba8 bytes e2f41f94
+ 0045bbb8 bytes 82f51f94
- 0045bbb4 ["COPY", "tmp:0:8", ["const:a90:8"]]
- 0045bbb4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045bbb4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045bbb4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0045bbc4 ["COPY", "tmp:0:8", ["const:d20:8"]]
+ 0045bbc4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0045bbc4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0045bbc4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045bbb4 bytes 08412a91
+ 0045bbc4 bytes 08813491
- 0045bbc0 ["INT_ADD", "register:40f0:8", ["const:45bbc0:8", "const:4:8"]]
- 0045bbc0 ["CALL", null, ["callee:0045be6c:8"]]
+ 0045bbd0 ["INT_ADD", "register:40f0:8", ["const:45bbd0:8", "const:4:8"]]
+ 0045bbd0 ["CALL", null, ["callee:0045be6c:8"]]
- 0045bbc0 bytes a7000094
+ 0045bbd0 bytes a7000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b415c9db4eef3d14e115466bc9b37408"></a>

### [`0045bbe8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045b/0045bbe8.md) → [`0045bbf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045bbf8.md) FUN_0045bbf8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`0045be5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045b/0045be5c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0045be6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045be6c.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 71.43% / 新版 71.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045bc04",
      "incomplete_value": false,
      "site": "0045bc04",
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
            "const:d20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045bbf4",
      "incomplete_value": false,
      "site": "0045bbf4",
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
            "const:a90:8"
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
      "0045bc04",
      "DATA",
      [
        "storage",
        "00c64a90",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045bc04",
      "DATA",
      [
        "storage",
        "00c64d20",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045bbf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045b/0045bbe8.md#insn-0045bbf0)
- 新版 [`0045bc00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045bbf8.md#insn-0045bc00)

~~~diff
- 0045bbf0 ["COPY", "tmp:0:8", ["const:a90:8"]]
- 0045bbf0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0045bbf0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0045bbf0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0045bc00 ["COPY", "tmp:0:8", ["const:d20:8"]]
+ 0045bc00 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0045bc00 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0045bc00 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0045bbf0 bytes 29412a91
+ 0045bc00 bytes 29813491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-82c8ccf1f2940bb37b05651a06d215ad"></a>

### [`0045bc34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045b/0045bc34.md) → [`0045bc44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045bc44.md) FUN_0045bc44

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 10件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00450d10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00450/00450d10.md) [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`007647b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00764/007647b8.md) [`007692c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00769/007692c4.md)
- 新版 呼出元 0件  · 呼出先 10件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00450d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/00450d20.md) [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`007647c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00764/007647c4.md) [`007692d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00769/007692d0.md)

変更の種類 call, call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 94.17% / 新版 94.17%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `call_target` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "0045bc80",
      "value": [
        "leaf",
        "ram:7692d0:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "0045bc70",
      "value": [
        "leaf",
        "ram:7692c4:8"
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
      "site": "0045bcf8",
      "value": [
        "leaf",
        "ram:7647c4:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "0045bce8",
      "value": [
        "leaf",
        "ram:7647b8:8"
      ]
    },
    "ordinal": 5,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0045bdac",
      "incomplete_value": false,
      "site": "0045bdb0",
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
            "const:de0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045bd9c",
      "incomplete_value": false,
      "site": "0045bda0",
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
            "const:b60:8"
          ]
        ]
      ]
    },
    "ordinal": 11,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0045bc80",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "007692c4"
      ]
    ],
    [
      "0045bc8c",
      "READ",
      [
        "storage",
        "00ca5b60",
        null,
        "undefined1"
      ]
    ],
    [
      "0045bcf8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "007647b8"
      ]
    ]
  ],
  "added": [
    [
      "0045bc80",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "007692d0"
      ]
    ],
    [
      "0045bc8c",
      "READ",
      [
        "storage",
        "00ca5de0",
        null,
        "undefined1"
      ]
    ],
    [
      "0045bcf8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "007647c4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045bc70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045b/0045bc34.md#insn-0045bc70) · [`0045bce8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045b/0045bc34.md#insn-0045bce8) · [`0045bda0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045b/0045bc34.md#insn-0045bda0)
- 新版 [`0045bc80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045bc44.md#insn-0045bc80) · [`0045bcf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045bc44.md#insn-0045bcf8) · [`0045bdb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045bc44.md#insn-0045bdb0)

~~~diff
- 0045bc70 ["INT_ADD", "register:40f0:8", ["const:45bc70:8", "const:4:8"]]
- 0045bc70 ["CALL", null, ["ram:7692c4:8"]]
+ 0045bc80 ["INT_ADD", "register:40f0:8", ["const:45bc80:8", "const:4:8"]]
+ 0045bc80 ["CALL", null, ["ram:7692d0:8"]]
- 0045bc70 bytes 95350c94
+ 0045bc80 bytes 94350c94
- 0045bce8 ["INT_ADD", "register:40f0:8", ["const:45bce8:8", "const:4:8"]]
- 0045bce8 ["CALL", null, ["ram:7647b8:8"]]
+ 0045bcf8 ["INT_ADD", "register:40f0:8", ["const:45bcf8:8", "const:4:8"]]
+ 0045bcf8 ["CALL", null, ["ram:7647c4:8"]]
- 0045bce8 bytes b4220c94
+ 0045bcf8 bytes b3220c94
- 0045bda0 ["INT_ADD", "register:40f0:8", ["const:45bda0:8", "const:4:8"]]
- 0045bda0 ["CALL", null, ["callee:00c59180:8"]]
+ 0045bdb0 ["INT_ADD", "register:40f0:8", ["const:45bdb0:8", "const:4:8"]]
+ 0045bdb0 ["CALL", null, ["callee:00c59180:8"]]
- 0045bda0 bytes 54f41f94
+ 0045bdb0 bytes f4f41f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-468381ea4521dfdf96353dc38a68c0fb"></a>

### [`0045c0ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045c0ec.md) → [`0045c0fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c0fc.md) FUN_0045c0fc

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
      "definition_site": "0045c100",
      "incomplete_value": false,
      "site": "0045c104",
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
      "definition_site": "0045c0f0",
      "incomplete_value": false,
      "site": "0045c0f4",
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
      "0045c104",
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
      "0045c104",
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

- 旧版 [`0045c0f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045c0ec.md#insn-0045c0f0)
- 新版 [`0045c100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c0fc.md#insn-0045c100)

~~~diff
- 0045c0f0 ["COPY", "tmp:0:8", ["const:b30:8"]]
- 0045c0f0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045c0f0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045c0f0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0045c100 ["COPY", "tmp:0:8", ["const:dc0:8"]]
+ 0045c100 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0045c100 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0045c100 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045c0f0 bytes 08c12c91
+ 0045c100 bytes 08013791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d00bd359c9236596178a6ce59f358cb7"></a>

### [`0045c0fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045c0fc.md) → [`0045c10c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c10c.md) FUN_0045c10c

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
      "definition_site": "0045c11c",
      "incomplete_value": false,
      "site": "0045c124",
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
      "definition_site": "0045c10c",
      "incomplete_value": false,
      "site": "0045c114",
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
      "0045c124",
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
      "0045c124",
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

- 旧版 [`0045c10c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045c0fc.md#insn-0045c10c) · [`0045c118`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045c0fc.md#insn-0045c118)
- 新版 [`0045c11c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c10c.md#insn-0045c11c) · [`0045c128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c10c.md#insn-0045c128)

~~~diff
- 0045c10c ["COPY", "tmp:0:8", ["const:b30:8"]]
- 0045c10c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045c10c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045c10c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0045c11c ["COPY", "tmp:0:8", ["const:dc0:8"]]
+ 0045c11c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0045c11c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0045c11c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045c10c bytes 08c12c91
+ 0045c11c bytes 08013791
- 0045c118 ["INT_ADD", "register:40f0:8", ["const:45c118:8", "const:4:8"]]
- 0045c118 ["CALL", null, ["callee:00c591d0:8"]]
+ 0045c128 ["INT_ADD", "register:40f0:8", ["const:45c128:8", "const:4:8"]]
+ 0045c128 ["CALL", null, ["callee:00c591d0:8"]]
- 0045c118 bytes 8af31f94
+ 0045c128 bytes 2af41f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4f3d2be87edcafc785097e4e225b5958"></a>

### [`0045c13c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045c13c.md) → [`0045c14c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c14c.md) FUN_0045c14c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`0045c18c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045c18c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0045c19c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c19c.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 71.43% / 新版 71.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045c15c",
      "incomplete_value": false,
      "site": "0045c160",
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
            "const:e10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045c14c",
      "incomplete_value": false,
      "site": "0045c150",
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
            "const:b80:8"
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
      "0045c160",
      "DATA",
      [
        "storage",
        "00c64b80",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0045c160",
      "DATA",
      [
        "storage",
        "00c64e10",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045c14c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045c13c.md#insn-0045c14c)
- 新版 [`0045c15c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c14c.md#insn-0045c15c)

~~~diff
- 0045c14c ["COPY", "tmp:0:8", ["const:b80:8"]]
- 0045c14c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0045c14c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0045c14c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0045c15c ["COPY", "tmp:0:8", ["const:e10:8"]]
+ 0045c15c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0045c15c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0045c15c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0045c14c bytes 29012e91
+ 0045c15c bytes 29413891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-db3dcebcfcc5f6498a6317c024354a15"></a>

### [`0045c158`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045c158.md) → [`0045c168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c168.md) FUN_0045c168

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 7件 [`00595d3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00595/00595d3c.md) [`0059607c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00596/0059607c.md) [`0076757c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00767/0076757c.md) [`007992d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00799/007992d4.md) [`007ac08c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007ac/007ac08c.md) · 呼出先 2件 [`0045c18c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045c18c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 7件 [`00595d4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/00595d4c.md) [`0059608c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00596/0059608c.md) [`00767588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00767/00767588.md) [`0079930c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00799/0079930c.md) [`007ac1cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ac/007ac1cc.md) · 呼出先 2件 [`0045c19c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c19c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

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
      "definition_site": "0045c184",
      "incomplete_value": false,
      "site": "0045c184",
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
            "const:e10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045c174",
      "incomplete_value": false,
      "site": "0045c174",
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
            "const:b80:8"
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
      "0045c184",
      "DATA",
      [
        "storage",
        "00c64b80",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0045c184",
      "DATA",
      [
        "storage",
        "00c64e10",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045c16c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045c158.md#insn-0045c16c) · [`0045c178`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045c158.md#insn-0045c178)
- 新版 [`0045c17c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c168.md#insn-0045c17c) · [`0045c188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c168.md#insn-0045c188)

~~~diff
- 0045c16c ["COPY", "tmp:0:8", ["const:b80:8"]]
- 0045c16c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045c16c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045c16c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0045c17c ["COPY", "tmp:0:8", ["const:e10:8"]]
+ 0045c17c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0045c17c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0045c17c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045c16c bytes 08012e91
+ 0045c17c bytes 08413891
- 0045c178 ["INT_ADD", "register:40f0:8", ["const:45c178:8", "const:4:8"]]
- 0045c178 ["CALL", null, ["callee:0045c19c:8"]]
+ 0045c188 ["INT_ADD", "register:40f0:8", ["const:45c188:8", "const:4:8"]]
+ 0045c188 ["CALL", null, ["callee:0045c19c:8"]]
- 0045c178 bytes 05000094
+ 0045c188 bytes 05000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-63fcf5e584d56bf94a834223a6dd6f88"></a>

### [`0045c1f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045c1f4.md) → [`0045c204`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c204.md) FUN_0045c204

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
      "definition_site": "0045c210",
      "incomplete_value": false,
      "site": "0045c21c",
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
            "const:e70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045c200",
      "incomplete_value": false,
      "site": "0045c20c",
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
            "const:be0:8"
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
      "0045c21c",
      "DATA",
      [
        "storage",
        "00c64be0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045c21c",
      "DATA",
      [
        "storage",
        "00c64e70",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045c200`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045c1f4.md#insn-0045c200)
- 新版 [`0045c210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c204.md#insn-0045c210)

~~~diff
- 0045c200 ["COPY", "tmp:0:8", ["const:be0:8"]]
- 0045c200 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 0045c200 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 0045c200 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 0045c210 ["COPY", "tmp:0:8", ["const:e70:8"]]
+ 0045c210 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 0045c210 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 0045c210 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 0045c200 bytes 4a812f91
+ 0045c210 bytes 4ac13991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f53dba4b8315f4af2d2293b3318d134f"></a>

### [`0045c238`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045c238.md) → [`0045c248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c248.md) FUN_0045c248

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
      "definition_site": "0045c260",
      "incomplete_value": false,
      "site": "0045c26c",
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
            "const:e70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045c250",
      "incomplete_value": false,
      "site": "0045c25c",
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
            "const:be0:8"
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
      "0045c26c",
      "DATA",
      [
        "storage",
        "00c64be0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045c26c",
      "DATA",
      [
        "storage",
        "00c64e70",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045c250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045c238.md#insn-0045c250) · [`0045c280`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045c238.md#insn-0045c280)
- 新版 [`0045c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c248.md#insn-0045c260) · [`0045c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c248.md#insn-0045c290)

~~~diff
- 0045c250 ["COPY", "tmp:0:8", ["const:be0:8"]]
- 0045c250 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045c250 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045c250 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0045c260 ["COPY", "tmp:0:8", ["const:e70:8"]]
+ 0045c260 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0045c260 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0045c260 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045c250 bytes 08812f91
+ 0045c260 bytes 08c13991
- 0045c280 ["COPY", "register:0:8", ["register:4040:8"]]
- 0045c280 ["INT_ADD", "register:40f0:8", ["const:45c280:8", "const:4:8"]]
- 0045c280 ["CALLIND", null, ["register:0:8"]]
+ 0045c290 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045c290 ["INT_ADD", "register:40f0:8", ["const:45c290:8", "const:4:8"]]
+ 0045c290 ["CALLIND", null, ["register:0:8"]]
- 0045c280 bytes 00013fd6
+ 0045c290 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-643a704de907ace3725afe336e3d4f82"></a>

### [`0045c294`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045c294.md) → [`0045c2a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c2a4.md) FUN_0045c2a4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045c2d0",
      "incomplete_value": false,
      "site": "0045c2d0",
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
            "const:e70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045c2c0",
      "incomplete_value": false,
      "site": "0045c2c0",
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
            "const:be0:8"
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
      "0045c2d0",
      "DATA",
      [
        "storage",
        "00c64be0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045c2d0",
      "DATA",
      [
        "storage",
        "00c64e70",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045c2a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045c294.md#insn-0045c2a8) · [`0045c2b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045c294.md#insn-0045c2b8) · [`0045c2dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045c294.md#insn-0045c2dc)
- 新版 [`0045c2b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c2a4.md#insn-0045c2b8) · [`0045c2c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c2a4.md#insn-0045c2c8) · [`0045c2ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c2a4.md#insn-0045c2ec)

~~~diff
- 0045c2a8 ["INT_ADD", "register:40f0:8", ["const:45c2a8:8", "const:4:8"]]
- 0045c2a8 ["CALL", null, ["callee:00c591c0:8"]]
+ 0045c2b8 ["INT_ADD", "register:40f0:8", ["const:45c2b8:8", "const:4:8"]]
+ 0045c2b8 ["CALL", null, ["callee:00c591c0:8"]]
- 0045c2a8 bytes 22f31f94
+ 0045c2b8 bytes c2f31f94
- 0045c2b8 ["COPY", "tmp:0:8", ["const:be0:8"]]
- 0045c2b8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045c2b8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045c2b8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0045c2c8 ["COPY", "tmp:0:8", ["const:e70:8"]]
+ 0045c2c8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0045c2c8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0045c2c8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045c2b8 bytes 08812f91
+ 0045c2c8 bytes 08c13991
- 0045c2dc ["COPY", "register:0:8", ["register:4040:8"]]
- 0045c2dc ["INT_ADD", "register:40f0:8", ["const:45c2dc:8", "const:4:8"]]
- 0045c2dc ["CALLIND", null, ["register:0:8"]]
+ 0045c2ec ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045c2ec ["INT_ADD", "register:40f0:8", ["const:45c2ec:8", "const:4:8"]]
+ 0045c2ec ["CALLIND", null, ["register:0:8"]]
- 0045c2dc bytes 00013fd6
+ 0045c2ec bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9cd26c5b2bd53c3400687812b583fd50"></a>

### [`0045c31c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045c31c.md) → [`0045c32c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c32c.md) FUN_0045c32c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045c348",
      "incomplete_value": false,
      "site": "0045c348",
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
            "const:e70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045c338",
      "incomplete_value": false,
      "site": "0045c338",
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
            "const:be0:8"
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
      "0045c348",
      "DATA",
      [
        "storage",
        "00c64be0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045c348",
      "DATA",
      [
        "storage",
        "00c64e70",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045c334`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045c31c.md#insn-0045c334) · [`0045c358`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045c31c.md#insn-0045c358)
- 新版 [`0045c344`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c32c.md#insn-0045c344) · [`0045c368`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c32c.md#insn-0045c368)

~~~diff
- 0045c334 ["COPY", "tmp:0:8", ["const:be0:8"]]
- 0045c334 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0045c334 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0045c334 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0045c344 ["COPY", "tmp:0:8", ["const:e70:8"]]
+ 0045c344 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0045c344 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0045c344 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0045c334 bytes 29812f91
+ 0045c344 bytes 29c13991
- 0045c358 ["COPY", "register:0:8", ["register:4048:8"]]
- 0045c358 ["INT_ADD", "register:40f0:8", ["const:45c358:8", "const:4:8"]]
- 0045c358 ["CALLIND", null, ["register:0:8"]]
+ 0045c368 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0045c368 ["INT_ADD", "register:40f0:8", ["const:45c368:8", "const:4:8"]]
+ 0045c368 ["CALLIND", null, ["register:0:8"]]
- 0045c358 bytes 20013fd6
+ 0045c368 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-764cdf38a084db22fb00884cc97f409d"></a>

### [`0045c418`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045c418.md) → [`0045c428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c428.md) FUN_0045c428

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`004413ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004413ec.md) [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 4件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 99.09% / 新版 99.09%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0045c470",
      "incomplete_value": true,
      "site": "0045c470",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:195:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045c460",
      "incomplete_value": true,
      "site": "0045c460",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:2b4:8"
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
      "0045c44c",
      "READ",
      [
        "storage",
        "002b72b4",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0045c44c",
      "READ",
      [
        "storage",
        "002b7195",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045c470`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045c418.md#insn-0045c470) · [`0045c434`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045c418.md#insn-0045c434) · [`0045c48c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045c418.md#insn-0045c48c)
- 新版 [`0045c480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c428.md#insn-0045c480) · [`0045c444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c428.md#insn-0045c444) · [`0045c49c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c428.md#insn-0045c49c)

~~~diff
- 0045c470 ["INT_ADD", "register:40f0:8", ["const:45c470:8", "const:4:8"]]
- 0045c470 ["CALL", null, ["callee:004413fc:8"]]
+ 0045c480 ["INT_ADD", "register:40f0:8", ["const:45c480:8", "const:4:8"]]
+ 0045c480 ["CALL", null, ["callee:004413fc:8"]]
- 0045c470 bytes df93ff97
+ 0045c480 bytes df93ff97
- 0045c434 ["COPY", "tmp:0:8", ["const:2b4:8"]]
- 0045c434 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 0045c434 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 0045c434 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 0045c444 ["COPY", "tmp:0:8", ["const:195:8"]]
+ 0045c444 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 0045c444 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 0045c444 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 0045c434 bytes 4ad10a91
+ 0045c444 bytes 4a550691
- 0045c48c ["COPY", "register:0:8", ["register:4040:8"]]
- 0045c48c ["INT_ADD", "register:40f0:8", ["const:45c48c:8", "const:4:8"]]
- 0045c48c ["CALLIND", null, ["register:0:8"]]
+ 0045c49c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045c49c ["INT_ADD", "register:40f0:8", ["const:45c49c:8", "const:4:8"]]
+ 0045c49c ["CALLIND", null, ["register:0:8"]]
- 0045c48c bytes 00013fd6
+ 0045c49c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cc9ecab6c97ce4a6e5b9eee6fe238a94"></a>

### [`0045ca44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045ca44.md) → [`0045ca54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045ca54.md) FUN_0045ca54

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
      "definition_site": "0045ca60",
      "incomplete_value": false,
      "site": "0045ca6c",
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
            "const:f00:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045ca50",
      "incomplete_value": false,
      "site": "0045ca5c",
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
            "const:c70:8"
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
      "0045ca6c",
      "DATA",
      [
        "storage",
        "00c64c70",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045ca6c",
      "DATA",
      [
        "storage",
        "00c64f00",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045ca50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045ca44.md#insn-0045ca50)
- 新版 [`0045ca60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045ca54.md#insn-0045ca60)

~~~diff
- 0045ca50 ["COPY", "tmp:0:8", ["const:c70:8"]]
- 0045ca50 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 0045ca50 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 0045ca50 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 0045ca60 ["COPY", "tmp:0:8", ["const:f00:8"]]
+ 0045ca60 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 0045ca60 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 0045ca60 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 0045ca50 bytes 4ac13191
+ 0045ca60 bytes 4a013c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-696980224538a2f230d4d62bbbbc17e8"></a>

### [`0045ca88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045ca88.md) → [`0045ca98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045ca98.md) FUN_0045ca98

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
      "definition_site": "0045cab0",
      "incomplete_value": false,
      "site": "0045cabc",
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
            "const:f00:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045caa0",
      "incomplete_value": false,
      "site": "0045caac",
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
            "const:c70:8"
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
      "0045cabc",
      "DATA",
      [
        "storage",
        "00c64c70",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045cabc",
      "DATA",
      [
        "storage",
        "00c64f00",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045caa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045ca88.md#insn-0045caa0) · [`0045cad0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045ca88.md#insn-0045cad0)
- 新版 [`0045cab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045ca98.md#insn-0045cab0) · [`0045cae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045ca98.md#insn-0045cae0)

~~~diff
- 0045caa0 ["COPY", "tmp:0:8", ["const:c70:8"]]
- 0045caa0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045caa0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045caa0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0045cab0 ["COPY", "tmp:0:8", ["const:f00:8"]]
+ 0045cab0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0045cab0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0045cab0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045caa0 bytes 08c13191
+ 0045cab0 bytes 08013c91
- 0045cad0 ["COPY", "register:0:8", ["register:4040:8"]]
- 0045cad0 ["INT_ADD", "register:40f0:8", ["const:45cad0:8", "const:4:8"]]
- 0045cad0 ["CALLIND", null, ["register:0:8"]]
+ 0045cae0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045cae0 ["INT_ADD", "register:40f0:8", ["const:45cae0:8", "const:4:8"]]
+ 0045cae0 ["CALLIND", null, ["register:0:8"]]
- 0045cad0 bytes 00013fd6
+ 0045cae0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-68b2d51f90ce58b66868986648ee551b"></a>

### [`0045cae4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045cae4.md) → [`0045caf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045caf4.md) FUN_0045caf4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045cb20",
      "incomplete_value": false,
      "site": "0045cb20",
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
            "const:f00:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045cb10",
      "incomplete_value": false,
      "site": "0045cb10",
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
            "const:c70:8"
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
      "0045cb20",
      "DATA",
      [
        "storage",
        "00c64c70",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045cb20",
      "DATA",
      [
        "storage",
        "00c64f00",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045caf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045cae4.md#insn-0045caf8) · [`0045cb08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045cae4.md#insn-0045cb08) · [`0045cb2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045cae4.md#insn-0045cb2c)
- 新版 [`0045cb08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045caf4.md#insn-0045cb08) · [`0045cb18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045caf4.md#insn-0045cb18) · [`0045cb3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045caf4.md#insn-0045cb3c)

~~~diff
- 0045caf8 ["INT_ADD", "register:40f0:8", ["const:45caf8:8", "const:4:8"]]
- 0045caf8 ["CALL", null, ["callee:00c591c0:8"]]
+ 0045cb08 ["INT_ADD", "register:40f0:8", ["const:45cb08:8", "const:4:8"]]
+ 0045cb08 ["CALL", null, ["callee:00c591c0:8"]]
- 0045caf8 bytes 0ef11f94
+ 0045cb08 bytes aef11f94
- 0045cb08 ["COPY", "tmp:0:8", ["const:c70:8"]]
- 0045cb08 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045cb08 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045cb08 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0045cb18 ["COPY", "tmp:0:8", ["const:f00:8"]]
+ 0045cb18 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0045cb18 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0045cb18 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045cb08 bytes 08c13191
+ 0045cb18 bytes 08013c91
- 0045cb2c ["COPY", "register:0:8", ["register:4040:8"]]
- 0045cb2c ["INT_ADD", "register:40f0:8", ["const:45cb2c:8", "const:4:8"]]
- 0045cb2c ["CALLIND", null, ["register:0:8"]]
+ 0045cb3c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045cb3c ["INT_ADD", "register:40f0:8", ["const:45cb3c:8", "const:4:8"]]
+ 0045cb3c ["CALLIND", null, ["register:0:8"]]
- 0045cb2c bytes 00013fd6
+ 0045cb3c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c14bdd27f0713555289fef26e515407c"></a>

### [`0045cb6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045cb6c.md) → [`0045cb7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045cb7c.md) FUN_0045cb7c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045cb98",
      "incomplete_value": false,
      "site": "0045cb98",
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
            "const:f00:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045cb88",
      "incomplete_value": false,
      "site": "0045cb88",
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
            "const:c70:8"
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
      "0045cb98",
      "DATA",
      [
        "storage",
        "00c64c70",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045cb98",
      "DATA",
      [
        "storage",
        "00c64f00",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045cb84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045cb6c.md#insn-0045cb84) · [`0045cba8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045cb6c.md#insn-0045cba8)
- 新版 [`0045cb94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045cb7c.md#insn-0045cb94) · [`0045cbb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045cb7c.md#insn-0045cbb8)

~~~diff
- 0045cb84 ["COPY", "tmp:0:8", ["const:c70:8"]]
- 0045cb84 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0045cb84 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0045cb84 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0045cb94 ["COPY", "tmp:0:8", ["const:f00:8"]]
+ 0045cb94 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0045cb94 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0045cb94 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0045cb84 bytes 29c13191
+ 0045cb94 bytes 29013c91
- 0045cba8 ["COPY", "register:0:8", ["register:4048:8"]]
- 0045cba8 ["INT_ADD", "register:40f0:8", ["const:45cba8:8", "const:4:8"]]
- 0045cba8 ["CALLIND", null, ["register:0:8"]]
+ 0045cbb8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0045cbb8 ["INT_ADD", "register:40f0:8", ["const:45cbb8:8", "const:4:8"]]
+ 0045cbb8 ["CALLIND", null, ["register:0:8"]]
- 0045cba8 bytes 20013fd6
+ 0045cbb8 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-abd6e3bfb2f7416c2b1162f06640e252"></a>

### [`0045d0ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045d/0045d0ec.md) → [`0045d0fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045d0fc.md) FUN_0045d0fc

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0045cdf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045c/0045cdf8.md) · 呼出先 1件 [`0043bad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bad8.md)
- 新版 呼出元 1件 [`0045ce08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045ce08.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)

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
      "definition_site": "0045d108",
      "incomplete_value": false,
      "site": "0045d10c",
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
      "definition_site": "0045d0f8",
      "incomplete_value": false,
      "site": "0045d0fc",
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
      "0045d108",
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
      "0045d108",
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

- 旧版 [`0045d0fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045d/0045d0ec.md#insn-0045d0fc) · [`0045d0f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045d/0045d0ec.md#insn-0045d0f4) · [`0045d0f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045d/0045d0ec.md#insn-0045d0f8)
- 新版 [`0045d10c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045d0fc.md#insn-0045d10c) · [`0045d104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045d0fc.md#insn-0045d104) · [`0045d108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045d0fc.md#insn-0045d108)

~~~diff
- 0045d0fc ["INT_ADD", "register:40f0:8", ["const:45d0fc:8", "const:4:8"]]
- 0045d0fc ["CALL", null, ["callee:0043bae8:8"]]
+ 0045d10c ["INT_ADD", "register:40f0:8", ["const:45d10c:8", "const:4:8"]]
+ 0045d10c ["CALL", null, ["callee:0043bae8:8"]]
- 0045d0fc bytes 777aff97
+ 0045d10c bytes 777aff97
- 0045d0f4 ["COPY", "register:4000:8", ["const:2b8000:8"]]
+ 0045d104 ["COPY", "register:4000:8", ["const:2b7000:8"]]
- 0045d0f4 bytes c0f2fff0
+ 0045d104 bytes c0f2ffd0
- 0045d0f8 ["COPY", "tmp:0:8", ["const:5b:8"]]
- 0045d0f8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 0045d0f8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 0045d0f8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 0045d108 ["COPY", "tmp:0:8", ["const:fc7:8"]]
+ 0045d108 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 0045d108 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 0045d108 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 0045d0f8 bytes 006c0191
+ 0045d108 bytes 001c3f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aac891185d0fb3f9033365753a425f03"></a>

### [`0045d100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045d/0045d100.md) → [`0045d110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045d110.md) FUN_0045d110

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
      "definition_site": "0045d11c",
      "incomplete_value": false,
      "site": "0045d128",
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
            "const:f90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045d10c",
      "incomplete_value": false,
      "site": "0045d118",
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
            "const:d00:8"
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
      "0045d128",
      "DATA",
      [
        "storage",
        "00c64d00",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045d128",
      "DATA",
      [
        "storage",
        "00c64f90",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045d10c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045d/0045d100.md#insn-0045d10c)
- 新版 [`0045d11c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045d110.md#insn-0045d11c)

~~~diff
- 0045d10c ["COPY", "tmp:0:8", ["const:d00:8"]]
- 0045d10c ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 0045d10c ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 0045d10c ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 0045d11c ["COPY", "tmp:0:8", ["const:f90:8"]]
+ 0045d11c ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 0045d11c ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 0045d11c ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 0045d10c bytes 4a013491
+ 0045d11c bytes 4a413e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bbecd0a14e97c53993795e310311b571"></a>

### [`0045d144`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045d/0045d144.md) → [`0045d154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045d154.md) FUN_0045d154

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
      "definition_site": "0045d16c",
      "incomplete_value": false,
      "site": "0045d178",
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
            "const:f90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045d15c",
      "incomplete_value": false,
      "site": "0045d168",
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
            "const:d00:8"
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
      "0045d178",
      "DATA",
      [
        "storage",
        "00c64d00",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045d178",
      "DATA",
      [
        "storage",
        "00c64f90",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045d15c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045d/0045d144.md#insn-0045d15c) · [`0045d18c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045d/0045d144.md#insn-0045d18c)
- 新版 [`0045d16c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045d154.md#insn-0045d16c) · [`0045d19c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045d154.md#insn-0045d19c)

~~~diff
- 0045d15c ["COPY", "tmp:0:8", ["const:d00:8"]]
- 0045d15c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045d15c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045d15c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0045d16c ["COPY", "tmp:0:8", ["const:f90:8"]]
+ 0045d16c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0045d16c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0045d16c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045d15c bytes 08013491
+ 0045d16c bytes 08413e91
- 0045d18c ["COPY", "register:0:8", ["register:4040:8"]]
- 0045d18c ["INT_ADD", "register:40f0:8", ["const:45d18c:8", "const:4:8"]]
- 0045d18c ["CALLIND", null, ["register:0:8"]]
+ 0045d19c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045d19c ["INT_ADD", "register:40f0:8", ["const:45d19c:8", "const:4:8"]]
+ 0045d19c ["CALLIND", null, ["register:0:8"]]
- 0045d18c bytes 00013fd6
+ 0045d19c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-98dd40b1d25986ad95d6926f62dc1ffa"></a>

### [`0045d1a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045d/0045d1a0.md) → [`0045d1b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045d1b0.md) FUN_0045d1b0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045d1dc",
      "incomplete_value": false,
      "site": "0045d1dc",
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
            "const:f90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045d1cc",
      "incomplete_value": false,
      "site": "0045d1cc",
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
            "const:d00:8"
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
      "0045d1dc",
      "DATA",
      [
        "storage",
        "00c64d00",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045d1dc",
      "DATA",
      [
        "storage",
        "00c64f90",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045d1b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045d/0045d1a0.md#insn-0045d1b4) · [`0045d1c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045d/0045d1a0.md#insn-0045d1c4) · [`0045d1e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045d/0045d1a0.md#insn-0045d1e8)
- 新版 [`0045d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045d1b0.md#insn-0045d1c4) · [`0045d1d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045d1b0.md#insn-0045d1d4) · [`0045d1f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045d1b0.md#insn-0045d1f8)

~~~diff
- 0045d1b4 ["INT_ADD", "register:40f0:8", ["const:45d1b4:8", "const:4:8"]]
- 0045d1b4 ["CALL", null, ["callee:00c591c0:8"]]
+ 0045d1c4 ["INT_ADD", "register:40f0:8", ["const:45d1c4:8", "const:4:8"]]
+ 0045d1c4 ["CALL", null, ["callee:00c591c0:8"]]
- 0045d1b4 bytes 5fef1f94
+ 0045d1c4 bytes ffef1f94
- 0045d1c4 ["COPY", "tmp:0:8", ["const:d00:8"]]
- 0045d1c4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045d1c4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045d1c4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0045d1d4 ["COPY", "tmp:0:8", ["const:f90:8"]]
+ 0045d1d4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0045d1d4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0045d1d4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045d1c4 bytes 08013491
+ 0045d1d4 bytes 08413e91
- 0045d1e8 ["COPY", "register:0:8", ["register:4040:8"]]
- 0045d1e8 ["INT_ADD", "register:40f0:8", ["const:45d1e8:8", "const:4:8"]]
- 0045d1e8 ["CALLIND", null, ["register:0:8"]]
+ 0045d1f8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045d1f8 ["INT_ADD", "register:40f0:8", ["const:45d1f8:8", "const:4:8"]]
+ 0045d1f8 ["CALLIND", null, ["register:0:8"]]
- 0045d1e8 bytes 00013fd6
+ 0045d1f8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9e65ba02f475b5c438283dc7709952b2"></a>

### [`0045d228`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045d/0045d228.md) → [`0045d238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045d238.md) FUN_0045d238

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045d254",
      "incomplete_value": false,
      "site": "0045d254",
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
            "const:f90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045d244",
      "incomplete_value": false,
      "site": "0045d244",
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
            "const:d00:8"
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
      "0045d254",
      "DATA",
      [
        "storage",
        "00c64d00",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045d254",
      "DATA",
      [
        "storage",
        "00c64f90",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045d240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045d/0045d228.md#insn-0045d240) · [`0045d264`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045d/0045d228.md#insn-0045d264)
- 新版 [`0045d250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045d238.md#insn-0045d250) · [`0045d274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045d238.md#insn-0045d274)

~~~diff
- 0045d240 ["COPY", "tmp:0:8", ["const:d00:8"]]
- 0045d240 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0045d240 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0045d240 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0045d250 ["COPY", "tmp:0:8", ["const:f90:8"]]
+ 0045d250 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0045d250 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0045d250 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0045d240 bytes 29013491
+ 0045d250 bytes 29413e91
- 0045d264 ["COPY", "register:0:8", ["register:4048:8"]]
- 0045d264 ["INT_ADD", "register:40f0:8", ["const:45d264:8", "const:4:8"]]
- 0045d264 ["CALLIND", null, ["register:0:8"]]
+ 0045d274 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0045d274 ["INT_ADD", "register:40f0:8", ["const:45d274:8", "const:4:8"]]
+ 0045d274 ["CALLIND", null, ["register:0:8"]]
- 0045d264 bytes 20013fd6
+ 0045d274 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cc38fab9f9d0279259497256de5c0176"></a>

### [`0045daf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045d/0045daf0.md) → [`0045db00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045db00.md) FUN_0045db00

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
      "definition_site": "0045db0c",
      "incomplete_value": false,
      "site": "0045db18",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045dafc",
      "incomplete_value": false,
      "site": "0045db08",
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
            "const:d80:8"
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
      "0045db18",
      "DATA",
      [
        "storage",
        "00c64d80",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045db18",
      "DATA",
      [
        "storage",
        "00c65010",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045daf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045d/0045daf0.md#insn-0045daf8) · [`0045dafc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045d/0045daf0.md#insn-0045dafc)
- 新版 [`0045db08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045db00.md#insn-0045db08) · [`0045db0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045db00.md#insn-0045db0c)

~~~diff
- 0045daf8 ["COPY", "register:4050:8", ["const:c64000:8"]]
+ 0045db08 ["COPY", "register:4050:8", ["const:c65000:8"]]
- 0045daf8 bytes 2a4000f0
+ 0045db08 bytes 4a400090
- 0045dafc ["COPY", "tmp:0:8", ["const:d80:8"]]
- 0045dafc ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 0045dafc ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 0045dafc ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 0045db0c ["COPY", "tmp:0:8", ["const:10:8"]]
+ 0045db0c ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 0045db0c ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 0045db0c ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 0045dafc bytes 4a013691
+ 0045db0c bytes 4a410091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8f2bf4f5de11b813e2b2ee1b0dd8bf0d"></a>

### [`0045db34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045d/0045db34.md) → [`0045db44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045db44.md) FUN_0045db44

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
      "definition_site": "0045db5c",
      "incomplete_value": false,
      "site": "0045db68",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045db4c",
      "incomplete_value": false,
      "site": "0045db58",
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
            "const:d80:8"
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
      "0045db68",
      "DATA",
      [
        "storage",
        "00c64d80",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045db68",
      "DATA",
      [
        "storage",
        "00c65010",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045db48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045d/0045db34.md#insn-0045db48) · [`0045db4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045d/0045db34.md#insn-0045db4c) · [`0045db7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045d/0045db34.md#insn-0045db7c)
- 新版 [`0045db58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045db44.md#insn-0045db58) · [`0045db5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045db44.md#insn-0045db5c) · [`0045db8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045db44.md#insn-0045db8c)

~~~diff
- 0045db48 ["COPY", "register:4040:8", ["const:c64000:8"]]
+ 0045db58 ["COPY", "register:4040:8", ["const:c65000:8"]]
- 0045db48 bytes 284000f0
+ 0045db58 bytes 48400090
- 0045db4c ["COPY", "tmp:0:8", ["const:d80:8"]]
- 0045db4c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045db4c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045db4c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0045db5c ["COPY", "tmp:0:8", ["const:10:8"]]
+ 0045db5c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0045db5c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0045db5c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045db4c bytes 08013691
+ 0045db5c bytes 08410091
- 0045db7c ["COPY", "register:0:8", ["register:4040:8"]]
- 0045db7c ["INT_ADD", "register:40f0:8", ["const:45db7c:8", "const:4:8"]]
- 0045db7c ["CALLIND", null, ["register:0:8"]]
+ 0045db8c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045db8c ["INT_ADD", "register:40f0:8", ["const:45db8c:8", "const:4:8"]]
+ 0045db8c ["CALLIND", null, ["register:0:8"]]
- 0045db7c bytes 00013fd6
+ 0045db8c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7131577f515fb17742ed61168eb28bad"></a>

### [`0045db90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045d/0045db90.md) → [`0045dba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045dba0.md) FUN_0045dba0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045dbcc",
      "incomplete_value": false,
      "site": "0045dbcc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045dbbc",
      "incomplete_value": false,
      "site": "0045dbbc",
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
            "const:d80:8"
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
      "0045dbcc",
      "DATA",
      [
        "storage",
        "00c64d80",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045dbcc",
      "DATA",
      [
        "storage",
        "00c65010",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045dba4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045d/0045db90.md#insn-0045dba4) · [`0045dbb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045d/0045db90.md#insn-0045dbb0) · [`0045dbb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045d/0045db90.md#insn-0045dbb4)
- 新版 [`0045dbb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045dba0.md#insn-0045dbb4) · [`0045dbc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045dba0.md#insn-0045dbc0) · [`0045dbc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045dba0.md#insn-0045dbc4)

~~~diff
- 0045dba4 ["INT_ADD", "register:40f0:8", ["const:45dba4:8", "const:4:8"]]
- 0045dba4 ["CALL", null, ["callee:00c591c0:8"]]
+ 0045dbb4 ["INT_ADD", "register:40f0:8", ["const:45dbb4:8", "const:4:8"]]
+ 0045dbb4 ["CALL", null, ["callee:00c591c0:8"]]
- 0045dba4 bytes e3ec1f94
+ 0045dbb4 bytes 83ed1f94
- 0045dbb0 ["COPY", "register:4040:8", ["const:c64000:8"]]
+ 0045dbc0 ["COPY", "register:4040:8", ["const:c65000:8"]]
- 0045dbb0 bytes 284000f0
+ 0045dbc0 bytes 48400090
- 0045dbb4 ["COPY", "tmp:0:8", ["const:d80:8"]]
- 0045dbb4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045dbb4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045dbb4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0045dbc4 ["COPY", "tmp:0:8", ["const:10:8"]]
+ 0045dbc4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0045dbc4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0045dbc4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045dbb4 bytes 08013691
+ 0045dbc4 bytes 08410091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ed57ac18bc0bdf1fa6672137f130e7d6"></a>

### [`0045dc18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045d/0045dc18.md) → [`0045dc28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045dc28.md) FUN_0045dc28

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045dc44",
      "incomplete_value": false,
      "site": "0045dc44",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045dc34",
      "incomplete_value": false,
      "site": "0045dc34",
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
            "const:d80:8"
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
      "0045dc44",
      "DATA",
      [
        "storage",
        "00c64d80",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045dc44",
      "DATA",
      [
        "storage",
        "00c65010",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045dc2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045d/0045dc18.md#insn-0045dc2c) · [`0045dc30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045d/0045dc18.md#insn-0045dc30) · [`0045dc54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045d/0045dc18.md#insn-0045dc54)
- 新版 [`0045dc3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045dc28.md#insn-0045dc3c) · [`0045dc40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045dc28.md#insn-0045dc40) · [`0045dc64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045dc28.md#insn-0045dc64)

~~~diff
- 0045dc2c ["COPY", "register:4048:8", ["const:c64000:8"]]
+ 0045dc3c ["COPY", "register:4048:8", ["const:c65000:8"]]
- 0045dc2c bytes 294000f0
+ 0045dc3c bytes 49400090
- 0045dc30 ["COPY", "tmp:0:8", ["const:d80:8"]]
- 0045dc30 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0045dc30 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0045dc30 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0045dc40 ["COPY", "tmp:0:8", ["const:10:8"]]
+ 0045dc40 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0045dc40 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0045dc40 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0045dc30 bytes 29013691
+ 0045dc40 bytes 29410091
- 0045dc54 ["COPY", "register:0:8", ["register:4048:8"]]
- 0045dc54 ["INT_ADD", "register:40f0:8", ["const:45dc54:8", "const:4:8"]]
- 0045dc54 ["CALLIND", null, ["register:0:8"]]
+ 0045dc64 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0045dc64 ["INT_ADD", "register:40f0:8", ["const:45dc64:8", "const:4:8"]]
+ 0045dc64 ["CALLIND", null, ["register:0:8"]]
- 0045dc54 bytes 20013fd6
+ 0045dc64 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4c61e3e1763b1dc3a461fda460b6f12d"></a>

### [`0045dd14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045d/0045dd14.md) → [`0045dd24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045dd24.md) FUN_0045dd24

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`00a1b6a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a1b/00a1b6a4.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`00a1ba0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a1b/00a1ba0c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `store_destination` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "0045de38",
      "incomplete_value": false,
      "site": "0045de38",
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
            "const:e58:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045de28",
      "incomplete_value": false,
      "site": "0045de28",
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
            "const:bd8:8"
          ]
        ]
      ]
    },
    "ordinal": 12,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "0045de3c",
      "incomplete_value": false,
      "site": "0045de3c",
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
            "const:e70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045de2c",
      "incomplete_value": false,
      "site": "0045de2c",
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
            "const:bf0:8"
          ]
        ]
      ]
    },
    "ordinal": 13,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "0045dd80",
      "incomplete_value": true,
      "site": "0045dd80",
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
      "definition_site": "0045dd70",
      "incomplete_value": true,
      "site": "0045dd70",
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0045dd78",
      "READ",
      [
        "storage",
        "00ca5bd0",
        null,
        "undefined8"
      ]
    ],
    [
      "0045dd78",
      "READ",
      [
        "storage",
        "00ca5bd8",
        null,
        "undefined8"
      ]
    ],
    [
      "0045dde4",
      "READ",
      [
        "storage",
        "00ca5bd0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0045dd78",
      "READ",
      [
        "storage",
        "00ca5e50",
        null,
        "undefined8"
      ]
    ],
    [
      "0045dd78",
      "READ",
      [
        "storage",
        "00ca5e58",
        null,
        "undefined8"
      ]
    ],
    [
      "0045dde4",
      "READ",
      [
        "storage",
        "00ca5e50",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045de28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045d/0045dd14.md#insn-0045de28) · [`0045de2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045d/0045dd14.md#insn-0045de2c) · [`0045dd44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045d/0045dd14.md#insn-0045dd44)
- 新版 [`0045de38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045dd24.md#insn-0045de38) · [`0045de3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045dd24.md#insn-0045de3c) · [`0045dd54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045dd24.md#insn-0045dd54)

~~~diff
- 0045de28 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:bd8:8"]]
- 0045de28 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4098:8"]]
+ 0045de38 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e58:8"]]
+ 0045de38 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4098:8"]]
- 0045de28 bytes 13ed05f9
+ 0045de38 bytes 132d07f9
- 0045de2c ["COPY", "tmp:0:4", ["const:0:4"]]
- 0045de2c ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 0045de2c ["INT_ADD", "tmp:2:8", ["register:4048:8", "const:bf0:8"]]
- 0045de2c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 0045de3c ["COPY", "tmp:0:4", ["const:0:4"]]
+ 0045de3c ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 0045de3c ["INT_ADD", "tmp:2:8", ["register:4048:8", "const:e70:8"]]
+ 0045de3c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 0045de2c bytes 3fc12f39
+ 0045de3c bytes 3fc13939
- 0045dd44 ["INT_ADD", "register:40f0:8", ["const:45dd44:8", "const:4:8"]]
- 0045dd44 ["CALL", null, ["callee:00852654:8"]]
+ 0045dd54 ["INT_ADD", "register:40f0:8", ["const:45dd54:8", "const:4:8"]]
+ 0045dd54 ["CALL", null, ["callee:00852654:8"]]
- 0045dd44 bytes eed10f94
+ 0045dd54 bytes 40d20f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-90ee9c7d9b4ec5aad19013bea6ac1dbf"></a>

### [`0045e1cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045e/0045e1cc.md) → [`0045e1dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e1dc.md) FUN_0045e1dc

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0045ded8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045d/0045ded8.md) · 呼出先 1件 [`0043bad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bad8.md)
- 新版 呼出元 1件 [`0045dee8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045dee8.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)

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
      "definition_site": "0045e1e8",
      "incomplete_value": false,
      "site": "0045e1ec",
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
      "definition_site": "0045e1d8",
      "incomplete_value": false,
      "site": "0045e1dc",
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
      "0045e1e8",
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
      "0045e1e8",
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

- 旧版 [`0045e1dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045e/0045e1cc.md#insn-0045e1dc) · [`0045e1d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045e/0045e1cc.md#insn-0045e1d4) · [`0045e1d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045e/0045e1cc.md#insn-0045e1d8)
- 新版 [`0045e1ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e1dc.md#insn-0045e1ec) · [`0045e1e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e1dc.md#insn-0045e1e4) · [`0045e1e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e1dc.md#insn-0045e1e8)

~~~diff
- 0045e1dc ["INT_ADD", "register:40f0:8", ["const:45e1dc:8", "const:4:8"]]
- 0045e1dc ["CALL", null, ["callee:0043bae8:8"]]
+ 0045e1ec ["INT_ADD", "register:40f0:8", ["const:45e1ec:8", "const:4:8"]]
+ 0045e1ec ["CALL", null, ["callee:0043bae8:8"]]
- 0045e1dc bytes 3f76ff97
+ 0045e1ec bytes 3f76ff97
- 0045e1d4 ["COPY", "register:4000:8", ["const:2b8000:8"]]
+ 0045e1e4 ["COPY", "register:4000:8", ["const:2b7000:8"]]
- 0045e1d4 bytes c0f2ffd0
+ 0045e1e4 bytes c0f2ffb0
- 0045e1d8 ["COPY", "tmp:0:8", ["const:5b:8"]]
- 0045e1d8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 0045e1d8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 0045e1d8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 0045e1e8 ["COPY", "tmp:0:8", ["const:fc7:8"]]
+ 0045e1e8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 0045e1e8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 0045e1e8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 0045e1d8 bytes 006c0191
+ 0045e1e8 bytes 001c3f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6814a8b72b6f7964f2b8e49b7772d02b"></a>

### [`0045e1e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045e/0045e1e4.md) → [`0045e1f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e1f4.md) FUN_0045e1f4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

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
      "definition_site": "0045e218",
      "incomplete_value": false,
      "site": "0045e218",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045e208",
      "incomplete_value": false,
      "site": "0045e208",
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
            "const:e10:8"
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
      "0045e218",
      "DATA",
      [
        "storage",
        "00c64e10",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045e218",
      "DATA",
      [
        "storage",
        "00c650a0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045e1f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045e/0045e1e4.md#insn-0045e1f8) · [`0045e200`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045e/0045e1e4.md#insn-0045e200) · [`0045e204`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045e/0045e1e4.md#insn-0045e204)
- 新版 [`0045e208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e1f4.md#insn-0045e208) · [`0045e210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e1f4.md#insn-0045e210) · [`0045e214`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e1f4.md#insn-0045e214)

~~~diff
- 0045e1f8 ["INT_ADD", "register:40f0:8", ["const:45e1f8:8", "const:4:8"]]
- 0045e1f8 ["CALL", null, ["callee:00c591c0:8"]]
+ 0045e208 ["INT_ADD", "register:40f0:8", ["const:45e208:8", "const:4:8"]]
+ 0045e208 ["CALL", null, ["callee:00c591c0:8"]]
- 0045e1f8 bytes 4eeb1f94
+ 0045e208 bytes eeeb1f94
- 0045e200 ["COPY", "register:4040:8", ["const:c64000:8"]]
+ 0045e210 ["COPY", "register:4040:8", ["const:c65000:8"]]
- 0045e200 bytes 284000d0
+ 0045e210 bytes 284000f0
- 0045e204 ["COPY", "tmp:0:8", ["const:e10:8"]]
- 0045e204 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045e204 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045e204 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0045e214 ["COPY", "tmp:0:8", ["const:a0:8"]]
+ 0045e214 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0045e214 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0045e214 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045e204 bytes 08413891
+ 0045e214 bytes 08810291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-12160608f9b528623ed7a4aecfa15317"></a>

### [`0045e218`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045e/0045e218.md) → [`0045e228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e228.md) FUN_0045e228

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 60.00% / 新版 60.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045e234",
      "incomplete_value": false,
      "site": "0045e234",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045e224",
      "incomplete_value": false,
      "site": "0045e224",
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
            "const:e10:8"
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
      "0045e234",
      "DATA",
      [
        "storage",
        "00c64e10",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045e234",
      "DATA",
      [
        "storage",
        "00c650a0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045e21c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045e/0045e218.md#insn-0045e21c) · [`0045e220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045e/0045e218.md#insn-0045e220)
- 新版 [`0045e22c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e228.md#insn-0045e22c) · [`0045e230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e228.md#insn-0045e230)

~~~diff
- 0045e21c ["COPY", "register:4048:8", ["const:c64000:8"]]
+ 0045e22c ["COPY", "register:4048:8", ["const:c65000:8"]]
- 0045e21c bytes 294000d0
+ 0045e22c bytes 294000f0
- 0045e220 ["COPY", "tmp:0:8", ["const:e10:8"]]
- 0045e220 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0045e220 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0045e220 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0045e230 ["COPY", "tmp:0:8", ["const:a0:8"]]
+ 0045e230 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0045e230 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0045e230 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0045e220 bytes 29413891
+ 0045e230 bytes 29810291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d1942465143eb3d3e2eada570740d9fb"></a>

### [`0045e234`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045e/0045e234.md) → [`0045e244`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e244.md) FUN_0045e244

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`004413ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004413ec.md) [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59180.md)
- 新版 呼出元 0件  · 呼出先 6件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 93.91% / 新版 93.91%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 2件, `call_argument_candidate` 2件, `store_destination` 3件, `store_value` 1件

アドレスに依存する影響 `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0045e298",
      "incomplete_value": true,
      "site": "0045e298",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:195:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045e288",
      "incomplete_value": true,
      "site": "0045e288",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:2b4:8"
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
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "0045e624",
      "incomplete_value": false,
      "site": "0045e624",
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
            "const:eb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045e614",
      "incomplete_value": false,
      "site": "0045e614",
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
            "const:c30:8"
          ]
        ]
      ]
    },
    "ordinal": 29,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "0045e628",
      "incomplete_value": false,
      "site": "0045e628",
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
            "const:ec8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045e618",
      "incomplete_value": false,
      "site": "0045e618",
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
            "const:c48:8"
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
      "0045e264",
      "PARAM",
      [
        "storage",
        "00ca5bf4",
        null,
        null
      ]
    ],
    [
      "0045e284",
      "READ",
      [
        "storage",
        "002b72b4",
        null,
        "string"
      ]
    ],
    [
      "0045e3ac",
      "READ",
      [
        "storage",
        "00ca5c28",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0045e264",
      "PARAM",
      [
        "storage",
        "00ca5e74",
        null,
        null
      ]
    ],
    [
      "0045e284",
      "READ",
      [
        "storage",
        "002b7195",
        null,
        "string"
      ]
    ],
    [
      "0045e3ac",
      "READ",
      [
        "storage",
        "00ca5ea8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045e254`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045e/0045e234.md#insn-0045e254) · [`0045e264`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045e/0045e234.md#insn-0045e264) · [`0045e298`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045e/0045e234.md#insn-0045e298)
- 新版 [`0045e264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e244.md#insn-0045e264) · [`0045e274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e244.md#insn-0045e274) · [`0045e2a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e244.md#insn-0045e2a8)

~~~diff
- 0045e254 ["COPY", "tmp:0:8", ["const:bf4:8"]]
- 0045e254 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 0045e254 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 0045e254 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 0045e264 ["COPY", "tmp:0:8", ["const:e74:8"]]
+ 0045e264 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 0045e264 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 0045e264 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 0045e254 bytes 00d02f91
+ 0045e264 bytes 00d03991
- 0045e264 ["INT_ADD", "register:40f0:8", ["const:45e264:8", "const:4:8"]]
- 0045e264 ["CALL", null, ["callee:00c59410:8"]]
+ 0045e274 ["INT_ADD", "register:40f0:8", ["const:45e274:8", "const:4:8"]]
+ 0045e274 ["CALL", null, ["callee:00c59410:8"]]
- 0045e264 bytes c7eb1f94
+ 0045e274 bytes 67ec1f94
- 0045e298 ["INT_ADD", "register:40f0:8", ["const:45e298:8", "const:4:8"]]
- 0045e298 ["CALL", null, ["callee:004413fc:8"]]
+ 0045e2a8 ["INT_ADD", "register:40f0:8", ["const:45e2a8:8", "const:4:8"]]
+ 0045e2a8 ["CALL", null, ["callee:004413fc:8"]]
- 0045e298 bytes 558cff97
+ 0045e2a8 bytes 558cff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ddee6eb9e2a81bddf7370a5e5f4a1d22"></a>

### [`0045e7d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045e/0045e7d0.md) → [`0045e7e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e7e0.md) FUN_0045e7e0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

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
      "definition_site": "0045e804",
      "incomplete_value": false,
      "site": "0045e804",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:120:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045e7f4",
      "incomplete_value": false,
      "site": "0045e7f4",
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
            "const:e90:8"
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
      "0045e804",
      "DATA",
      [
        "storage",
        "00c64e90",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045e804",
      "DATA",
      [
        "storage",
        "00c65120",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045e7e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045e/0045e7d0.md#insn-0045e7e4) · [`0045e7ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045e/0045e7d0.md#insn-0045e7ec) · [`0045e7f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045e/0045e7d0.md#insn-0045e7f0)
- 新版 [`0045e7f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e7e0.md#insn-0045e7f4) · [`0045e7fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e7e0.md#insn-0045e7fc) · [`0045e800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e7e0.md#insn-0045e800)

~~~diff
- 0045e7e4 ["INT_ADD", "register:40f0:8", ["const:45e7e4:8", "const:4:8"]]
- 0045e7e4 ["CALL", null, ["callee:00c591c0:8"]]
+ 0045e7f4 ["INT_ADD", "register:40f0:8", ["const:45e7f4:8", "const:4:8"]]
+ 0045e7f4 ["CALL", null, ["callee:00c591c0:8"]]
- 0045e7e4 bytes d3e91f94
+ 0045e7f4 bytes 73ea1f94
- 0045e7ec ["COPY", "register:4040:8", ["const:c64000:8"]]
+ 0045e7fc ["COPY", "register:4040:8", ["const:c65000:8"]]
- 0045e7ec bytes 284000d0
+ 0045e7fc bytes 284000f0
- 0045e7f0 ["COPY", "tmp:0:8", ["const:e90:8"]]
- 0045e7f0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045e7f0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045e7f0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0045e800 ["COPY", "tmp:0:8", ["const:120:8"]]
+ 0045e800 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0045e800 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0045e800 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045e7f0 bytes 08413a91
+ 0045e800 bytes 08810491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8aa99d51f108ae8a1ff56416f59cfc3d"></a>

### [`0045e804`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045e/0045e804.md) → [`0045e814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e814.md) FUN_0045e814

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 60.00% / 新版 60.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045e820",
      "incomplete_value": false,
      "site": "0045e820",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:120:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045e810",
      "incomplete_value": false,
      "site": "0045e810",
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
            "const:e90:8"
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
      "0045e820",
      "DATA",
      [
        "storage",
        "00c64e90",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045e820",
      "DATA",
      [
        "storage",
        "00c65120",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045e808`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045e/0045e804.md#insn-0045e808) · [`0045e80c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045e/0045e804.md#insn-0045e80c)
- 新版 [`0045e818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e814.md#insn-0045e818) · [`0045e81c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e814.md#insn-0045e81c)

~~~diff
- 0045e808 ["COPY", "register:4048:8", ["const:c64000:8"]]
+ 0045e818 ["COPY", "register:4048:8", ["const:c65000:8"]]
- 0045e808 bytes 294000d0
+ 0045e818 bytes 294000f0
- 0045e80c ["COPY", "tmp:0:8", ["const:e90:8"]]
- 0045e80c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0045e80c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0045e80c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0045e81c ["COPY", "tmp:0:8", ["const:120:8"]]
+ 0045e81c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0045e81c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0045e81c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0045e80c bytes 29413a91
+ 0045e81c bytes 29810491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1288afa4626e25590018e03e807afa10"></a>

### [`0045e820`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045e/0045e820.md) → [`0045e830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e830.md) FUN_0045e830

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 6件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`00768e5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00768/00768e5c.md) [`007694f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00769/007694f8.md) [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00768e68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00768/00768e68.md) [`00769504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00769/00769504.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 branch_value, call, call_count, call_target, constant, operands_and_dependencies, operation_sequence, store_destination, unresolved_call_alignment

命令の説明率　旧版 89.29% / 新版 89.29%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_target` 2件, `store_destination` 2件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "0045e938",
      "incomplete_value": false,
      "site": "0045e938",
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
            "const:eb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045e928",
      "incomplete_value": false,
      "site": "0045e928",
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
            "const:c30:8"
          ]
        ]
      ]
    },
    "ordinal": 11,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "0045e93c",
      "incomplete_value": false,
      "site": "0045e93c",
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
            "const:ec8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045e92c",
      "incomplete_value": false,
      "site": "0045e92c",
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
            "const:c48:8"
          ]
        ]
      ]
    },
    "ordinal": 12,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "0045e898",
      "incomplete_value": true,
      "site": "0045e898",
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
      "definition_site": "0045e888",
      "incomplete_value": true,
      "site": "0045e888",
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0045e86c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00768e5c"
      ]
    ],
    [
      "unmatched:0045e860",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00852654"
      ]
    ],
    [
      "0045e874",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "007694f8"
      ]
    ]
  ],
  "added": [
    [
      "0045e86c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00768e68"
      ]
    ],
    [
      "0045e870",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00852654"
      ]
    ],
    [
      "0045e874",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00769504"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045e850`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045e/0045e820.md#insn-0045e850) · [`0045e85c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045e/0045e820.md#insn-0045e85c) · [`0045e860`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045e/0045e820.md#insn-0045e860)
- 新版 [`0045e860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e830.md#insn-0045e860) · [`0045e86c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e830.md#insn-0045e86c)

~~~diff
- 0045e850 ["INT_ADD", "register:40f0:8", ["const:45e850:8", "const:4:8"]]
- 0045e850 ["CALL", null, ["callee:00852654:8"]]
+ 0045e860 ["INT_ADD", "register:40f0:8", ["const:45e860:8", "const:4:8"]]
+ 0045e860 ["CALL", null, ["callee:00852654:8"]]
- 0045e850 bytes 2bcf0f94
+ 0045e860 bytes 7dcf0f94
- 0045e85c ["INT_ADD", "register:40f0:8", ["const:45e85c:8", "const:4:8"]]
- 0045e85c ["CALL", null, ["ram:768e5c:8"]]
+ 0045e86c ["INT_ADD", "register:40f0:8", ["const:45e86c:8", "const:4:8"]]
+ 0045e86c ["CALL", null, ["ram:768e68:8"]]
- 0045e85c bytes 80290c94
+ 0045e86c bytes 7f290c94
- 0045e860 ["INT_ADD", "register:40f0:8", ["const:45e860:8", "const:4:8"]]
- 0045e860 ["CALL", null, ["callee:00852654:8"]]
- 0045e860 bytes 27cf0f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3dde90787695ba80d6124943b676e270"></a>

### [`0045e9c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045e/0045e9c8.md) → [`0045e9d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e9d8.md) FUN_0045e9d8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`0045f6c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045f6c8.md) · 呼出先 6件 [`004413ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004413ec.md) [`0045ef44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045e/0045ef44.md) [`0059822c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00598/0059822c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`0045f6d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f6d8.md) · 呼出先 6件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`0045ef54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045ef54.md) [`0059823c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/0059823c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 94.32% / 新版 94.32%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 9件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0045ea84",
      "incomplete_value": true,
      "site": "0045ea94",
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
                "const:2b5000:8"
              ],
              [
                "leaf",
                "const:e89:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045ea74",
      "incomplete_value": true,
      "site": "0045ea84",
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
                "const:2b5000:8"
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
    "ordinal": 19,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0045eba4",
      "incomplete_value": true,
      "site": "0045ebb4",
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
                "const:2bb000:8"
              ],
              [
                "leaf",
                "const:1f6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045eb94",
      "incomplete_value": true,
      "site": "0045eba4",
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
                "const:2bb000:8"
              ],
              [
                "leaf",
                "const:299:8"
              ]
            ]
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
      "definition_site": "0045eba4",
      "incomplete_value": true,
      "site": "0045ebb4",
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
      "definition_site": "0045eb94",
      "incomplete_value": true,
      "site": "0045eba4",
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
      "0045ea84",
      "READ",
      [
        "storage",
        "002b5fa8",
        null,
        "string"
      ]
    ],
    [
      "0045eba4",
      "READ",
      [
        "storage",
        "002bb299",
        null,
        "string"
      ]
    ],
    [
      "0045eba4",
      "READ",
      [
        "storage",
        "002bb2a9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0045ea84",
      "READ",
      [
        "storage",
        "002b5e89",
        null,
        "string"
      ]
    ],
    [
      "0045eba4",
      "READ",
      [
        "storage",
        "002bb1f6",
        null,
        "string"
      ]
    ],
    [
      "0045eba4",
      "READ",
      [
        "storage",
        "002bb206",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045ebb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045e/0045e9c8.md#insn-0045ebb4) · [`0045ec14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045e/0045e9c8.md#insn-0045ec14) · [`0045ea28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045e/0045e9c8.md#insn-0045ea28)
- 新版 [`0045ebc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e9d8.md#insn-0045ebc4) · [`0045ec24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e9d8.md#insn-0045ec24) · [`0045ea38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e9d8.md#insn-0045ea38)

~~~diff
- 0045ebb4 ["INT_ADD", "register:40f0:8", ["const:45ebb4:8", "const:4:8"]]
- 0045ebb4 ["CALL", null, ["callee:0059823c:8"]]
+ 0045ebc4 ["INT_ADD", "register:40f0:8", ["const:45ebc4:8", "const:4:8"]]
+ 0045ebc4 ["CALL", null, ["callee:0059823c:8"]]
- 0045ebb4 bytes 9ee50494
+ 0045ebc4 bytes 9ee50494
- 0045ec14 ["INT_ADD", "register:40f0:8", ["const:45ec14:8", "const:4:8"]]
- 0045ec14 ["CALL", null, ["callee:0059823c:8"]]
+ 0045ec24 ["INT_ADD", "register:40f0:8", ["const:45ec24:8", "const:4:8"]]
+ 0045ec24 ["CALL", null, ["callee:0059823c:8"]]
- 0045ec14 bytes 86e50494
+ 0045ec24 bytes 86e50494
- 0045ea28 ["INT_ADD", "register:40f0:8", ["const:45ea28:8", "const:4:8"]]
- 0045ea28 ["CALL", null, ["callee:004413fc:8"]]
+ 0045ea38 ["INT_ADD", "register:40f0:8", ["const:45ea38:8", "const:4:8"]]
+ 0045ea38 ["CALL", null, ["callee:004413fc:8"]]
- 0045ea28 bytes 718aff97
+ 0045ea38 bytes 718aff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c71f6fd3320c3afc1f08f7352562167d"></a>

### [`0045ef44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045e/0045ef44.md) → [`0045ef54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045ef54.md) FUN_0045ef54

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`0045e9c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045e/0045e9c8.md) · 呼出先 5件 [`004413ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004413ec.md) [`0059822c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00598/0059822c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`0045e9d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e9d8.md) · 呼出先 5件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`0059823c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/0059823c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 85.16% / 新版 85.16%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0045efa0",
      "incomplete_value": true,
      "site": "0045efa0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b3b:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045ef90",
      "incomplete_value": true,
      "site": "0045ef90",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:bc6:8"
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
      "definition_site": "0045efa4",
      "incomplete_value": true,
      "site": "0045efa4",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "0045ef94",
      "incomplete_value": true,
      "site": "0045ef94",
      "value": [
        "LOAD",
        "8",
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
    "ordinal": 12,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0045f00c",
      "incomplete_value": true,
      "site": "0045f00c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2b5000:8"
              ],
              [
                "leaf",
                "const:e9b:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045effc",
      "incomplete_value": true,
      "site": "0045effc",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2b5000:8"
              ],
              [
                "leaf",
                "const:fba:8"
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
      "0045ef90",
      "READ",
      [
        "storage",
        "002a8bc6",
        null,
        "string"
      ]
    ],
    [
      "0045ef94",
      "READ",
      [
        "storage",
        "002a8bcc",
        null,
        "string"
      ]
    ],
    [
      "0045eff8",
      "READ",
      [
        "storage",
        "002b5fba",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0045ef90",
      "READ",
      [
        "storage",
        "002a8b3b",
        null,
        "string"
      ]
    ],
    [
      "0045ef94",
      "READ",
      [
        "storage",
        "002a8b41",
        null,
        "string"
      ]
    ],
    [
      "0045eff8",
      "READ",
      [
        "storage",
        "002b5e9b",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045efa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045e/0045ef44.md#insn-0045efa4) · [`0045f00c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045e/0045ef44.md#insn-0045f00c) · [`0045f0b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045e/0045ef44.md#insn-0045f0b0)
- 新版 [`0045efb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045ef54.md#insn-0045efb4) · [`0045f01c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045ef54.md#insn-0045f01c) · [`0045f0c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045ef54.md#insn-0045f0c0)

~~~diff
- 0045efa4 ["INT_ADD", "register:40f0:8", ["const:45efa4:8", "const:4:8"]]
- 0045efa4 ["CALL", null, ["callee:004413fc:8"]]
+ 0045efb4 ["INT_ADD", "register:40f0:8", ["const:45efb4:8", "const:4:8"]]
+ 0045efb4 ["CALL", null, ["callee:004413fc:8"]]
- 0045efa4 bytes 1289ff97
+ 0045efb4 bytes 1289ff97
- 0045f00c ["INT_ADD", "register:40f0:8", ["const:45f00c:8", "const:4:8"]]
- 0045f00c ["CALL", null, ["callee:004413fc:8"]]
+ 0045f01c ["INT_ADD", "register:40f0:8", ["const:45f01c:8", "const:4:8"]]
+ 0045f01c ["CALL", null, ["callee:004413fc:8"]]
- 0045f00c bytes f888ff97
+ 0045f01c bytes f888ff97
- 0045f0b0 ["INT_ADD", "register:40f0:8", ["const:45f0b0:8", "const:4:8"]]
- 0045f0b0 ["CALL", null, ["callee:0059823c:8"]]
+ 0045f0c0 ["INT_ADD", "register:40f0:8", ["const:45f0c0:8", "const:4:8"]]
+ 0045f0c0 ["CALL", null, ["callee:0059823c:8"]]
- 0045f0b0 bytes 5fe40494
+ 0045f0c0 bytes 5fe40494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9ddc19bb9e320e01ad6124074858d908"></a>

### [`0045f17c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045f17c.md) → [`0045f18c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f18c.md) FUN_0045f18c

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
      "definition_site": "0045f190",
      "incomplete_value": false,
      "site": "0045f194",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:1a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045f180",
      "incomplete_value": false,
      "site": "0045f184",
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
            "const:f10:8"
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
      "0045f194",
      "DATA",
      [
        "storage",
        "00c64f10",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0045f194",
      "DATA",
      [
        "storage",
        "00c651a0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045f17c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045f17c.md#insn-0045f17c) · [`0045f180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045f17c.md#insn-0045f180)
- 新版 [`0045f18c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f18c.md#insn-0045f18c) · [`0045f190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f18c.md#insn-0045f190)

~~~diff
- 0045f17c ["COPY", "register:4040:8", ["const:c64000:8"]]
+ 0045f18c ["COPY", "register:4040:8", ["const:c65000:8"]]
- 0045f17c bytes 284000b0
+ 0045f18c bytes 284000d0
- 0045f180 ["COPY", "tmp:0:8", ["const:f10:8"]]
- 0045f180 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045f180 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045f180 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0045f190 ["COPY", "tmp:0:8", ["const:1a0:8"]]
+ 0045f190 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0045f190 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0045f190 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045f180 bytes 08413c91
+ 0045f190 bytes 08810691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-669a1e6a85a417df3059e8765a01ae6a"></a>

### [`0045f18c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045f18c.md) → [`0045f19c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f19c.md) FUN_0045f19c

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
      "definition_site": "0045f1ac",
      "incomplete_value": false,
      "site": "0045f1b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:1a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045f19c",
      "incomplete_value": false,
      "site": "0045f1a4",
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
            "const:f10:8"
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
      "0045f1b4",
      "DATA",
      [
        "storage",
        "00c64f10",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0045f1b4",
      "DATA",
      [
        "storage",
        "00c651a0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045f198`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045f18c.md#insn-0045f198) · [`0045f19c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045f18c.md#insn-0045f19c) · [`0045f1a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045f18c.md#insn-0045f1a8)
- 新版 [`0045f1a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f19c.md#insn-0045f1a8) · [`0045f1ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f19c.md#insn-0045f1ac) · [`0045f1b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f19c.md#insn-0045f1b8)

~~~diff
- 0045f198 ["COPY", "register:4040:8", ["const:c64000:8"]]
+ 0045f1a8 ["COPY", "register:4040:8", ["const:c65000:8"]]
- 0045f198 bytes 284000b0
+ 0045f1a8 bytes 284000d0
- 0045f19c ["COPY", "tmp:0:8", ["const:f10:8"]]
- 0045f19c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045f19c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045f19c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0045f1ac ["COPY", "tmp:0:8", ["const:1a0:8"]]
+ 0045f1ac ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0045f1ac ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0045f1ac ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045f19c bytes 08413c91
+ 0045f1ac bytes 08810691
- 0045f1a8 ["INT_ADD", "register:40f0:8", ["const:45f1a8:8", "const:4:8"]]
- 0045f1a8 ["CALL", null, ["callee:00c591d0:8"]]
+ 0045f1b8 ["INT_ADD", "register:40f0:8", ["const:45f1b8:8", "const:4:8"]]
+ 0045f1b8 ["CALL", null, ["callee:00c591d0:8"]]
- 0045f1a8 bytes 66e71f94
+ 0045f1b8 bytes 06e81f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bcfaa3e1b5f3018ecd401c8a0e2fb465"></a>

### [`0045f1c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045f1c8.md) → [`0045f1d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f1d8.md) FUN_0045f1d8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c58f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f00.md) [`00c59170`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59170.md) [`00c59390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59390.md) [`00c593a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c593a0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c59190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59190.md) [`00c59400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59400.md) [`00c59620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59620.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md)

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
      "definition_site": "0045f1fc",
      "incomplete_value": true,
      "site": "0045f1fc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "0045f1ec",
      "incomplete_value": true,
      "site": "0045f1ec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "0045f1f0",
      "READ",
      [
        "storage",
        "00c9bcf0",
        null,
        "pointer"
      ]
    ],
    [
      "0045f1fc",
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
      "0045f1f0",
      "READ",
      [
        "storage",
        "00c9bf80",
        null,
        "pointer"
      ]
    ],
    [
      "0045f1fc",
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

- 旧版 [`0045f1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045f1c8.md#insn-0045f1e0) · [`0045f1f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045f1c8.md#insn-0045f1f0) · [`0045f1f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045f1c8.md#insn-0045f1f8)
- 新版 [`0045f1f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f1d8.md#insn-0045f1f0) · [`0045f200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f1d8.md#insn-0045f200) · [`0045f208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f1d8.md#insn-0045f208)

~~~diff
- 0045f1e0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:cf0:8"]]
- 0045f1e0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 0045f1f0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:f80:8"]]
+ 0045f1f0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 0045f1e0 bytes 087946f9
+ 0045f1f0 bytes 08c147f9
- 0045f1f0 ["INT_ADD", "register:40f0:8", ["const:45f1f0:8", "const:4:8"]]
- 0045f1f0 ["CALL", null, ["callee:00c59400:8"]]
+ 0045f200 ["INT_ADD", "register:40f0:8", ["const:45f200:8", "const:4:8"]]
+ 0045f200 ["CALL", null, ["callee:00c59400:8"]]
- 0045f1f0 bytes e0e71f94
+ 0045f200 bytes 80e81f94
- 0045f1f8 ["INT_ADD", "register:40f0:8", ["const:45f1f8:8", "const:4:8"]]
- 0045f1f8 ["CALL", null, ["callee:00c59190:8"]]
+ 0045f208 ["INT_ADD", "register:40f0:8", ["const:45f208:8", "const:4:8"]]
+ 0045f208 ["CALL", null, ["callee:00c59190:8"]]
- 0045f1f8 bytes 42e71f94
+ 0045f208 bytes e2e71f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6bffbd72b64a473639f96d7c89981c9e"></a>

### [`0045f214`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045f214.md) → [`0045f224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f224.md) FUN_0045f224

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c58f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f00.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c59170`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59170.md) [`00c59390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59390.md) [`00c593a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c593a0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c59190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59190.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59400.md) [`00c59620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59620.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md)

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
      "definition_site": "0045f248",
      "incomplete_value": true,
      "site": "0045f248",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "0045f238",
      "incomplete_value": true,
      "site": "0045f238",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "0045f23c",
      "READ",
      [
        "storage",
        "00c9bcf0",
        null,
        "pointer"
      ]
    ],
    [
      "0045f248",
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
      "0045f23c",
      "READ",
      [
        "storage",
        "00c9bf80",
        null,
        "pointer"
      ]
    ],
    [
      "0045f248",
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

- 旧版 [`0045f22c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045f214.md#insn-0045f22c) · [`0045f23c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045f214.md#insn-0045f23c) · [`0045f244`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045f214.md#insn-0045f244)
- 新版 [`0045f23c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f224.md#insn-0045f23c) · [`0045f24c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f224.md#insn-0045f24c) · [`0045f254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f224.md#insn-0045f254)

~~~diff
- 0045f22c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:cf0:8"]]
- 0045f22c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 0045f23c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:f80:8"]]
+ 0045f23c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 0045f22c bytes 087946f9
+ 0045f23c bytes 08c147f9
- 0045f23c ["INT_ADD", "register:40f0:8", ["const:45f23c:8", "const:4:8"]]
- 0045f23c ["CALL", null, ["callee:00c59400:8"]]
+ 0045f24c ["INT_ADD", "register:40f0:8", ["const:45f24c:8", "const:4:8"]]
+ 0045f24c ["CALL", null, ["callee:00c59400:8"]]
- 0045f23c bytes cde71f94
+ 0045f24c bytes 6de81f94
- 0045f244 ["INT_ADD", "register:40f0:8", ["const:45f244:8", "const:4:8"]]
- 0045f244 ["CALL", null, ["callee:00c59190:8"]]
+ 0045f254 ["INT_ADD", "register:40f0:8", ["const:45f254:8", "const:4:8"]]
+ 0045f254 ["CALL", null, ["callee:00c59190:8"]]
- 0045f244 bytes 2fe71f94
+ 0045f254 bytes cfe71f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c8cb21c5a20f876c44389a819cc8bb0a"></a>

### [`0045f274`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045f274.md) → [`0045f284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f284.md) FUN_0045f284

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0045f1bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045f1bc.md) · 呼出先 12件 [`0045aa28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045aa28.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c59390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59390.md)
- 新版 呼出元 1件 [`0045f1cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f1cc.md) · 呼出先 12件 [`0045aa38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aa38.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59620.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.52% / 新版 94.52%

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
      "definition_site": "0045f328",
      "incomplete_value": true,
      "site": "0045f32c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "0045f318",
      "incomplete_value": true,
      "site": "0045f31c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "0045f304",
      "incomplete_value": true,
      "site": "0045f30c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "0045f2f4",
      "incomplete_value": true,
      "site": "0045f2fc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 4,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0045f300",
      "incomplete_value": false,
      "site": "0045f30c",
      "value": [
        "leaf",
        "const:45aa38:8"
      ]
    },
    "old": {
      "definition_site": "0045f2f0",
      "incomplete_value": false,
      "site": "0045f2fc",
      "value": [
        "leaf",
        "const:45aa28:8"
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
      "0045f300",
      "PARAM",
      [
        "storage",
        "0045aa28",
        null,
        null
      ]
    ],
    [
      "0045f304",
      "READ",
      [
        "storage",
        "00c9bcf8",
        null,
        "pointer"
      ]
    ],
    [
      "0045f304",
      "PARAM",
      [
        "storage",
        "00c93d50",
        "_ZTINSt6__ndk112future_errorE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "0045f300",
      "PARAM",
      [
        "storage",
        "0045aa38",
        null,
        null
      ]
    ],
    [
      "0045f304",
      "READ",
      [
        "storage",
        "00c9bf88",
        null,
        "pointer"
      ]
    ],
    [
      "0045f304",
      "PARAM",
      [
        "storage",
        "00c93fe0",
        "_ZTINSt6__ndk112future_errorE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045f2fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045f274.md#insn-0045f2fc) · [`0045f32c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045f274.md#insn-0045f32c) · [`0045f2b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045f274.md#insn-0045f2b4)
- 新版 [`0045f30c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f284.md#insn-0045f30c) · [`0045f33c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f284.md#insn-0045f33c) · [`0045f2c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f284.md#insn-0045f2c4)

~~~diff
- 0045f2fc ["INT_ADD", "register:40f0:8", ["const:45f2fc:8", "const:4:8"]]
- 0045f2fc ["CALL", null, ["callee:00c59660:8"]]
+ 0045f30c ["INT_ADD", "register:40f0:8", ["const:45f30c:8", "const:4:8"]]
+ 0045f30c ["CALL", null, ["callee:00c59660:8"]]
- 0045f2fc bytes 35e81f94
+ 0045f30c bytes d5e81f94
- 0045f32c ["INT_ADD", "register:40f0:8", ["const:45f32c:8", "const:4:8"]]
- 0045f32c ["CALL", null, ["callee:00c59680:8"]]
+ 0045f33c ["INT_ADD", "register:40f0:8", ["const:45f33c:8", "const:4:8"]]
+ 0045f33c ["CALL", null, ["callee:00c59680:8"]]
- 0045f32c bytes 31e81f94
+ 0045f33c bytes d1e81f94
- 0045f2b4 ["INT_ADD", "register:40f0:8", ["const:45f2b4:8", "const:4:8"]]
- 0045f2b4 ["CALL", null, ["callee:00c59620:8"]]
+ 0045f2c4 ["INT_ADD", "register:40f0:8", ["const:45f2c4:8", "const:4:8"]]
+ 0045f2c4 ["CALL", null, ["callee:00c59620:8"]]
- 0045f2b4 bytes 37e81f94
+ 0045f2c4 bytes d7e81f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4145000773cc8bead29a0a37d90725cc"></a>

### [`0045f498`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045f498.md) → [`0045f4a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f4a8.md) FUN_0045f4a8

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
      "definition_site": "0045f4b4",
      "incomplete_value": false,
      "site": "0045f4c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:248:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045f4a4",
      "incomplete_value": false,
      "site": "0045f4b0",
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
            "const:fb8:8"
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
      "0045f4c0",
      "DATA",
      [
        "storage",
        "00c64fb8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045f4c0",
      "DATA",
      [
        "storage",
        "00c65248",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045f4a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045f498.md#insn-0045f4a0) · [`0045f4a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045f498.md#insn-0045f4a4)
- 新版 [`0045f4b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f4a8.md#insn-0045f4b0) · [`0045f4b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f4a8.md#insn-0045f4b4)

~~~diff
- 0045f4a0 ["COPY", "register:4050:8", ["const:c64000:8"]]
+ 0045f4b0 ["COPY", "register:4050:8", ["const:c65000:8"]]
- 0045f4a0 bytes 2a4000b0
+ 0045f4b0 bytes 2a4000d0
- 0045f4a4 ["COPY", "tmp:0:8", ["const:fb8:8"]]
- 0045f4a4 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 0045f4a4 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 0045f4a4 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 0045f4b4 ["COPY", "tmp:0:8", ["const:248:8"]]
+ 0045f4b4 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 0045f4b4 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 0045f4b4 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 0045f4a4 bytes 4ae13e91
+ 0045f4b4 bytes 4a210991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9d81e51d17576d9f24968453680bdd2d"></a>

### [`0045f4dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045f4dc.md) → [`0045f4ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f4ec.md) FUN_0045f4ec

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
      "definition_site": "0045f504",
      "incomplete_value": false,
      "site": "0045f510",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:248:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045f4f4",
      "incomplete_value": false,
      "site": "0045f500",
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
            "const:fb8:8"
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
      "0045f510",
      "DATA",
      [
        "storage",
        "00c64fb8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045f510",
      "DATA",
      [
        "storage",
        "00c65248",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045f4f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045f4dc.md#insn-0045f4f0) · [`0045f4f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045f4dc.md#insn-0045f4f4) · [`0045f524`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045f4dc.md#insn-0045f524)
- 新版 [`0045f500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f4ec.md#insn-0045f500) · [`0045f504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f4ec.md#insn-0045f504) · [`0045f534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f4ec.md#insn-0045f534)

~~~diff
- 0045f4f0 ["COPY", "register:4040:8", ["const:c64000:8"]]
+ 0045f500 ["COPY", "register:4040:8", ["const:c65000:8"]]
- 0045f4f0 bytes 284000b0
+ 0045f500 bytes 284000d0
- 0045f4f4 ["COPY", "tmp:0:8", ["const:fb8:8"]]
- 0045f4f4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045f4f4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045f4f4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0045f504 ["COPY", "tmp:0:8", ["const:248:8"]]
+ 0045f504 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0045f504 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0045f504 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045f4f4 bytes 08e13e91
+ 0045f504 bytes 08210991
- 0045f524 ["COPY", "register:0:8", ["register:4040:8"]]
- 0045f524 ["INT_ADD", "register:40f0:8", ["const:45f524:8", "const:4:8"]]
- 0045f524 ["CALLIND", null, ["register:0:8"]]
+ 0045f534 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045f534 ["INT_ADD", "register:40f0:8", ["const:45f534:8", "const:4:8"]]
+ 0045f534 ["CALLIND", null, ["register:0:8"]]
- 0045f524 bytes 00013fd6
+ 0045f534 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9e9b529ecf5a7afb5ccb3d288a312450"></a>

### [`0045f538`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045f538.md) → [`0045f548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f548.md) FUN_0045f548

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "definition_site": "0045f574",
      "incomplete_value": false,
      "site": "0045f574",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:248:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045f564",
      "incomplete_value": false,
      "site": "0045f564",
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
            "const:fb8:8"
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
      "0045f574",
      "DATA",
      [
        "storage",
        "00c64fb8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045f574",
      "DATA",
      [
        "storage",
        "00c65248",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045f54c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045f538.md#insn-0045f54c) · [`0045f558`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045f538.md#insn-0045f558) · [`0045f55c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045f538.md#insn-0045f55c)
- 新版 [`0045f55c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f548.md#insn-0045f55c) · [`0045f568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f548.md#insn-0045f568) · [`0045f56c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f548.md#insn-0045f56c)

~~~diff
- 0045f54c ["INT_ADD", "register:40f0:8", ["const:45f54c:8", "const:4:8"]]
- 0045f54c ["CALL", null, ["callee:00c591c0:8"]]
+ 0045f55c ["INT_ADD", "register:40f0:8", ["const:45f55c:8", "const:4:8"]]
+ 0045f55c ["CALL", null, ["callee:00c591c0:8"]]
- 0045f54c bytes 79e61f94
+ 0045f55c bytes 19e71f94
- 0045f558 ["COPY", "register:4040:8", ["const:c64000:8"]]
+ 0045f568 ["COPY", "register:4040:8", ["const:c65000:8"]]
- 0045f558 bytes 284000b0
+ 0045f568 bytes 284000d0
- 0045f55c ["COPY", "tmp:0:8", ["const:fb8:8"]]
- 0045f55c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045f55c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045f55c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0045f56c ["COPY", "tmp:0:8", ["const:248:8"]]
+ 0045f56c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0045f56c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0045f56c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045f55c bytes 08e13e91
+ 0045f56c bytes 08210991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1a92bb8ff92b8bb5be776ec636d49176"></a>

### [`0045f5c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045f5c8.md) → [`0045f5d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f5d8.md) FUN_0045f5d8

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
      "definition_site": "0045f5f8",
      "incomplete_value": false,
      "site": "0045f5f8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:248:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045f5e8",
      "incomplete_value": false,
      "site": "0045f5e8",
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
            "const:fb8:8"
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
      "0045f5f8",
      "DATA",
      [
        "storage",
        "00c64fb8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045f5f8",
      "DATA",
      [
        "storage",
        "00c65248",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045f5e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045f5c8.md#insn-0045f5e0) · [`0045f5e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045f5c8.md#insn-0045f5e4) · [`0045f604`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045f5c8.md#insn-0045f604)
- 新版 [`0045f5f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f5d8.md#insn-0045f5f0) · [`0045f5f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f5d8.md#insn-0045f5f4) · [`0045f614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f5d8.md#insn-0045f614)

~~~diff
- 0045f5e0 ["COPY", "register:4040:8", ["const:c64000:8"]]
+ 0045f5f0 ["COPY", "register:4040:8", ["const:c65000:8"]]
- 0045f5e0 bytes 284000b0
+ 0045f5f0 bytes 284000d0
- 0045f5e4 ["COPY", "tmp:0:8", ["const:fb8:8"]]
- 0045f5e4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045f5e4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045f5e4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0045f5f4 ["COPY", "tmp:0:8", ["const:248:8"]]
+ 0045f5f4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0045f5f4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0045f5f4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045f5e4 bytes 08e13e91
+ 0045f5f4 bytes 08210991
- 0045f604 ["COPY", "register:0:8", ["register:4040:8"]]
- 0045f604 ["INT_ADD", "register:40f0:8", ["const:45f604:8", "const:4:8"]]
- 0045f604 ["CALLIND", null, ["register:0:8"]]
+ 0045f614 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045f614 ["INT_ADD", "register:40f0:8", ["const:45f614:8", "const:4:8"]]
+ 0045f614 ["CALLIND", null, ["register:0:8"]]
- 0045f604 bytes 00013fd6
+ 0045f614 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d3a7613af943679c9004d58f5bfdc6fa"></a>

### [`0045f98c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045f98c.md) → [`0045f99c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f99c.md) FUN_0045f99c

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
      "definition_site": "0045f9a8",
      "incomplete_value": false,
      "site": "0045f9b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:2c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045f998",
      "incomplete_value": false,
      "site": "0045f9a4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:38:8"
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
      "0045f9b4",
      "DATA",
      [
        "storage",
        "00c65038",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045f9b4",
      "DATA",
      [
        "storage",
        "00c652c8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045f998`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045f98c.md#insn-0045f998)
- 新版 [`0045f9a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f99c.md#insn-0045f9a8)

~~~diff
- 0045f998 ["COPY", "tmp:0:8", ["const:38:8"]]
- 0045f998 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 0045f998 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 0045f998 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 0045f9a8 ["COPY", "tmp:0:8", ["const:2c8:8"]]
+ 0045f9a8 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 0045f9a8 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 0045f9a8 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 0045f998 bytes 4ae10091
+ 0045f9a8 bytes 4a210b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-14297559b50554653a499d5077362234"></a>

### [`0045f9d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045f9d0.md) → [`0045f9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f9e0.md) FUN_0045f9e0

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
      "definition_site": "0045f9f8",
      "incomplete_value": false,
      "site": "0045fa04",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:2c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045f9e8",
      "incomplete_value": false,
      "site": "0045f9f4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:38:8"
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
      "0045fa04",
      "DATA",
      [
        "storage",
        "00c65038",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045fa04",
      "DATA",
      [
        "storage",
        "00c652c8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045f9e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045f9d0.md#insn-0045f9e8) · [`0045fa18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045f9d0.md#insn-0045fa18)
- 新版 [`0045f9f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f9e0.md#insn-0045f9f8) · [`0045fa28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f9e0.md#insn-0045fa28)

~~~diff
- 0045f9e8 ["COPY", "tmp:0:8", ["const:38:8"]]
- 0045f9e8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045f9e8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045f9e8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0045f9f8 ["COPY", "tmp:0:8", ["const:2c8:8"]]
+ 0045f9f8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0045f9f8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0045f9f8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045f9e8 bytes 08e10091
+ 0045f9f8 bytes 08210b91
- 0045fa18 ["COPY", "register:0:8", ["register:4040:8"]]
- 0045fa18 ["INT_ADD", "register:40f0:8", ["const:45fa18:8", "const:4:8"]]
- 0045fa18 ["CALLIND", null, ["register:0:8"]]
+ 0045fa28 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045fa28 ["INT_ADD", "register:40f0:8", ["const:45fa28:8", "const:4:8"]]
+ 0045fa28 ["CALLIND", null, ["register:0:8"]]
- 0045fa18 bytes 00013fd6
+ 0045fa28 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0be1a2837287a2496a9be5897d72bf6e"></a>

### [`0045fa2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045fa2c.md) → [`0045fa3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045fa3c.md) FUN_0045fa3c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045fa68",
      "incomplete_value": false,
      "site": "0045fa68",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:2c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045fa58",
      "incomplete_value": false,
      "site": "0045fa58",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:38:8"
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
      "0045fa68",
      "DATA",
      [
        "storage",
        "00c65038",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045fa68",
      "DATA",
      [
        "storage",
        "00c652c8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045fa40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045fa2c.md#insn-0045fa40) · [`0045fa50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045fa2c.md#insn-0045fa50) · [`0045fa74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045fa2c.md#insn-0045fa74)
- 新版 [`0045fa50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045fa3c.md#insn-0045fa50) · [`0045fa60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045fa3c.md#insn-0045fa60) · [`0045fa84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045fa3c.md#insn-0045fa84)

~~~diff
- 0045fa40 ["INT_ADD", "register:40f0:8", ["const:45fa40:8", "const:4:8"]]
- 0045fa40 ["CALL", null, ["callee:00c591c0:8"]]
+ 0045fa50 ["INT_ADD", "register:40f0:8", ["const:45fa50:8", "const:4:8"]]
+ 0045fa50 ["CALL", null, ["callee:00c591c0:8"]]
- 0045fa40 bytes 3ce51f94
+ 0045fa50 bytes dce51f94
- 0045fa50 ["COPY", "tmp:0:8", ["const:38:8"]]
- 0045fa50 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045fa50 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045fa50 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0045fa60 ["COPY", "tmp:0:8", ["const:2c8:8"]]
+ 0045fa60 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0045fa60 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0045fa60 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045fa50 bytes 08e10091
+ 0045fa60 bytes 08210b91
- 0045fa74 ["COPY", "register:0:8", ["register:4040:8"]]
- 0045fa74 ["INT_ADD", "register:40f0:8", ["const:45fa74:8", "const:4:8"]]
- 0045fa74 ["CALLIND", null, ["register:0:8"]]
+ 0045fa84 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045fa84 ["INT_ADD", "register:40f0:8", ["const:45fa84:8", "const:4:8"]]
+ 0045fa84 ["CALLIND", null, ["register:0:8"]]
- 0045fa74 bytes 00013fd6
+ 0045fa84 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6801c12b660aa2911da67d0ecf5e4250"></a>

### [`0045fab4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045fab4.md) → [`0045fac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045fac4.md) FUN_0045fac4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045fae0",
      "incomplete_value": false,
      "site": "0045fae0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:2c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045fad0",
      "incomplete_value": false,
      "site": "0045fad0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:38:8"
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
      "0045fae0",
      "DATA",
      [
        "storage",
        "00c65038",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045fae0",
      "DATA",
      [
        "storage",
        "00c652c8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045facc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045fab4.md#insn-0045facc) · [`0045faf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045fab4.md#insn-0045faf0)
- 新版 [`0045fadc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045fac4.md#insn-0045fadc) · [`0045fb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045fac4.md#insn-0045fb00)

~~~diff
- 0045facc ["COPY", "tmp:0:8", ["const:38:8"]]
- 0045facc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0045facc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0045facc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0045fadc ["COPY", "tmp:0:8", ["const:2c8:8"]]
+ 0045fadc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0045fadc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0045fadc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0045facc bytes 29e10091
+ 0045fadc bytes 29210b91
- 0045faf0 ["COPY", "register:0:8", ["register:4048:8"]]
- 0045faf0 ["INT_ADD", "register:40f0:8", ["const:45faf0:8", "const:4:8"]]
- 0045faf0 ["CALLIND", null, ["register:0:8"]]
+ 0045fb00 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0045fb00 ["INT_ADD", "register:40f0:8", ["const:45fb00:8", "const:4:8"]]
+ 0045fb00 ["CALLIND", null, ["register:0:8"]]
- 0045faf0 bytes 20013fd6
+ 0045fb00 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-27486b4e2f765f752fe2bb2db509190d"></a>

### [`0045fc60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045fc60.md) → [`0045fc70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045fc70.md) FUN_0045fc70

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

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
      "definition_site": "0045fc84",
      "incomplete_value": false,
      "site": "0045fc88",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:348:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045fc74",
      "incomplete_value": false,
      "site": "0045fc78",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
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
      "0045fc88",
      "DATA",
      [
        "storage",
        "00c650b8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045fc88",
      "DATA",
      [
        "storage",
        "00c65348",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045fc88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045fc60.md#insn-0045fc88) · [`0045fc74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045fc60.md#insn-0045fc74) · [`0045fca8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045fc60.md#insn-0045fca8)
- 新版 [`0045fc98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045fc70.md#insn-0045fc98) · [`0045fc84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045fc70.md#insn-0045fc84) · [`0045fcb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045fc70.md#insn-0045fcb8)

~~~diff
- 0045fc88 ["INT_ADD", "register:40f0:8", ["const:45fc88:8", "const:4:8"]]
- 0045fc88 ["CALL", null, ["callee:00c55020:8"]]
+ 0045fc98 ["INT_ADD", "register:40f0:8", ["const:45fc98:8", "const:4:8"]]
+ 0045fc98 ["CALL", null, ["callee:00c55020:8"]]
- 0045fc88 bytes 42d41f94
+ 0045fc98 bytes e2d41f94
- 0045fc74 ["COPY", "tmp:0:8", ["const:b8:8"]]
- 0045fc74 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045fc74 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045fc74 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0045fc84 ["COPY", "tmp:0:8", ["const:348:8"]]
+ 0045fc84 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0045fc84 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0045fc84 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045fc74 bytes 08e10291
+ 0045fc84 bytes 08210d91
- 0045fca8 ["COPY", "register:0:8", ["register:4040:8"]]
- 0045fca8 ["INT_ADD", "register:40f0:8", ["const:45fca8:8", "const:4:8"]]
- 0045fca8 ["CALLIND", null, ["register:0:8"]]
+ 0045fcb8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045fcb8 ["INT_ADD", "register:40f0:8", ["const:45fcb8:8", "const:4:8"]]
+ 0045fcb8 ["CALLIND", null, ["register:0:8"]]
- 0045fca8 bytes 00013fd6
+ 0045fcb8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dc76933c99fe2b1fee0023c932ac3086"></a>

### [`0045fcbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045fcbc.md) → [`0045fccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045fccc.md) FUN_0045fccc

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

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
      "definition_site": "0045fce4",
      "incomplete_value": false,
      "site": "0045fce8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:348:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045fcd4",
      "incomplete_value": false,
      "site": "0045fcd8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:b8:8"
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
      "0045fce8",
      "DATA",
      [
        "storage",
        "00c650b8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045fce8",
      "DATA",
      [
        "storage",
        "00c65348",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045fce8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045fcbc.md#insn-0045fce8) · [`0045fcd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045fcbc.md#insn-0045fcd4) · [`0045fcfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045fcbc.md#insn-0045fcfc)
- 新版 [`0045fcf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045fccc.md#insn-0045fcf8) · [`0045fce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045fccc.md#insn-0045fce4) · [`0045fd0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045fccc.md#insn-0045fd0c)

~~~diff
- 0045fce8 ["INT_ADD", "register:40f0:8", ["const:45fce8:8", "const:4:8"]]
- 0045fce8 ["CALL", null, ["callee:00c55020:8"]]
+ 0045fcf8 ["INT_ADD", "register:40f0:8", ["const:45fcf8:8", "const:4:8"]]
+ 0045fcf8 ["CALL", null, ["callee:00c55020:8"]]
- 0045fce8 bytes 2ad41f94
+ 0045fcf8 bytes cad41f94
- 0045fcd4 ["COPY", "tmp:0:8", ["const:b8:8"]]
- 0045fcd4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045fcd4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045fcd4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0045fce4 ["COPY", "tmp:0:8", ["const:348:8"]]
+ 0045fce4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0045fce4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0045fce4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045fcd4 bytes 08e10291
+ 0045fce4 bytes 08210d91
- 0045fcfc ["COPY", "register:0:8", ["register:4040:8"]]
- 0045fcfc ["INT_ADD", "register:40f0:8", ["const:45fcfc:8", "const:4:8"]]
- 0045fcfc ["CALLIND", null, ["register:0:8"]]
+ 0045fd0c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045fd0c ["INT_ADD", "register:40f0:8", ["const:45fd0c:8", "const:4:8"]]
+ 0045fd0c ["CALLIND", null, ["register:0:8"]]
- 0045fcfc bytes 00013fd6
+ 0045fd0c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-db3e656d1f3365f7692ac120060f997a"></a>

### [`0045fd18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045fd18.md) → [`0045fd28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045fd28.md) FUN_0045fd28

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
      "definition_site": "0045fd4c",
      "incomplete_value": false,
      "site": "0045fd4c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:348:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045fd3c",
      "incomplete_value": false,
      "site": "0045fd3c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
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
      "0045fd4c",
      "DATA",
      [
        "storage",
        "00c650b8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045fd4c",
      "DATA",
      [
        "storage",
        "00c65348",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045fd2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045fd18.md#insn-0045fd2c) · [`0045fd38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045fd18.md#insn-0045fd38) · [`0045fd54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045fd18.md#insn-0045fd54)
- 新版 [`0045fd3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045fd28.md#insn-0045fd3c) · [`0045fd48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045fd28.md#insn-0045fd48) · [`0045fd64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045fd28.md#insn-0045fd64)

~~~diff
- 0045fd2c ["INT_ADD", "register:40f0:8", ["const:45fd2c:8", "const:4:8"]]
- 0045fd2c ["CALL", null, ["callee:00c591c0:8"]]
+ 0045fd3c ["INT_ADD", "register:40f0:8", ["const:45fd3c:8", "const:4:8"]]
+ 0045fd3c ["CALL", null, ["callee:00c591c0:8"]]
- 0045fd2c bytes 81e41f94
+ 0045fd3c bytes 21e51f94
- 0045fd38 ["COPY", "tmp:0:8", ["const:b8:8"]]
- 0045fd38 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0045fd38 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0045fd38 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0045fd48 ["COPY", "tmp:0:8", ["const:348:8"]]
+ 0045fd48 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0045fd48 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0045fd48 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0045fd38 bytes 29e10291
+ 0045fd48 bytes 29210d91
- 0045fd54 ["INT_ADD", "register:40f0:8", ["const:45fd54:8", "const:4:8"]]
- 0045fd54 ["CALL", null, ["callee:00c54ff0:8"]]
+ 0045fd64 ["INT_ADD", "register:40f0:8", ["const:45fd64:8", "const:4:8"]]
+ 0045fd64 ["CALL", null, ["callee:00c54ff0:8"]]
- 0045fd54 bytes 03d41f94
+ 0045fd64 bytes a3d41f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ce2937d285db026b66ec7d16feb4efd9"></a>

### [`0045fd68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045fd68.md) → [`0045fd78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045fd78.md) FUN_0045fd78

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
      "definition_site": "0045fd84",
      "incomplete_value": false,
      "site": "0045fd84",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:348:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045fd74",
      "incomplete_value": false,
      "site": "0045fd74",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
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
      "0045fd84",
      "DATA",
      [
        "storage",
        "00c650b8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045fd84",
      "DATA",
      [
        "storage",
        "00c65348",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045fd70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045fd68.md#insn-0045fd70) · [`0045fd90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045fd68.md#insn-0045fd90)
- 新版 [`0045fd80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045fd78.md#insn-0045fd80) · [`0045fda0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045fd78.md#insn-0045fda0)

~~~diff
- 0045fd70 ["COPY", "tmp:0:8", ["const:b8:8"]]
- 0045fd70 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0045fd70 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0045fd70 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0045fd80 ["COPY", "tmp:0:8", ["const:348:8"]]
+ 0045fd80 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0045fd80 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0045fd80 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0045fd70 bytes 29e10291
+ 0045fd80 bytes 29210d91
- 0045fd90 ["INT_ADD", "register:40f0:8", ["const:45fd90:8", "const:4:8"]]
- 0045fd90 ["CALL", null, ["callee:00c54ff0:8"]]
+ 0045fda0 ["INT_ADD", "register:40f0:8", ["const:45fda0:8", "const:4:8"]]
+ 0045fda0 ["CALL", null, ["callee:00c54ff0:8"]]
- 0045fd90 bytes f4d31f94
+ 0045fda0 bytes 94d41f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7c6bee3823480e4aa59f20b3d918b633"></a>

### [`0045fefc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045fefc.md) → [`0045ff0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045ff0c.md) FUN_0045ff0c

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
      "definition_site": "0045ff18",
      "incomplete_value": false,
      "site": "0045ff24",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:3c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045ff08",
      "incomplete_value": false,
      "site": "0045ff14",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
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
      "0045ff24",
      "DATA",
      [
        "storage",
        "00c65138",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045ff24",
      "DATA",
      [
        "storage",
        "00c653c8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045ff08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045fefc.md#insn-0045ff08)
- 新版 [`0045ff18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045ff0c.md#insn-0045ff18)

~~~diff
- 0045ff08 ["COPY", "tmp:0:8", ["const:138:8"]]
- 0045ff08 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 0045ff08 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 0045ff08 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 0045ff18 ["COPY", "tmp:0:8", ["const:3c8:8"]]
+ 0045ff18 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 0045ff18 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 0045ff18 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 0045ff08 bytes 4ae10491
+ 0045ff18 bytes 4a210f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b1fcfcaa7c2426486d615f58fca8f0b7"></a>

### [`0045ff40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045ff40.md) → [`0045ff50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045ff50.md) FUN_0045ff50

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
      "definition_site": "0045ff68",
      "incomplete_value": false,
      "site": "0045ff74",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:3c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045ff58",
      "incomplete_value": false,
      "site": "0045ff64",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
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
      "0045ff74",
      "DATA",
      [
        "storage",
        "00c65138",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045ff74",
      "DATA",
      [
        "storage",
        "00c653c8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045ff58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045ff40.md#insn-0045ff58) · [`0045ff88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045ff40.md#insn-0045ff88)
- 新版 [`0045ff68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045ff50.md#insn-0045ff68) · [`0045ff98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045ff50.md#insn-0045ff98)

~~~diff
- 0045ff58 ["COPY", "tmp:0:8", ["const:138:8"]]
- 0045ff58 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045ff58 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045ff58 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0045ff68 ["COPY", "tmp:0:8", ["const:3c8:8"]]
+ 0045ff68 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0045ff68 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0045ff68 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045ff58 bytes 08e10491
+ 0045ff68 bytes 08210f91
- 0045ff88 ["COPY", "register:0:8", ["register:4040:8"]]
- 0045ff88 ["INT_ADD", "register:40f0:8", ["const:45ff88:8", "const:4:8"]]
- 0045ff88 ["CALLIND", null, ["register:0:8"]]
+ 0045ff98 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045ff98 ["INT_ADD", "register:40f0:8", ["const:45ff98:8", "const:4:8"]]
+ 0045ff98 ["CALLIND", null, ["register:0:8"]]
- 0045ff88 bytes 00013fd6
+ 0045ff98 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-72745970882968bb8a9f1fbfb184b0b8"></a>

### [`0045ff9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045ff9c.md) → [`0045ffac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045ffac.md) FUN_0045ffac

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045ffd8",
      "incomplete_value": false,
      "site": "0045ffd8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:3c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045ffc8",
      "incomplete_value": false,
      "site": "0045ffc8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:138:8"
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
      "0045ffd8",
      "DATA",
      [
        "storage",
        "00c65138",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045ffd8",
      "DATA",
      [
        "storage",
        "00c653c8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045ffb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045ff9c.md#insn-0045ffb0) · [`0045ffc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045ff9c.md#insn-0045ffc0) · [`0045ffe4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045f/0045ff9c.md#insn-0045ffe4)
- 新版 [`0045ffc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045ffac.md#insn-0045ffc0) · [`0045ffd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045ffac.md#insn-0045ffd0) · [`0045fff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045ffac.md#insn-0045fff4)

~~~diff
- 0045ffb0 ["INT_ADD", "register:40f0:8", ["const:45ffb0:8", "const:4:8"]]
- 0045ffb0 ["CALL", null, ["callee:00c591c0:8"]]
+ 0045ffc0 ["INT_ADD", "register:40f0:8", ["const:45ffc0:8", "const:4:8"]]
+ 0045ffc0 ["CALL", null, ["callee:00c591c0:8"]]
- 0045ffb0 bytes e0e31f94
+ 0045ffc0 bytes 80e41f94
- 0045ffc0 ["COPY", "tmp:0:8", ["const:138:8"]]
- 0045ffc0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045ffc0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045ffc0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0045ffd0 ["COPY", "tmp:0:8", ["const:3c8:8"]]
+ 0045ffd0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0045ffd0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0045ffd0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045ffc0 bytes 08e10491
+ 0045ffd0 bytes 08210f91
- 0045ffe4 ["COPY", "register:0:8", ["register:4040:8"]]
- 0045ffe4 ["INT_ADD", "register:40f0:8", ["const:45ffe4:8", "const:4:8"]]
- 0045ffe4 ["CALLIND", null, ["register:0:8"]]
+ 0045fff4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045fff4 ["INT_ADD", "register:40f0:8", ["const:45fff4:8", "const:4:8"]]
+ 0045fff4 ["CALLIND", null, ["register:0:8"]]
- 0045ffe4 bytes 00013fd6
+ 0045fff4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0d4b3fb5944d9c161e5b239606d821af"></a>

### [`00460024`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00460/00460024.md) → [`00460034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460034.md) FUN_00460034

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00460050",
      "incomplete_value": false,
      "site": "00460050",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:3c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00460040",
      "incomplete_value": false,
      "site": "00460040",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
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
      "00460050",
      "DATA",
      [
        "storage",
        "00c65138",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00460050",
      "DATA",
      [
        "storage",
        "00c653c8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0046003c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00460/00460024.md#insn-0046003c) · [`00460060`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00460/00460024.md#insn-00460060)
- 新版 [`0046004c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460034.md#insn-0046004c) · [`00460070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460034.md#insn-00460070)

~~~diff
- 0046003c ["COPY", "tmp:0:8", ["const:138:8"]]
- 0046003c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0046003c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0046003c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0046004c ["COPY", "tmp:0:8", ["const:3c8:8"]]
+ 0046004c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0046004c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0046004c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0046003c bytes 29e10491
+ 0046004c bytes 29210f91
- 00460060 ["COPY", "register:0:8", ["register:4048:8"]]
- 00460060 ["INT_ADD", "register:40f0:8", ["const:460060:8", "const:4:8"]]
- 00460060 ["CALLIND", null, ["register:0:8"]]
+ 00460070 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00460070 ["INT_ADD", "register:40f0:8", ["const:460070:8", "const:4:8"]]
+ 00460070 ["CALLIND", null, ["register:0:8"]]
- 00460060 bytes 20013fd6
+ 00460070 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-af111b48d7acf85a6a57f542917cdddb"></a>

### [`00460168`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00460/00460168.md) → [`00460178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460178.md) FUN_00460178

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
      "definition_site": "00460184",
      "incomplete_value": false,
      "site": "00460190",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:448:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00460174",
      "incomplete_value": false,
      "site": "00460180",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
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
      "00460190",
      "DATA",
      [
        "storage",
        "00c651b8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00460190",
      "DATA",
      [
        "storage",
        "00c65448",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00460174`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00460/00460168.md#insn-00460174)
- 新版 [`00460184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460178.md#insn-00460184)

~~~diff
- 00460174 ["COPY", "tmp:0:8", ["const:1b8:8"]]
- 00460174 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 00460174 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 00460174 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 00460184 ["COPY", "tmp:0:8", ["const:448:8"]]
+ 00460184 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 00460184 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 00460184 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 00460174 bytes 4ae10691
+ 00460184 bytes 4a211191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7ea17647090b9571e083e44654509976"></a>

### [`004601ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00460/004601ac.md) → [`004601bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/004601bc.md) FUN_004601bc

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
      "definition_site": "004601d4",
      "incomplete_value": false,
      "site": "004601e0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:448:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004601c4",
      "incomplete_value": false,
      "site": "004601d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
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
      "004601e0",
      "DATA",
      [
        "storage",
        "00c651b8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004601e0",
      "DATA",
      [
        "storage",
        "00c65448",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004601c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00460/004601ac.md#insn-004601c4) · [`004601f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00460/004601ac.md#insn-004601f4)
- 新版 [`004601d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/004601bc.md#insn-004601d4) · [`00460204`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/004601bc.md#insn-00460204)

~~~diff
- 004601c4 ["COPY", "tmp:0:8", ["const:1b8:8"]]
- 004601c4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 004601c4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 004601c4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 004601d4 ["COPY", "tmp:0:8", ["const:448:8"]]
+ 004601d4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 004601d4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 004601d4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 004601c4 bytes 08e10691
+ 004601d4 bytes 08211191
- 004601f4 ["COPY", "register:0:8", ["register:4040:8"]]
- 004601f4 ["INT_ADD", "register:40f0:8", ["const:4601f4:8", "const:4:8"]]
- 004601f4 ["CALLIND", null, ["register:0:8"]]
+ 00460204 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00460204 ["INT_ADD", "register:40f0:8", ["const:460204:8", "const:4:8"]]
+ 00460204 ["CALLIND", null, ["register:0:8"]]
- 004601f4 bytes 00013fd6
+ 00460204 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d884fe24a812f05d20922c4b3e36aafe"></a>

### [`00460208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00460/00460208.md) → [`00460218`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460218.md) FUN_00460218

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00460244",
      "incomplete_value": false,
      "site": "00460244",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:448:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00460234",
      "incomplete_value": false,
      "site": "00460234",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:1b8:8"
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
      "00460244",
      "DATA",
      [
        "storage",
        "00c651b8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00460244",
      "DATA",
      [
        "storage",
        "00c65448",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0046021c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00460/00460208.md#insn-0046021c) · [`0046022c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00460/00460208.md#insn-0046022c) · [`00460250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00460/00460208.md#insn-00460250)
- 新版 [`0046022c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460218.md#insn-0046022c) · [`0046023c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460218.md#insn-0046023c) · [`00460260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460218.md#insn-00460260)

~~~diff
- 0046021c ["INT_ADD", "register:40f0:8", ["const:46021c:8", "const:4:8"]]
- 0046021c ["CALL", null, ["callee:00c591c0:8"]]
+ 0046022c ["INT_ADD", "register:40f0:8", ["const:46022c:8", "const:4:8"]]
+ 0046022c ["CALL", null, ["callee:00c591c0:8"]]
- 0046021c bytes 45e31f94
+ 0046022c bytes e5e31f94
- 0046022c ["COPY", "tmp:0:8", ["const:1b8:8"]]
- 0046022c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0046022c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0046022c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0046023c ["COPY", "tmp:0:8", ["const:448:8"]]
+ 0046023c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0046023c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0046023c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0046022c bytes 08e10691
+ 0046023c bytes 08211191
- 00460250 ["COPY", "register:0:8", ["register:4040:8"]]
- 00460250 ["INT_ADD", "register:40f0:8", ["const:460250:8", "const:4:8"]]
- 00460250 ["CALLIND", null, ["register:0:8"]]
+ 00460260 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00460260 ["INT_ADD", "register:40f0:8", ["const:460260:8", "const:4:8"]]
+ 00460260 ["CALLIND", null, ["register:0:8"]]
- 00460250 bytes 00013fd6
+ 00460260 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-49406327d6e5c9ff37d8cafadf324381"></a>

### [`00460290`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00460/00460290.md) → [`004602a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/004602a0.md) FUN_004602a0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004602bc",
      "incomplete_value": false,
      "site": "004602bc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:448:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004602ac",
      "incomplete_value": false,
      "site": "004602ac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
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
      "004602bc",
      "DATA",
      [
        "storage",
        "00c651b8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004602bc",
      "DATA",
      [
        "storage",
        "00c65448",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004602a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00460/00460290.md#insn-004602a8) · [`004602cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00460/00460290.md#insn-004602cc)
- 新版 [`004602b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/004602a0.md#insn-004602b8) · [`004602dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/004602a0.md#insn-004602dc)

~~~diff
- 004602a8 ["COPY", "tmp:0:8", ["const:1b8:8"]]
- 004602a8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 004602a8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 004602a8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 004602b8 ["COPY", "tmp:0:8", ["const:448:8"]]
+ 004602b8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 004602b8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 004602b8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 004602a8 bytes 29e10691
+ 004602b8 bytes 29211191
- 004602cc ["COPY", "register:0:8", ["register:4048:8"]]
- 004602cc ["INT_ADD", "register:40f0:8", ["const:4602cc:8", "const:4:8"]]
- 004602cc ["CALLIND", null, ["register:0:8"]]
+ 004602dc ["COPY", "register:0:8", ["register:4048:8"]]
+ 004602dc ["INT_ADD", "register:40f0:8", ["const:4602dc:8", "const:4:8"]]
+ 004602dc ["CALLIND", null, ["register:0:8"]]
- 004602cc bytes 20013fd6
+ 004602dc bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9610a7851426c97102a21a9e7b2de805"></a>

### [`00460430`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00460/00460430.md) → [`00460440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460440.md) FUN_00460440

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 77.78% / 新版 77.78%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00460454",
      "incomplete_value": false,
      "site": "00460458",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:4c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00460444",
      "incomplete_value": false,
      "site": "00460448",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:238:8"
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
      "00460458",
      "DATA",
      [
        "storage",
        "00c65238",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00460458",
      "DATA",
      [
        "storage",
        "00c654c8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0046043c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00460/00460430.md#insn-0046043c) · [`00460444`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00460/00460430.md#insn-00460444)
- 新版 [`0046044c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460440.md#insn-0046044c) · [`00460454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460440.md#insn-00460454)

~~~diff
- 0046043c ["INT_ADD", "register:40f0:8", ["const:46043c:8", "const:4:8"]]
- 0046043c ["CALL", null, ["callee:00c591c0:8"]]
+ 0046044c ["INT_ADD", "register:40f0:8", ["const:46044c:8", "const:4:8"]]
+ 0046044c ["CALL", null, ["callee:00c591c0:8"]]
- 0046043c bytes bde21f94
+ 0046044c bytes 5de31f94
- 00460444 ["COPY", "tmp:0:8", ["const:238:8"]]
- 00460444 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00460444 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00460444 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00460454 ["COPY", "tmp:0:8", ["const:4c8:8"]]
+ 00460454 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00460454 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00460454 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00460444 bytes 08e10891
+ 00460454 bytes 08211391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6a2252d67aa88b67c1d58058dc596e1e"></a>

### [`00460454`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00460/00460454.md) → [`00460464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460464.md) FUN_00460464

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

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
      "definition_site": "00460468",
      "incomplete_value": false,
      "site": "0046046c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:4c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00460458",
      "incomplete_value": false,
      "site": "0046045c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:238:8"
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
      "0046046c",
      "DATA",
      [
        "storage",
        "00c65238",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0046046c",
      "DATA",
      [
        "storage",
        "00c654c8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00460458`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00460/00460454.md#insn-00460458)
- 新版 [`00460468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460464.md#insn-00460468)

~~~diff
- 00460458 ["COPY", "tmp:0:8", ["const:238:8"]]
- 00460458 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00460458 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00460458 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00460468 ["COPY", "tmp:0:8", ["const:4c8:8"]]
+ 00460468 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00460468 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00460468 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00460458 bytes 08e10891
+ 00460468 bytes 08211391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-45e45ba81403fd8d3b7275c0122a4477"></a>

### [`0046046c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00460/0046046c.md) → [`0046047c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/0046047c.md) FUN_0046047c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 9件 [`004413ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004413ec.md) [`00597070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597070.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ef0.md)
- 新版 呼出元 0件  · 呼出先 9件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`00597080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597080.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.77% / 新版 91.77%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 8件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 3件, `call_target` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004605a8",
      "incomplete_value": true,
      "site": "004605a8",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2b5000:8"
              ],
              [
                "leaf",
                "const:e7f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00460598",
      "incomplete_value": true,
      "site": "00460598",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2b5000:8"
              ],
              [
                "leaf",
                "const:f9e:8"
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
    "kind": "call_target",
    "new": {
      "definition_site": "00460644",
      "incomplete_value": true,
      "site": "00460644",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00460634",
      "incomplete_value": true,
      "site": "00460634",
      "value": [
        "LOAD",
        "8",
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
    "ordinal": 11,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00460634",
      "incomplete_value": true,
      "site": "00460644",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:dd8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00460624",
      "incomplete_value": true,
      "site": "00460634",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b58:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 11,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00460598",
      "READ",
      [
        "storage",
        "002b5f9e",
        null,
        "string"
      ]
    ],
    [
      "004605e0",
      "READ",
      [
        "storage",
        "00ca5b60",
        null,
        "undefined1"
      ]
    ],
    [
      "004605ec",
      "READ",
      [
        "storage",
        "00ca5b58",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00460598",
      "READ",
      [
        "storage",
        "002b5e7f",
        null,
        "string"
      ]
    ],
    [
      "004605e0",
      "READ",
      [
        "storage",
        "00ca5de0",
        null,
        "undefined1"
      ]
    ],
    [
      "004605ec",
      "READ",
      [
        "storage",
        "00ca5dd8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00460624`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00460/0046046c.md#insn-00460624) · [`00460634`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00460/0046046c.md#insn-00460634) · [`004606a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00460/0046046c.md#insn-004606a0)
- 新版 [`00460634`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/0046047c.md#insn-00460634) · [`00460644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/0046047c.md#insn-00460644) · [`004606b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/0046047c.md#insn-004606b0)

~~~diff
- 00460624 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:b58:8"]]
- 00460624 ["LOAD", "register:4000:8", ["const:1b1:8", "tmp:0:8"]]
+ 00460634 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:dd8:8"]]
+ 00460634 ["LOAD", "register:4000:8", ["const:1b1:8", "tmp:0:8"]]
- 00460624 bytes 00ad45f9
+ 00460634 bytes 00ed46f9
- 00460634 ["COPY", "register:0:8", ["register:4040:8"]]
- 00460634 ["INT_ADD", "register:40f0:8", ["const:460634:8", "const:4:8"]]
- 00460634 ["CALLIND", null, ["register:0:8"]]
+ 00460644 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00460644 ["INT_ADD", "register:40f0:8", ["const:460644:8", "const:4:8"]]
+ 00460644 ["CALLIND", null, ["register:0:8"]]
- 00460634 bytes 00013fd6
+ 00460644 bytes 00013fd6
- 004606a0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:b58:8"]]
- 004606a0 ["LOAD", "register:4000:8", ["const:1b1:8", "tmp:0:8"]]
+ 004606b0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:dd8:8"]]
+ 004606b0 ["LOAD", "register:4000:8", ["const:1b1:8", "tmp:0:8"]]
- 004606a0 bytes 00ad45f9
+ 004606b0 bytes 00ed46f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d1354db9b1864d630a5ad6214590ea8b"></a>

### [`004608cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00460/004608cc.md) → [`004608dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/004608dc.md) FUN_004608dc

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
      "definition_site": "004608e8",
      "incomplete_value": false,
      "site": "004608f4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:548:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004608d8",
      "incomplete_value": false,
      "site": "004608e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:2b8:8"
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
      "004608f4",
      "DATA",
      [
        "storage",
        "00c652b8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004608f4",
      "DATA",
      [
        "storage",
        "00c65548",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004608d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00460/004608cc.md#insn-004608d8)
- 新版 [`004608e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/004608dc.md#insn-004608e8)

~~~diff
- 004608d8 ["COPY", "tmp:0:8", ["const:2b8:8"]]
- 004608d8 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 004608d8 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 004608d8 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 004608e8 ["COPY", "tmp:0:8", ["const:548:8"]]
+ 004608e8 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 004608e8 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 004608e8 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 004608d8 bytes 4ae10a91
+ 004608e8 bytes 4a211591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f52f32a5265c02898c0f9c5313e8d0b4"></a>

### [`00460910`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00460/00460910.md) → [`00460920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460920.md) FUN_00460920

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
      "definition_site": "00460938",
      "incomplete_value": false,
      "site": "00460944",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:548:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00460928",
      "incomplete_value": false,
      "site": "00460934",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:2b8:8"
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
      "00460944",
      "DATA",
      [
        "storage",
        "00c652b8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00460944",
      "DATA",
      [
        "storage",
        "00c65548",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00460928`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00460/00460910.md#insn-00460928) · [`00460958`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00460/00460910.md#insn-00460958)
- 新版 [`00460938`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460920.md#insn-00460938) · [`00460968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460920.md#insn-00460968)

~~~diff
- 00460928 ["COPY", "tmp:0:8", ["const:2b8:8"]]
- 00460928 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00460928 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00460928 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00460938 ["COPY", "tmp:0:8", ["const:548:8"]]
+ 00460938 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00460938 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00460938 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00460928 bytes 08e10a91
+ 00460938 bytes 08211591
- 00460958 ["COPY", "register:0:8", ["register:4040:8"]]
- 00460958 ["INT_ADD", "register:40f0:8", ["const:460958:8", "const:4:8"]]
- 00460958 ["CALLIND", null, ["register:0:8"]]
+ 00460968 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00460968 ["INT_ADD", "register:40f0:8", ["const:460968:8", "const:4:8"]]
+ 00460968 ["CALLIND", null, ["register:0:8"]]
- 00460958 bytes 00013fd6
+ 00460968 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-607e97580a4d85d1547c9360921b9dcb"></a>

### [`0046096c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00460/0046096c.md) → [`0046097c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/0046097c.md) FUN_0046097c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004609a8",
      "incomplete_value": false,
      "site": "004609a8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:548:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00460998",
      "incomplete_value": false,
      "site": "00460998",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:2b8:8"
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
      "004609a8",
      "DATA",
      [
        "storage",
        "00c652b8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004609a8",
      "DATA",
      [
        "storage",
        "00c65548",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00460980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00460/0046096c.md#insn-00460980) · [`00460990`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00460/0046096c.md#insn-00460990) · [`004609b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00460/0046096c.md#insn-004609b4)
- 新版 [`00460990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/0046097c.md#insn-00460990) · [`004609a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/0046097c.md#insn-004609a0) · [`004609c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/0046097c.md#insn-004609c4)

~~~diff
- 00460980 ["INT_ADD", "register:40f0:8", ["const:460980:8", "const:4:8"]]
- 00460980 ["CALL", null, ["callee:00c591c0:8"]]
+ 00460990 ["INT_ADD", "register:40f0:8", ["const:460990:8", "const:4:8"]]
+ 00460990 ["CALL", null, ["callee:00c591c0:8"]]
- 00460980 bytes 6ce11f94
+ 00460990 bytes 0ce21f94
- 00460990 ["COPY", "tmp:0:8", ["const:2b8:8"]]
- 00460990 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00460990 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00460990 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 004609a0 ["COPY", "tmp:0:8", ["const:548:8"]]
+ 004609a0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 004609a0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 004609a0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00460990 bytes 08e10a91
+ 004609a0 bytes 08211591
- 004609b4 ["COPY", "register:0:8", ["register:4040:8"]]
- 004609b4 ["INT_ADD", "register:40f0:8", ["const:4609b4:8", "const:4:8"]]
- 004609b4 ["CALLIND", null, ["register:0:8"]]
+ 004609c4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004609c4 ["INT_ADD", "register:40f0:8", ["const:4609c4:8", "const:4:8"]]
+ 004609c4 ["CALLIND", null, ["register:0:8"]]
- 004609b4 bytes 00013fd6
+ 004609c4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-009e56a2f8bf28b0a4a405dec2749139"></a>

### [`004609f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00460/004609f4.md) → [`00460a04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460a04.md) FUN_00460a04

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00460a20",
      "incomplete_value": false,
      "site": "00460a20",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:548:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00460a10",
      "incomplete_value": false,
      "site": "00460a10",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:2b8:8"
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
      "00460a20",
      "DATA",
      [
        "storage",
        "00c652b8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00460a20",
      "DATA",
      [
        "storage",
        "00c65548",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00460a0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00460/004609f4.md#insn-00460a0c) · [`00460a30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00460/004609f4.md#insn-00460a30)
- 新版 [`00460a1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460a04.md#insn-00460a1c) · [`00460a40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460a04.md#insn-00460a40)

~~~diff
- 00460a0c ["COPY", "tmp:0:8", ["const:2b8:8"]]
- 00460a0c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00460a0c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00460a0c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00460a1c ["COPY", "tmp:0:8", ["const:548:8"]]
+ 00460a1c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00460a1c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00460a1c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00460a0c bytes 29e10a91
+ 00460a1c bytes 29211591
- 00460a30 ["COPY", "register:0:8", ["register:4048:8"]]
- 00460a30 ["INT_ADD", "register:40f0:8", ["const:460a30:8", "const:4:8"]]
- 00460a30 ["CALLIND", null, ["register:0:8"]]
+ 00460a40 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00460a40 ["INT_ADD", "register:40f0:8", ["const:460a40:8", "const:4:8"]]
+ 00460a40 ["CALLIND", null, ["register:0:8"]]
- 00460a30 bytes 20013fd6
+ 00460a40 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-615dfcdd52cb810ec50746bb52f87648"></a>

### [`00460af0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00460/00460af0.md) → [`00460b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460b00.md) FUN_00460b00

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 10件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`004413ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004413ec.md) [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`00461810`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00461/00461810.md) [`00461a30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00461/00461a30.md)
- 新版 呼出元 0件  · 呼出先 10件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00461820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00461/00461820.md) [`00461a40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00461/00461a40.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.41% / 新版 97.41%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00460c88",
      "incomplete_value": true,
      "site": "00460c94",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:961:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00460c78",
      "incomplete_value": true,
      "site": "00460c84",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:9ec:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 39,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00460df4",
      "incomplete_value": true,
      "site": "00460e04",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:1a8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00460de4",
      "incomplete_value": true,
      "site": "00460df4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:2c7:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "00460e08",
      "incomplete_value": true,
      "site": "00460e08",
      "value": [
        "LOAD",
        "8",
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
                "const:5:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00460df8",
      "incomplete_value": true,
      "site": "00460df8",
      "value": [
        "LOAD",
        "8",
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
                "const:5:8"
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
      "00460c88",
      "READ",
      [
        "storage",
        "002b29ec",
        null,
        "string"
      ]
    ],
    [
      "00460df4",
      "READ",
      [
        "storage",
        "002b72c7",
        null,
        "string"
      ]
    ],
    [
      "00460dfc",
      "READ",
      [
        "storage",
        "002b72cc",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00460c88",
      "READ",
      [
        "storage",
        "002b2961",
        null,
        "string"
      ]
    ],
    [
      "00460df4",
      "READ",
      [
        "storage",
        "002b71a8",
        null,
        "string"
      ]
    ],
    [
      "00460dfc",
      "READ",
      [
        "storage",
        "002b71ad",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00460c74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00460/00460af0.md#insn-00460c74) · [`00460e04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00460/00460af0.md#insn-00460e04) · [`00461040`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00460/00460af0.md#insn-00461040)
- 新版 [`00460c84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460b00.md#insn-00460c84) · [`00460e14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460b00.md#insn-00460e14) · [`00461050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460b00.md#insn-00461050)

~~~diff
- 00460c74 ["COPY", "tmp:0:8", ["const:9ec:8"]]
- 00460c74 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00460c74 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00460c74 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00460c84 ["COPY", "tmp:0:8", ["const:961:8"]]
+ 00460c84 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00460c84 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00460c84 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00460c74 bytes 08b12791
+ 00460c84 bytes 08852591
- 00460e04 ["INT_ADD", "register:40f0:8", ["const:460e04:8", "const:4:8"]]
- 00460e04 ["CALL", null, ["callee:004413fc:8"]]
+ 00460e14 ["INT_ADD", "register:40f0:8", ["const:460e14:8", "const:4:8"]]
+ 00460e14 ["CALL", null, ["callee:004413fc:8"]]
- 00460e04 bytes 7a81ff97
+ 00460e14 bytes 7a81ff97
- 00461040 ["COPY", "tmp:0:8", ["const:b9:8"]]
- 00461040 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00461040 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00461040 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00461050 ["COPY", "tmp:0:8", ["const:16:8"]]
+ 00461050 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00461050 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00461050 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00461040 bytes 08e50291
+ 00461050 bytes 08590091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-24006a8325b504f97ea982575273b63d"></a>

### [`004619c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00461/004619c0.md) → [`004619d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00461/004619d0.md) FUN_004619d0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00461810`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00461/00461810.md) [`00462128`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00462/00462128.md) · 呼出先 1件 [`0043bad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bad8.md)
- 新版 呼出元 2件 [`00461820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00461/00461820.md) [`00462138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462138.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)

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
      "definition_site": "004619dc",
      "incomplete_value": false,
      "site": "004619e0",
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
      "definition_site": "004619cc",
      "incomplete_value": false,
      "site": "004619d0",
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
      "004619dc",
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
      "004619dc",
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

- 旧版 [`004619d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00461/004619c0.md#insn-004619d0) · [`004619c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00461/004619c0.md#insn-004619c8) · [`004619cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00461/004619c0.md#insn-004619cc)
- 新版 [`004619e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00461/004619d0.md#insn-004619e0) · [`004619d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00461/004619d0.md#insn-004619d8) · [`004619dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00461/004619d0.md#insn-004619dc)

~~~diff
- 004619d0 ["INT_ADD", "register:40f0:8", ["const:4619d0:8", "const:4:8"]]
- 004619d0 ["CALL", null, ["callee:0043bae8:8"]]
+ 004619e0 ["INT_ADD", "register:40f0:8", ["const:4619e0:8", "const:4:8"]]
+ 004619e0 ["CALL", null, ["callee:0043bae8:8"]]
- 004619d0 bytes 4268ff97
+ 004619e0 bytes 4268ff97
- 004619c8 ["COPY", "register:4000:8", ["const:2b8000:8"]]
+ 004619d8 ["COPY", "register:4000:8", ["const:2b7000:8"]]
- 004619c8 bytes a0f2fff0
+ 004619d8 bytes a0f2ffd0
- 004619cc ["COPY", "tmp:0:8", ["const:5b:8"]]
- 004619cc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 004619cc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 004619cc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 004619dc ["COPY", "tmp:0:8", ["const:fc7:8"]]
+ 004619dc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 004619dc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 004619dc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 004619cc bytes 006c0191
+ 004619dc bytes 001c3f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9601f031113041953c0dfa33c137f6cc"></a>

### [`00461d78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00461/00461d78.md) → [`00461d88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00461/00461d88.md) FUN_00461d88

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 3件 [`00461b78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00461/00461b78.md) [`00461e98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00461/00461e98.md) [`009c0214`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c0/009c0214.md) · 呼出先 1件 [`0043bad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bad8.md)
- 新版 呼出元 3件 [`00461b88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00461/00461b88.md) [`00461ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00461/00461ea8.md) [`009c057c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c0/009c057c.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)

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
      "definition_site": "00461d94",
      "incomplete_value": false,
      "site": "00461d98",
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
      "definition_site": "00461d84",
      "incomplete_value": false,
      "site": "00461d88",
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
      "00461d94",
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
      "00461d94",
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

- 旧版 [`00461d88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00461/00461d78.md#insn-00461d88) · [`00461d80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00461/00461d78.md#insn-00461d80) · [`00461d84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00461/00461d78.md#insn-00461d84)
- 新版 [`00461d98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00461/00461d88.md#insn-00461d98) · [`00461d90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00461/00461d88.md#insn-00461d90) · [`00461d94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00461/00461d88.md#insn-00461d94)

~~~diff
- 00461d88 ["INT_ADD", "register:40f0:8", ["const:461d88:8", "const:4:8"]]
- 00461d88 ["CALL", null, ["callee:0043bae8:8"]]
+ 00461d98 ["INT_ADD", "register:40f0:8", ["const:461d98:8", "const:4:8"]]
+ 00461d98 ["CALL", null, ["callee:0043bae8:8"]]
- 00461d88 bytes 5467ff97
+ 00461d98 bytes 5467ff97
- 00461d80 ["COPY", "register:4000:8", ["const:2b8000:8"]]
+ 00461d90 ["COPY", "register:4000:8", ["const:2b7000:8"]]
- 00461d80 bytes a0f2fff0
+ 00461d90 bytes a0f2ffd0
- 00461d84 ["COPY", "tmp:0:8", ["const:5b:8"]]
- 00461d84 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00461d84 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00461d84 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00461d94 ["COPY", "tmp:0:8", ["const:fc7:8"]]
+ 00461d94 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00461d94 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00461d94 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00461d84 bytes 006c0191
+ 00461d94 bytes 001c3f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fbf12664ebf52dee91beedf0a00f3edb"></a>

### [`00462390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00462/00462390.md) → [`004623a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/004623a0.md) FUN_004623a0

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
      "definition_site": "004623ac",
      "incomplete_value": false,
      "site": "004623b8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:5c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0046239c",
      "incomplete_value": false,
      "site": "004623a8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:338:8"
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
      "004623b8",
      "DATA",
      [
        "storage",
        "00c65338",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004623b8",
      "DATA",
      [
        "storage",
        "00c655c8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0046239c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00462/00462390.md#insn-0046239c)
- 新版 [`004623ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/004623a0.md#insn-004623ac)

~~~diff
- 0046239c ["COPY", "tmp:0:8", ["const:338:8"]]
- 0046239c ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 0046239c ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 0046239c ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 004623ac ["COPY", "tmp:0:8", ["const:5c8:8"]]
+ 004623ac ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 004623ac ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 004623ac ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 0046239c bytes 4ae10c91
+ 004623ac bytes 4a211791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7440170fa4115a8dcc4847f7f195774f"></a>

### [`004623d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00462/004623d4.md) → [`004623e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/004623e4.md) FUN_004623e4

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
      "definition_site": "004623fc",
      "incomplete_value": false,
      "site": "00462408",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:5c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004623ec",
      "incomplete_value": false,
      "site": "004623f8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:338:8"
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
      "00462408",
      "DATA",
      [
        "storage",
        "00c65338",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00462408",
      "DATA",
      [
        "storage",
        "00c655c8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004623ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00462/004623d4.md#insn-004623ec) · [`0046241c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00462/004623d4.md#insn-0046241c)
- 新版 [`004623fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/004623e4.md#insn-004623fc) · [`0046242c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/004623e4.md#insn-0046242c)

~~~diff
- 004623ec ["COPY", "tmp:0:8", ["const:338:8"]]
- 004623ec ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 004623ec ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 004623ec ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 004623fc ["COPY", "tmp:0:8", ["const:5c8:8"]]
+ 004623fc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 004623fc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 004623fc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 004623ec bytes 08e10c91
+ 004623fc bytes 08211791
- 0046241c ["COPY", "register:0:8", ["register:4040:8"]]
- 0046241c ["INT_ADD", "register:40f0:8", ["const:46241c:8", "const:4:8"]]
- 0046241c ["CALLIND", null, ["register:0:8"]]
+ 0046242c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0046242c ["INT_ADD", "register:40f0:8", ["const:46242c:8", "const:4:8"]]
+ 0046242c ["CALLIND", null, ["register:0:8"]]
- 0046241c bytes 00013fd6
+ 0046242c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3b9d039ca27aa9750ac533cae1144147"></a>

### [`00462430`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00462/00462430.md) → [`00462440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462440.md) FUN_00462440

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0046246c",
      "incomplete_value": false,
      "site": "0046246c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:5c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0046245c",
      "incomplete_value": false,
      "site": "0046245c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:338:8"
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
      "0046246c",
      "DATA",
      [
        "storage",
        "00c65338",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0046246c",
      "DATA",
      [
        "storage",
        "00c655c8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00462444`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00462/00462430.md#insn-00462444) · [`00462454`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00462/00462430.md#insn-00462454) · [`00462478`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00462/00462430.md#insn-00462478)
- 新版 [`00462454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462440.md#insn-00462454) · [`00462464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462440.md#insn-00462464) · [`00462488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462440.md#insn-00462488)

~~~diff
- 00462444 ["INT_ADD", "register:40f0:8", ["const:462444:8", "const:4:8"]]
- 00462444 ["CALL", null, ["callee:00c591c0:8"]]
+ 00462454 ["INT_ADD", "register:40f0:8", ["const:462454:8", "const:4:8"]]
+ 00462454 ["CALL", null, ["callee:00c591c0:8"]]
- 00462444 bytes bbda1f94
+ 00462454 bytes 5bdb1f94
- 00462454 ["COPY", "tmp:0:8", ["const:338:8"]]
- 00462454 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00462454 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00462454 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00462464 ["COPY", "tmp:0:8", ["const:5c8:8"]]
+ 00462464 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00462464 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00462464 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00462454 bytes 08e10c91
+ 00462464 bytes 08211791
- 00462478 ["COPY", "register:0:8", ["register:4040:8"]]
- 00462478 ["INT_ADD", "register:40f0:8", ["const:462478:8", "const:4:8"]]
- 00462478 ["CALLIND", null, ["register:0:8"]]
+ 00462488 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00462488 ["INT_ADD", "register:40f0:8", ["const:462488:8", "const:4:8"]]
+ 00462488 ["CALLIND", null, ["register:0:8"]]
- 00462478 bytes 00013fd6
+ 00462488 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9459eda1c5a89889dab7df23bf91bbac"></a>

### [`004624b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00462/004624b8.md) → [`004624c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/004624c8.md) FUN_004624c8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004624e4",
      "incomplete_value": false,
      "site": "004624e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:5c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004624d4",
      "incomplete_value": false,
      "site": "004624d4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:338:8"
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
      "004624e4",
      "DATA",
      [
        "storage",
        "00c65338",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004624e4",
      "DATA",
      [
        "storage",
        "00c655c8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004624d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00462/004624b8.md#insn-004624d0) · [`004624f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00462/004624b8.md#insn-004624f4)
- 新版 [`004624e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/004624c8.md#insn-004624e0) · [`00462504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/004624c8.md#insn-00462504)

~~~diff
- 004624d0 ["COPY", "tmp:0:8", ["const:338:8"]]
- 004624d0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 004624d0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 004624d0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 004624e0 ["COPY", "tmp:0:8", ["const:5c8:8"]]
+ 004624e0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 004624e0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 004624e0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 004624d0 bytes 29e10c91
+ 004624e0 bytes 29211791
- 004624f4 ["COPY", "register:0:8", ["register:4048:8"]]
- 004624f4 ["INT_ADD", "register:40f0:8", ["const:4624f4:8", "const:4:8"]]
- 004624f4 ["CALLIND", null, ["register:0:8"]]
+ 00462504 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00462504 ["INT_ADD", "register:40f0:8", ["const:462504:8", "const:4:8"]]
+ 00462504 ["CALLIND", null, ["register:0:8"]]
- 004624f4 bytes 20013fd6
+ 00462504 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b9d824554cf21fd24440b3ef62f81c65"></a>

### [`00462720`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00462/00462720.md) → [`00462730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462730.md) FUN_00462730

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
      "definition_site": "0046273c",
      "incomplete_value": false,
      "site": "00462748",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:648:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0046272c",
      "incomplete_value": false,
      "site": "00462738",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:3b8:8"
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
      "00462748",
      "DATA",
      [
        "storage",
        "00c653b8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00462748",
      "DATA",
      [
        "storage",
        "00c65648",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0046272c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00462/00462720.md#insn-0046272c)
- 新版 [`0046273c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462730.md#insn-0046273c)

~~~diff
- 0046272c ["COPY", "tmp:0:8", ["const:3b8:8"]]
- 0046272c ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 0046272c ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 0046272c ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 0046273c ["COPY", "tmp:0:8", ["const:648:8"]]
+ 0046273c ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 0046273c ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 0046273c ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 0046272c bytes 4ae10e91
+ 0046273c bytes 4a211991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-43f305fd2be89d69c9f10c3fa3e9f79c"></a>

### [`00462764`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00462/00462764.md) → [`00462774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462774.md) FUN_00462774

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
      "definition_site": "0046278c",
      "incomplete_value": false,
      "site": "00462798",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:648:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0046277c",
      "incomplete_value": false,
      "site": "00462788",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:3b8:8"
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
      "00462798",
      "DATA",
      [
        "storage",
        "00c653b8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00462798",
      "DATA",
      [
        "storage",
        "00c65648",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0046277c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00462/00462764.md#insn-0046277c) · [`004627ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00462/00462764.md#insn-004627ac)
- 新版 [`0046278c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462774.md#insn-0046278c) · [`004627bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462774.md#insn-004627bc)

~~~diff
- 0046277c ["COPY", "tmp:0:8", ["const:3b8:8"]]
- 0046277c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0046277c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0046277c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0046278c ["COPY", "tmp:0:8", ["const:648:8"]]
+ 0046278c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0046278c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0046278c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0046277c bytes 08e10e91
+ 0046278c bytes 08211991
- 004627ac ["COPY", "register:0:8", ["register:4040:8"]]
- 004627ac ["INT_ADD", "register:40f0:8", ["const:4627ac:8", "const:4:8"]]
- 004627ac ["CALLIND", null, ["register:0:8"]]
+ 004627bc ["COPY", "register:0:8", ["register:4040:8"]]
+ 004627bc ["INT_ADD", "register:40f0:8", ["const:4627bc:8", "const:4:8"]]
+ 004627bc ["CALLIND", null, ["register:0:8"]]
- 004627ac bytes 00013fd6
+ 004627bc bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7bde4510e0d1e58f127bcb5863e2a43b"></a>

### [`004627c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00462/004627c0.md) → [`004627d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/004627d0.md) FUN_004627d0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004627fc",
      "incomplete_value": false,
      "site": "004627fc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:648:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004627ec",
      "incomplete_value": false,
      "site": "004627ec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:3b8:8"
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
      "004627fc",
      "DATA",
      [
        "storage",
        "00c653b8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004627fc",
      "DATA",
      [
        "storage",
        "00c65648",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004627d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00462/004627c0.md#insn-004627d4) · [`004627e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00462/004627c0.md#insn-004627e4) · [`00462808`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00462/004627c0.md#insn-00462808)
- 新版 [`004627e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/004627d0.md#insn-004627e4) · [`004627f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/004627d0.md#insn-004627f4) · [`00462818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/004627d0.md#insn-00462818)

~~~diff
- 004627d4 ["INT_ADD", "register:40f0:8", ["const:4627d4:8", "const:4:8"]]
- 004627d4 ["CALL", null, ["callee:00c591c0:8"]]
+ 004627e4 ["INT_ADD", "register:40f0:8", ["const:4627e4:8", "const:4:8"]]
+ 004627e4 ["CALL", null, ["callee:00c591c0:8"]]
- 004627d4 bytes d7d91f94
+ 004627e4 bytes 77da1f94
- 004627e4 ["COPY", "tmp:0:8", ["const:3b8:8"]]
- 004627e4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 004627e4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 004627e4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 004627f4 ["COPY", "tmp:0:8", ["const:648:8"]]
+ 004627f4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 004627f4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 004627f4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 004627e4 bytes 08e10e91
+ 004627f4 bytes 08211991
- 00462808 ["COPY", "register:0:8", ["register:4040:8"]]
- 00462808 ["INT_ADD", "register:40f0:8", ["const:462808:8", "const:4:8"]]
- 00462808 ["CALLIND", null, ["register:0:8"]]
+ 00462818 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00462818 ["INT_ADD", "register:40f0:8", ["const:462818:8", "const:4:8"]]
+ 00462818 ["CALLIND", null, ["register:0:8"]]
- 00462808 bytes 00013fd6
+ 00462818 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-85e431d17879ba840f88ef90526353e2"></a>

### [`00462848`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00462/00462848.md) → [`00462858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462858.md) FUN_00462858

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00462874",
      "incomplete_value": false,
      "site": "00462874",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:648:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00462864",
      "incomplete_value": false,
      "site": "00462864",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:3b8:8"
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
      "00462874",
      "DATA",
      [
        "storage",
        "00c653b8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00462874",
      "DATA",
      [
        "storage",
        "00c65648",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00462860`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00462/00462848.md#insn-00462860) · [`00462884`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00462/00462848.md#insn-00462884)
- 新版 [`00462870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462858.md#insn-00462870) · [`00462894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462858.md#insn-00462894)

~~~diff
- 00462860 ["COPY", "tmp:0:8", ["const:3b8:8"]]
- 00462860 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00462860 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00462860 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00462870 ["COPY", "tmp:0:8", ["const:648:8"]]
+ 00462870 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00462870 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00462870 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00462860 bytes 29e10e91
+ 00462870 bytes 29211991
- 00462884 ["COPY", "register:0:8", ["register:4048:8"]]
- 00462884 ["INT_ADD", "register:40f0:8", ["const:462884:8", "const:4:8"]]
- 00462884 ["CALLIND", null, ["register:0:8"]]
+ 00462894 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00462894 ["INT_ADD", "register:40f0:8", ["const:462894:8", "const:4:8"]]
+ 00462894 ["CALLIND", null, ["register:0:8"]]
- 00462884 bytes 20013fd6
+ 00462894 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a5c4c694e2ecb9805d29859bf9a49fed"></a>

### [`004629e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00462/004629e0.md) → [`004629f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/004629f0.md) FUN_004629f0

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
      "definition_site": "004629fc",
      "incomplete_value": false,
      "site": "00462a08",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:6c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004629ec",
      "incomplete_value": false,
      "site": "004629f8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:438:8"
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
      "00462a08",
      "DATA",
      [
        "storage",
        "00c65438",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00462a08",
      "DATA",
      [
        "storage",
        "00c656c8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004629ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00462/004629e0.md#insn-004629ec)
- 新版 [`004629fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/004629f0.md#insn-004629fc)

~~~diff
- 004629ec ["COPY", "tmp:0:8", ["const:438:8"]]
- 004629ec ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 004629ec ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 004629ec ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 004629fc ["COPY", "tmp:0:8", ["const:6c8:8"]]
+ 004629fc ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 004629fc ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 004629fc ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 004629ec bytes 4ae11091
+ 004629fc bytes 4a211b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4dd81bbc1f93cad3f88dbd49150fd2b0"></a>

### [`00462a24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00462/00462a24.md) → [`00462a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462a34.md) FUN_00462a34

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
      "definition_site": "00462a4c",
      "incomplete_value": false,
      "site": "00462a58",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:6c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00462a3c",
      "incomplete_value": false,
      "site": "00462a48",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:438:8"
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
      "00462a58",
      "DATA",
      [
        "storage",
        "00c65438",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00462a58",
      "DATA",
      [
        "storage",
        "00c656c8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00462a3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00462/00462a24.md#insn-00462a3c) · [`00462a6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00462/00462a24.md#insn-00462a6c)
- 新版 [`00462a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462a34.md#insn-00462a4c) · [`00462a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462a34.md#insn-00462a7c)

~~~diff
- 00462a3c ["COPY", "tmp:0:8", ["const:438:8"]]
- 00462a3c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00462a3c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00462a3c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00462a4c ["COPY", "tmp:0:8", ["const:6c8:8"]]
+ 00462a4c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00462a4c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00462a4c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00462a3c bytes 08e11091
+ 00462a4c bytes 08211b91
- 00462a6c ["COPY", "register:0:8", ["register:4040:8"]]
- 00462a6c ["INT_ADD", "register:40f0:8", ["const:462a6c:8", "const:4:8"]]
- 00462a6c ["CALLIND", null, ["register:0:8"]]
+ 00462a7c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00462a7c ["INT_ADD", "register:40f0:8", ["const:462a7c:8", "const:4:8"]]
+ 00462a7c ["CALLIND", null, ["register:0:8"]]
- 00462a6c bytes 00013fd6
+ 00462a7c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-93721580cb632df34ac519600da10810"></a>

### [`00462a80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00462/00462a80.md) → [`00462a90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462a90.md) FUN_00462a90

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00462abc",
      "incomplete_value": false,
      "site": "00462abc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:6c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00462aac",
      "incomplete_value": false,
      "site": "00462aac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:438:8"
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
      "00462abc",
      "DATA",
      [
        "storage",
        "00c65438",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00462abc",
      "DATA",
      [
        "storage",
        "00c656c8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00462a94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00462/00462a80.md#insn-00462a94) · [`00462aa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00462/00462a80.md#insn-00462aa4) · [`00462ac8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00462/00462a80.md#insn-00462ac8)
- 新版 [`00462aa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462a90.md#insn-00462aa4) · [`00462ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462a90.md#insn-00462ab4) · [`00462ad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462a90.md#insn-00462ad8)

~~~diff
- 00462a94 ["INT_ADD", "register:40f0:8", ["const:462a94:8", "const:4:8"]]
- 00462a94 ["CALL", null, ["callee:00c591c0:8"]]
+ 00462aa4 ["INT_ADD", "register:40f0:8", ["const:462aa4:8", "const:4:8"]]
+ 00462aa4 ["CALL", null, ["callee:00c591c0:8"]]
- 00462a94 bytes 27d91f94
+ 00462aa4 bytes c7d91f94
- 00462aa4 ["COPY", "tmp:0:8", ["const:438:8"]]
- 00462aa4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00462aa4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00462aa4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00462ab4 ["COPY", "tmp:0:8", ["const:6c8:8"]]
+ 00462ab4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00462ab4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00462ab4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00462aa4 bytes 08e11091
+ 00462ab4 bytes 08211b91
- 00462ac8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00462ac8 ["INT_ADD", "register:40f0:8", ["const:462ac8:8", "const:4:8"]]
- 00462ac8 ["CALLIND", null, ["register:0:8"]]
+ 00462ad8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00462ad8 ["INT_ADD", "register:40f0:8", ["const:462ad8:8", "const:4:8"]]
+ 00462ad8 ["CALLIND", null, ["register:0:8"]]
- 00462ac8 bytes 00013fd6
+ 00462ad8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e17c3977c4014aea700533a3b8a511af"></a>

### [`00462b08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00462/00462b08.md) → [`00462b18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462b18.md) FUN_00462b18

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00462b34",
      "incomplete_value": false,
      "site": "00462b34",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:6c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00462b24",
      "incomplete_value": false,
      "site": "00462b24",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:438:8"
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
      "00462b34",
      "DATA",
      [
        "storage",
        "00c65438",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00462b34",
      "DATA",
      [
        "storage",
        "00c656c8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00462b20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00462/00462b08.md#insn-00462b20) · [`00462b44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00462/00462b08.md#insn-00462b44)
- 新版 [`00462b30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462b18.md#insn-00462b30) · [`00462b54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462b18.md#insn-00462b54)

~~~diff
- 00462b20 ["COPY", "tmp:0:8", ["const:438:8"]]
- 00462b20 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00462b20 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00462b20 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00462b30 ["COPY", "tmp:0:8", ["const:6c8:8"]]
+ 00462b30 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00462b30 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00462b30 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00462b20 bytes 29e11091
+ 00462b30 bytes 29211b91
- 00462b44 ["COPY", "register:0:8", ["register:4048:8"]]
- 00462b44 ["INT_ADD", "register:40f0:8", ["const:462b44:8", "const:4:8"]]
- 00462b44 ["CALLIND", null, ["register:0:8"]]
+ 00462b54 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00462b54 ["INT_ADD", "register:40f0:8", ["const:462b54:8", "const:4:8"]]
+ 00462b54 ["CALLIND", null, ["register:0:8"]]
- 00462b44 bytes 20013fd6
+ 00462b54 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-25e619c8a0a76345586546b31446f48d"></a>

### [`00462ca0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00462/00462ca0.md) → [`00462cb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462cb0.md) FUN_00462cb0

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
      "definition_site": "00462cbc",
      "incomplete_value": false,
      "site": "00462cc8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:748:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00462cac",
      "incomplete_value": false,
      "site": "00462cb8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:4b8:8"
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
      "00462cc8",
      "DATA",
      [
        "storage",
        "00c654b8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00462cc8",
      "DATA",
      [
        "storage",
        "00c65748",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00462cac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00462/00462ca0.md#insn-00462cac)
- 新版 [`00462cbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462cb0.md#insn-00462cbc)

~~~diff
- 00462cac ["COPY", "tmp:0:8", ["const:4b8:8"]]
- 00462cac ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 00462cac ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 00462cac ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 00462cbc ["COPY", "tmp:0:8", ["const:748:8"]]
+ 00462cbc ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 00462cbc ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 00462cbc ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 00462cac bytes 4ae11291
+ 00462cbc bytes 4a211d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c4313032fac7e618e299dce2d244e9fe"></a>

### [`00462ce4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00462/00462ce4.md) → [`00462cf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462cf4.md) FUN_00462cf4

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
      "definition_site": "00462d0c",
      "incomplete_value": false,
      "site": "00462d18",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:748:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00462cfc",
      "incomplete_value": false,
      "site": "00462d08",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:4b8:8"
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
      "00462d18",
      "DATA",
      [
        "storage",
        "00c654b8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00462d18",
      "DATA",
      [
        "storage",
        "00c65748",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00462cfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00462/00462ce4.md#insn-00462cfc) · [`00462d2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00462/00462ce4.md#insn-00462d2c)
- 新版 [`00462d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462cf4.md#insn-00462d0c) · [`00462d3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462cf4.md#insn-00462d3c)

~~~diff
- 00462cfc ["COPY", "tmp:0:8", ["const:4b8:8"]]
- 00462cfc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00462cfc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00462cfc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00462d0c ["COPY", "tmp:0:8", ["const:748:8"]]
+ 00462d0c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00462d0c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00462d0c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00462cfc bytes 08e11291
+ 00462d0c bytes 08211d91
- 00462d2c ["COPY", "register:0:8", ["register:4040:8"]]
- 00462d2c ["INT_ADD", "register:40f0:8", ["const:462d2c:8", "const:4:8"]]
- 00462d2c ["CALLIND", null, ["register:0:8"]]
+ 00462d3c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00462d3c ["INT_ADD", "register:40f0:8", ["const:462d3c:8", "const:4:8"]]
+ 00462d3c ["CALLIND", null, ["register:0:8"]]
- 00462d2c bytes 00013fd6
+ 00462d3c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6c95d64c89f8bb99cdf5176897d70107"></a>

### [`00462d40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00462/00462d40.md) → [`00462d50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462d50.md) FUN_00462d50

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00462d7c",
      "incomplete_value": false,
      "site": "00462d7c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:748:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00462d6c",
      "incomplete_value": false,
      "site": "00462d6c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:4b8:8"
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
      "00462d7c",
      "DATA",
      [
        "storage",
        "00c654b8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00462d7c",
      "DATA",
      [
        "storage",
        "00c65748",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00462d54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00462/00462d40.md#insn-00462d54) · [`00462d64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00462/00462d40.md#insn-00462d64) · [`00462d88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00462/00462d40.md#insn-00462d88)
- 新版 [`00462d64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462d50.md#insn-00462d64) · [`00462d74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462d50.md#insn-00462d74) · [`00462d98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462d50.md#insn-00462d98)

~~~diff
- 00462d54 ["INT_ADD", "register:40f0:8", ["const:462d54:8", "const:4:8"]]
- 00462d54 ["CALL", null, ["callee:00c591c0:8"]]
+ 00462d64 ["INT_ADD", "register:40f0:8", ["const:462d64:8", "const:4:8"]]
+ 00462d64 ["CALL", null, ["callee:00c591c0:8"]]
- 00462d54 bytes 77d81f94
+ 00462d64 bytes 17d91f94
- 00462d64 ["COPY", "tmp:0:8", ["const:4b8:8"]]
- 00462d64 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00462d64 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00462d64 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00462d74 ["COPY", "tmp:0:8", ["const:748:8"]]
+ 00462d74 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00462d74 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00462d74 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00462d64 bytes 08e11291
+ 00462d74 bytes 08211d91
- 00462d88 ["COPY", "register:0:8", ["register:4040:8"]]
- 00462d88 ["INT_ADD", "register:40f0:8", ["const:462d88:8", "const:4:8"]]
- 00462d88 ["CALLIND", null, ["register:0:8"]]
+ 00462d98 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00462d98 ["INT_ADD", "register:40f0:8", ["const:462d98:8", "const:4:8"]]
+ 00462d98 ["CALLIND", null, ["register:0:8"]]
- 00462d88 bytes 00013fd6
+ 00462d98 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-071508d0d6c1a88dd1c398f1b3f046c9"></a>

### [`00462dc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00462/00462dc8.md) → [`00462dd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462dd8.md) FUN_00462dd8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00462df4",
      "incomplete_value": false,
      "site": "00462df4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:748:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00462de4",
      "incomplete_value": false,
      "site": "00462de4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:4b8:8"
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
      "00462df4",
      "DATA",
      [
        "storage",
        "00c654b8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00462df4",
      "DATA",
      [
        "storage",
        "00c65748",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00462de0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00462/00462dc8.md#insn-00462de0) · [`00462e04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00462/00462dc8.md#insn-00462e04)
- 新版 [`00462df0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462dd8.md#insn-00462df0) · [`00462e14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462dd8.md#insn-00462e14)

~~~diff
- 00462de0 ["COPY", "tmp:0:8", ["const:4b8:8"]]
- 00462de0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00462de0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00462de0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00462df0 ["COPY", "tmp:0:8", ["const:748:8"]]
+ 00462df0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00462df0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00462df0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00462de0 bytes 29e11291
+ 00462df0 bytes 29211d91
- 00462e04 ["COPY", "register:0:8", ["register:4048:8"]]
- 00462e04 ["INT_ADD", "register:40f0:8", ["const:462e04:8", "const:4:8"]]
- 00462e04 ["CALLIND", null, ["register:0:8"]]
+ 00462e14 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00462e14 ["INT_ADD", "register:40f0:8", ["const:462e14:8", "const:4:8"]]
+ 00462e14 ["CALLIND", null, ["register:0:8"]]
- 00462e04 bytes 20013fd6
+ 00462e14 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-55d419c9e94169d28796ff0555434f5d"></a>

### [`0046311c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00463/0046311c.md) → [`0046312c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00463/0046312c.md) FUN_0046312c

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
      "definition_site": "00463138",
      "incomplete_value": false,
      "site": "00463144",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:7c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00463128",
      "incomplete_value": false,
      "site": "00463134",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:538:8"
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
      "00463144",
      "DATA",
      [
        "storage",
        "00c65538",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00463144",
      "DATA",
      [
        "storage",
        "00c657c8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00463128`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00463/0046311c.md#insn-00463128)
- 新版 [`00463138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00463/0046312c.md#insn-00463138)

~~~diff
- 00463128 ["COPY", "tmp:0:8", ["const:538:8"]]
- 00463128 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 00463128 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 00463128 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 00463138 ["COPY", "tmp:0:8", ["const:7c8:8"]]
+ 00463138 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 00463138 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 00463138 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 00463128 bytes 4ae11491
+ 00463138 bytes 4a211f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5007518c78dfd66b1f25a0a4e80f94a4"></a>

### [`00463160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00463/00463160.md) → [`00463170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00463/00463170.md) FUN_00463170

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
      "definition_site": "00463188",
      "incomplete_value": false,
      "site": "00463194",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:7c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00463178",
      "incomplete_value": false,
      "site": "00463184",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:538:8"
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
      "00463194",
      "DATA",
      [
        "storage",
        "00c65538",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00463194",
      "DATA",
      [
        "storage",
        "00c657c8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00463178`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00463/00463160.md#insn-00463178) · [`004631a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00463/00463160.md#insn-004631a8)
- 新版 [`00463188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00463/00463170.md#insn-00463188) · [`004631b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00463/00463170.md#insn-004631b8)

~~~diff
- 00463178 ["COPY", "tmp:0:8", ["const:538:8"]]
- 00463178 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00463178 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00463178 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00463188 ["COPY", "tmp:0:8", ["const:7c8:8"]]
+ 00463188 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00463188 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00463188 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00463178 bytes 08e11491
+ 00463188 bytes 08211f91
- 004631a8 ["COPY", "register:0:8", ["register:4040:8"]]
- 004631a8 ["INT_ADD", "register:40f0:8", ["const:4631a8:8", "const:4:8"]]
- 004631a8 ["CALLIND", null, ["register:0:8"]]
+ 004631b8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004631b8 ["INT_ADD", "register:40f0:8", ["const:4631b8:8", "const:4:8"]]
+ 004631b8 ["CALLIND", null, ["register:0:8"]]
- 004631a8 bytes 00013fd6
+ 004631b8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-37e908ae034084b2e899278bd7d8d71b"></a>

### [`004631bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00463/004631bc.md) → [`004631cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00463/004631cc.md) FUN_004631cc

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004631f8",
      "incomplete_value": false,
      "site": "004631f8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:7c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004631e8",
      "incomplete_value": false,
      "site": "004631e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:538:8"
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
      "004631f8",
      "DATA",
      [
        "storage",
        "00c65538",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004631f8",
      "DATA",
      [
        "storage",
        "00c657c8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004631d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00463/004631bc.md#insn-004631d0) · [`004631e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00463/004631bc.md#insn-004631e0) · [`00463204`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00463/004631bc.md#insn-00463204)
- 新版 [`004631e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00463/004631cc.md#insn-004631e0) · [`004631f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00463/004631cc.md#insn-004631f0) · [`00463214`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00463/004631cc.md#insn-00463214)

~~~diff
- 004631d0 ["INT_ADD", "register:40f0:8", ["const:4631d0:8", "const:4:8"]]
- 004631d0 ["CALL", null, ["callee:00c591c0:8"]]
+ 004631e0 ["INT_ADD", "register:40f0:8", ["const:4631e0:8", "const:4:8"]]
+ 004631e0 ["CALL", null, ["callee:00c591c0:8"]]
- 004631d0 bytes 58d71f94
+ 004631e0 bytes f8d71f94
- 004631e0 ["COPY", "tmp:0:8", ["const:538:8"]]
- 004631e0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 004631e0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 004631e0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 004631f0 ["COPY", "tmp:0:8", ["const:7c8:8"]]
+ 004631f0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 004631f0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 004631f0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 004631e0 bytes 08e11491
+ 004631f0 bytes 08211f91
- 00463204 ["COPY", "register:0:8", ["register:4040:8"]]
- 00463204 ["INT_ADD", "register:40f0:8", ["const:463204:8", "const:4:8"]]
- 00463204 ["CALLIND", null, ["register:0:8"]]
+ 00463214 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00463214 ["INT_ADD", "register:40f0:8", ["const:463214:8", "const:4:8"]]
+ 00463214 ["CALLIND", null, ["register:0:8"]]
- 00463204 bytes 00013fd6
+ 00463214 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1647ab5ad5dbf4c094cc4532013804c0"></a>

### [`00463244`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00463/00463244.md) → [`00463254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00463/00463254.md) FUN_00463254

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00463270",
      "incomplete_value": false,
      "site": "00463270",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:7c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00463260",
      "incomplete_value": false,
      "site": "00463260",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:538:8"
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
      "00463270",
      "DATA",
      [
        "storage",
        "00c65538",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00463270",
      "DATA",
      [
        "storage",
        "00c657c8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0046325c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00463/00463244.md#insn-0046325c) · [`00463280`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00463/00463244.md#insn-00463280)
- 新版 [`0046326c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00463/00463254.md#insn-0046326c) · [`00463290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00463/00463254.md#insn-00463290)

~~~diff
- 0046325c ["COPY", "tmp:0:8", ["const:538:8"]]
- 0046325c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0046325c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0046325c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0046326c ["COPY", "tmp:0:8", ["const:7c8:8"]]
+ 0046326c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0046326c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0046326c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0046325c bytes 29e11491
+ 0046326c bytes 29211f91
- 00463280 ["COPY", "register:0:8", ["register:4048:8"]]
- 00463280 ["INT_ADD", "register:40f0:8", ["const:463280:8", "const:4:8"]]
- 00463280 ["CALLIND", null, ["register:0:8"]]
+ 00463290 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00463290 ["INT_ADD", "register:40f0:8", ["const:463290:8", "const:4:8"]]
+ 00463290 ["CALLIND", null, ["register:0:8"]]
- 00463280 bytes 20013fd6
+ 00463290 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-95232c8c6dbc1b3e4d35107240b7102b"></a>

### [`004633e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00463/004633e4.md) → [`004633f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00463/004633f4.md) FUN_004633f4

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
      "definition_site": "00463400",
      "incomplete_value": false,
      "site": "0046340c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:848:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004633f0",
      "incomplete_value": false,
      "site": "004633fc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:5b8:8"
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
      "0046340c",
      "DATA",
      [
        "storage",
        "00c655b8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0046340c",
      "DATA",
      [
        "storage",
        "00c65848",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004633f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00463/004633e4.md#insn-004633f0)
- 新版 [`00463400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00463/004633f4.md#insn-00463400)

~~~diff
- 004633f0 ["COPY", "tmp:0:8", ["const:5b8:8"]]
- 004633f0 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 004633f0 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 004633f0 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 00463400 ["COPY", "tmp:0:8", ["const:848:8"]]
+ 00463400 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 00463400 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 00463400 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 004633f0 bytes 4ae11691
+ 00463400 bytes 4a212191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6da4a5cd290ce53194d090cee7251b9c"></a>

### [`00463428`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00463/00463428.md) → [`00463438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00463/00463438.md) FUN_00463438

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
      "definition_site": "00463450",
      "incomplete_value": false,
      "site": "0046345c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:848:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00463440",
      "incomplete_value": false,
      "site": "0046344c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:5b8:8"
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
      "0046345c",
      "DATA",
      [
        "storage",
        "00c655b8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0046345c",
      "DATA",
      [
        "storage",
        "00c65848",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00463440`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00463/00463428.md#insn-00463440) · [`00463470`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00463/00463428.md#insn-00463470)
- 新版 [`00463450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00463/00463438.md#insn-00463450) · [`00463480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00463/00463438.md#insn-00463480)

~~~diff
- 00463440 ["COPY", "tmp:0:8", ["const:5b8:8"]]
- 00463440 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00463440 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00463440 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00463450 ["COPY", "tmp:0:8", ["const:848:8"]]
+ 00463450 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00463450 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00463450 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00463440 bytes 08e11691
+ 00463450 bytes 08212191
- 00463470 ["COPY", "register:0:8", ["register:4040:8"]]
- 00463470 ["INT_ADD", "register:40f0:8", ["const:463470:8", "const:4:8"]]
- 00463470 ["CALLIND", null, ["register:0:8"]]
+ 00463480 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00463480 ["INT_ADD", "register:40f0:8", ["const:463480:8", "const:4:8"]]
+ 00463480 ["CALLIND", null, ["register:0:8"]]
- 00463470 bytes 00013fd6
+ 00463480 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7360498962ff9f8ce3f7b9f31cadbd98"></a>

### [`00463484`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00463/00463484.md) → [`00463494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00463/00463494.md) FUN_00463494

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004634c0",
      "incomplete_value": false,
      "site": "004634c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:848:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004634b0",
      "incomplete_value": false,
      "site": "004634b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:5b8:8"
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
      "004634c0",
      "DATA",
      [
        "storage",
        "00c655b8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004634c0",
      "DATA",
      [
        "storage",
        "00c65848",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00463498`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00463/00463484.md#insn-00463498) · [`004634a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00463/00463484.md#insn-004634a8) · [`004634cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00463/00463484.md#insn-004634cc)
- 新版 [`004634a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00463/00463494.md#insn-004634a8) · [`004634b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00463/00463494.md#insn-004634b8) · [`004634dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00463/00463494.md#insn-004634dc)

~~~diff
- 00463498 ["INT_ADD", "register:40f0:8", ["const:463498:8", "const:4:8"]]
- 00463498 ["CALL", null, ["callee:00c591c0:8"]]
+ 004634a8 ["INT_ADD", "register:40f0:8", ["const:4634a8:8", "const:4:8"]]
+ 004634a8 ["CALL", null, ["callee:00c591c0:8"]]
- 00463498 bytes a6d61f94
+ 004634a8 bytes 46d71f94
- 004634a8 ["COPY", "tmp:0:8", ["const:5b8:8"]]
- 004634a8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 004634a8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 004634a8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 004634b8 ["COPY", "tmp:0:8", ["const:848:8"]]
+ 004634b8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 004634b8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 004634b8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 004634a8 bytes 08e11691
+ 004634b8 bytes 08212191
- 004634cc ["COPY", "register:0:8", ["register:4040:8"]]
- 004634cc ["INT_ADD", "register:40f0:8", ["const:4634cc:8", "const:4:8"]]
- 004634cc ["CALLIND", null, ["register:0:8"]]
+ 004634dc ["COPY", "register:0:8", ["register:4040:8"]]
+ 004634dc ["INT_ADD", "register:40f0:8", ["const:4634dc:8", "const:4:8"]]
+ 004634dc ["CALLIND", null, ["register:0:8"]]
- 004634cc bytes 00013fd6
+ 004634dc bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

