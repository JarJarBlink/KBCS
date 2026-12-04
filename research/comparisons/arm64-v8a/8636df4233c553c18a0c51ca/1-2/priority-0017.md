# v16.0.3 → v16.0.4 · 最優先の変更候補 (17)

[一覧の目次](README.md)

<a id="compare-d3648d94579d060f00868e592e0db0f3"></a>

### [`0057c7fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c7fc.md) → [`0057c80c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c80c.md) FUN_0057c80c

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
      "definition_site": "0057c81c",
      "incomplete_value": false,
      "site": "0057c824",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:250:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057c80c",
      "incomplete_value": false,
      "site": "0057c814",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:fc0:8"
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
      "0057c824",
      "DATA",
      [
        "storage",
        "00c6cfc0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0057c824",
      "DATA",
      [
        "storage",
        "00c6d250",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057c808`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c7fc.md#insn-0057c808) · [`0057c80c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c7fc.md#insn-0057c80c) · [`0057c818`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c7fc.md#insn-0057c818)
- 新版 [`0057c818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c80c.md#insn-0057c818) · [`0057c81c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c80c.md#insn-0057c81c) · [`0057c828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c80c.md#insn-0057c828)

~~~diff
- 0057c808 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 0057c818 ["COPY", "register:4040:8", ["const:c6d000:8"]]
- 0057c808 bytes 88370090
+ 0057c818 bytes 883700b0
- 0057c80c ["COPY", "tmp:0:8", ["const:fc0:8"]]
- 0057c80c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0057c80c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0057c80c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0057c81c ["COPY", "tmp:0:8", ["const:250:8"]]
+ 0057c81c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0057c81c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0057c81c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0057c80c bytes 08013f91
+ 0057c81c bytes 08410991
- 0057c818 ["INT_ADD", "register:40f0:8", ["const:57c818:8", "const:4:8"]]
- 0057c818 ["CALL", null, ["callee:00c591d0:8"]]
+ 0057c828 ["INT_ADD", "register:40f0:8", ["const:57c828:8", "const:4:8"]]
+ 0057c828 ["CALL", null, ["callee:00c591d0:8"]]
- 0057c818 bytes ca711b94
+ 0057c828 bytes 6a721b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-88b8944fc8ab260074a1a5489911c8ee"></a>

### [`0057c83c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c83c.md) → [`0057c84c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c84c.md) FUN_0057c84c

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
      "definition_site": "0057c850",
      "incomplete_value": false,
      "site": "0057c854",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:2a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057c840",
      "incomplete_value": false,
      "site": "0057c844",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:10:8"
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
      "0057c854",
      "DATA",
      [
        "storage",
        "00c6d010",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0057c854",
      "DATA",
      [
        "storage",
        "00c6d2a0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057c840`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c83c.md#insn-0057c840)
- 新版 [`0057c850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c84c.md#insn-0057c850)

~~~diff
- 0057c840 ["COPY", "tmp:0:8", ["const:10:8"]]
- 0057c840 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0057c840 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0057c840 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0057c850 ["COPY", "tmp:0:8", ["const:2a0:8"]]
+ 0057c850 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0057c850 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0057c850 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0057c840 bytes 08410091
+ 0057c850 bytes 08810a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-16936c20207be5ce91e70489f5e89c5d"></a>

### [`0057c84c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c84c.md) → [`0057c85c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c85c.md) FUN_0057c85c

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
      "definition_site": "0057c86c",
      "incomplete_value": false,
      "site": "0057c874",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:2a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057c85c",
      "incomplete_value": false,
      "site": "0057c864",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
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
      "0057c874",
      "DATA",
      [
        "storage",
        "00c6d010",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0057c874",
      "DATA",
      [
        "storage",
        "00c6d2a0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057c85c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c84c.md#insn-0057c85c) · [`0057c868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c84c.md#insn-0057c868)
- 新版 [`0057c86c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c85c.md#insn-0057c86c) · [`0057c878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c85c.md#insn-0057c878)

~~~diff
- 0057c85c ["COPY", "tmp:0:8", ["const:10:8"]]
- 0057c85c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0057c85c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0057c85c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0057c86c ["COPY", "tmp:0:8", ["const:2a0:8"]]
+ 0057c86c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0057c86c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0057c86c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0057c85c bytes 08410091
+ 0057c86c bytes 08810a91
- 0057c868 ["INT_ADD", "register:40f0:8", ["const:57c868:8", "const:4:8"]]
- 0057c868 ["CALL", null, ["callee:00c591d0:8"]]
+ 0057c878 ["INT_ADD", "register:40f0:8", ["const:57c878:8", "const:4:8"]]
+ 0057c878 ["CALL", null, ["callee:00c591d0:8"]]
- 0057c868 bytes b6711b94
+ 0057c878 bytes 56721b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a65d8f9375c94b48cebc3a51d203a87d"></a>

### [`0057c96c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c96c.md) → [`0057c97c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c97c.md) FUN_0057c97c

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
      "definition_site": "0057c980",
      "incomplete_value": false,
      "site": "0057c984",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:2f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057c970",
      "incomplete_value": false,
      "site": "0057c974",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:60:8"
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
      "0057c984",
      "DATA",
      [
        "storage",
        "00c6d060",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0057c984",
      "DATA",
      [
        "storage",
        "00c6d2f0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057c970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c96c.md#insn-0057c970)
- 新版 [`0057c980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c97c.md#insn-0057c980)

~~~diff
- 0057c970 ["COPY", "tmp:0:8", ["const:60:8"]]
- 0057c970 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0057c970 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0057c970 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0057c980 ["COPY", "tmp:0:8", ["const:2f0:8"]]
+ 0057c980 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0057c980 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0057c980 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0057c970 bytes 08810191
+ 0057c980 bytes 08c10b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-39b27fd1346c6566b4f444301834eea8"></a>

### [`0057c97c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c97c.md) → [`0057c98c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c98c.md) FUN_0057c98c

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
      "definition_site": "0057c99c",
      "incomplete_value": false,
      "site": "0057c9a4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:2f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057c98c",
      "incomplete_value": false,
      "site": "0057c994",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:60:8"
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
      "0057c9a4",
      "DATA",
      [
        "storage",
        "00c6d060",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0057c9a4",
      "DATA",
      [
        "storage",
        "00c6d2f0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057c98c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c97c.md#insn-0057c98c) · [`0057c998`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c97c.md#insn-0057c998)
- 新版 [`0057c99c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c98c.md#insn-0057c99c) · [`0057c9a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c98c.md#insn-0057c9a8)

~~~diff
- 0057c98c ["COPY", "tmp:0:8", ["const:60:8"]]
- 0057c98c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0057c98c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0057c98c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0057c99c ["COPY", "tmp:0:8", ["const:2f0:8"]]
+ 0057c99c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0057c99c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0057c99c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0057c98c bytes 08810191
+ 0057c99c bytes 08c10b91
- 0057c998 ["INT_ADD", "register:40f0:8", ["const:57c998:8", "const:4:8"]]
- 0057c998 ["CALL", null, ["callee:00c591d0:8"]]
+ 0057c9a8 ["INT_ADD", "register:40f0:8", ["const:57c9a8:8", "const:4:8"]]
+ 0057c9a8 ["CALL", null, ["callee:00c591d0:8"]]
- 0057c998 bytes 6a711b94
+ 0057c9a8 bytes 0a721b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b51bf22270d528d436c5e9e58ecb5f30"></a>

### [`0057cb1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057cb1c.md) → [`0057cb2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057cb2c.md) _INIT_31

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 10件 [`0043b1d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043b1d0.md) [`0043bb58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bb58.md) [`0057690c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/0057690c.md) [`00576914`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/00576914.md) [`00576a58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/00576a58.md)
- 新版 呼出元 0件  · 呼出先 10件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`0057691c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/0057691c.md) [`00576924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576924.md) [`00576a68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576a68.md)

変更の種類 call, call_argument_candidate, call_count, constant, operands_and_dependencies, operation_sequence, store_destination, store_value, unresolved_call_alignment

命令の説明率　旧版 75.88% / 新版 75.88%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_destination` 12件, `store_value` 7件, `unresolved_call_alignment` 2件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0057cb68",
      "incomplete_value": true,
      "site": "0057cb84",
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
                "const:2b7000:8"
              ],
              [
                "leaf",
                "const:fa1:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057cb58",
      "incomplete_value": true,
      "site": "0057cb74",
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
                "const:2b8000:8"
              ],
              [
                "leaf",
                "const:35:8"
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
      "definition_site": "0057cb8c",
      "incomplete_value": true,
      "site": "0057cba8",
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
                "const:2b7000:8"
              ],
              [
                "leaf",
                "const:fb4:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057cb7c",
      "incomplete_value": true,
      "site": "0057cb98",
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
                "const:2b8000:8"
              ],
              [
                "leaf",
                "const:48:8"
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
      "definition_site": "0057cbac",
      "incomplete_value": true,
      "site": "0057cbc8",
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
                "const:2b8000:8"
              ],
              [
                "leaf",
                "const:da9:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057cb9c",
      "incomplete_value": true,
      "site": "0057cbb8",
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
                "const:2b8000:8"
              ],
              [
                "leaf",
                "const:e3d:8"
              ]
            ]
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
      "0057cb68",
      "READ",
      [
        "storage",
        "002b8035",
        null,
        "string"
      ]
    ],
    [
      "0057cb8c",
      "READ",
      [
        "storage",
        "002b8048",
        null,
        "string"
      ]
    ],
    [
      "0057cbac",
      "READ",
      [
        "storage",
        "002b8e3d",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0057cb68",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "0057cb8c",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "0057cbac",
      "READ",
      [
        "storage",
        "002b8da9",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057cd44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057cb1c.md#insn-0057cd44) · [`0057cd54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057cb1c.md#insn-0057cd54) · [`0057cd64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057cb1c.md#insn-0057cd64)
- 新版 [`0057cd54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057cb2c.md#insn-0057cd54) · [`0057cd64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057cb2c.md#insn-0057cd64) · [`0057cd74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057cb2c.md#insn-0057cd74)

~~~diff
- 0057cd44 ["COPY", "tmp:0:8", ["const:1d0:8"]]
- 0057cd44 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 0057cd44 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 0057cd44 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 0057cd54 ["COPY", "tmp:0:8", ["const:1e0:8"]]
+ 0057cd54 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 0057cd54 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 0057cd54 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 0057cd44 bytes 00400791
+ 0057cd54 bytes 00800791
- 0057cd54 ["INT_ADD", "register:40f0:8", ["const:57cd54:8", "const:4:8"]]
- 0057cd54 ["CALL", null, ["callee:00c59160:8"]]
+ 0057cd64 ["INT_ADD", "register:40f0:8", ["const:57cd64:8", "const:4:8"]]
+ 0057cd64 ["CALL", null, ["callee:00c59160:8"]]
- 0057cd54 bytes 5f701b94
+ 0057cd64 bytes ff701b94
- 0057cd64 ["COPY", "register:4000:8", ["const:57690c:8"]]
+ 0057cd74 ["COPY", "register:4000:8", ["const:57691c:8"]]
- 0057cd64 bytes 40ddfc10
+ 0057cd74 bytes 40ddfc10
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7d44bbe600a40140dae2233b46352b67"></a>

### [`0057cf78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057cf78.md) → [`0057cf88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057cf88.md) FUN_0057cf88

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5b1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b1e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5b470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b470.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 86.96% / 新版 86.96%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0057cfa8",
      "incomplete_value": false,
      "site": "0057cfa8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:340:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057cf98",
      "incomplete_value": false,
      "site": "0057cf98",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:b0:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0057cfa8",
      "incomplete_value": false,
      "site": "0057cfa8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c6d000:8"
              ],
              [
                "leaf",
                "const:340:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057cf98",
      "incomplete_value": false,
      "site": "0057cf98",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c6d000:8"
              ],
              [
                "leaf",
                "const:b0:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:c8:8"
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
      "0057cfa8",
      "DATA",
      [
        "storage",
        "00c6d0b0",
        null,
        "undefined *"
      ]
    ],
    [
      "0057cfa8",
      "DATA",
      [
        "storage",
        "00c6d178",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0057cfa8",
      "DATA",
      [
        "storage",
        "00c6d340",
        null,
        "undefined *"
      ]
    ],
    [
      "0057cfa8",
      "DATA",
      [
        "storage",
        "00c6d408",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057cf8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057cf78.md#insn-0057cf8c) · [`0057cfa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057cf78.md#insn-0057cfa0)
- 新版 [`0057cf9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057cf88.md#insn-0057cf9c) · [`0057cfb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057cf88.md#insn-0057cfb0)

~~~diff
- 0057cf8c ["COPY", "tmp:0:8", ["const:b0:8"]]
- 0057cf8c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0057cf8c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0057cf8c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0057cf9c ["COPY", "tmp:0:8", ["const:340:8"]]
+ 0057cf9c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0057cf9c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0057cf9c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0057cf8c bytes 08c10291
+ 0057cf9c bytes 08010d91
- 0057cfa0 ["INT_ADD", "register:40f0:8", ["const:57cfa0:8", "const:4:8"]]
- 0057cfa0 ["CALL", null, ["callee:00c5b470:8"]]
+ 0057cfb0 ["INT_ADD", "register:40f0:8", ["const:57cfb0:8", "const:4:8"]]
+ 0057cfb0 ["CALL", null, ["callee:00c5b470:8"]]
- 0057cfa0 bytes 90781b94
+ 0057cfb0 bytes 30791b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c7261ac419d7eda44578bb9cf85089fa"></a>

### [`0057cfd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057cfd8.md) → [`0057cfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057cfe8.md) FUN_0057cfe8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5b1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b1e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5b470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b470.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 86.36% / 新版 86.36%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0057d008",
      "incomplete_value": false,
      "site": "0057d008",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:340:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057cff8",
      "incomplete_value": false,
      "site": "0057cff8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:b0:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0057d008",
      "incomplete_value": false,
      "site": "0057d008",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c6d000:8"
              ],
              [
                "leaf",
                "const:340:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057cff8",
      "incomplete_value": false,
      "site": "0057cff8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c6d000:8"
              ],
              [
                "leaf",
                "const:b0:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:c8:8"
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
      "0057d008",
      "DATA",
      [
        "storage",
        "00c6d0b0",
        null,
        "undefined *"
      ]
    ],
    [
      "0057d008",
      "DATA",
      [
        "storage",
        "00c6d178",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0057d008",
      "DATA",
      [
        "storage",
        "00c6d340",
        null,
        "undefined *"
      ]
    ],
    [
      "0057d008",
      "DATA",
      [
        "storage",
        "00c6d408",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057cfec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057cfd8.md#insn-0057cfec) · [`0057d000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057cfd8.md#insn-0057d000) · [`0057d01c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057cfd8.md#insn-0057d01c)
- 新版 [`0057cffc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057cfe8.md#insn-0057cffc) · [`0057d010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057cfe8.md#insn-0057d010) · [`0057d02c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057cfe8.md#insn-0057d02c)

~~~diff
- 0057cfec ["COPY", "tmp:0:8", ["const:b0:8"]]
- 0057cfec ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0057cfec ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0057cfec ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0057cffc ["COPY", "tmp:0:8", ["const:340:8"]]
+ 0057cffc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0057cffc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0057cffc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0057cfec bytes 08c10291
+ 0057cffc bytes 08010d91
- 0057d000 ["INT_ADD", "register:40f0:8", ["const:57d000:8", "const:4:8"]]
- 0057d000 ["CALL", null, ["callee:00c5b470:8"]]
+ 0057d010 ["INT_ADD", "register:40f0:8", ["const:57d010:8", "const:4:8"]]
+ 0057d010 ["CALL", null, ["callee:00c5b470:8"]]
- 0057d000 bytes 78781b94
+ 0057d010 bytes 18791b94
- 0057d01c ["INT_ADD", "register:40f0:8", ["const:57d01c:8", "const:4:8"]]
- 0057d01c ["CALL", null, ["callee:00c591e0:8"]]
+ 0057d02c ["INT_ADD", "register:40f0:8", ["const:57d02c:8", "const:4:8"]]
+ 0057d02c ["CALL", null, ["callee:00c591e0:8"]]
- 0057d01c bytes cd6f1b94
+ 0057d02c bytes 6d701b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0332d2273d5c1024a75d349fca3b6f1d"></a>

### [`0057d218`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057d218.md) → [`0057d228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d228.md) FUN_0057d228

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 8件 [`0049f78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f78c.md) [`0058af84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058af84.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 8件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`0058af94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058af94.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.36% / 新版 98.36%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0057d398",
      "incomplete_value": false,
      "site": "0057d3a4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:590:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057d388",
      "incomplete_value": false,
      "site": "0057d394",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:300:8"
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
      "0057d3a4",
      "DATA",
      [
        "storage",
        "00c6d300",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0057d3a4",
      "DATA",
      [
        "storage",
        "00c6d590",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057d264`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057d218.md#insn-0057d264) · [`0057d280`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057d218.md#insn-0057d280) · [`0057d2b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057d218.md#insn-0057d2b8)
- 新版 [`0057d274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d228.md#insn-0057d274) · [`0057d290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d228.md#insn-0057d290) · [`0057d2c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d228.md#insn-0057d2c8)

~~~diff
- 0057d264 ["INT_ADD", "register:40f0:8", ["const:57d264:8", "const:4:8"]]
- 0057d264 ["CALL", null, ["callee:00c591c0:8"]]
+ 0057d274 ["INT_ADD", "register:40f0:8", ["const:57d274:8", "const:4:8"]]
+ 0057d274 ["CALL", null, ["callee:00c591c0:8"]]
- 0057d264 bytes 336f1b94
+ 0057d274 bytes d36f1b94
- 0057d280 ["INT_ADD", "register:40f0:8", ["const:57d280:8", "const:4:8"]]
- 0057d280 ["CALL", null, ["callee:00c593c0:8"]]
+ 0057d290 ["INT_ADD", "register:40f0:8", ["const:57d290:8", "const:4:8"]]
+ 0057d290 ["CALL", null, ["callee:00c593c0:8"]]
- 0057d280 bytes ac6f1b94
+ 0057d290 bytes 4c701b94
- 0057d2b8 ["INT_ADD", "register:40f0:8", ["const:57d2b8:8", "const:4:8"]]
- 0057d2b8 ["CALL", null, ["callee:00c5b4b0:8"]]
+ 0057d2c8 ["INT_ADD", "register:40f0:8", ["const:57d2c8:8", "const:4:8"]]
+ 0057d2c8 ["CALL", null, ["callee:00c5b4b0:8"]]
- 0057d2b8 bytes da771b94
+ 0057d2c8 bytes 7a781b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ebeb157ac77c68de354bdfaacc96aa57"></a>

### [`0057d7f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057d7f4.md) → [`0057d804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d804.md) FUN_0057d804

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 8件 [`0049f78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f78c.md) [`0058af84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058af84.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 8件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`0058af94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058af94.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.39% / 新版 98.39%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0057d97c",
      "incomplete_value": false,
      "site": "0057d988",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:590:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057d96c",
      "incomplete_value": false,
      "site": "0057d978",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:300:8"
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
      "0057d988",
      "DATA",
      [
        "storage",
        "00c6d300",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0057d988",
      "DATA",
      [
        "storage",
        "00c6d590",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057d840`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057d7f4.md#insn-0057d840) · [`0057d85c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057d7f4.md#insn-0057d85c) · [`0057d898`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057d7f4.md#insn-0057d898)
- 新版 [`0057d850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d804.md#insn-0057d850) · [`0057d86c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d804.md#insn-0057d86c) · [`0057d8a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d804.md#insn-0057d8a8)

~~~diff
- 0057d840 ["INT_ADD", "register:40f0:8", ["const:57d840:8", "const:4:8"]]
- 0057d840 ["CALL", null, ["callee:00c591c0:8"]]
+ 0057d850 ["INT_ADD", "register:40f0:8", ["const:57d850:8", "const:4:8"]]
+ 0057d850 ["CALL", null, ["callee:00c591c0:8"]]
- 0057d840 bytes bc6d1b94
+ 0057d850 bytes 5c6e1b94
- 0057d85c ["INT_ADD", "register:40f0:8", ["const:57d85c:8", "const:4:8"]]
- 0057d85c ["CALL", null, ["callee:00c593c0:8"]]
+ 0057d86c ["INT_ADD", "register:40f0:8", ["const:57d86c:8", "const:4:8"]]
+ 0057d86c ["CALL", null, ["callee:00c593c0:8"]]
- 0057d85c bytes 356e1b94
+ 0057d86c bytes d56e1b94
- 0057d898 ["INT_ADD", "register:40f0:8", ["const:57d898:8", "const:4:8"]]
- 0057d898 ["CALL", null, ["callee:00c5b3b0:8"]]
+ 0057d8a8 ["INT_ADD", "register:40f0:8", ["const:57d8a8:8", "const:4:8"]]
+ 0057d8a8 ["CALL", null, ["callee:00c5b3b0:8"]]
- 0057d898 bytes 22761b94
+ 0057d8a8 bytes c2761b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3a5f97f9ea9816727dd3615f1ce72c48"></a>

### [`0057dd08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057dd08.md) → [`0057dd18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057dd18.md) FUN_0057dd18

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00550f04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00550/00550f04.md) · 呼出先 4件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c5b130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b130.md) [`00c5b200`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b200.md)
- 新版 呼出元 1件 [`00550f14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550f14.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5b3c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3c0.md) [`00c5b490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b490.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 86.17% / 新版 86.17%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 5件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0057dd70",
      "incomplete_value": false,
      "site": "0057dd7c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:5e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057dd60",
      "incomplete_value": false,
      "site": "0057dd6c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:350:8"
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0057dd90",
      "incomplete_value": false,
      "site": "0057dd90",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:340:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057dd80",
      "incomplete_value": false,
      "site": "0057dd80",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:b0:8"
          ]
        ]
      ]
    },
    "ordinal": 11,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0057dd94",
      "incomplete_value": false,
      "site": "0057dd98",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c6d000:8"
              ],
              [
                "leaf",
                "const:340:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057dd84",
      "incomplete_value": false,
      "site": "0057dd88",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c6d000:8"
              ],
              [
                "leaf",
                "const:b0:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:c8:8"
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
      "0057dd38",
      "READ",
      [
        "storage",
        "00c9c370",
        null,
        "pointer"
      ]
    ],
    [
      "0057dd4c",
      "READ",
      [
        "storage",
        "00ca7378",
        null,
        "undefined8"
      ]
    ],
    [
      "0057dd7c",
      "DATA",
      [
        "storage",
        "00c6d350",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0057dd38",
      "READ",
      [
        "storage",
        "00c9c600",
        null,
        "pointer"
      ]
    ],
    [
      "0057dd4c",
      "READ",
      [
        "storage",
        "00ca75f8",
        null,
        "undefined8"
      ]
    ],
    [
      "0057dd7c",
      "DATA",
      [
        "storage",
        "00c6d5e0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057dd28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057dd08.md#insn-0057dd28) · [`0057dd48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057dd08.md#insn-0057dd48) · [`0057dd58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057dd08.md#insn-0057dd58)
- 新版 [`0057dd38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057dd18.md#insn-0057dd38) · [`0057dd58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057dd18.md#insn-0057dd58) · [`0057dd68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057dd18.md#insn-0057dd68)

~~~diff
- 0057dd28 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:370:8"]]
- 0057dd28 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 0057dd38 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:600:8"]]
+ 0057dd38 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 0057dd28 bytes 08b941f9
+ 0057dd38 bytes 080143f9
- 0057dd48 ["INT_ADD", "register:40f0:8", ["const:57dd48:8", "const:4:8"]]
- 0057dd48 ["CALL", null, ["callee:00c5b490:8"]]
+ 0057dd58 ["INT_ADD", "register:40f0:8", ["const:57dd58:8", "const:4:8"]]
+ 0057dd58 ["CALL", null, ["callee:00c5b490:8"]]
- 0057dd48 bytes 2e751b94
+ 0057dd58 bytes ce751b94
- 0057dd58 ["INT_ADD", "register:40f0:8", ["const:57dd58:8", "const:4:8"]]
- 0057dd58 ["CALL", null, ["callee:00c591c0:8"]]
+ 0057dd68 ["INT_ADD", "register:40f0:8", ["const:57dd68:8", "const:4:8"]]
+ 0057dd68 ["CALL", null, ["callee:00c591c0:8"]]
- 0057dd58 bytes 766c1b94
+ 0057dd68 bytes 166d1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3ecbabb13ab6adda6c0e100d89cd1530"></a>

### [`0057dea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057dea0.md) → [`0057deb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057deb0.md) FUN_0057deb0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 66.67% / 新版 66.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0057dec0",
      "incomplete_value": false,
      "site": "0057dec0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:420:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057deb0",
      "incomplete_value": false,
      "site": "0057deb0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:190:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0057dec0",
      "incomplete_value": false,
      "site": "0057dec0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c6d000:8"
              ],
              [
                "leaf",
                "const:420:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057deb0",
      "incomplete_value": false,
      "site": "0057deb0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c6d000:8"
              ],
              [
                "leaf",
                "const:190:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:c8:8"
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
      "0057dec0",
      "DATA",
      [
        "storage",
        "00c6d190",
        null,
        "undefined *"
      ]
    ],
    [
      "0057dec0",
      "DATA",
      [
        "storage",
        "00c6d258",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "0057dec0",
      "DATA",
      [
        "storage",
        "00c6d420",
        null,
        "undefined *"
      ]
    ],
    [
      "0057dec0",
      "DATA",
      [
        "storage",
        "00c6d4e8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057dea4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057dea0.md#insn-0057dea4)
- 新版 [`0057deb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057deb0.md#insn-0057deb4)

~~~diff
- 0057dea4 ["COPY", "tmp:0:8", ["const:190:8"]]
- 0057dea4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0057dea4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0057dea4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0057deb4 ["COPY", "tmp:0:8", ["const:420:8"]]
+ 0057deb4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0057deb4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0057deb4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0057dea4 bytes 08410691
+ 0057deb4 bytes 08811091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c6de3091ae88f87f46bca828b2a2a4c4"></a>

### [`0057dec4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057dec4.md) → [`0057ded4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057ded4.md) FUN_0057ded4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 82.35% / 新版 82.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0057dee4",
      "incomplete_value": true,
      "site": "0057dee4",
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
            "const:420:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057ded4",
      "incomplete_value": true,
      "site": "0057ded4",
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
            "const:190:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0057dee4",
      "incomplete_value": true,
      "site": "0057dee4",
      "value": [
        "INT_ADD",
        "8",
        [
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
                "const:420:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057ded4",
      "incomplete_value": true,
      "site": "0057ded4",
      "value": [
        "INT_ADD",
        "8",
        [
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
                "const:190:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:c8:8"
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
      "0057dee4",
      "DATA",
      [
        "storage",
        "00c6d190",
        null,
        "undefined *"
      ]
    ],
    [
      "0057dee4",
      "DATA",
      [
        "storage",
        "00c6d258",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "0057dee4",
      "DATA",
      [
        "storage",
        "00c6d420",
        null,
        "undefined *"
      ]
    ],
    [
      "0057dee4",
      "DATA",
      [
        "storage",
        "00c6d4e8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057dec8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057dec4.md#insn-0057dec8) · [`0057def4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057dec4.md#insn-0057def4)
- 新版 [`0057ded8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057ded4.md#insn-0057ded8) · [`0057df04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057ded4.md#insn-0057df04)

~~~diff
- 0057dec8 ["COPY", "tmp:0:8", ["const:190:8"]]
- 0057dec8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0057dec8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0057dec8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0057ded8 ["COPY", "tmp:0:8", ["const:420:8"]]
+ 0057ded8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0057ded8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0057ded8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0057dec8 bytes 08410691
+ 0057ded8 bytes 08811091
- 0057def4 ["INT_ADD", "register:40f0:8", ["const:57def4:8", "const:4:8"]]
- 0057def4 ["CALL", null, ["callee:00c591e0:8"]]
+ 0057df04 ["INT_ADD", "register:40f0:8", ["const:57df04:8", "const:4:8"]]
+ 0057df04 ["CALL", null, ["callee:00c591e0:8"]]
- 0057def4 bytes 176c1b94
+ 0057df04 bytes b76c1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ecedb611d654bf0214b4bd948365ca08"></a>

### [`0057df08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057df08.md) → [`0057df18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057df18.md) FUN_0057df18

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
      "definition_site": "0057df1c",
      "incomplete_value": false,
      "site": "0057df20",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:590:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057df0c",
      "incomplete_value": false,
      "site": "0057df10",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:300:8"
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
      "0057df20",
      "DATA",
      [
        "storage",
        "00c6d300",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0057df20",
      "DATA",
      [
        "storage",
        "00c6d590",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057df0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057df08.md#insn-0057df0c)
- 新版 [`0057df1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057df18.md#insn-0057df1c)

~~~diff
- 0057df0c ["COPY", "tmp:0:8", ["const:300:8"]]
- 0057df0c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0057df0c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0057df0c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0057df1c ["COPY", "tmp:0:8", ["const:590:8"]]
+ 0057df1c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0057df1c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0057df1c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0057df0c bytes 08010c91
+ 0057df1c bytes 08411691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-34ff9b070576995c6e75b1052706eec5"></a>

### [`0057df58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057df58.md) → [`0057df68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057df68.md) FUN_0057df68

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
      "definition_site": "0057df6c",
      "incomplete_value": false,
      "site": "0057df70",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:5e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057df5c",
      "incomplete_value": false,
      "site": "0057df60",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:350:8"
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
      "0057df70",
      "DATA",
      [
        "storage",
        "00c6d350",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0057df70",
      "DATA",
      [
        "storage",
        "00c6d5e0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057df5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057df58.md#insn-0057df5c)
- 新版 [`0057df6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057df68.md#insn-0057df6c)

~~~diff
- 0057df5c ["COPY", "tmp:0:8", ["const:350:8"]]
- 0057df5c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0057df5c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0057df5c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0057df6c ["COPY", "tmp:0:8", ["const:5e0:8"]]
+ 0057df6c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0057df6c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0057df6c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0057df5c bytes 08410d91
+ 0057df6c bytes 08811791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-00360c189e5c2af3576a6e15de935e51"></a>

### [`0057dfa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057dfa8.md) → [`0057dfb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057dfb8.md) FUN_0057dfb8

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
      "definition_site": "0057dfbc",
      "incomplete_value": false,
      "site": "0057dfc0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:630:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057dfac",
      "incomplete_value": false,
      "site": "0057dfb0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:3a0:8"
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
      "0057dfc0",
      "DATA",
      [
        "storage",
        "00c6d3a0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0057dfc0",
      "DATA",
      [
        "storage",
        "00c6d630",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057dfac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057dfa8.md#insn-0057dfac)
- 新版 [`0057dfbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057dfb8.md#insn-0057dfbc)

~~~diff
- 0057dfac ["COPY", "tmp:0:8", ["const:3a0:8"]]
- 0057dfac ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0057dfac ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0057dfac ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0057dfbc ["COPY", "tmp:0:8", ["const:630:8"]]
+ 0057dfbc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0057dfbc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0057dfbc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0057dfac bytes 08810e91
+ 0057dfbc bytes 08c11891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-26852ab91e5201dcdd896eeb17c30f2d"></a>

### [`0057dfb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057dfb8.md) → [`0057dfc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057dfc8.md) FUN_0057dfc8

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
      "definition_site": "0057dfd8",
      "incomplete_value": false,
      "site": "0057dfe0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:630:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057dfc8",
      "incomplete_value": false,
      "site": "0057dfd0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:3a0:8"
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
      "0057dfe0",
      "DATA",
      [
        "storage",
        "00c6d3a0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0057dfe0",
      "DATA",
      [
        "storage",
        "00c6d630",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057dfc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057dfb8.md#insn-0057dfc8) · [`0057dfd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057dfb8.md#insn-0057dfd4)
- 新版 [`0057dfd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057dfc8.md#insn-0057dfd8) · [`0057dfe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057dfc8.md#insn-0057dfe4)

~~~diff
- 0057dfc8 ["COPY", "tmp:0:8", ["const:3a0:8"]]
- 0057dfc8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0057dfc8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0057dfc8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0057dfd8 ["COPY", "tmp:0:8", ["const:630:8"]]
+ 0057dfd8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0057dfd8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0057dfd8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0057dfc8 bytes 08810e91
+ 0057dfd8 bytes 08c11891
- 0057dfd4 ["INT_ADD", "register:40f0:8", ["const:57dfd4:8", "const:4:8"]]
- 0057dfd4 ["CALL", null, ["callee:00c591d0:8"]]
+ 0057dfe4 ["INT_ADD", "register:40f0:8", ["const:57dfe4:8", "const:4:8"]]
+ 0057dfe4 ["CALL", null, ["callee:00c591d0:8"]]
- 0057dfd4 bytes db6b1b94
+ 0057dfe4 bytes 7b6c1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-12c20aa6173f76d91f307c54867ff9b4"></a>

### [`0057e3f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057e3f0.md) → [`0057e400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e400.md) FUN_0057e400

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 3件 [`00550f68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00550/00550f68.md) [`00585a2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00585/00585a2c.md) [`00586644`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586644.md) · 呼出先 3件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 3件 [`00550f78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550f78.md) [`00585a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585a3c.md) [`00586654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586654.md) · 呼出先 3件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.48% / 新版 93.48%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0057e434",
      "incomplete_value": false,
      "site": "0057e43c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:6f8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057e424",
      "incomplete_value": false,
      "site": "0057e42c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:468:8"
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
      "0057e43c",
      "DATA",
      [
        "storage",
        "00c6d468",
        null,
        "undefined *"
      ]
    ],
    [
      "0057e454",
      "DATA",
      [
        "storage",
        "00c6d3f0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0057e43c",
      "DATA",
      [
        "storage",
        "00c6d6f8",
        null,
        "undefined *"
      ]
    ],
    [
      "0057e454",
      "DATA",
      [
        "storage",
        "00c6d680",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057e41c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057e3f0.md#insn-0057e41c) · [`0057e424`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057e3f0.md#insn-0057e424) · [`0057e438`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057e3f0.md#insn-0057e438)
- 新版 [`0057e42c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e400.md#insn-0057e42c) · [`0057e434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e400.md#insn-0057e434) · [`0057e448`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e400.md#insn-0057e448)

~~~diff
- 0057e41c ["INT_ADD", "register:40f0:8", ["const:57e41c:8", "const:4:8"]]
- 0057e41c ["CALL", null, ["callee:00c591c0:8"]]
+ 0057e42c ["INT_ADD", "register:40f0:8", ["const:57e42c:8", "const:4:8"]]
+ 0057e42c ["CALL", null, ["callee:00c591c0:8"]]
- 0057e41c bytes c56a1b94
+ 0057e42c bytes 656b1b94
- 0057e424 ["COPY", "tmp:0:8", ["const:468:8"]]
- 0057e424 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0057e424 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0057e424 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0057e434 ["COPY", "tmp:0:8", ["const:6f8:8"]]
+ 0057e434 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0057e434 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0057e434 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0057e424 bytes 08a11191
+ 0057e434 bytes 08e11b91
- 0057e438 ["COPY", "tmp:0:8", ["const:3f0:8"]]
- 0057e438 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0057e438 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0057e438 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0057e448 ["COPY", "tmp:0:8", ["const:680:8"]]
+ 0057e448 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0057e448 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0057e448 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0057e438 bytes 29c10f91
+ 0057e448 bytes 29011a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b349a8feea9b879c567f23358c6bb7e9"></a>

### [`0057e4c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057e4c4.md) → [`0057e4d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e4d4.md) FUN_0057e4d4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.33% / 新版 93.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0057e4ec",
      "incomplete_value": true,
      "site": "0057e4f0",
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
            "const:680:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057e4dc",
      "incomplete_value": true,
      "site": "0057e4e0",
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
            "const:3f0:8"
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
      "0057e4f0",
      "DATA",
      [
        "storage",
        "00c6d3f0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0057e4f0",
      "DATA",
      [
        "storage",
        "00c6d680",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057e4f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057e4c4.md#insn-0057e4f0) · [`0057e4dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057e4c4.md#insn-0057e4dc) · [`0057e518`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057e4c4.md#insn-0057e518)
- 新版 [`0057e500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e4d4.md#insn-0057e500) · [`0057e4ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e4d4.md#insn-0057e4ec) · [`0057e528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e4d4.md#insn-0057e528)

~~~diff
- 0057e4f0 ["INT_ADD", "register:40f0:8", ["const:57e4f0:8", "const:4:8"]]
- 0057e4f0 ["CALL", null, ["callee:00c55020:8"]]
+ 0057e500 ["INT_ADD", "register:40f0:8", ["const:57e500:8", "const:4:8"]]
+ 0057e500 ["CALL", null, ["callee:00c55020:8"]]
- 0057e4f0 bytes 285a1b94
+ 0057e500 bytes c85a1b94
- 0057e4dc ["COPY", "tmp:0:8", ["const:3f0:8"]]
- 0057e4dc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0057e4dc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0057e4dc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0057e4ec ["COPY", "tmp:0:8", ["const:680:8"]]
+ 0057e4ec ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0057e4ec ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0057e4ec ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0057e4dc bytes 08c10f91
+ 0057e4ec bytes 08011a91
- 0057e518 ["COPY", "register:0:8", ["register:4040:8"]]
- 0057e518 ["INT_ADD", "register:40f0:8", ["const:57e518:8", "const:4:8"]]
- 0057e518 ["CALLIND", null, ["register:0:8"]]
+ 0057e528 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0057e528 ["INT_ADD", "register:40f0:8", ["const:57e528:8", "const:4:8"]]
+ 0057e528 ["CALLIND", null, ["register:0:8"]]
- 0057e518 bytes 00013fd6
+ 0057e528 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-509937d9b098e1e48cf52bc799caf9ac"></a>

### [`0057e53c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057e53c.md) → [`0057e54c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e54c.md) FUN_0057e54c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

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
      "definition_site": "0057e564",
      "incomplete_value": false,
      "site": "0057e568",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:680:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057e554",
      "incomplete_value": false,
      "site": "0057e558",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:3f0:8"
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
      "0057e568",
      "DATA",
      [
        "storage",
        "00c6d3f0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0057e568",
      "DATA",
      [
        "storage",
        "00c6d680",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057e568`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057e53c.md#insn-0057e568) · [`0057e554`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057e53c.md#insn-0057e554) · [`0057e57c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057e53c.md#insn-0057e57c)
- 新版 [`0057e578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e54c.md#insn-0057e578) · [`0057e564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e54c.md#insn-0057e564) · [`0057e58c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e54c.md#insn-0057e58c)

~~~diff
- 0057e568 ["INT_ADD", "register:40f0:8", ["const:57e568:8", "const:4:8"]]
- 0057e568 ["CALL", null, ["callee:00c55020:8"]]
+ 0057e578 ["INT_ADD", "register:40f0:8", ["const:57e578:8", "const:4:8"]]
+ 0057e578 ["CALL", null, ["callee:00c55020:8"]]
- 0057e568 bytes 0a5a1b94
+ 0057e578 bytes aa5a1b94
- 0057e554 ["COPY", "tmp:0:8", ["const:3f0:8"]]
- 0057e554 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0057e554 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0057e554 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0057e564 ["COPY", "tmp:0:8", ["const:680:8"]]
+ 0057e564 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0057e564 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0057e564 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0057e554 bytes 08c10f91
+ 0057e564 bytes 08011a91
- 0057e57c ["INT_ADD", "register:40f0:8", ["const:57e57c:8", "const:4:8"]]
- 0057e57c ["CALL", null, ["callee:00c591e0:8"]]
+ 0057e58c ["INT_ADD", "register:40f0:8", ["const:57e58c:8", "const:4:8"]]
+ 0057e58c ["CALL", null, ["callee:00c591e0:8"]]
- 0057e57c bytes 756a1b94
+ 0057e58c bytes 156b1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f5febeb9c7a394e9bcf5ff936c7bf584"></a>

### [`0057e5b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057e5b4.md) → [`0057e5c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e5c4.md) FUN_0057e5c4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`0057e170`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057e170.md) · 呼出先 5件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`0057e180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e180.md) · 呼出先 5件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 92.06% / 新版 92.06%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0057e5f0",
      "incomplete_value": false,
      "site": "0057e5f4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:6f8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057e5e0",
      "incomplete_value": false,
      "site": "0057e5e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:468:8"
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0057e5fc",
      "incomplete_value": false,
      "site": "0057e60c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:680:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057e5ec",
      "incomplete_value": false,
      "site": "0057e5fc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:3f0:8"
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
      "0057e5f4",
      "DATA",
      [
        "storage",
        "00c6d468",
        null,
        "undefined *"
      ]
    ],
    [
      "0057e60c",
      "DATA",
      [
        "storage",
        "00c6d3f0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0057e5f4",
      "DATA",
      [
        "storage",
        "00c6d6f8",
        null,
        "undefined *"
      ]
    ],
    [
      "0057e60c",
      "DATA",
      [
        "storage",
        "00c6d680",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057e5ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057e5b4.md#insn-0057e5ec) · [`0057e5e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057e5b4.md#insn-0057e5e0) · [`0057e5e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057e5b4.md#insn-0057e5e8)
- 新版 [`0057e5fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e5c4.md#insn-0057e5fc) · [`0057e5f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e5c4.md#insn-0057e5f0)

~~~diff
- 0057e5ec ["COPY", "tmp:0:8", ["const:3f0:8"]]
- 0057e5ec ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0057e5ec ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0057e5ec ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0057e5fc ["COPY", "tmp:0:8", ["const:680:8"]]
+ 0057e5fc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0057e5fc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0057e5fc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0057e5ec bytes 08c10f91
+ 0057e5fc bytes 08011a91
- 0057e5e0 ["COPY", "tmp:0:8", ["const:468:8"]]
- 0057e5e0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0057e5e0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0057e5e0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0057e5f0 ["COPY", "tmp:0:8", ["const:6f8:8"]]
+ 0057e5f0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0057e5f0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0057e5f0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0057e5e0 bytes 08a11191
+ 0057e5f0 bytes 08e11b91
- 0057e5e8 ["COPY", "register:4040:8", ["const:c6d000:8"]]
- 0057e5e8 bytes 683700f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-99d169a57f24bfdb8251418dc75191c5"></a>

### [`0057e6dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057e6dc.md) → [`0057e6ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e6ec.md) FUN_0057e6ec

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
      "definition_site": "0057e6f0",
      "incomplete_value": false,
      "site": "0057e6f4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:6f8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057e6e0",
      "incomplete_value": false,
      "site": "0057e6e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:468:8"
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
      "0057e6f4",
      "DATA",
      [
        "storage",
        "00c6d468",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0057e6f4",
      "DATA",
      [
        "storage",
        "00c6d6f8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057e6e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057e6dc.md#insn-0057e6e0)
- 新版 [`0057e6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e6ec.md#insn-0057e6f0)

~~~diff
- 0057e6e0 ["COPY", "tmp:0:8", ["const:468:8"]]
- 0057e6e0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0057e6e0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0057e6e0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0057e6f0 ["COPY", "tmp:0:8", ["const:6f8:8"]]
+ 0057e6f0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0057e6f0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0057e6f0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0057e6e0 bytes 08a11191
+ 0057e6f0 bytes 08e11b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8b553e8430caad6ae616e398f7007997"></a>

### [`0057e6ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057e6ec.md) → [`0057e6fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e6fc.md) FUN_0057e6fc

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
      "definition_site": "0057e70c",
      "incomplete_value": false,
      "site": "0057e714",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:6f8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057e6fc",
      "incomplete_value": false,
      "site": "0057e704",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:468:8"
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
      "0057e714",
      "DATA",
      [
        "storage",
        "00c6d468",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0057e714",
      "DATA",
      [
        "storage",
        "00c6d6f8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057e6fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057e6ec.md#insn-0057e6fc) · [`0057e708`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057e6ec.md#insn-0057e708)
- 新版 [`0057e70c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e6fc.md#insn-0057e70c) · [`0057e718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e6fc.md#insn-0057e718)

~~~diff
- 0057e6fc ["COPY", "tmp:0:8", ["const:468:8"]]
- 0057e6fc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0057e6fc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0057e6fc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0057e70c ["COPY", "tmp:0:8", ["const:6f8:8"]]
+ 0057e70c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0057e70c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0057e70c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0057e6fc bytes 08a11191
+ 0057e70c bytes 08e11b91
- 0057e708 ["INT_ADD", "register:40f0:8", ["const:57e708:8", "const:4:8"]]
- 0057e708 ["CALL", null, ["callee:00c591d0:8"]]
+ 0057e718 ["INT_ADD", "register:40f0:8", ["const:57e718:8", "const:4:8"]]
+ 0057e718 ["CALL", null, ["callee:00c591d0:8"]]
- 0057e708 bytes 0e6a1b94
+ 0057e718 bytes ae6a1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-03ade014a353229a284a177f640dc762"></a>

### [`0057e83c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057e83c.md) → [`0057e84c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e84c.md) FUN_0057e84c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00550f8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00550/00550f8c.md) [`0057ef50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057ef50.md) · 呼出先 15件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894a4.md) [`005894b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894b4.md)
- 新版 呼出元 2件 [`00550f9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550f9c.md) [`0057ef60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057ef60.md) · 呼出先 15件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894c4.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.48% / 新版 95.48%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0057e8ac",
      "incomplete_value": true,
      "site": "0057e8ac",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:7be:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057e89c",
      "incomplete_value": true,
      "site": "0057e89c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:8d6:8"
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
      "definition_site": "0057e964",
      "incomplete_value": true,
      "site": "0057e964",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2b6000:8"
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
      "definition_site": "0057e954",
      "incomplete_value": true,
      "site": "0057e954",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2b6000:8"
              ],
              [
                "leaf",
                "const:315:8"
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
      "definition_site": "0057e96c",
      "incomplete_value": true,
      "site": "0057e96c",
      "value": [
        "LOAD",
        "8",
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
                "const:7:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057e95c",
      "incomplete_value": true,
      "site": "0057e95c",
      "value": [
        "LOAD",
        "8",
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
                "const:7:8"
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
      "0057e89c",
      "READ",
      [
        "storage",
        "002a68d6",
        null,
        "string"
      ]
    ],
    [
      "0057e94c",
      "READ",
      [
        "storage",
        "002b6315",
        null,
        "string"
      ]
    ],
    [
      "0057e954",
      "READ",
      [
        "storage",
        "002b631c",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0057e89c",
      "READ",
      [
        "storage",
        "002a67be",
        null,
        "string"
      ]
    ],
    [
      "0057e94c",
      "READ",
      [
        "storage",
        "002b61f6",
        null,
        "string"
      ]
    ],
    [
      "0057e954",
      "READ",
      [
        "storage",
        "002b61fd",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057e868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057e83c.md#insn-0057e868) · [`0057e870`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057e83c.md#insn-0057e870) · [`0057e888`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057e83c.md#insn-0057e888)
- 新版 [`0057e878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e84c.md#insn-0057e878) · [`0057e880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e84c.md#insn-0057e880) · [`0057e898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e84c.md#insn-0057e898)

~~~diff
- 0057e868 ["INT_ADD", "register:40f0:8", ["const:57e868:8", "const:4:8"]]
- 0057e868 ["CALL", null, ["callee:005891dc:8"]]
+ 0057e878 ["INT_ADD", "register:40f0:8", ["const:57e878:8", "const:4:8"]]
+ 0057e878 ["CALL", null, ["callee:005891dc:8"]]
- 0057e868 bytes 592a0094
+ 0057e878 bytes 592a0094
- 0057e870 ["INT_ADD", "register:40f0:8", ["const:57e870:8", "const:4:8"]]
- 0057e870 ["CALL", null, ["callee:005894cc:8"]]
+ 0057e880 ["INT_ADD", "register:40f0:8", ["const:57e880:8", "const:4:8"]]
+ 0057e880 ["CALL", null, ["callee:005894cc:8"]]
- 0057e870 bytes 132b0094
+ 0057e880 bytes 132b0094
- 0057e888 ["COPY", "tmp:0:8", ["const:8d6:8"]]
- 0057e888 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0057e888 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0057e888 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0057e898 ["COPY", "tmp:0:8", ["const:7be:8"]]
+ 0057e898 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0057e898 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0057e898 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0057e888 bytes 08592391
+ 0057e898 bytes 08f91e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0a23054a0dbd0a466c28919b62ac5bb2"></a>

### [`0057eb94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057eb94.md) → [`0057eba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057eba4.md) FUN_0057eba4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00550f88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00550/00550f88.md) · 呼出先 15件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894a4.md) [`005894b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894b4.md)
- 新版 呼出元 1件 [`00550f98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550f98.md) · 呼出先 15件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894c4.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.18% / 新版 97.18%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0057ecbc",
      "incomplete_value": true,
      "site": "0057ecbc",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2b6000:8"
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
      "definition_site": "0057ecac",
      "incomplete_value": true,
      "site": "0057ecac",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2b6000:8"
              ],
              [
                "leaf",
                "const:315:8"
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
      "definition_site": "0057ecc4",
      "incomplete_value": true,
      "site": "0057ecc4",
      "value": [
        "LOAD",
        "8",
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
                "const:7:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057ecb4",
      "incomplete_value": true,
      "site": "0057ecb4",
      "value": [
        "LOAD",
        "8",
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
                "const:7:8"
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
      "0057eca4",
      "READ",
      [
        "storage",
        "002b6315",
        null,
        "string"
      ]
    ],
    [
      "0057ecac",
      "READ",
      [
        "storage",
        "002b631c",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0057eca4",
      "READ",
      [
        "storage",
        "002b61f6",
        null,
        "string"
      ]
    ],
    [
      "0057ecac",
      "READ",
      [
        "storage",
        "002b61fd",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057ebc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057eb94.md#insn-0057ebc0) · [`0057ebc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057eb94.md#insn-0057ebc8) · [`0057ec1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057eb94.md#insn-0057ec1c)
- 新版 [`0057ebd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057eba4.md#insn-0057ebd0) · [`0057ebd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057eba4.md#insn-0057ebd8) · [`0057ec2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057eba4.md#insn-0057ec2c)

~~~diff
- 0057ebc0 ["INT_ADD", "register:40f0:8", ["const:57ebc0:8", "const:4:8"]]
- 0057ebc0 ["CALL", null, ["callee:005891dc:8"]]
+ 0057ebd0 ["INT_ADD", "register:40f0:8", ["const:57ebd0:8", "const:4:8"]]
+ 0057ebd0 ["CALL", null, ["callee:005891dc:8"]]
- 0057ebc0 bytes 83290094
+ 0057ebd0 bytes 83290094
- 0057ebc8 ["INT_ADD", "register:40f0:8", ["const:57ebc8:8", "const:4:8"]]
- 0057ebc8 ["CALL", null, ["callee:005894cc:8"]]
+ 0057ebd8 ["INT_ADD", "register:40f0:8", ["const:57ebd8:8", "const:4:8"]]
+ 0057ebd8 ["CALL", null, ["callee:005894cc:8"]]
- 0057ebc8 bytes 3d2a0094
+ 0057ebd8 bytes 3d2a0094
- 0057ec1c ["INT_ADD", "register:40f0:8", ["const:57ec1c:8", "const:4:8"]]
- 0057ec1c ["CALL", null, ["callee:00589690:8"]]
+ 0057ec2c ["INT_ADD", "register:40f0:8", ["const:57ec2c:8", "const:4:8"]]
+ 0057ec2c ["CALL", null, ["callee:00589690:8"]]
- 0057ec1c bytes 992a0094
+ 0057ec2c bytes 992a0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d95f33ac1515a1fdfe1835ed80c762d4"></a>

### [`0057f33c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057f/0057f33c.md) → [`0057f34c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057f34c.md) FUN_0057f34c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 7件 [`0057c16c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c16c.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md) [`00589bb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589bb0.md)
- 新版 呼出元 0件  · 呼出先 7件 [`0057c17c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c17c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) [`00589bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bc0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.20% / 新版 96.20%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0057f398",
      "incomplete_value": true,
      "site": "0057f3b4",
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
                "const:2a5000:8"
              ],
              [
                "leaf",
                "const:698:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057f388",
      "incomplete_value": true,
      "site": "0057f3a4",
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
                "const:2a5000:8"
              ],
              [
                "leaf",
                "const:7b0:8"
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
      "0057f398",
      "READ",
      [
        "storage",
        "002a57b0",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0057f398",
      "READ",
      [
        "storage",
        "002a5698",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057f364`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057f/0057f33c.md#insn-0057f364) · [`0057f36c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057f/0057f33c.md#insn-0057f36c) · [`0057f378`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057f/0057f33c.md#insn-0057f378)
- 新版 [`0057f374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057f34c.md#insn-0057f374) · [`0057f37c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057f34c.md#insn-0057f37c) · [`0057f388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057f34c.md#insn-0057f388)

~~~diff
- 0057f364 ["INT_ADD", "register:40f0:8", ["const:57f364:8", "const:4:8"]]
- 0057f364 ["CALL", null, ["callee:005891dc:8"]]
+ 0057f374 ["INT_ADD", "register:40f0:8", ["const:57f374:8", "const:4:8"]]
+ 0057f374 ["CALL", null, ["callee:005891dc:8"]]
- 0057f364 bytes 9a270094
+ 0057f374 bytes 9a270094
- 0057f36c ["INT_ADD", "register:40f0:8", ["const:57f36c:8", "const:4:8"]]
- 0057f36c ["CALL", null, ["callee:005894cc:8"]]
+ 0057f37c ["INT_ADD", "register:40f0:8", ["const:57f37c:8", "const:4:8"]]
+ 0057f37c ["CALL", null, ["callee:005894cc:8"]]
- 0057f36c bytes 54280094
+ 0057f37c bytes 54280094
- 0057f378 ["COPY", "tmp:0:8", ["const:7b0:8"]]
- 0057f378 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0057f378 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0057f378 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0057f388 ["COPY", "tmp:0:8", ["const:698:8"]]
+ 0057f388 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0057f388 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0057f388 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0057f378 bytes 29c11e91
+ 0057f388 bytes 29611a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c32a07dc8c99ea11bf396ced03315eef"></a>

### [`0057f634`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057f/0057f634.md) → [`0057f644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057f644.md) FUN_0057f644

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 8件 [`0057c16c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c16c.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md) [`00589bb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589bb0.md)
- 新版 呼出元 0件  · 呼出先 8件 [`0057c17c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c17c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) [`00589bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bc0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 92.94% / 新版 92.94%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0057f690",
      "incomplete_value": true,
      "site": "0057f6a0",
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
                "const:904:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057f680",
      "incomplete_value": true,
      "site": "0057f690",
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
                "const:98f:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "0057f6a8",
      "incomplete_value": true,
      "site": "0057f6a8",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "0057f698",
      "incomplete_value": true,
      "site": "0057f698",
      "value": [
        "LOAD",
        "8",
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
      "0057f690",
      "READ",
      [
        "storage",
        "002ac98f",
        null,
        "string"
      ]
    ],
    [
      "0057f694",
      "READ",
      [
        "storage",
        "002ac99e",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0057f690",
      "READ",
      [
        "storage",
        "002ac904",
        null,
        "string"
      ]
    ],
    [
      "0057f694",
      "READ",
      [
        "storage",
        "002ac913",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057f65c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057f/0057f634.md#insn-0057f65c) · [`0057f664`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057f/0057f634.md#insn-0057f664) · [`0057f670`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057f/0057f634.md#insn-0057f670)
- 新版 [`0057f66c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057f644.md#insn-0057f66c) · [`0057f674`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057f644.md#insn-0057f674) · [`0057f680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057f644.md#insn-0057f680)

~~~diff
- 0057f65c ["INT_ADD", "register:40f0:8", ["const:57f65c:8", "const:4:8"]]
- 0057f65c ["CALL", null, ["callee:005891dc:8"]]
+ 0057f66c ["INT_ADD", "register:40f0:8", ["const:57f66c:8", "const:4:8"]]
+ 0057f66c ["CALL", null, ["callee:005891dc:8"]]
- 0057f65c bytes dc260094
+ 0057f66c bytes dc260094
- 0057f664 ["INT_ADD", "register:40f0:8", ["const:57f664:8", "const:4:8"]]
- 0057f664 ["CALL", null, ["callee:005894cc:8"]]
+ 0057f674 ["INT_ADD", "register:40f0:8", ["const:57f674:8", "const:4:8"]]
+ 0057f674 ["CALL", null, ["callee:005894cc:8"]]
- 0057f664 bytes 96270094
+ 0057f674 bytes 96270094
- 0057f670 ["INT_ADD", "register:40f0:8", ["const:57f670:8", "const:4:8"]]
- 0057f670 ["CALL", null, ["callee:00c591c0:8"]]
+ 0057f680 ["INT_ADD", "register:40f0:8", ["const:57f680:8", "const:4:8"]]
+ 0057f680 ["CALL", null, ["callee:00c591c0:8"]]
- 0057f670 bytes 30661b94
+ 0057f680 bytes d0661b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ebae75aa4edba383d4074428eec7b457"></a>

### [`0057f7c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057f/0057f7c4.md) → [`0057f7d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057f7d4.md) FUN_0057f7d4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 10件 [`0057c16c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c16c.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md) [`00589bb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589bb0.md)
- 新版 呼出元 0件  · 呼出先 10件 [`0057c17c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c17c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) [`00589bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bc0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.74% / 新版 94.74%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0057f840",
      "incomplete_value": true,
      "site": "0057f84c",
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
                "const:f0d:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057f830",
      "incomplete_value": true,
      "site": "0057f83c",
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
                "const:2c:8"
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
      "definition_site": "0057f850",
      "incomplete_value": true,
      "site": "0057f850",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "0057f840",
      "incomplete_value": true,
      "site": "0057f840",
      "value": [
        "LOAD",
        "8",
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
      "0057f840",
      "READ",
      [
        "storage",
        "002b502c",
        null,
        "string"
      ]
    ],
    [
      "0057f844",
      "READ",
      [
        "storage",
        "002b503a",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0057f840",
      "READ",
      [
        "storage",
        "002b4f0d",
        null,
        "string"
      ]
    ],
    [
      "0057f844",
      "READ",
      [
        "storage",
        "002b4f1b",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057f7f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057f/0057f7c4.md#insn-0057f7f4) · [`0057f7fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057f/0057f7c4.md#insn-0057f7fc) · [`0057f824`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057f/0057f7c4.md#insn-0057f824)
- 新版 [`0057f804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057f7d4.md#insn-0057f804) · [`0057f80c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057f7d4.md#insn-0057f80c) · [`0057f834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057f7d4.md#insn-0057f834)

~~~diff
- 0057f7f4 ["INT_ADD", "register:40f0:8", ["const:57f7f4:8", "const:4:8"]]
- 0057f7f4 ["CALL", null, ["callee:005891dc:8"]]
+ 0057f804 ["INT_ADD", "register:40f0:8", ["const:57f804:8", "const:4:8"]]
+ 0057f804 ["CALL", null, ["callee:005891dc:8"]]
- 0057f7f4 bytes 76260094
+ 0057f804 bytes 76260094
- 0057f7fc ["INT_ADD", "register:40f0:8", ["const:57f7fc:8", "const:4:8"]]
- 0057f7fc ["CALL", null, ["callee:005894cc:8"]]
+ 0057f80c ["INT_ADD", "register:40f0:8", ["const:57f80c:8", "const:4:8"]]
+ 0057f80c ["CALL", null, ["callee:005894cc:8"]]
- 0057f7fc bytes 30270094
+ 0057f80c bytes 30270094
- 0057f824 ["COPY", "register:4040:8", ["const:2b5000:8"]]
+ 0057f834 ["COPY", "register:4040:8", ["const:2b4000:8"]]
- 0057f824 bytes a8e9ffd0
+ 0057f834 bytes a8e9ffb0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bd3c815305f0d9d78b25a35b0aa2a346"></a>

### [`0057f98c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057f/0057f98c.md) → [`0057f99c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057f99c.md) FUN_0057f99c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 13件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894a4.md) [`005894b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894b4.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md)
- 新版 呼出元 0件  · 呼出先 13件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894c4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.37% / 新版 97.37%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0057f9e4",
      "incomplete_value": true,
      "site": "0057f9f4",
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
                "const:2b6000:8"
              ],
              [
                "leaf",
                "const:206:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057f9d4",
      "incomplete_value": true,
      "site": "0057f9e4",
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
                "const:2b6000:8"
              ],
              [
                "leaf",
                "const:325:8"
              ]
            ]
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
      "0057f9e4",
      "READ",
      [
        "storage",
        "002b6325",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0057f9e4",
      "READ",
      [
        "storage",
        "002b6206",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057f9bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057f/0057f98c.md#insn-0057f9bc) · [`0057f9c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057f/0057f98c.md#insn-0057f9c4) · [`0057f9cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057f/0057f98c.md#insn-0057f9cc)
- 新版 [`0057f9cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057f99c.md#insn-0057f9cc) · [`0057f9d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057f99c.md#insn-0057f9d4) · [`0057f9dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057f99c.md#insn-0057f9dc)

~~~diff
- 0057f9bc ["INT_ADD", "register:40f0:8", ["const:57f9bc:8", "const:4:8"]]
- 0057f9bc ["CALL", null, ["callee:005891dc:8"]]
+ 0057f9cc ["INT_ADD", "register:40f0:8", ["const:57f9cc:8", "const:4:8"]]
+ 0057f9cc ["CALL", null, ["callee:005891dc:8"]]
- 0057f9bc bytes 04260094
+ 0057f9cc bytes 04260094
- 0057f9c4 ["INT_ADD", "register:40f0:8", ["const:57f9c4:8", "const:4:8"]]
- 0057f9c4 ["CALL", null, ["callee:005894cc:8"]]
+ 0057f9d4 ["INT_ADD", "register:40f0:8", ["const:57f9d4:8", "const:4:8"]]
+ 0057f9d4 ["CALL", null, ["callee:005894cc:8"]]
- 0057f9c4 bytes be260094
+ 0057f9d4 bytes be260094
- 0057f9cc ["COPY", "tmp:0:8", ["const:325:8"]]
- 0057f9cc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0057f9cc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0057f9cc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0057f9dc ["COPY", "tmp:0:8", ["const:206:8"]]
+ 0057f9dc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0057f9dc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0057f9dc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0057f9cc bytes 29950c91
+ 0057f9dc bytes 29190891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d45367c46d6a7ac59a02a6a087fea6bb"></a>

### [`0057fbcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057f/0057fbcc.md) → [`0057fbdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057fbdc.md) FUN_0057fbdc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 15件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`0055cb24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055c/0055cb24.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md)
- 新版 呼出元 0件  · 呼出先 15件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`0055cb34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055cb34.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 95.59% / 新版 95.59%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0057fc4c",
      "incomplete_value": true,
      "site": "0057fc4c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2a9000:8"
              ],
              [
                "leaf",
                "const:da0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057fc3c",
      "incomplete_value": true,
      "site": "0057fc3c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2a9000:8"
              ],
              [
                "leaf",
                "const:e2b:8"
              ]
            ]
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
      "0057fc38",
      "READ",
      [
        "storage",
        "002a9e2b",
        null,
        "string"
      ]
    ],
    [
      "0057fc40",
      "READ",
      [
        "storage",
        "002a9e30",
        null,
        "string"
      ]
    ],
    [
      "0057fc6c",
      "READ",
      [
        "storage",
        "002ab65d",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0057fc38",
      "READ",
      [
        "storage",
        "002a9da0",
        null,
        "string"
      ]
    ],
    [
      "0057fc40",
      "READ",
      [
        "storage",
        "002a9da5",
        null,
        "string"
      ]
    ],
    [
      "0057fc6c",
      "READ",
      [
        "storage",
        "002ab5d2",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057fc10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057f/0057fbcc.md#insn-0057fc10) · [`0057fc18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057f/0057fbcc.md#insn-0057fc18) · [`0057fc24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057f/0057fbcc.md#insn-0057fc24)
- 新版 [`0057fc20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057fbdc.md#insn-0057fc20) · [`0057fc28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057fbdc.md#insn-0057fc28) · [`0057fc34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057fbdc.md#insn-0057fc34)

~~~diff
- 0057fc10 ["INT_ADD", "register:40f0:8", ["const:57fc10:8", "const:4:8"]]
- 0057fc10 ["CALL", null, ["callee:005891dc:8"]]
+ 0057fc20 ["INT_ADD", "register:40f0:8", ["const:57fc20:8", "const:4:8"]]
+ 0057fc20 ["CALL", null, ["callee:005891dc:8"]]
- 0057fc10 bytes 6f250094
+ 0057fc20 bytes 6f250094
- 0057fc18 ["INT_ADD", "register:40f0:8", ["const:57fc18:8", "const:4:8"]]
- 0057fc18 ["CALL", null, ["callee:005894cc:8"]]
+ 0057fc28 ["INT_ADD", "register:40f0:8", ["const:57fc28:8", "const:4:8"]]
+ 0057fc28 ["CALL", null, ["callee:005894cc:8"]]
- 0057fc18 bytes 29260094
+ 0057fc28 bytes 29260094
- 0057fc24 ["COPY", "tmp:0:8", ["const:e2b:8"]]
- 0057fc24 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0057fc24 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0057fc24 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0057fc34 ["COPY", "tmp:0:8", ["const:da0:8"]]
+ 0057fc34 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0057fc34 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0057fc34 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0057fc24 bytes 29ad3891
+ 0057fc34 bytes 29813691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8cc73f05b85b6236138829154ec58b4b"></a>

### [`0057fe6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057f/0057fe6c.md) → [`0057fe7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057fe7c.md) FUN_0057fe7c

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 6件 [`005555f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00555/005555f8.md) [`00580080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/00580080.md) [`00580108`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/00580108.md) [`005801b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/005801b4.md) [`0058025c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/0058025c.md) · 呼出先 11件 [`00576618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/00576618.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md) [`00589bb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589bb0.md)
- 新版 呼出元 6件 [`00555608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/00555608.md) [`00580090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580090.md) [`00580118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580118.md) [`005801c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/005801c4.md) [`0058026c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/0058026c.md) · 呼出先 11件 [`00576628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576628.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) [`00589bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bc0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.04% / 新版 92.04%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0057fee0",
      "incomplete_value": true,
      "site": "0057fee0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:cce:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057fed0",
      "incomplete_value": true,
      "site": "0057fed0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:d59:8"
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
      "definition_site": "0057fee8",
      "incomplete_value": true,
      "site": "0057fee8",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "0057fed8",
      "incomplete_value": true,
      "site": "0057fed8",
      "value": [
        "LOAD",
        "8",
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
    "ordinal": 12,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0057ffc8",
      "incomplete_value": false,
      "site": "0057ffcc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:7f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057ffb8",
      "incomplete_value": false,
      "site": "0057ffbc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:560:8"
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
      "0057fec8",
      "READ",
      [
        "storage",
        "002b2d59",
        null,
        "string"
      ]
    ],
    [
      "0057fed0",
      "READ",
      [
        "storage",
        "002b2d5e",
        null,
        "string"
      ]
    ],
    [
      "0057ffcc",
      "DATA",
      [
        "storage",
        "00c6d560",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0057fec8",
      "READ",
      [
        "storage",
        "002b2cce",
        null,
        "string"
      ]
    ],
    [
      "0057fed0",
      "READ",
      [
        "storage",
        "002b2cd3",
        null,
        "string"
      ]
    ],
    [
      "0057ffcc",
      "DATA",
      [
        "storage",
        "00c6d7f0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057ffac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057f/0057fe6c.md#insn-0057ffac) · [`0057fea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057f/0057fe6c.md#insn-0057fea0) · [`0057fea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057f/0057fe6c.md#insn-0057fea8)
- 新版 [`0057ffbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057fe7c.md#insn-0057ffbc) · [`0057feb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057fe7c.md#insn-0057feb0) · [`0057feb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057fe7c.md#insn-0057feb8)

~~~diff
- 0057ffac ["INT_ADD", "register:40f0:8", ["const:57ffac:8", "const:4:8"]]
- 0057ffac ["CALL", null, ["callee:00c591c0:8"]]
+ 0057ffbc ["INT_ADD", "register:40f0:8", ["const:57ffbc:8", "const:4:8"]]
+ 0057ffbc ["CALL", null, ["callee:00c591c0:8"]]
- 0057ffac bytes e1631b94
+ 0057ffbc bytes 81641b94
- 0057fea0 ["INT_ADD", "register:40f0:8", ["const:57fea0:8", "const:4:8"]]
- 0057fea0 ["CALL", null, ["callee:005891dc:8"]]
+ 0057feb0 ["INT_ADD", "register:40f0:8", ["const:57feb0:8", "const:4:8"]]
+ 0057feb0 ["CALL", null, ["callee:005891dc:8"]]
- 0057fea0 bytes cb240094
+ 0057feb0 bytes cb240094
- 0057fea8 ["INT_ADD", "register:40f0:8", ["const:57fea8:8", "const:4:8"]]
- 0057fea8 ["CALL", null, ["callee:005894cc:8"]]
+ 0057feb8 ["INT_ADD", "register:40f0:8", ["const:57feb8:8", "const:4:8"]]
+ 0057feb8 ["CALL", null, ["callee:005894cc:8"]]
- 0057fea8 bytes 85250094
+ 0057feb8 bytes 85250094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4f28822781ff25bba9334dd7f78a1daa"></a>

### [`00580108`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/00580108.md) → [`00580118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580118.md) FUN_00580118

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00555600`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00555/00555600.md) · 呼出先 3件 [`0057fe6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057f/0057fe6c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00555610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/00555610.md) · 呼出先 3件 [`0057fe7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057fe7c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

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
      "definition_site": "00580154",
      "incomplete_value": true,
      "site": "00580154",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:91c:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00580144",
      "incomplete_value": true,
      "site": "00580144",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:9a7:8"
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
      "00580138",
      "READ",
      [
        "storage",
        "002ac9a7",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00580138",
      "READ",
      [
        "storage",
        "002ac91c",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00580120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/00580108.md#insn-00580120) · [`00580150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/00580108.md#insn-00580150) · [`00580160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/00580108.md#insn-00580160)
- 新版 [`00580130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580118.md#insn-00580130) · [`00580160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580118.md#insn-00580160) · [`00580170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580118.md#insn-00580170)

~~~diff
- 00580120 ["COPY", "tmp:0:8", ["const:9a7:8"]]
- 00580120 ["INT_CARRY", "register:105:1", ["register:4058:8", "tmp:0:8"]]
- 00580120 ["INT_SCARRY", "register:106:1", ["register:4058:8", "tmp:0:8"]]
- 00580120 ["INT_ADD", "tmp:1:8", ["register:4058:8", "tmp:0:8"]]
+ 00580130 ["COPY", "tmp:0:8", ["const:91c:8"]]
+ 00580130 ["INT_CARRY", "register:105:1", ["register:4058:8", "tmp:0:8"]]
+ 00580130 ["INT_SCARRY", "register:106:1", ["register:4058:8", "tmp:0:8"]]
+ 00580130 ["INT_ADD", "tmp:1:8", ["register:4058:8", "tmp:0:8"]]
- 00580120 bytes 6b9d2691
+ 00580130 bytes 6b712491
- 00580150 ["INT_ADD", "register:40f0:8", ["const:580150:8", "const:4:8"]]
- 00580150 ["CALL", null, ["callee:0057fe7c:8"]]
+ 00580160 ["INT_ADD", "register:40f0:8", ["const:580160:8", "const:4:8"]]
+ 00580160 ["CALL", null, ["callee:0057fe7c:8"]]
- 00580150 bytes 47ffff97
+ 00580160 bytes 47ffff97
- 00580160 ["INT_ADD", "register:40f0:8", ["const:580160:8", "const:4:8"]]
- 00580160 ["CALL", null, ["callee:00c591e0:8"]]
+ 00580170 ["INT_ADD", "register:40f0:8", ["const:580170:8", "const:4:8"]]
+ 00580170 ["CALL", null, ["callee:00c591e0:8"]]
- 00580160 bytes 7c631b94
+ 00580170 bytes 1c641b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e5f133c605574e56380a5e0aa27bacf7"></a>

### [`005801b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/005801b4.md) → [`005801c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/005801c4.md) FUN_005801c4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00555604`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00555/00555604.md) · 呼出先 3件 [`0057fe6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057f/0057fe6c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00555614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/00555614.md) · 呼出先 3件 [`0057fe7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057fe7c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 83.87% / 新版 83.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005801f8",
      "incomplete_value": true,
      "site": "005801f8",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2ba000:8"
              ],
              [
                "leaf",
                "const:437:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005801e8",
      "incomplete_value": true,
      "site": "005801e8",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2ba000:8"
              ],
              [
                "leaf",
                "const:4da:8"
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
      "definition_site": "005801fc",
      "incomplete_value": true,
      "site": "005801fc",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "005801ec",
      "incomplete_value": true,
      "site": "005801ec",
      "value": [
        "LOAD",
        "8",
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
      "005801e4",
      "READ",
      [
        "storage",
        "002ba4da",
        null,
        "string"
      ]
    ],
    [
      "005801f0",
      "READ",
      [
        "storage",
        "002ba4e0",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005801e4",
      "READ",
      [
        "storage",
        "002ba437",
        null,
        "string"
      ]
    ],
    [
      "005801f0",
      "READ",
      [
        "storage",
        "002ba43d",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005801f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/005801b4.md#insn-005801f8) · [`005801cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/005801b4.md#insn-005801cc) · [`00580208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/005801b4.md#insn-00580208)
- 新版 [`00580208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/005801c4.md#insn-00580208) · [`005801dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/005801c4.md#insn-005801dc) · [`00580218`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/005801c4.md#insn-00580218)

~~~diff
- 005801f8 ["INT_ADD", "register:40f0:8", ["const:5801f8:8", "const:4:8"]]
- 005801f8 ["CALL", null, ["callee:0057fe7c:8"]]
+ 00580208 ["INT_ADD", "register:40f0:8", ["const:580208:8", "const:4:8"]]
+ 00580208 ["CALL", null, ["callee:0057fe7c:8"]]
- 005801f8 bytes 1dffff97
+ 00580208 bytes 1dffff97
- 005801cc ["COPY", "tmp:0:8", ["const:4da:8"]]
- 005801cc ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 005801cc ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 005801cc ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 005801dc ["COPY", "tmp:0:8", ["const:437:8"]]
+ 005801dc ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 005801dc ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 005801dc ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 005801cc bytes 4a691391
+ 005801dc bytes 4add1091
- 00580208 ["INT_ADD", "register:40f0:8", ["const:580208:8", "const:4:8"]]
- 00580208 ["CALL", null, ["callee:00c591e0:8"]]
+ 00580218 ["INT_ADD", "register:40f0:8", ["const:580218:8", "const:4:8"]]
+ 00580218 ["CALL", null, ["callee:00c591e0:8"]]
- 00580208 bytes 52631b94
+ 00580218 bytes f2631b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-160881824859415be551db70a22f5570"></a>

### [`00580300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/00580300.md) → [`00580310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580310.md) FUN_00580310

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0055560c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00555/0055560c.md) · 呼出先 3件 [`0057fe6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057f/0057fe6c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`0055561c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/0055561c.md) · 呼出先 3件 [`0057fe7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057fe7c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 83.87% / 新版 83.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00580344",
      "incomplete_value": true,
      "site": "00580344",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2af000:8"
              ],
              [
                "leaf",
                "const:b11:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00580334",
      "incomplete_value": true,
      "site": "00580334",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2af000:8"
              ],
              [
                "leaf",
                "const:b9c:8"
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
      "definition_site": "00580348",
      "incomplete_value": true,
      "site": "00580348",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00580338",
      "incomplete_value": true,
      "site": "00580338",
      "value": [
        "LOAD",
        "8",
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
      "00580330",
      "READ",
      [
        "storage",
        "002afb9c",
        null,
        "string"
      ]
    ],
    [
      "0058033c",
      "READ",
      [
        "storage",
        "002afba1",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00580330",
      "READ",
      [
        "storage",
        "002afb11",
        null,
        "string"
      ]
    ],
    [
      "0058033c",
      "READ",
      [
        "storage",
        "002afb16",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00580344`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/00580300.md#insn-00580344) · [`00580318`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/00580300.md#insn-00580318) · [`00580354`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/00580300.md#insn-00580354)
- 新版 [`00580354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580310.md#insn-00580354) · [`00580328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580310.md#insn-00580328) · [`00580364`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580310.md#insn-00580364)

~~~diff
- 00580344 ["INT_ADD", "register:40f0:8", ["const:580344:8", "const:4:8"]]
- 00580344 ["CALL", null, ["callee:0057fe7c:8"]]
+ 00580354 ["INT_ADD", "register:40f0:8", ["const:580354:8", "const:4:8"]]
+ 00580354 ["CALL", null, ["callee:0057fe7c:8"]]
- 00580344 bytes cafeff97
+ 00580354 bytes cafeff97
- 00580318 ["COPY", "tmp:0:8", ["const:b9c:8"]]
- 00580318 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 00580318 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 00580318 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 00580328 ["COPY", "tmp:0:8", ["const:b11:8"]]
+ 00580328 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 00580328 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 00580328 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 00580318 bytes 4a712e91
+ 00580328 bytes 4a452c91
- 00580354 ["INT_ADD", "register:40f0:8", ["const:580354:8", "const:4:8"]]
- 00580354 ["CALL", null, ["callee:00c591e0:8"]]
+ 00580364 ["INT_ADD", "register:40f0:8", ["const:580364:8", "const:4:8"]]
+ 00580364 ["CALL", null, ["callee:00c591e0:8"]]
- 00580354 bytes ff621b94
+ 00580364 bytes 9f631b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d7d4ed04aea48dc2d2f7ee78a9f615df"></a>

### [`005803a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/005803a8.md) → [`005803b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/005803b8.md) FUN_005803b8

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
      "definition_site": "005803bc",
      "incomplete_value": false,
      "site": "005803c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:7f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005803ac",
      "incomplete_value": false,
      "site": "005803b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:560:8"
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
      "005803c0",
      "DATA",
      [
        "storage",
        "00c6d560",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005803c0",
      "DATA",
      [
        "storage",
        "00c6d7f0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005803ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/005803a8.md#insn-005803ac)
- 新版 [`005803bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/005803b8.md#insn-005803bc)

~~~diff
- 005803ac ["COPY", "tmp:0:8", ["const:560:8"]]
- 005803ac ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005803ac ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005803ac ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005803bc ["COPY", "tmp:0:8", ["const:7f0:8"]]
+ 005803bc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005803bc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005803bc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005803ac bytes 08811591
+ 005803bc bytes 08c11f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7d5edf90839ef15beb0de7ed250e5c59"></a>

### [`005803b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/005803b8.md) → [`005803c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/005803c8.md) FUN_005803c8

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
      "definition_site": "005803d8",
      "incomplete_value": false,
      "site": "005803e0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:7f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005803c8",
      "incomplete_value": false,
      "site": "005803d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005803e0",
      "DATA",
      [
        "storage",
        "00c6d560",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005803e0",
      "DATA",
      [
        "storage",
        "00c6d7f0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005803c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/005803b8.md#insn-005803c8) · [`005803d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/005803b8.md#insn-005803d4)
- 新版 [`005803d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/005803c8.md#insn-005803d8) · [`005803e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/005803c8.md#insn-005803e4)

~~~diff
- 005803c8 ["COPY", "tmp:0:8", ["const:560:8"]]
- 005803c8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005803c8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005803c8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005803d8 ["COPY", "tmp:0:8", ["const:7f0:8"]]
+ 005803d8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005803d8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005803d8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005803c8 bytes 08811591
+ 005803d8 bytes 08c11f91
- 005803d4 ["INT_ADD", "register:40f0:8", ["const:5803d4:8", "const:4:8"]]
- 005803d4 ["CALL", null, ["callee:00c591d0:8"]]
+ 005803e4 ["INT_ADD", "register:40f0:8", ["const:5803e4:8", "const:4:8"]]
+ 005803e4 ["CALL", null, ["callee:00c591d0:8"]]
- 005803d4 bytes db621b94
+ 005803e4 bytes 7b631b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-80d3ab00dd63068648e09bd64e990f6a"></a>

### [`005803f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/005803f8.md) → [`00580408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580408.md) FUN_00580408

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`0055ca30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055c/0055ca30.md) · 呼出先 17件 [`00497da8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497da8.md) [`0055ca34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055c/0055ca34.md) [`0055ca3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055c/0055ca3c.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894a4.md)
- 新版 呼出元 1件 [`0055ca40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055ca40.md) · 呼出先 17件 [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`0055ca44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055ca44.md) [`0055ca4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055ca4c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 95.05% / 新版 95.05%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00580470",
      "incomplete_value": true,
      "site": "00580470",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:cdc:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00580460",
      "incomplete_value": true,
      "site": "00580460",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:d67:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "00580488",
      "incomplete_value": true,
      "site": "00580498",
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
                "const:8b6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00580478",
      "incomplete_value": true,
      "site": "00580488",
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
                "const:941:8"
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
      "definition_site": "00580488",
      "incomplete_value": true,
      "site": "00580498",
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
      "definition_site": "00580478",
      "incomplete_value": true,
      "site": "00580488",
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
      "0058045c",
      "READ",
      [
        "storage",
        "002b2d67",
        null,
        "string"
      ]
    ],
    [
      "00580488",
      "READ",
      [
        "storage",
        "002ad941",
        null,
        "string"
      ]
    ],
    [
      "00580488",
      "READ",
      [
        "storage",
        "002ad951",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0058045c",
      "READ",
      [
        "storage",
        "002b2cdc",
        null,
        "string"
      ]
    ],
    [
      "00580488",
      "READ",
      [
        "storage",
        "002ad8b6",
        null,
        "string"
      ]
    ],
    [
      "00580488",
      "READ",
      [
        "storage",
        "002ad8c6",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00580470`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/005803f8.md#insn-00580470) · [`0058042c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/005803f8.md#insn-0058042c) · [`00580434`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/005803f8.md#insn-00580434)
- 新版 [`00580480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580408.md#insn-00580480) · [`0058043c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580408.md#insn-0058043c) · [`00580444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580408.md#insn-00580444)

~~~diff
- 00580470 ["COPY", "tmp:0:8", ["const:941:8"]]
- 00580470 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00580470 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00580470 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00580480 ["COPY", "tmp:0:8", ["const:8b6:8"]]
+ 00580480 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00580480 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00580480 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00580470 bytes 08052591
+ 00580480 bytes 08d92291
- 0058042c ["INT_ADD", "register:40f0:8", ["const:58042c:8", "const:4:8"]]
- 0058042c ["CALL", null, ["callee:005891dc:8"]]
+ 0058043c ["INT_ADD", "register:40f0:8", ["const:58043c:8", "const:4:8"]]
+ 0058043c ["CALL", null, ["callee:005891dc:8"]]
- 0058042c bytes 68230094
+ 0058043c bytes 68230094
- 00580434 ["INT_ADD", "register:40f0:8", ["const:580434:8", "const:4:8"]]
- 00580434 ["CALL", null, ["callee:005894cc:8"]]
+ 00580444 ["INT_ADD", "register:40f0:8", ["const:580444:8", "const:4:8"]]
+ 00580444 ["CALL", null, ["callee:005894cc:8"]]
- 00580434 bytes 22240094
+ 00580444 bytes 22240094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e9ec0e2dec3278f6090cbdadb6020a65"></a>

### [`00580804`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/00580804.md) → [`00580814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580814.md) FUN_00580814

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`0055cb80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055c/0055cb80.md) · 呼出先 20件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`0055cb24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055c/0055cb24.md) [`0057e148`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057e148.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md)
- 新版 呼出元 1件 [`0055cb90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055cb90.md) · 呼出先 20件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`0055cb34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055cb34.md) [`0057e158`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e158.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 95.40% / 新版 95.40%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00580884",
      "incomplete_value": true,
      "site": "00580894",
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
                "const:9f3:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00580874",
      "incomplete_value": true,
      "site": "00580884",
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
                "const:a7e:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "00580884",
      "incomplete_value": true,
      "site": "00580894",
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
      "definition_site": "00580874",
      "incomplete_value": true,
      "site": "00580884",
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
    "ordinal": 14,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00580898",
      "incomplete_value": true,
      "site": "005808a0",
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
      "definition_site": "00580888",
      "incomplete_value": true,
      "site": "00580890",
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
      "00580884",
      "READ",
      [
        "storage",
        "002a7a7e",
        null,
        "string"
      ]
    ],
    [
      "00580884",
      "READ",
      [
        "storage",
        "002a7a8e",
        null,
        "string"
      ]
    ],
    [
      "00580898",
      "READ",
      [
        "storage",
        "002a7a9e",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00580884",
      "READ",
      [
        "storage",
        "002a79f3",
        null,
        "string"
      ]
    ],
    [
      "00580884",
      "READ",
      [
        "storage",
        "002a7a03",
        null,
        "string"
      ]
    ],
    [
      "00580898",
      "READ",
      [
        "storage",
        "002a7a13",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005808fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/00580804.md#insn-005808fc) · [`00580830`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/00580804.md#insn-00580830) · [`00580838`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/00580804.md#insn-00580838)
- 新版 [`0058090c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580814.md#insn-0058090c) · [`00580840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580814.md#insn-00580840) · [`00580848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580814.md#insn-00580848)

~~~diff
- 005808fc ["INT_ADD", "register:40f0:8", ["const:5808fc:8", "const:4:8"]]
- 005808fc ["CALL", null, ["callee:00c59940:8"]]
+ 0058090c ["INT_ADD", "register:40f0:8", ["const:58090c:8", "const:4:8"]]
+ 0058090c ["CALL", null, ["callee:00c59940:8"]]
- 005808fc bytes 6d631b94
+ 0058090c bytes 0d641b94
- 00580830 ["INT_ADD", "register:40f0:8", ["const:580830:8", "const:4:8"]]
- 00580830 ["CALL", null, ["callee:005891dc:8"]]
+ 00580840 ["INT_ADD", "register:40f0:8", ["const:580840:8", "const:4:8"]]
+ 00580840 ["CALL", null, ["callee:005891dc:8"]]
- 00580830 bytes 67220094
+ 00580840 bytes 67220094
- 00580838 ["INT_ADD", "register:40f0:8", ["const:580838:8", "const:4:8"]]
- 00580838 ["CALL", null, ["callee:005894cc:8"]]
+ 00580848 ["INT_ADD", "register:40f0:8", ["const:580848:8", "const:4:8"]]
+ 00580848 ["CALL", null, ["callee:005894cc:8"]]
- 00580838 bytes 21230094
+ 00580848 bytes 21230094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-15090689d33903318b7194985660c2bf"></a>

### [`00580be8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/00580be8.md) → [`00580bf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580bf8.md) FUN_00580bf8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005607b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00560/005607b4.md) · 呼出先 10件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894a4.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md)
- 新版 呼出元 1件 [`005607c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/005607c4.md) · 呼出先 10件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.11% / 新版 98.11%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00580d40",
      "incomplete_value": false,
      "site": "00580d4c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:840:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00580d30",
      "incomplete_value": false,
      "site": "00580d3c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:5b0:8"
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
      "00580d4c",
      "DATA",
      [
        "storage",
        "00c6d5b0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00580d4c",
      "DATA",
      [
        "storage",
        "00c6d840",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00580c14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/00580be8.md#insn-00580c14) · [`00580c1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/00580be8.md#insn-00580c1c) · [`00580c4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/00580be8.md#insn-00580c4c)
- 新版 [`00580c24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580bf8.md#insn-00580c24) · [`00580c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580bf8.md#insn-00580c2c) · [`00580c5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580bf8.md#insn-00580c5c)

~~~diff
- 00580c14 ["INT_ADD", "register:40f0:8", ["const:580c14:8", "const:4:8"]]
- 00580c14 ["CALL", null, ["callee:005891dc:8"]]
+ 00580c24 ["INT_ADD", "register:40f0:8", ["const:580c24:8", "const:4:8"]]
+ 00580c24 ["CALL", null, ["callee:005891dc:8"]]
- 00580c14 bytes 6e210094
+ 00580c24 bytes 6e210094
- 00580c1c ["INT_ADD", "register:40f0:8", ["const:580c1c:8", "const:4:8"]]
- 00580c1c ["CALL", null, ["callee:005894cc:8"]]
+ 00580c2c ["INT_ADD", "register:40f0:8", ["const:580c2c:8", "const:4:8"]]
+ 00580c2c ["CALL", null, ["callee:005894cc:8"]]
- 00580c1c bytes 28220094
+ 00580c2c bytes 28220094
- 00580c4c ["INT_ADD", "register:40f0:8", ["const:580c4c:8", "const:4:8"]]
- 00580c4c ["CALL", null, ["callee:00c591c0:8"]]
+ 00580c5c ["INT_ADD", "register:40f0:8", ["const:580c5c:8", "const:4:8"]]
+ 00580c5c ["CALL", null, ["callee:00c591c0:8"]]
- 00580c4c bytes b9601b94
+ 00580c5c bytes 59611b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fb09fe2b16a27358945f284723e6eeb3"></a>

### [`00580e90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/00580e90.md) → [`00580ea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580ea0.md) FUN_00580ea0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`005607bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00560/005607bc.md) · 呼出先 8件 [`0058af84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058af84.md) [`0059796c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/0059796c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`005607cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/005607cc.md) · 呼出先 8件 [`0058af94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058af94.md) [`0059797c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059797c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.10% / 新版 97.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00580f04",
      "incomplete_value": false,
      "site": "00580f10",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:590:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00580ef4",
      "incomplete_value": false,
      "site": "00580f00",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:300:8"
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
      "00580f10",
      "DATA",
      [
        "storage",
        "00c6d300",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00580f10",
      "DATA",
      [
        "storage",
        "00c6d590",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00580ee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/00580e90.md#insn-00580ee0) · [`00580ee8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/00580e90.md#insn-00580ee8) · [`00580ef4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/00580e90.md#insn-00580ef4)
- 新版 [`00580ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580ea0.md#insn-00580ef0) · [`00580ef8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580ea0.md#insn-00580ef8) · [`00580f04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580ea0.md#insn-00580f04)

~~~diff
- 00580ee0 ["INT_ADD", "register:40f0:8", ["const:580ee0:8", "const:4:8"]]
- 00580ee0 ["CALL", null, ["callee:00c5a490:8"]]
+ 00580ef0 ["INT_ADD", "register:40f0:8", ["const:580ef0:8", "const:4:8"]]
+ 00580ef0 ["CALL", null, ["callee:00c5a490:8"]]
- 00580ee0 bytes c8641b94
+ 00580ef0 bytes 68651b94
- 00580ee8 ["INT_ADD", "register:40f0:8", ["const:580ee8:8", "const:4:8"]]
- 00580ee8 ["CALL", null, ["callee:00c591c0:8"]]
+ 00580ef8 ["INT_ADD", "register:40f0:8", ["const:580ef8:8", "const:4:8"]]
+ 00580ef8 ["CALL", null, ["callee:00c591c0:8"]]
- 00580ee8 bytes 12601b94
+ 00580ef8 bytes b2601b94
- 00580ef4 ["COPY", "tmp:0:8", ["const:300:8"]]
- 00580ef4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00580ef4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00580ef4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00580f04 ["COPY", "tmp:0:8", ["const:590:8"]]
+ 00580f04 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00580f04 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00580f04 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00580ef4 bytes 08010c91
+ 00580f04 bytes 08411691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b3b9de099c2c7a9029b09761b32a9916"></a>

### [`00581000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00581/00581000.md) → [`00581010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581010.md) FUN_00581010

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`0055efe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055e/0055efe0.md) · 呼出先 9件 [`00440f9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00440/00440f9c.md) [`005371e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00537/005371e8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`0055eff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055eff0.md) · 呼出先 9件 [`00440fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00440/00440fac.md) [`005371f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00537/005371f8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 90.59% / 新版 90.59%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005810d0",
      "incomplete_value": true,
      "site": "005810d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "005810c0",
      "incomplete_value": true,
      "site": "005810c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00581124",
      "incomplete_value": false,
      "site": "0058112c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:890:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00581114",
      "incomplete_value": false,
      "site": "0058111c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:600:8"
          ]
        ]
      ]
    },
    "ordinal": 20,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0058113c",
      "incomplete_value": false,
      "site": "0058113c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:8e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058112c",
      "incomplete_value": false,
      "site": "0058112c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:650:8"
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
      "005810b8",
      "READ",
      [
        "storage",
        "00c9be80",
        null,
        "pointer"
      ]
    ],
    [
      "005810d0",
      "DATA",
      [
        "storage",
        "00c68428",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "0058112c",
      "DATA",
      [
        "storage",
        "00c6d600",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005810b8",
      "READ",
      [
        "storage",
        "00c9c110",
        null,
        "pointer"
      ]
    ],
    [
      "005810d0",
      "DATA",
      [
        "storage",
        "00c686b8",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "0058112c",
      "DATA",
      [
        "storage",
        "00c6d890",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058110c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00581/00581000.md#insn-0058110c) · [`005811dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00581/00581000.md#insn-005811dc) · [`00581080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00581/00581000.md#insn-00581080)
- 新版 [`0058111c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581010.md#insn-0058111c) · [`005811ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581010.md#insn-005811ec) · [`00581090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581010.md#insn-00581090)

~~~diff
- 0058110c ["INT_ADD", "register:40f0:8", ["const:58110c:8", "const:4:8"]]
- 0058110c ["CALL", null, ["callee:00c591c0:8"]]
+ 0058111c ["INT_ADD", "register:40f0:8", ["const:58111c:8", "const:4:8"]]
+ 0058111c ["CALL", null, ["callee:00c591c0:8"]]
- 0058110c bytes 895f1b94
+ 0058111c bytes 29601b94
- 005811dc ["INT_ADD", "register:40f0:8", ["const:5811dc:8", "const:4:8"]]
- 005811dc ["CALL", null, ["callee:00c591c0:8"]]
+ 005811ec ["INT_ADD", "register:40f0:8", ["const:5811ec:8", "const:4:8"]]
+ 005811ec ["CALL", null, ["callee:00c591c0:8"]]
- 005811dc bytes 555f1b94
+ 005811ec bytes f55f1b94
- 00581080 ["COPY", "register:0:8", ["register:4048:8"]]
- 00581080 ["INT_ADD", "register:40f0:8", ["const:581080:8", "const:4:8"]]
- 00581080 ["CALLIND", null, ["register:0:8"]]
+ 00581090 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00581090 ["INT_ADD", "register:40f0:8", ["const:581090:8", "const:4:8"]]
+ 00581090 ["CALLIND", null, ["register:0:8"]]
- 00581080 bytes 20013fd6
+ 00581090 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-27d6dc6a564932e7ea31fe03bb67ee82"></a>

### [`005813a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00581/005813a8.md) → [`005813b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/005813b8.md) FUN_005813b8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0055efe4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055e/0055efe4.md) · 呼出先 12件 [`0059796c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/0059796c.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`0055eff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055eff4.md) · 呼出先 12件 [`0059797c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059797c.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.50% / 新版 95.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00581458",
      "incomplete_value": true,
      "site": "00581458",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2ae000:8"
              ],
              [
                "leaf",
                "const:a79:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00581448",
      "incomplete_value": true,
      "site": "00581448",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2ae000:8"
              ],
              [
                "leaf",
                "const:b04:8"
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
      "definition_site": "005813f4",
      "incomplete_value": false,
      "site": "00581404",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:8f8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005813e4",
      "incomplete_value": false,
      "site": "005813f4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:668:8"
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
      "definition_site": "005813fc",
      "incomplete_value": false,
      "site": "00581404",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:998:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005813ec",
      "incomplete_value": false,
      "site": "005813f4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:708:8"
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
      "005813f4",
      "PARAM",
      [
        "storage",
        "00c6d668",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "005813fc",
      "PARAM",
      [
        "storage",
        "00c6d708",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00581438",
      "READ",
      [
        "storage",
        "002aeb04",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005813f4",
      "PARAM",
      [
        "storage",
        "00c6d8f8",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "005813fc",
      "PARAM",
      [
        "storage",
        "00c6d998",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00581438",
      "READ",
      [
        "storage",
        "002aea79",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005813e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00581/005813a8.md#insn-005813e4) · [`005813f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00581/005813a8.md#insn-005813f4) · [`005813ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00581/005813a8.md#insn-005813ec)
- 新版 [`005813f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/005813b8.md#insn-005813f4) · [`00581404`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/005813b8.md#insn-00581404) · [`005813fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/005813b8.md#insn-005813fc)

~~~diff
- 005813e4 ["COPY", "tmp:0:8", ["const:668:8"]]
- 005813e4 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 005813e4 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 005813e4 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 005813f4 ["COPY", "tmp:0:8", ["const:8f8:8"]]
+ 005813f4 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 005813f4 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 005813f4 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 005813e4 bytes 21a01991
+ 005813f4 bytes 21e02391
- 005813f4 ["INT_ADD", "register:40f0:8", ["const:5813f4:8", "const:4:8"]]
- 005813f4 ["CALL", null, ["callee:00c59940:8"]]
+ 00581404 ["INT_ADD", "register:40f0:8", ["const:581404:8", "const:4:8"]]
+ 00581404 ["CALL", null, ["callee:00c59940:8"]]
- 005813f4 bytes af601b94
+ 00581404 bytes 4f611b94
- 005813ec ["COPY", "tmp:0:8", ["const:708:8"]]
- 005813ec ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
- 005813ec ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
- 005813ec ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
+ 005813fc ["COPY", "tmp:0:8", ["const:998:8"]]
+ 005813fc ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
+ 005813fc ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
+ 005813fc ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
- 005813ec bytes 42201c91
+ 005813fc bytes 42602691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ec8dfe0adf61a70d39f1bab94cda20a6"></a>

### [`005815dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00581/005815dc.md) → [`005815ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/005815ec.md) FUN_005815ec

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`0055efe8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055e/0055efe8.md) · 呼出先 10件 [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`0055eff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055eff8.md) · 呼出先 10件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 92.79% / 新版 92.79%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00581678",
      "incomplete_value": true,
      "site": "00581688",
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
                "const:2af000:8"
              ],
              [
                "leaf",
                "const:b1f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00581668",
      "incomplete_value": true,
      "site": "00581678",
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
                "const:2af000:8"
              ],
              [
                "leaf",
                "const:baa:8"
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
      "definition_site": "0058167c",
      "incomplete_value": true,
      "site": "0058168c",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "0058166c",
      "incomplete_value": true,
      "site": "0058167c",
      "value": [
        "LOAD",
        "8",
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
    "ordinal": 13,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00581628",
      "incomplete_value": false,
      "site": "0058163c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:8f8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00581618",
      "incomplete_value": false,
      "site": "0058162c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:668:8"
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
      "00581628",
      "PARAM",
      [
        "storage",
        "00c6d668",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00581630",
      "PARAM",
      [
        "storage",
        "00c6d678",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00581678",
      "READ",
      [
        "storage",
        "002afbaa",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00581628",
      "PARAM",
      [
        "storage",
        "00c6d8f8",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00581630",
      "PARAM",
      [
        "storage",
        "00c6d908",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00581678",
      "READ",
      [
        "storage",
        "002afb1f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058162c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00581/005815dc.md#insn-0058162c) · [`00581618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00581/005815dc.md#insn-00581618) · [`00581620`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00581/005815dc.md#insn-00581620)
- 新版 [`0058163c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/005815ec.md#insn-0058163c) · [`00581628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/005815ec.md#insn-00581628) · [`00581630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/005815ec.md#insn-00581630)

~~~diff
- 0058162c ["INT_ADD", "register:40f0:8", ["const:58162c:8", "const:4:8"]]
- 0058162c ["CALL", null, ["callee:00c59940:8"]]
+ 0058163c ["INT_ADD", "register:40f0:8", ["const:58163c:8", "const:4:8"]]
+ 0058163c ["CALL", null, ["callee:00c59940:8"]]
- 0058162c bytes 21601b94
+ 0058163c bytes c1601b94
- 00581618 ["COPY", "tmp:0:8", ["const:668:8"]]
- 00581618 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 00581618 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 00581618 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 00581628 ["COPY", "tmp:0:8", ["const:8f8:8"]]
+ 00581628 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 00581628 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 00581628 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 00581618 bytes 21a01991
+ 00581628 bytes 21e02391
- 00581620 ["COPY", "tmp:0:8", ["const:678:8"]]
- 00581620 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
- 00581620 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
- 00581620 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
+ 00581630 ["COPY", "tmp:0:8", ["const:908:8"]]
+ 00581630 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
+ 00581630 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
+ 00581630 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
- 00581620 bytes 42e01991
+ 00581630 bytes 42202491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b20fac32da3e418ec85f49f1c4f55dcf"></a>

### [`005817f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00581/005817f4.md) → [`00581804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581804.md) FUN_00581804

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0055f068`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055f/0055f068.md) · 呼出先 13件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`0058231c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/0058231c.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894a4.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md)
- 新版 呼出元 1件 [`0055f078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f078.md) · 呼出先 13件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`0058232c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/0058232c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.75% / 新版 93.75%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00581888",
      "incomplete_value": true,
      "site": "0058189c",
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
      "definition_site": "00581878",
      "incomplete_value": true,
      "site": "0058188c",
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
    "ordinal": 16,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00581888",
      "incomplete_value": true,
      "site": "0058189c",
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
      "definition_site": "00581878",
      "incomplete_value": true,
      "site": "0058188c",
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
    "ordinal": 17,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00581894",
      "incomplete_value": true,
      "site": "005818a0",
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
      "definition_site": "00581884",
      "incomplete_value": true,
      "site": "00581890",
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
      "00581888",
      "READ",
      [
        "storage",
        "002b75a5",
        null,
        "string"
      ]
    ],
    [
      "00581888",
      "READ",
      [
        "storage",
        "002b75b5",
        null,
        "string"
      ]
    ],
    [
      "00581894",
      "READ",
      [
        "storage",
        "002b75c5",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00581888",
      "READ",
      [
        "storage",
        "002b7511",
        null,
        "string"
      ]
    ],
    [
      "00581888",
      "READ",
      [
        "storage",
        "002b7521",
        null,
        "string"
      ]
    ],
    [
      "00581894",
      "READ",
      [
        "storage",
        "002b7531",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005819cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00581/005817f4.md#insn-005819cc) · [`00581828`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00581/005817f4.md#insn-00581828) · [`00581830`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00581/005817f4.md#insn-00581830)
- 新版 [`005819dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581804.md#insn-005819dc) · [`00581838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581804.md#insn-00581838) · [`00581840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581804.md#insn-00581840)

~~~diff
- 005819cc ["INT_ADD", "register:40f0:8", ["const:5819cc:8", "const:4:8"]]
- 005819cc ["CALL", null, ["callee:0058232c:8"]]
+ 005819dc ["INT_ADD", "register:40f0:8", ["const:5819dc:8", "const:4:8"]]
+ 005819dc ["CALL", null, ["callee:0058232c:8"]]
- 005819cc bytes 54020094
+ 005819dc bytes 54020094
- 00581828 ["INT_ADD", "register:40f0:8", ["const:581828:8", "const:4:8"]]
- 00581828 ["CALL", null, ["callee:005891dc:8"]]
+ 00581838 ["INT_ADD", "register:40f0:8", ["const:581838:8", "const:4:8"]]
+ 00581838 ["CALL", null, ["callee:005891dc:8"]]
- 00581828 bytes 691e0094
+ 00581838 bytes 691e0094
- 00581830 ["INT_ADD", "register:40f0:8", ["const:581830:8", "const:4:8"]]
- 00581830 ["CALL", null, ["callee:005894cc:8"]]
+ 00581840 ["INT_ADD", "register:40f0:8", ["const:581840:8", "const:4:8"]]
+ 00581840 ["CALL", null, ["callee:005894cc:8"]]
- 00581830 bytes 231f0094
+ 00581840 bytes 231f0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-94bb4741557402d751528549417967d1"></a>

### [`00581ac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00581/00581ac4.md) → [`00581ad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581ad4.md) FUN_00581ad4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`0055f3f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055f/0055f3f4.md) [`0055f3f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055f/0055f3f8.md) · 呼出先 13件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`0058231c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/0058231c.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894a4.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md)
- 新版 呼出元 2件 [`0055f404`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f404.md) [`0055f408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f408.md) · 呼出先 13件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`0058232c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/0058232c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.53% / 新版 96.53%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00581c90",
      "incomplete_value": false,
      "site": "00581c9c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:9c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00581c80",
      "incomplete_value": false,
      "site": "00581c8c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:730:8"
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
      "00581b58",
      "READ",
      [
        "storage",
        "002b75a5",
        null,
        "string"
      ]
    ],
    [
      "00581b58",
      "READ",
      [
        "storage",
        "002b75b5",
        null,
        "string"
      ]
    ],
    [
      "00581b64",
      "READ",
      [
        "storage",
        "002b75c5",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00581b58",
      "READ",
      [
        "storage",
        "002b7511",
        null,
        "string"
      ]
    ],
    [
      "00581b58",
      "READ",
      [
        "storage",
        "002b7521",
        null,
        "string"
      ]
    ],
    [
      "00581b64",
      "READ",
      [
        "storage",
        "002b7531",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00581c9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00581/00581ac4.md#insn-00581c9c) · [`00581af8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00581/00581ac4.md#insn-00581af8) · [`00581b00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00581/00581ac4.md#insn-00581b00)
- 新版 [`00581cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581ad4.md#insn-00581cac) · [`00581b08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581ad4.md#insn-00581b08) · [`00581b10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581ad4.md#insn-00581b10)

~~~diff
- 00581c9c ["INT_ADD", "register:40f0:8", ["const:581c9c:8", "const:4:8"]]
- 00581c9c ["CALL", null, ["callee:0058232c:8"]]
+ 00581cac ["INT_ADD", "register:40f0:8", ["const:581cac:8", "const:4:8"]]
+ 00581cac ["CALL", null, ["callee:0058232c:8"]]
- 00581c9c bytes a0010094
+ 00581cac bytes a0010094
- 00581af8 ["INT_ADD", "register:40f0:8", ["const:581af8:8", "const:4:8"]]
- 00581af8 ["CALL", null, ["callee:005891dc:8"]]
+ 00581b08 ["INT_ADD", "register:40f0:8", ["const:581b08:8", "const:4:8"]]
+ 00581b08 ["CALL", null, ["callee:005891dc:8"]]
- 00581af8 bytes b51d0094
+ 00581b08 bytes b51d0094
- 00581b00 ["INT_ADD", "register:40f0:8", ["const:581b00:8", "const:4:8"]]
- 00581b00 ["CALL", null, ["callee:005894cc:8"]]
+ 00581b10 ["INT_ADD", "register:40f0:8", ["const:581b10:8", "const:4:8"]]
+ 00581b10 ["CALL", null, ["callee:005894cc:8"]]
- 00581b00 bytes 6f1e0094
+ 00581b10 bytes 6f1e0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-99fa5feb1f4ad1dadc1502d6ec9d6f14"></a>

### [`00581d94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00581/00581d94.md) → [`00581da4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581da4.md) FUN_00581da4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 3件 [`0055eab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055e/0055eab0.md) [`0055ebd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055e/0055ebd0.md) [`0055ebd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055e/0055ebd4.md) · 呼出先 2件 [`00582b18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/00582b18.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 3件 [`0055eac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055eac0.md) [`0055ebe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055ebe0.md) [`0055ebe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055ebe4.md) · 呼出先 2件 [`00582b28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582b28.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.91% / 新版 90.91%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00581dcc",
      "incomplete_value": false,
      "site": "00581dd8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:a78:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00581dbc",
      "incomplete_value": false,
      "site": "00581dc8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:7e8:8"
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
      "00581dd8",
      "DATA",
      [
        "storage",
        "00c6d7e8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00581dd8",
      "DATA",
      [
        "storage",
        "00c6da78",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00581db0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00581/00581d94.md#insn-00581db0) · [`00581dbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00581/00581d94.md#insn-00581dbc) · [`00581dd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00581/00581d94.md#insn-00581dd4)
- 新版 [`00581dc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581da4.md#insn-00581dc0) · [`00581dcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581da4.md#insn-00581dcc) · [`00581de4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581da4.md#insn-00581de4)

~~~diff
- 00581db0 ["INT_ADD", "register:40f0:8", ["const:581db0:8", "const:4:8"]]
- 00581db0 ["CALL", null, ["callee:00c591c0:8"]]
+ 00581dc0 ["INT_ADD", "register:40f0:8", ["const:581dc0:8", "const:4:8"]]
+ 00581dc0 ["CALL", null, ["callee:00c591c0:8"]]
- 00581db0 bytes 605c1b94
+ 00581dc0 bytes 005d1b94
- 00581dbc ["COPY", "tmp:0:8", ["const:7e8:8"]]
- 00581dbc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00581dbc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00581dbc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00581dcc ["COPY", "tmp:0:8", ["const:a78:8"]]
+ 00581dcc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00581dcc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00581dcc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00581dbc bytes 08a11f91
+ 00581dcc bytes 08e12991
- 00581dd4 ["INT_ADD", "register:40f0:8", ["const:581dd4:8", "const:4:8"]]
- 00581dd4 ["CALL", null, ["callee:00582b28:8"]]
+ 00581de4 ["INT_ADD", "register:40f0:8", ["const:581de4:8", "const:4:8"]]
+ 00581de4 ["CALL", null, ["callee:00582b28:8"]]
- 00581dd4 bytes 51030094
+ 00581de4 bytes 51030094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a6558565ce16ebed289f73939b532bfe"></a>

### [`00581e08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00581/00581e08.md) → [`00581e18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581e18.md) FUN_00581e18

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 2件 [`0055ed28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055e/0055ed28.md) [`0055ee7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055e/0055ee7c.md) · 呼出先 2件 [`00583040`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/00583040.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 2件 [`0055ed38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055ed38.md) [`0055ee8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055ee8c.md) · 呼出先 2件 [`00583050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583050.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.31% / 新版 92.31%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00581e48",
      "incomplete_value": false,
      "site": "00581e54",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:b20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00581e38",
      "incomplete_value": false,
      "site": "00581e44",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:890:8"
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
      "00581e54",
      "DATA",
      [
        "storage",
        "00c6d890",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00581e54",
      "DATA",
      [
        "storage",
        "00c6db20",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00581e54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00581/00581e08.md#insn-00581e54) · [`00581e2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00581/00581e08.md#insn-00581e2c) · [`00581e38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00581/00581e08.md#insn-00581e38)
- 新版 [`00581e64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581e18.md#insn-00581e64) · [`00581e3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581e18.md#insn-00581e3c) · [`00581e48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581e18.md#insn-00581e48)

~~~diff
- 00581e54 ["INT_ADD", "register:40f0:8", ["const:581e54:8", "const:4:8"]]
- 00581e54 ["CALL", null, ["callee:00583050:8"]]
+ 00581e64 ["INT_ADD", "register:40f0:8", ["const:581e64:8", "const:4:8"]]
+ 00581e64 ["CALL", null, ["callee:00583050:8"]]
- 00581e54 bytes 7b040094
+ 00581e64 bytes 7b040094
- 00581e2c ["INT_ADD", "register:40f0:8", ["const:581e2c:8", "const:4:8"]]
- 00581e2c ["CALL", null, ["callee:00c591c0:8"]]
+ 00581e3c ["INT_ADD", "register:40f0:8", ["const:581e3c:8", "const:4:8"]]
+ 00581e3c ["CALL", null, ["callee:00c591c0:8"]]
- 00581e2c bytes 415c1b94
+ 00581e3c bytes e15c1b94
- 00581e38 ["COPY", "tmp:0:8", ["const:890:8"]]
- 00581e38 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00581e38 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00581e38 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00581e48 ["COPY", "tmp:0:8", ["const:b20:8"]]
+ 00581e48 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00581e48 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00581e48 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00581e38 bytes 08412291
+ 00581e48 bytes 08812c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9eca79dbd282ffb34b7ececa89c5e018"></a>

### [`00582130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/00582130.md) → [`00582140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582140.md) FUN_00582140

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
      "definition_site": "00582144",
      "incomplete_value": false,
      "site": "00582148",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:840:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00582134",
      "incomplete_value": false,
      "site": "00582138",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:5b0:8"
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
      "00582148",
      "DATA",
      [
        "storage",
        "00c6d5b0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00582148",
      "DATA",
      [
        "storage",
        "00c6d840",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00582134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/00582130.md#insn-00582134)
- 新版 [`00582144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582140.md#insn-00582144)

~~~diff
- 00582134 ["COPY", "tmp:0:8", ["const:5b0:8"]]
- 00582134 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00582134 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00582134 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00582144 ["COPY", "tmp:0:8", ["const:840:8"]]
+ 00582144 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00582144 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00582144 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00582134 bytes 08c11691
+ 00582144 bytes 08012191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-239a5c1a048f9d3a9e8deabdeaa967c8"></a>

### [`00582180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/00582180.md) → [`00582190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582190.md) FUN_00582190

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
      "definition_site": "00582194",
      "incomplete_value": false,
      "site": "00582198",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:890:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00582184",
      "incomplete_value": false,
      "site": "00582188",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:600:8"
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
      "00582198",
      "DATA",
      [
        "storage",
        "00c6d600",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00582198",
      "DATA",
      [
        "storage",
        "00c6d890",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00582184`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/00582180.md#insn-00582184)
- 新版 [`00582194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582190.md#insn-00582194)

~~~diff
- 00582184 ["COPY", "tmp:0:8", ["const:600:8"]]
- 00582184 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00582184 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00582184 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00582194 ["COPY", "tmp:0:8", ["const:890:8"]]
+ 00582194 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00582194 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00582194 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00582184 bytes 08011891
+ 00582194 bytes 08412291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-666871e51f063f043c9b7c7f0a6b3c00"></a>

### [`00582190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/00582190.md) → [`005821a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/005821a0.md) FUN_005821a0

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
      "definition_site": "005821b0",
      "incomplete_value": false,
      "site": "005821b8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:890:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005821a0",
      "incomplete_value": false,
      "site": "005821a8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:600:8"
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
      "005821b8",
      "DATA",
      [
        "storage",
        "00c6d600",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005821b8",
      "DATA",
      [
        "storage",
        "00c6d890",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005821a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/00582190.md#insn-005821a0) · [`005821ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/00582190.md#insn-005821ac)
- 新版 [`005821b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/005821a0.md#insn-005821b0) · [`005821bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/005821a0.md#insn-005821bc)

~~~diff
- 005821a0 ["COPY", "tmp:0:8", ["const:600:8"]]
- 005821a0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005821a0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005821a0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005821b0 ["COPY", "tmp:0:8", ["const:890:8"]]
+ 005821b0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005821b0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005821b0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005821a0 bytes 08011891
+ 005821b0 bytes 08412291
- 005821ac ["INT_ADD", "register:40f0:8", ["const:5821ac:8", "const:4:8"]]
- 005821ac ["CALL", null, ["callee:00c591d0:8"]]
+ 005821bc ["INT_ADD", "register:40f0:8", ["const:5821bc:8", "const:4:8"]]
+ 005821bc ["CALL", null, ["callee:00c591d0:8"]]
- 005821ac bytes 655b1b94
+ 005821bc bytes 055c1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-52517b6fa21c7fac7a82cd0811edf327"></a>

### [`00582220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/00582220.md) → [`00582230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582230.md) FUN_00582230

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
      "definition_site": "00582234",
      "incomplete_value": false,
      "site": "00582238",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:930:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00582224",
      "incomplete_value": false,
      "site": "00582228",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:6a0:8"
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
      "00582238",
      "DATA",
      [
        "storage",
        "00c6d6a0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00582238",
      "DATA",
      [
        "storage",
        "00c6d930",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00582224`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/00582220.md#insn-00582224)
- 新版 [`00582234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582230.md#insn-00582234)

~~~diff
- 00582224 ["COPY", "tmp:0:8", ["const:6a0:8"]]
- 00582224 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00582224 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00582224 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00582234 ["COPY", "tmp:0:8", ["const:930:8"]]
+ 00582234 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00582234 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00582234 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00582224 bytes 08811a91
+ 00582234 bytes 08c12491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b8f06c5df2acdcea96d73999cb6b5a9b"></a>

### [`00582230`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/00582230.md) → [`00582240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582240.md) FUN_00582240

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
      "definition_site": "00582250",
      "incomplete_value": false,
      "site": "00582258",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:930:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00582240",
      "incomplete_value": false,
      "site": "00582248",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:6a0:8"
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
      "00582258",
      "DATA",
      [
        "storage",
        "00c6d6a0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00582258",
      "DATA",
      [
        "storage",
        "00c6d930",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00582240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/00582230.md#insn-00582240) · [`0058224c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/00582230.md#insn-0058224c)
- 新版 [`00582250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582240.md#insn-00582250) · [`0058225c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582240.md#insn-0058225c)

~~~diff
- 00582240 ["COPY", "tmp:0:8", ["const:6a0:8"]]
- 00582240 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00582240 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00582240 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00582250 ["COPY", "tmp:0:8", ["const:930:8"]]
+ 00582250 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00582250 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00582250 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00582240 bytes 08811a91
+ 00582250 bytes 08c12491
- 0058224c ["INT_ADD", "register:40f0:8", ["const:58224c:8", "const:4:8"]]
- 0058224c ["CALL", null, ["callee:00c591d0:8"]]
+ 0058225c ["INT_ADD", "register:40f0:8", ["const:58225c:8", "const:4:8"]]
+ 0058225c ["CALL", null, ["callee:00c591d0:8"]]
- 0058224c bytes 3d5b1b94
+ 0058225c bytes dd5b1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d53e1c64cb4659c2ef084738ed80c92d"></a>

### [`005822cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/005822cc.md) → [`005822dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/005822dc.md) FUN_005822dc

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
      "definition_site": "005822e0",
      "incomplete_value": false,
      "site": "005822e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:9c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005822d0",
      "incomplete_value": false,
      "site": "005822d4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:730:8"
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
      "005822e4",
      "DATA",
      [
        "storage",
        "00c6d730",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005822e4",
      "DATA",
      [
        "storage",
        "00c6d9c0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005822d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/005822cc.md#insn-005822d0)
- 新版 [`005822e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/005822dc.md#insn-005822e0)

~~~diff
- 005822d0 ["COPY", "tmp:0:8", ["const:730:8"]]
- 005822d0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005822d0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005822d0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005822e0 ["COPY", "tmp:0:8", ["const:9c0:8"]]
+ 005822e0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005822e0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005822e0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005822d0 bytes 08c11c91
+ 005822e0 bytes 08012791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f9642551504c2c95f75b9a51492b4617"></a>

### [`005822dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/005822dc.md) → [`005822ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/005822ec.md) FUN_005822ec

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
      "definition_site": "005822fc",
      "incomplete_value": false,
      "site": "00582304",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:9c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005822ec",
      "incomplete_value": false,
      "site": "005822f4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:730:8"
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
      "00582304",
      "DATA",
      [
        "storage",
        "00c6d730",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00582304",
      "DATA",
      [
        "storage",
        "00c6d9c0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005822ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/005822dc.md#insn-005822ec) · [`005822f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/005822dc.md#insn-005822f8)
- 新版 [`005822fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/005822ec.md#insn-005822fc) · [`00582308`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/005822ec.md#insn-00582308)

~~~diff
- 005822ec ["COPY", "tmp:0:8", ["const:730:8"]]
- 005822ec ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005822ec ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005822ec ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005822fc ["COPY", "tmp:0:8", ["const:9c0:8"]]
+ 005822fc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005822fc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005822fc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005822ec bytes 08c11c91
+ 005822fc bytes 08012791
- 005822f8 ["INT_ADD", "register:40f0:8", ["const:5822f8:8", "const:4:8"]]
- 005822f8 ["CALL", null, ["callee:00c591d0:8"]]
+ 00582308 ["INT_ADD", "register:40f0:8", ["const:582308:8", "const:4:8"]]
+ 00582308 ["CALL", null, ["callee:00c591d0:8"]]
- 005822f8 bytes 125b1b94
+ 00582308 bytes b25b1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7d860603a6534bbe2b45436764285d3a"></a>

### [`0058231c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/0058231c.md) → [`0058232c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/0058232c.md) FUN_0058232c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 2件 [`005817f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00581/005817f4.md) [`00581ac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00581/00581ac4.md) · 呼出先 5件 [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md) [`00589af0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589af0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 2件 [`00581804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581804.md) [`00581ad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581ad4.md) · 呼出先 5件 [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) [`00589b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589b00.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 6件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00582368",
      "incomplete_value": false,
      "site": "00582368",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:a10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00582358",
      "incomplete_value": false,
      "site": "00582358",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:780:8"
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
      "definition_site": "005823a8",
      "incomplete_value": true,
      "site": "005823b8",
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
                "const:f24:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00582398",
      "incomplete_value": true,
      "site": "005823a8",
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
                "const:43:8"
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
      "definition_site": "005823a8",
      "incomplete_value": true,
      "site": "005823b8",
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
      "definition_site": "00582398",
      "incomplete_value": true,
      "site": "005823a8",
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
      "00582368",
      "DATA",
      [
        "storage",
        "00c6d780",
        null,
        "undefined *"
      ]
    ],
    [
      "005823a8",
      "READ",
      [
        "storage",
        "002b5043",
        null,
        "string"
      ]
    ],
    [
      "005823a8",
      "READ",
      [
        "storage",
        "002b5053",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00582368",
      "DATA",
      [
        "storage",
        "00c6da10",
        null,
        "undefined *"
      ]
    ],
    [
      "005823a8",
      "READ",
      [
        "storage",
        "002b4f24",
        null,
        "string"
      ]
    ],
    [
      "005823a8",
      "READ",
      [
        "storage",
        "002b4f34",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00582338`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/0058231c.md#insn-00582338) · [`00582360`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/0058231c.md#insn-00582360) · [`00582388`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/0058231c.md#insn-00582388)
- 新版 [`00582348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/0058232c.md#insn-00582348) · [`00582370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/0058232c.md#insn-00582370) · [`00582398`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/0058232c.md#insn-00582398)

~~~diff
- 00582338 ["COPY", "tmp:0:8", ["const:780:8"]]
- 00582338 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00582338 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00582338 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00582348 ["COPY", "tmp:0:8", ["const:a10:8"]]
+ 00582348 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00582348 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00582348 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00582338 bytes 29011e91
+ 00582348 bytes 29412891
- 00582360 ["INT_ADD", "register:40f0:8", ["const:582360:8", "const:4:8"]]
- 00582360 ["CALL", null, ["callee:00589b00:8"]]
+ 00582370 ["INT_ADD", "register:40f0:8", ["const:582370:8", "const:4:8"]]
+ 00582370 ["CALL", null, ["callee:00589b00:8"]]
- 00582360 bytes e41d0094
+ 00582370 bytes e41d0094
- 00582388 ["INT_ADD", "register:40f0:8", ["const:582388:8", "const:4:8"]]
- 00582388 ["CALL", null, ["callee:00c591c0:8"]]
+ 00582398 ["INT_ADD", "register:40f0:8", ["const:582398:8", "const:4:8"]]
+ 00582398 ["CALL", null, ["callee:00c591c0:8"]]
- 00582388 bytes ea5a1b94
+ 00582398 bytes 8a5b1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a3db337639144c860b255dd5326d42af"></a>

### [`005824f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/005824f8.md) → [`00582508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582508.md) FUN_00582508

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`0058ac1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058ac1c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0058ac2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ac2c.md)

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
      "definition_site": "00582510",
      "incomplete_value": false,
      "site": "00582510",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:a10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00582500",
      "incomplete_value": false,
      "site": "00582500",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:780:8"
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
      "00582510",
      "DATA",
      [
        "storage",
        "00c6d780",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00582510",
      "DATA",
      [
        "storage",
        "00c6da10",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005824fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/005824f8.md#insn-005824fc)
- 新版 [`0058250c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582508.md#insn-0058250c)

~~~diff
- 005824fc ["COPY", "tmp:0:8", ["const:780:8"]]
- 005824fc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005824fc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005824fc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058250c ["COPY", "tmp:0:8", ["const:a10:8"]]
+ 0058250c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058250c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058250c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005824fc bytes 08011e91
+ 0058250c bytes 08412891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c76dbc9b845ed3d25a6fbb55a1da9c7f"></a>

### [`00582508`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/00582508.md) → [`00582518`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582518.md) FUN_00582518

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`0058ac1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058ac1c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0058ac2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ac2c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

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
      "definition_site": "00582530",
      "incomplete_value": false,
      "site": "00582530",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:a10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00582520",
      "incomplete_value": false,
      "site": "00582520",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:780:8"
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
      "00582530",
      "DATA",
      [
        "storage",
        "00c6d780",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00582530",
      "DATA",
      [
        "storage",
        "00c6da10",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00582518`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/00582508.md#insn-00582518) · [`00582524`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/00582508.md#insn-00582524)
- 新版 [`00582528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582518.md#insn-00582528) · [`00582534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582518.md#insn-00582534)

~~~diff
- 00582518 ["COPY", "tmp:0:8", ["const:780:8"]]
- 00582518 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00582518 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00582518 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00582528 ["COPY", "tmp:0:8", ["const:a10:8"]]
+ 00582528 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00582528 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00582528 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00582518 bytes 08011e91
+ 00582528 bytes 08412891
- 00582524 ["INT_ADD", "register:40f0:8", ["const:582524:8", "const:4:8"]]
- 00582524 ["CALL", null, ["callee:0058ac2c:8"]]
+ 00582534 ["INT_ADD", "register:40f0:8", ["const:582534:8", "const:4:8"]]
+ 00582534 ["CALL", null, ["callee:0058ac2c:8"]]
- 00582524 bytes be210094
+ 00582534 bytes be210094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-811ed6208190264db0f762a63fd74221"></a>

### [`00582538`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/00582538.md) → [`00582548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582548.md) FUN_00582548

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 9件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`00589bb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589bb8.md) [`00589f48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589f48.md) [`0058a028`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058a028.md)
- 新版 呼出元 0件  · 呼出先 9件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`00589bc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bc8.md) [`00589f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589f58.md) [`0058a038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a038.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.56% / 新版 97.56%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00582624",
      "incomplete_value": false,
      "site": "00582630",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:840:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00582614",
      "incomplete_value": false,
      "site": "00582620",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:5b0:8"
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
      "00582630",
      "DATA",
      [
        "storage",
        "00c6d5b0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00582630",
      "DATA",
      [
        "storage",
        "00c6d840",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00582568`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/00582538.md#insn-00582568) · [`00582580`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/00582538.md#insn-00582580) · [`00582588`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/00582538.md#insn-00582588)
- 新版 [`00582578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582548.md#insn-00582578) · [`00582590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582548.md#insn-00582590) · [`00582598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582548.md#insn-00582598)

~~~diff
- 00582568 ["INT_ADD", "register:40f0:8", ["const:582568:8", "const:4:8"]]
- 00582568 ["CALL", null, ["callee:005891dc:8"]]
+ 00582578 ["INT_ADD", "register:40f0:8", ["const:582578:8", "const:4:8"]]
+ 00582578 ["CALL", null, ["callee:005891dc:8"]]
- 00582568 bytes 191b0094
+ 00582578 bytes 191b0094
- 00582580 ["INT_ADD", "register:40f0:8", ["const:582580:8", "const:4:8"]]
- 00582580 ["CALL", null, ["callee:0058a038:8"]]
+ 00582590 ["INT_ADD", "register:40f0:8", ["const:582590:8", "const:4:8"]]
+ 00582590 ["CALL", null, ["callee:0058a038:8"]]
- 00582580 bytes aa1e0094
+ 00582590 bytes aa1e0094
- 00582588 ["INT_ADD", "register:40f0:8", ["const:582588:8", "const:4:8"]]
- 00582588 ["CALL", null, ["callee:00589bc8:8"]]
+ 00582598 ["INT_ADD", "register:40f0:8", ["const:582598:8", "const:4:8"]]
+ 00582598 ["CALL", null, ["callee:00589bc8:8"]]
- 00582588 bytes 8c1d0094
+ 00582598 bytes 8c1d0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-870ecdadfc3e047cdce0f76625b292bf"></a>

### [`005826c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/005826c0.md) → [`005826d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/005826d0.md) FUN_005826d0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 9件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`00589bb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589bb8.md) [`00589f48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589f48.md) [`0058a0d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058a0d0.md)
- 新版 呼出元 0件  · 呼出先 9件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`00589bc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bc8.md) [`00589f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589f58.md) [`0058a0e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a0e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.65% / 新版 97.65%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005827b4",
      "incomplete_value": false,
      "site": "005827c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:840:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005827a4",
      "incomplete_value": false,
      "site": "005827b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:5b0:8"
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
      "005827c0",
      "DATA",
      [
        "storage",
        "00c6d5b0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005827c0",
      "DATA",
      [
        "storage",
        "00c6d840",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005826f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/005826c0.md#insn-005826f4) · [`0058270c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/005826c0.md#insn-0058270c) · [`00582714`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/005826c0.md#insn-00582714)
- 新版 [`00582704`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/005826d0.md#insn-00582704) · [`0058271c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/005826d0.md#insn-0058271c) · [`00582724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/005826d0.md#insn-00582724)

~~~diff
- 005826f4 ["INT_ADD", "register:40f0:8", ["const:5826f4:8", "const:4:8"]]
- 005826f4 ["CALL", null, ["callee:005891dc:8"]]
+ 00582704 ["INT_ADD", "register:40f0:8", ["const:582704:8", "const:4:8"]]
+ 00582704 ["CALL", null, ["callee:005891dc:8"]]
- 005826f4 bytes b61a0094
+ 00582704 bytes b61a0094
- 0058270c ["INT_ADD", "register:40f0:8", ["const:58270c:8", "const:4:8"]]
- 0058270c ["CALL", null, ["callee:0058a0e0:8"]]
+ 0058271c ["INT_ADD", "register:40f0:8", ["const:58271c:8", "const:4:8"]]
+ 0058271c ["CALL", null, ["callee:0058a0e0:8"]]
- 0058270c bytes 711e0094
+ 0058271c bytes 711e0094
- 00582714 ["INT_ADD", "register:40f0:8", ["const:582714:8", "const:4:8"]]
- 00582714 ["CALL", null, ["callee:00589bc8:8"]]
+ 00582724 ["INT_ADD", "register:40f0:8", ["const:582724:8", "const:4:8"]]
+ 00582724 ["CALL", null, ["callee:00589bc8:8"]]
- 00582714 bytes 291d0094
+ 00582724 bytes 291d0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ceecf693895735352ff29d673730439d"></a>

### [`00582854`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/00582854.md) → [`00582864`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582864.md) FUN_00582864

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 9件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`00589bb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589bb8.md) [`00589f48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589f48.md) [`0058a0d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058a0d0.md)
- 新版 呼出元 0件  · 呼出先 9件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`00589bc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bc8.md) [`00589f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589f58.md) [`0058a0e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a0e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.47% / 新版 97.47%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00582934",
      "incomplete_value": false,
      "site": "00582940",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:840:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00582924",
      "incomplete_value": false,
      "site": "00582930",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:5b0:8"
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
      "00582940",
      "DATA",
      [
        "storage",
        "00c6d5b0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00582940",
      "DATA",
      [
        "storage",
        "00c6d840",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00582888`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/00582854.md#insn-00582888) · [`005828a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/00582854.md#insn-005828a0) · [`005828a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/00582854.md#insn-005828a8)
- 新版 [`00582898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582864.md#insn-00582898) · [`005828b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582864.md#insn-005828b0) · [`005828b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582864.md#insn-005828b8)

~~~diff
- 00582888 ["INT_ADD", "register:40f0:8", ["const:582888:8", "const:4:8"]]
- 00582888 ["CALL", null, ["callee:005891dc:8"]]
+ 00582898 ["INT_ADD", "register:40f0:8", ["const:582898:8", "const:4:8"]]
+ 00582898 ["CALL", null, ["callee:005891dc:8"]]
- 00582888 bytes 511a0094
+ 00582898 bytes 511a0094
- 005828a0 ["INT_ADD", "register:40f0:8", ["const:5828a0:8", "const:4:8"]]
- 005828a0 ["CALL", null, ["callee:0058a0e0:8"]]
+ 005828b0 ["INT_ADD", "register:40f0:8", ["const:5828b0:8", "const:4:8"]]
+ 005828b0 ["CALL", null, ["callee:0058a0e0:8"]]
- 005828a0 bytes 0c1e0094
+ 005828b0 bytes 0c1e0094
- 005828a8 ["INT_ADD", "register:40f0:8", ["const:5828a8:8", "const:4:8"]]
- 005828a8 ["CALL", null, ["callee:00589bc8:8"]]
+ 005828b8 ["INT_ADD", "register:40f0:8", ["const:5828b8:8", "const:4:8"]]
+ 005828b8 ["CALL", null, ["callee:00589bc8:8"]]
- 005828a8 bytes c41c0094
+ 005828b8 bytes c41c0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0b54139884dcc628b3c9bfecee9b9584"></a>

### [`005829d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/005829d0.md) → [`005829e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/005829e0.md) FUN_005829e0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`00589bb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589bb8.md) [`00589f48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589f48.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`00589bc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bc8.md) [`00589f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589f58.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.36% / 新版 96.36%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00582a70",
      "incomplete_value": false,
      "site": "00582a7c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:840:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00582a60",
      "incomplete_value": false,
      "site": "00582a6c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:5b0:8"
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
      "00582a7c",
      "DATA",
      [
        "storage",
        "00c6d5b0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00582a7c",
      "DATA",
      [
        "storage",
        "00c6d840",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005829ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/005829d0.md#insn-005829ec) · [`005829f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/005829d0.md#insn-005829f8) · [`00582a0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/005829d0.md#insn-00582a0c)
- 新版 [`005829fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/005829e0.md#insn-005829fc) · [`00582a08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/005829e0.md#insn-00582a08) · [`00582a1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/005829e0.md#insn-00582a1c)

~~~diff
- 005829ec ["INT_ADD", "register:40f0:8", ["const:5829ec:8", "const:4:8"]]
- 005829ec ["CALL", null, ["callee:005891dc:8"]]
+ 005829fc ["INT_ADD", "register:40f0:8", ["const:5829fc:8", "const:4:8"]]
+ 005829fc ["CALL", null, ["callee:005891dc:8"]]
- 005829ec bytes f8190094
+ 005829fc bytes f8190094
- 005829f8 ["INT_ADD", "register:40f0:8", ["const:5829f8:8", "const:4:8"]]
- 005829f8 ["CALL", null, ["callee:00589bc8:8"]]
+ 00582a08 ["INT_ADD", "register:40f0:8", ["const:582a08:8", "const:4:8"]]
+ 00582a08 ["CALL", null, ["callee:00589bc8:8"]]
- 005829f8 bytes 701c0094
+ 00582a08 bytes 701c0094
- 00582a0c ["INT_ADD", "register:40f0:8", ["const:582a0c:8", "const:4:8"]]
- 00582a0c ["CALL", null, ["callee:00497ba4:8"]]
+ 00582a1c ["INT_ADD", "register:40f0:8", ["const:582a1c:8", "const:4:8"]]
+ 00582a1c ["CALL", null, ["callee:00497ba4:8"]]
- 00582a0c bytes 6254fc97
+ 00582a1c bytes 6254fc97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aef761271e59e0ef251c4c51943c6a81"></a>

### [`00582ad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/00582ad8.md) → [`00582ae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582ae8.md) FUN_00582ae8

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
      "definition_site": "00582af8",
      "incomplete_value": false,
      "site": "00582b00",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:a78:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00582ae8",
      "incomplete_value": false,
      "site": "00582af0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:7e8:8"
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
      "00582b00",
      "DATA",
      [
        "storage",
        "00c6d7e8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00582b00",
      "DATA",
      [
        "storage",
        "00c6da78",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00582ae8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/00582ad8.md#insn-00582ae8) · [`00582af4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/00582ad8.md#insn-00582af4)
- 新版 [`00582af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582ae8.md#insn-00582af8) · [`00582b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582ae8.md#insn-00582b04)

~~~diff
- 00582ae8 ["COPY", "tmp:0:8", ["const:7e8:8"]]
- 00582ae8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00582ae8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00582ae8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00582af8 ["COPY", "tmp:0:8", ["const:a78:8"]]
+ 00582af8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00582af8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00582af8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00582ae8 bytes 08a11f91
+ 00582af8 bytes 08e12991
- 00582af4 ["INT_ADD", "register:40f0:8", ["const:582af4:8", "const:4:8"]]
- 00582af4 ["CALL", null, ["callee:00c591d0:8"]]
+ 00582b04 ["INT_ADD", "register:40f0:8", ["const:582b04:8", "const:4:8"]]
+ 00582b04 ["CALL", null, ["callee:00c591d0:8"]]
- 00582af4 bytes 13591b94
+ 00582b04 bytes b3591b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0be568e899ca46e59deddea5f4e5f56e"></a>

### [`00582b18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/00582b18.md) → [`00582b28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582b28.md) FUN_00582b28

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00581d94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00581/00581d94.md) · 呼出先 3件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59e90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59e90.md)
- 新版 呼出元 1件 [`00581da4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581da4.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a120.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.70% / 新版 97.70%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00582b58",
      "incomplete_value": false,
      "site": "00582b58",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:ac8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00582b48",
      "incomplete_value": false,
      "site": "00582b48",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:838:8"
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
      "00582b58",
      "DATA",
      [
        "storage",
        "00c6d838",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00582b58",
      "DATA",
      [
        "storage",
        "00c6dac8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00582b38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/00582b18.md#insn-00582b38) · [`00582b80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/00582b18.md#insn-00582b80) · [`00582bb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/00582b18.md#insn-00582bb4)
- 新版 [`00582b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582b28.md#insn-00582b48) · [`00582b90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582b28.md#insn-00582b90) · [`00582bc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582b28.md#insn-00582bc4)

~~~diff
- 00582b38 ["COPY", "tmp:0:8", ["const:838:8"]]
- 00582b38 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00582b38 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00582b38 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00582b48 ["COPY", "tmp:0:8", ["const:ac8:8"]]
+ 00582b48 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00582b48 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00582b48 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00582b38 bytes 29e12091
+ 00582b48 bytes 29212b91
- 00582b80 ["INT_ADD", "register:40f0:8", ["const:582b80:8", "const:4:8"]]
- 00582b80 ["CALL", null, ["callee:00c5a120:8"]]
+ 00582b90 ["INT_ADD", "register:40f0:8", ["const:582b90:8", "const:4:8"]]
+ 00582b90 ["CALL", null, ["callee:00c5a120:8"]]
- 00582b80 bytes c45c1b94
+ 00582b90 bytes 645d1b94
- 00582bb4 ["INT_ADD", "register:40f0:8", ["const:582bb4:8", "const:4:8"]]
- 00582bb4 ["CALL", null, ["callee:00c5a120:8"]]
+ 00582bc4 ["INT_ADD", "register:40f0:8", ["const:582bc4:8", "const:4:8"]]
+ 00582bc4 ["CALL", null, ["callee:00c5a120:8"]]
- 00582bb4 bytes b75c1b94
+ 00582bc4 bytes 575d1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6fa7e386e6a2f2613999d3e56d4b4e06"></a>

### [`00582cd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/00582cd0.md) → [`00582ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582ce0.md) FUN_00582ce0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00582cf0",
      "incomplete_value": false,
      "site": "00582cf0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:ac8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00582ce0",
      "incomplete_value": false,
      "site": "00582ce0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:838:8"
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
      "00582cf0",
      "DATA",
      [
        "storage",
        "00c6d838",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00582cf0",
      "DATA",
      [
        "storage",
        "00c6dac8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00582cdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/00582cd0.md#insn-00582cdc)
- 新版 [`00582cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582ce0.md#insn-00582cec)

~~~diff
- 00582cdc ["COPY", "tmp:0:8", ["const:838:8"]]
- 00582cdc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00582cdc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00582cdc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00582cec ["COPY", "tmp:0:8", ["const:ac8:8"]]
+ 00582cec ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00582cec ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00582cec ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00582cdc bytes 29e12091
+ 00582cec bytes 29212b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dd0e738436025f6b0fe8642fc37bfe93"></a>

### [`00582cf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/00582cf8.md) → [`00582d08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582d08.md) FUN_00582d08

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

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
      "definition_site": "00582d14",
      "incomplete_value": false,
      "site": "00582d14",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:ac8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00582d04",
      "incomplete_value": false,
      "site": "00582d04",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:838:8"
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
      "00582d14",
      "DATA",
      [
        "storage",
        "00c6d838",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00582d14",
      "DATA",
      [
        "storage",
        "00c6dac8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00582d00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/00582cf8.md#insn-00582d00) · [`00582d28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/00582cf8.md#insn-00582d28)
- 新版 [`00582d10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582d08.md#insn-00582d10) · [`00582d38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582d08.md#insn-00582d38)

~~~diff
- 00582d00 ["COPY", "tmp:0:8", ["const:838:8"]]
- 00582d00 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00582d00 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00582d00 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00582d10 ["COPY", "tmp:0:8", ["const:ac8:8"]]
+ 00582d10 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00582d10 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00582d10 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00582d00 bytes 29e12091
+ 00582d10 bytes 29212b91
- 00582d28 ["COPY", "register:0:8", ["register:4048:8"]]
- 00582d28 ["INT_ADD", "register:40f0:8", ["const:582d28:8", "const:4:8"]]
- 00582d28 ["CALLIND", null, ["register:0:8"]]
+ 00582d38 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00582d38 ["INT_ADD", "register:40f0:8", ["const:582d38:8", "const:4:8"]]
+ 00582d38 ["CALLIND", null, ["register:0:8"]]
- 00582d28 bytes 20013fd6
+ 00582d38 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-64deda9d3d01451cc95066453acd42d1"></a>

### [`00582ff0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/00582ff0.md) → [`00583000`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583000.md) FUN_00583000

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
      "definition_site": "00583004",
      "incomplete_value": false,
      "site": "00583008",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:b20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00582ff4",
      "incomplete_value": false,
      "site": "00582ff8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:890:8"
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
      "00583008",
      "DATA",
      [
        "storage",
        "00c6d890",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00583008",
      "DATA",
      [
        "storage",
        "00c6db20",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00582ff4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/00582ff0.md#insn-00582ff4)
- 新版 [`00583004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583000.md#insn-00583004)

~~~diff
- 00582ff4 ["COPY", "tmp:0:8", ["const:890:8"]]
- 00582ff4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00582ff4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00582ff4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00583004 ["COPY", "tmp:0:8", ["const:b20:8"]]
+ 00583004 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00583004 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00583004 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00582ff4 bytes 08412291
+ 00583004 bytes 08812c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-550e04ef7df0c243303068ebdaa84b6f"></a>

### [`00583000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/00583000.md) → [`00583010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583010.md) FUN_00583010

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
      "definition_site": "00583020",
      "incomplete_value": false,
      "site": "00583028",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:b20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00583010",
      "incomplete_value": false,
      "site": "00583018",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:890:8"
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
      "00583028",
      "DATA",
      [
        "storage",
        "00c6d890",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00583028",
      "DATA",
      [
        "storage",
        "00c6db20",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00583010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/00583000.md#insn-00583010) · [`0058301c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/00583000.md#insn-0058301c)
- 新版 [`00583020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583010.md#insn-00583020) · [`0058302c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583010.md#insn-0058302c)

~~~diff
- 00583010 ["COPY", "tmp:0:8", ["const:890:8"]]
- 00583010 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00583010 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00583010 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00583020 ["COPY", "tmp:0:8", ["const:b20:8"]]
+ 00583020 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00583020 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00583020 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00583010 bytes 08412291
+ 00583020 bytes 08812c91
- 0058301c ["INT_ADD", "register:40f0:8", ["const:58301c:8", "const:4:8"]]
- 0058301c ["CALL", null, ["callee:00c591d0:8"]]
+ 0058302c ["INT_ADD", "register:40f0:8", ["const:58302c:8", "const:4:8"]]
+ 0058302c ["CALL", null, ["callee:00c591d0:8"]]
- 0058301c bytes c9571b94
+ 0058302c bytes 69581b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6dc1ee5b75eb9964b07f39071e80d7d4"></a>

### [`00583040`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/00583040.md) → [`00583050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583050.md) FUN_00583050

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00581e08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00581/00581e08.md) · 呼出先 4件 [`004bcd60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bc/004bcd60.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59f30.md)
- 新版 呼出元 1件 [`00581e18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581e18.md) · 呼出先 4件 [`004bcd70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bcd70.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a1c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a1c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.53% / 新版 92.53%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 5件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00583088",
      "incomplete_value": false,
      "site": "00583088",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:b70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00583078",
      "incomplete_value": false,
      "site": "00583078",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:8e0:8"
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
      "definition_site": "005830b8",
      "incomplete_value": true,
      "site": "005830b8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:a24:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005830a8",
      "incomplete_value": true,
      "site": "005830a8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:aaf:8"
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
      "definition_site": "00583174",
      "incomplete_value": true,
      "site": "00583174",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2a2000:8"
              ],
              [
                "leaf",
                "const:12c:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00583164",
      "incomplete_value": true,
      "site": "00583164",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2a2000:8"
              ],
              [
                "leaf",
                "const:1b7:8"
              ]
            ]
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
      "00583088",
      "DATA",
      [
        "storage",
        "00c6d8e0",
        null,
        "undefined *"
      ]
    ],
    [
      "005830a8",
      "READ",
      [
        "storage",
        "002a7aaf",
        null,
        "string"
      ]
    ],
    [
      "00583160",
      "READ",
      [
        "storage",
        "002a21b7",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00583088",
      "DATA",
      [
        "storage",
        "00c6db70",
        null,
        "undefined *"
      ]
    ],
    [
      "005830a8",
      "READ",
      [
        "storage",
        "002a7a24",
        null,
        "string"
      ]
    ],
    [
      "00583160",
      "READ",
      [
        "storage",
        "002a212c",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058306c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/00583040.md#insn-0058306c) · [`00583090`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/00583040.md#insn-00583090) · [`005830bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/00583040.md#insn-005830bc)
- 新版 [`0058307c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583050.md#insn-0058307c) · [`005830a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583050.md#insn-005830a0) · [`005830cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583050.md#insn-005830cc)

~~~diff
- 0058306c ["COPY", "tmp:0:8", ["const:8e0:8"]]
- 0058306c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0058306c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0058306c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0058307c ["COPY", "tmp:0:8", ["const:b70:8"]]
+ 0058307c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0058307c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0058307c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0058306c bytes 29812391
+ 0058307c bytes 29c12d91
- 00583090 ["COPY", "tmp:0:8", ["const:aaf:8"]]
- 00583090 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00583090 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00583090 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005830a0 ["COPY", "tmp:0:8", ["const:a24:8"]]
+ 005830a0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005830a0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005830a0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00583090 bytes 29bd2a91
+ 005830a0 bytes 29912891
- 005830bc ["INT_ADD", "register:40f0:8", ["const:5830bc:8", "const:4:8"]]
- 005830bc ["CALL", null, ["callee:00c5a1c0:8"]]
+ 005830cc ["INT_ADD", "register:40f0:8", ["const:5830cc:8", "const:4:8"]]
+ 005830cc ["CALL", null, ["callee:00c5a1c0:8"]]
- 005830bc bytes 9d5b1b94
+ 005830cc bytes 3d5c1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b6c2a16ee1311b211210f9d8468dcab4"></a>

### [`0058335c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/0058335c.md) → [`0058336c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/0058336c.md) FUN_0058336c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0058337c",
      "incomplete_value": false,
      "site": "0058337c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:b70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058336c",
      "incomplete_value": false,
      "site": "0058336c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:8e0:8"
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
      "0058337c",
      "DATA",
      [
        "storage",
        "00c6d8e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0058337c",
      "DATA",
      [
        "storage",
        "00c6db70",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00583368`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/0058335c.md#insn-00583368)
- 新版 [`00583378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/0058336c.md#insn-00583378)

~~~diff
- 00583368 ["COPY", "tmp:0:8", ["const:8e0:8"]]
- 00583368 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00583368 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00583368 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00583378 ["COPY", "tmp:0:8", ["const:b70:8"]]
+ 00583378 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00583378 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00583378 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00583368 bytes 29812391
+ 00583378 bytes 29c12d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b6dcd86a41904117be6539918751f436"></a>

### [`00583384`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/00583384.md) → [`00583394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583394.md) FUN_00583394

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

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
      "definition_site": "005833a0",
      "incomplete_value": false,
      "site": "005833a0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:b70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00583390",
      "incomplete_value": false,
      "site": "00583390",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:8e0:8"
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
      "005833a0",
      "DATA",
      [
        "storage",
        "00c6d8e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005833a0",
      "DATA",
      [
        "storage",
        "00c6db70",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058338c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/00583384.md#insn-0058338c) · [`005833b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/00583384.md#insn-005833b4)
- 新版 [`0058339c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583394.md#insn-0058339c) · [`005833c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583394.md#insn-005833c4)

~~~diff
- 0058338c ["COPY", "tmp:0:8", ["const:8e0:8"]]
- 0058338c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0058338c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0058338c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0058339c ["COPY", "tmp:0:8", ["const:b70:8"]]
+ 0058339c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0058339c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0058339c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0058338c bytes 29812391
+ 0058339c bytes 29c12d91
- 005833b4 ["COPY", "register:0:8", ["register:4048:8"]]
- 005833b4 ["INT_ADD", "register:40f0:8", ["const:5833b4:8", "const:4:8"]]
- 005833b4 ["CALLIND", null, ["register:0:8"]]
+ 005833c4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005833c4 ["INT_ADD", "register:40f0:8", ["const:5833c4:8", "const:4:8"]]
+ 005833c4 ["CALLIND", null, ["register:0:8"]]
- 005833b4 bytes 20013fd6
+ 005833c4 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5c0cc091ed37480282348da006673b2d"></a>

### [`00583818`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/00583818.md) → [`00583828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583828.md) FUN_00583828

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00583980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/00583980.md) · 呼出先 1件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md)
- 新版 呼出元 1件 [`00583990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583990.md) · 呼出先 1件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md)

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
      "definition_site": "00583848",
      "incomplete_value": false,
      "site": "00583848",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:bf8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00583838",
      "incomplete_value": false,
      "site": "00583838",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:968:8"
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
      "00583848",
      "DATA",
      [
        "storage",
        "00c6d968",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00583848",
      "DATA",
      [
        "storage",
        "00c6dbf8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00583830`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/00583818.md#insn-00583830) · [`00583874`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/00583818.md#insn-00583874) · [`005838a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/00583818.md#insn-005838a0)
- 新版 [`00583840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583828.md#insn-00583840) · [`00583884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583828.md#insn-00583884) · [`005838b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583828.md#insn-005838b0)

~~~diff
- 00583830 ["COPY", "tmp:0:8", ["const:968:8"]]
- 00583830 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00583830 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00583830 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00583840 ["COPY", "tmp:0:8", ["const:bf8:8"]]
+ 00583840 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00583840 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00583840 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00583830 bytes 08a12591
+ 00583840 bytes 08e12f91
- 00583874 ["INT_ADD", "register:40f0:8", ["const:583874:8", "const:4:8"]]
- 00583874 ["CALL", null, ["callee:0043be90:8"]]
+ 00583884 ["INT_ADD", "register:40f0:8", ["const:583884:8", "const:4:8"]]
+ 00583884 ["CALL", null, ["callee:0043be90:8"]]
- 00583874 bytes 83e1fa97
+ 00583884 bytes 83e1fa97
- 005838a0 ["INT_ADD", "register:40f0:8", ["const:5838a0:8", "const:4:8"]]
- 005838a0 ["CALL", null, ["callee:0043be90:8"]]
+ 005838b0 ["INT_ADD", "register:40f0:8", ["const:5838b0:8", "const:4:8"]]
+ 005838b0 ["CALL", null, ["callee:0043be90:8"]]
- 005838a0 bytes 78e1fa97
+ 005838b0 bytes 78e1fa97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e1d2487d58b310a75c9357b3a903cfec"></a>

### [`00583980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/00583980.md) → [`00583990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583990.md) FUN_00583990

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00562090`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00562/00562090.md) · 呼出先 2件 [`00583818`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/00583818.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`005620a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/005620a0.md) · 呼出先 2件 [`00583828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583828.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.75% / 新版 93.75%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005839cc",
      "incomplete_value": false,
      "site": "005839d8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:d38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005839bc",
      "incomplete_value": false,
      "site": "005839c8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:aa8:8"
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
      "005839d8",
      "DATA",
      [
        "storage",
        "00c6daa8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005839d8",
      "DATA",
      [
        "storage",
        "00c6dd38",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005839b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/00583980.md#insn-005839b0) · [`005839bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/00583980.md#insn-005839bc) · [`005839e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/00583980.md#insn-005839e0)
- 新版 [`005839c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583990.md#insn-005839c0) · [`005839cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583990.md#insn-005839cc) · [`005839f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583990.md#insn-005839f0)

~~~diff
- 005839b0 ["INT_ADD", "register:40f0:8", ["const:5839b0:8", "const:4:8"]]
- 005839b0 ["CALL", null, ["callee:00c591c0:8"]]
+ 005839c0 ["INT_ADD", "register:40f0:8", ["const:5839c0:8", "const:4:8"]]
+ 005839c0 ["CALL", null, ["callee:00c591c0:8"]]
- 005839b0 bytes 60551b94
+ 005839c0 bytes 00561b94
- 005839bc ["COPY", "tmp:0:8", ["const:aa8:8"]]
- 005839bc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005839bc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005839bc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005839cc ["COPY", "tmp:0:8", ["const:d38:8"]]
+ 005839cc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005839cc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005839cc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005839bc bytes 08a12a91
+ 005839cc bytes 08e13491
- 005839e0 ["INT_ADD", "register:40f0:8", ["const:5839e0:8", "const:4:8"]]
- 005839e0 ["CALL", null, ["callee:00583828:8"]]
+ 005839f0 ["INT_ADD", "register:40f0:8", ["const:5839f0:8", "const:4:8"]]
+ 005839f0 ["CALL", null, ["callee:00583828:8"]]
- 005839e0 bytes 8effff97
+ 005839f0 bytes 8effff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f8e192bd32641058851d6049feab2406"></a>

### [`00583c0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/00583c0c.md) → [`00583c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583c1c.md) FUN_00583c1c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00583c04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/00583c04.md) [`00584c98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00584/00584c98.md) · 呼出先 25件 [`00576618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/00576618.md) [`00584138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00584/00584138.md) [`00587488`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587488.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md)
- 新版 呼出元 2件 [`00583c14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583c14.md) [`00584ca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584ca8.md) · 呼出先 25件 [`00576628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576628.md) [`00584148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584148.md) [`00587498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587498.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.13% / 新版 95.13%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00583cb0",
      "incomplete_value": true,
      "site": "00583cc0",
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
      "definition_site": "00583ca0",
      "incomplete_value": true,
      "site": "00583cb0",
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
    "ordinal": 23,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00583cb0",
      "incomplete_value": true,
      "site": "00583cc0",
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
      "definition_site": "00583ca0",
      "incomplete_value": true,
      "site": "00583cb0",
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
    "ordinal": 24,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00583cc8",
      "incomplete_value": true,
      "site": "00583cc8",
      "value": [
        "LOAD",
        "8",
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
                "const:5d:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00583cb8",
      "incomplete_value": true,
      "site": "00583cb8",
      "value": [
        "LOAD",
        "8",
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
                "const:5d:8"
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
      "00583c74",
      "READ",
      [
        "storage",
        "002ad980",
        null,
        "string"
      ]
    ],
    [
      "00583c7c",
      "READ",
      [
        "storage",
        "002ad986",
        null,
        "string"
      ]
    ],
    [
      "00583cb0",
      "READ",
      [
        "storage",
        "002a445a",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00583c74",
      "READ",
      [
        "storage",
        "002ad8f5",
        null,
        "string"
      ]
    ],
    [
      "00583c7c",
      "READ",
      [
        "storage",
        "002ad8fb",
        null,
        "string"
      ]
    ],
    [
      "00583cb0",
      "READ",
      [
        "storage",
        "002a43cf",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00583fa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/00583c0c.md#insn-00583fa0) · [`00583c4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/00583c0c.md#insn-00583c4c) · [`00583c54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/00583c0c.md#insn-00583c54)
- 新版 [`00583fb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583c1c.md#insn-00583fb0) · [`00583c5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583c1c.md#insn-00583c5c) · [`00583c64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583c1c.md#insn-00583c64)

~~~diff
- 00583fa0 ["INT_ADD", "register:40f0:8", ["const:583fa0:8", "const:4:8"]]
- 00583fa0 ["CALL", null, ["callee:00587498:8"]]
+ 00583fb0 ["INT_ADD", "register:40f0:8", ["const:583fb0:8", "const:4:8"]]
+ 00583fb0 ["CALL", null, ["callee:00587498:8"]]
- 00583fa0 bytes 3a0d0094
+ 00583fb0 bytes 3a0d0094
- 00583c4c ["INT_ADD", "register:40f0:8", ["const:583c4c:8", "const:4:8"]]
- 00583c4c ["CALL", null, ["callee:005891dc:8"]]
+ 00583c5c ["INT_ADD", "register:40f0:8", ["const:583c5c:8", "const:4:8"]]
+ 00583c5c ["CALL", null, ["callee:005891dc:8"]]
- 00583c4c bytes 60150094
+ 00583c5c bytes 60150094
- 00583c54 ["INT_ADD", "register:40f0:8", ["const:583c54:8", "const:4:8"]]
- 00583c54 ["CALL", null, ["callee:005894cc:8"]]
+ 00583c64 ["INT_ADD", "register:40f0:8", ["const:583c64:8", "const:4:8"]]
+ 00583c64 ["CALL", null, ["callee:005894cc:8"]]
- 00583c54 bytes 1a160094
+ 00583c64 bytes 1a160094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-57831a05d8e80288cd08a00f09f0f7a7"></a>

### [`00584138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00584/00584138.md) → [`00584148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584148.md) FUN_00584148

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00583c0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/00583c0c.md) [`0058450c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00584/0058450c.md) · 呼出先 7件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 2件 [`00583c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583c1c.md) [`0058451c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/0058451c.md) · 呼出先 7件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.90% / 新版 98.90%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005842bc",
      "incomplete_value": false,
      "site": "005842c4",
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
            "const:d5e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005842ac",
      "incomplete_value": false,
      "site": "005842b4",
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
            "const:de9:8"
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
      "definition_site": "00584320",
      "incomplete_value": false,
      "site": "00584328",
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
            "const:902:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00584310",
      "incomplete_value": false,
      "site": "00584318",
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
            "const:98d:8"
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
      "005842bc",
      "PARAM",
      [
        "storage",
        "002b0de9",
        null,
        "string"
      ]
    ],
    [
      "00584320",
      "PARAM",
      [
        "storage",
        "002ac98d",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "005842bc",
      "PARAM",
      [
        "storage",
        "002b0d5e",
        null,
        "string"
      ]
    ],
    [
      "00584320",
      "PARAM",
      [
        "storage",
        "002ac902",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005842b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00584/00584138.md#insn-005842b4) · [`00584318`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00584/00584138.md#insn-00584318) · [`005841d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00584/00584138.md#insn-005841d0)
- 新版 [`005842c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584148.md#insn-005842c4) · [`00584328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584148.md#insn-00584328) · [`005841e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584148.md#insn-005841e0)

~~~diff
- 005842b4 ["INT_ADD", "register:40f0:8", ["const:5842b4:8", "const:4:8"]]
- 005842b4 ["CALL", null, ["callee:00c592a0:8"]]
+ 005842c4 ["INT_ADD", "register:40f0:8", ["const:5842c4:8", "const:4:8"]]
+ 005842c4 ["CALL", null, ["callee:00c592a0:8"]]
- 005842b4 bytes 57531b94
+ 005842c4 bytes f7531b94
- 00584318 ["INT_ADD", "register:40f0:8", ["const:584318:8", "const:4:8"]]
- 00584318 ["CALL", null, ["callee:00c592a0:8"]]
+ 00584328 ["INT_ADD", "register:40f0:8", ["const:584328:8", "const:4:8"]]
+ 00584328 ["CALL", null, ["callee:00c592a0:8"]]
- 00584318 bytes 3e531b94
+ 00584328 bytes de531b94
- 005841d0 ["INT_ADD", "register:40f0:8", ["const:5841d0:8", "const:4:8"]]
- 005841d0 ["CALL", null, ["callee:00c591c0:8"]]
+ 005841e0 ["INT_ADD", "register:40f0:8", ["const:5841e0:8", "const:4:8"]]
+ 005841e0 ["CALL", null, ["callee:00c591c0:8"]]
- 005841d0 bytes 58531b94
+ 005841e0 bytes f8531b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c4afd0d99f42013652d4bc3a2567e83e"></a>

### [`0058450c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00584/0058450c.md) → [`0058451c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/0058451c.md) FUN_0058451c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00584504`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00584/00584504.md) · 呼出先 27件 [`00576618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/00576618.md) [`00584138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00584/00584138.md) [`00586b70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586b70.md) [`00586cd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586cd4.md) [`005875ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/005875ac.md)
- 新版 呼出元 1件 [`00584514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584514.md) · 呼出先 27件 [`00576628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576628.md) [`00584148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584148.md) [`00586b80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586b80.md) [`00586ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586ce4.md) [`005875bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005875bc.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 97.61% / 新版 97.61%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00584890",
      "incomplete_value": false,
      "site": "005848a0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca7000:8"
          ],
          [
            "leaf",
            "const:678:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00584880",
      "incomplete_value": false,
      "site": "00584890",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca7000:8"
          ],
          [
            "leaf",
            "const:3f8:8"
          ]
        ]
      ]
    },
    "ordinal": 33,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00584580",
      "READ",
      [
        "storage",
        "002ad980",
        null,
        "string"
      ]
    ],
    [
      "00584588",
      "READ",
      [
        "storage",
        "002ad986",
        null,
        "string"
      ]
    ],
    [
      "005845b0",
      "READ",
      [
        "storage",
        "002a445a",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00584580",
      "READ",
      [
        "storage",
        "002ad8f5",
        null,
        "string"
      ]
    ],
    [
      "00584588",
      "READ",
      [
        "storage",
        "002ad8fb",
        null,
        "string"
      ]
    ],
    [
      "005845b0",
      "READ",
      [
        "storage",
        "002a43cf",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00584880`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00584/0058450c.md#insn-00584880) · [`00584890`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00584/0058450c.md#insn-00584890) · [`00584558`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00584/0058450c.md#insn-00584558)
- 新版 [`00584890`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/0058451c.md#insn-00584890) · [`005848a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/0058451c.md#insn-005848a0) · [`00584568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/0058451c.md#insn-00584568)

~~~diff
- 00584880 ["COPY", "tmp:0:8", ["const:3f8:8"]]
- 00584880 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00584880 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00584880 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00584890 ["COPY", "tmp:0:8", ["const:678:8"]]
+ 00584890 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00584890 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00584890 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00584880 bytes 00e00f91
+ 00584890 bytes 00e01991
- 00584890 ["INT_ADD", "register:40f0:8", ["const:584890:8", "const:4:8"]]
- 00584890 ["CALL", null, ["callee:005875bc:8"]]
+ 005848a0 ["INT_ADD", "register:40f0:8", ["const:5848a0:8", "const:4:8"]]
+ 005848a0 ["CALL", null, ["callee:005875bc:8"]]
- 00584890 bytes 470b0094
+ 005848a0 bytes 470b0094
- 00584558 ["INT_ADD", "register:40f0:8", ["const:584558:8", "const:4:8"]]
- 00584558 ["CALL", null, ["callee:005891dc:8"]]
+ 00584568 ["INT_ADD", "register:40f0:8", ["const:584568:8", "const:4:8"]]
+ 00584568 ["CALL", null, ["callee:005891dc:8"]]
- 00584558 bytes 1d130094
+ 00584568 bytes 1d130094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8a406c6867116b385c4fa81612a1102a"></a>

### [`00584c98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00584/00584c98.md) → [`00584ca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584ca8.md) FUN_00584ca8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 14件 [`0045aa34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045aa34.md) [`00583c0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/00583c0c.md) [`005877c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/005877c8.md) [`00587828`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587828.md) [`00587bac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587bac.md)
- 新版 呼出元 0件  · 呼出先 14件 [`0045aa44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aa44.md) [`00583c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583c1c.md) [`005877d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005877d8.md) [`00587838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587838.md) [`00587bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587bbc.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.87% / 新版 94.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00584cec",
      "incomplete_value": false,
      "site": "00584cf4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:d88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00584cdc",
      "incomplete_value": false,
      "site": "00584ce4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:af8:8"
          ]
        ]
      ]
    },
    "ordinal": 14,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00584d18",
      "incomplete_value": false,
      "site": "00584d20",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:dd8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00584d08",
      "incomplete_value": false,
      "site": "00584d10",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:b48:8"
          ]
        ]
      ]
    },
    "ordinal": 16,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00584d88",
      "incomplete_value": false,
      "site": "00584d88",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:e20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00584d78",
      "incomplete_value": false,
      "site": "00584d78",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:b90:8"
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
      "00584cf4",
      "DATA",
      [
        "storage",
        "00c6daf8",
        null,
        "pointer"
      ]
    ],
    [
      "00584d20",
      "DATA",
      [
        "storage",
        "00c6db48",
        null,
        "pointer"
      ]
    ],
    [
      "00584d88",
      "DATA",
      [
        "storage",
        "00c6db90",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00584cf4",
      "DATA",
      [
        "storage",
        "00c6dd88",
        null,
        "pointer"
      ]
    ],
    [
      "00584d20",
      "DATA",
      [
        "storage",
        "00c6ddd8",
        null,
        "pointer"
      ]
    ],
    [
      "00584d88",
      "DATA",
      [
        "storage",
        "00c6de20",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00584d68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00584/00584c98.md#insn-00584d68) · [`00584cd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00584/00584c98.md#insn-00584cd0) · [`00584cdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00584/00584c98.md#insn-00584cdc)
- 新版 [`00584d78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584ca8.md#insn-00584d78) · [`00584ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584ca8.md#insn-00584ce0) · [`00584cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584ca8.md#insn-00584cec)

~~~diff
- 00584d68 ["INT_ADD", "register:40f0:8", ["const:584d68:8", "const:4:8"]]
- 00584d68 ["CALL", null, ["callee:00c54ff0:8"]]
+ 00584d78 ["INT_ADD", "register:40f0:8", ["const:584d78:8", "const:4:8"]]
+ 00584d78 ["CALL", null, ["callee:00c54ff0:8"]]
- 00584d68 bytes fe3f1b94
+ 00584d78 bytes 9e401b94
- 00584cd0 ["INT_ADD", "register:40f0:8", ["const:584cd0:8", "const:4:8"]]
- 00584cd0 ["CALL", null, ["callee:00c591c0:8"]]
+ 00584ce0 ["INT_ADD", "register:40f0:8", ["const:584ce0:8", "const:4:8"]]
+ 00584ce0 ["CALL", null, ["callee:00c591c0:8"]]
- 00584cd0 bytes 98501b94
+ 00584ce0 bytes 38511b94
- 00584cdc ["COPY", "tmp:0:8", ["const:af8:8"]]
- 00584cdc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00584cdc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00584cdc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00584cec ["COPY", "tmp:0:8", ["const:d88:8"]]
+ 00584cec ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00584cec ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00584cec ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00584cdc bytes 08e12b91
+ 00584cec bytes 08213691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ba24bb3fd4d94275890357d36abf7042"></a>

### [`0058572c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00585/0058572c.md) → [`0058573c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/0058573c.md) FUN_0058573c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00585a2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00585/00585a2c.md) [`0058692c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/0058692c.md) · 呼出先 10件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`00494970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494970.md) [`00588274`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588274.md) [`005882c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/005882c4.md) [`00588454`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588454.md)
- 新版 呼出元 2件 [`00585a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585a3c.md) [`0058693c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/0058693c.md) · 呼出先 10件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00494980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494980.md) [`00588284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588284.md) [`005882d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/005882d4.md) [`00588464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588464.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 92.00% / 新版 92.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 2件, `call_argument_candidate` 2件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00585968",
      "incomplete_value": true,
      "site": "00585968",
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
            "const:660:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00585958",
      "incomplete_value": true,
      "site": "00585958",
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
            "const:3e0:8"
          ]
        ]
      ]
    },
    "ordinal": 19,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "0058576c",
      "incomplete_value": true,
      "site": "0058576c",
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
      "definition_site": "0058575c",
      "incomplete_value": true,
      "site": "0058575c",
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
      "definition_site": "005857fc",
      "incomplete_value": true,
      "site": "005857fc",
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
      "definition_site": "005857ec",
      "incomplete_value": true,
      "site": "005857ec",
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
    "ordinal": 8,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00585768",
      "READ",
      [
        "storage",
        "00ca7400",
        null,
        "undefined8"
      ]
    ],
    [
      "005857b0",
      "READ",
      [
        "storage",
        "00ca74b0",
        null,
        "undefined8"
      ]
    ],
    [
      "005857d4",
      "PARAM",
      [
        "storage",
        "00ca73f8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00585768",
      "READ",
      [
        "storage",
        "00ca7680",
        null,
        "undefined8"
      ]
    ],
    [
      "005857b0",
      "READ",
      [
        "storage",
        "00ca7730",
        null,
        "undefined8"
      ]
    ],
    [
      "005857d4",
      "PARAM",
      [
        "storage",
        "00ca7678",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005857bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00585/0058572c.md#insn-005857bc) · [`005857cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00585/0058572c.md#insn-005857cc) · [`00585874`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00585/0058572c.md#insn-00585874)
- 新版 [`005857cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/0058573c.md#insn-005857cc) · [`005857dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/0058573c.md#insn-005857dc) · [`00585884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/0058573c.md#insn-00585884)

~~~diff
- 005857bc ["COPY", "register:0:8", ["register:4040:8"]]
- 005857bc ["INT_ADD", "register:40f0:8", ["const:5857bc:8", "const:4:8"]]
- 005857bc ["CALLIND", null, ["register:0:8"]]
+ 005857cc ["COPY", "register:0:8", ["register:4040:8"]]
+ 005857cc ["INT_ADD", "register:40f0:8", ["const:5857cc:8", "const:4:8"]]
+ 005857cc ["CALLIND", null, ["register:0:8"]]
- 005857bc bytes 00013fd6
+ 005857cc bytes 00013fd6
- 005857cc ["INT_ADD", "register:40f0:8", ["const:5857cc:8", "const:4:8"]]
- 005857cc ["CALL", null, ["callee:00588464:8"]]
+ 005857dc ["INT_ADD", "register:40f0:8", ["const:5857dc:8", "const:4:8"]]
+ 005857dc ["CALL", null, ["callee:00588464:8"]]
- 005857cc bytes 220b0094
+ 005857dc bytes 220b0094
- 00585874 ["COPY", "tmp:0:8", ["const:4e6:8"]]
- 00585874 ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
- 00585874 ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
- 00585874 ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
+ 00585884 ["COPY", "tmp:0:8", ["const:3ce:8"]]
+ 00585884 ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
+ 00585884 ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
+ 00585884 ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
- 00585874 bytes 63981391
+ 00585884 bytes 63380f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5066f5fb0c0e51112843df74dfee0741"></a>

### [`00585a2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00585/00585a2c.md) → [`00585a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585a3c.md) Java_jp_co_ponos_battlecats_MyActivity_newResponse

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 17件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`0046d7f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d7f0.md) [`00494970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494970.md) [`0057e3f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057e3f0.md) [`00582170`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/00582170.md)
- 新版 呼出元 0件  · 呼出先 17件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`00494980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494980.md) [`0057e400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e400.md) [`00582180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582180.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_condition, store_destination, store_value

命令の説明率　旧版 97.75% / 新版 97.75%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `store_destination` 1件, `store_value` 1件

アドレスに依存する影響 `branch_value` 3件, `store_condition` 7件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00585b98",
      "incomplete_value": false,
      "site": "00585ba4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:840:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00585b88",
      "incomplete_value": false,
      "site": "00585b94",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:5b0:8"
          ]
        ]
      ]
    },
    "ordinal": 19,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00585f38",
      "incomplete_value": true,
      "site": "00585f38",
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
            "const:660:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00585f28",
      "incomplete_value": true,
      "site": "00585f28",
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
            "const:3e0:8"
          ]
        ]
      ]
    },
    "ordinal": 31,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00585a84",
      "incomplete_value": true,
      "site": "00585a84",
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
      "definition_site": "00585a74",
      "incomplete_value": true,
      "site": "00585a74",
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
      "00585a7c",
      "READ",
      [
        "storage",
        "00ca73e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00585ac8",
      "READ",
      [
        "storage",
        "00ca7438",
        null,
        "undefined8"
      ]
    ],
    [
      "00585ba4",
      "DATA",
      [
        "storage",
        "00c6d5b0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00585a7c",
      "READ",
      [
        "storage",
        "00ca7668",
        null,
        "undefined8"
      ]
    ],
    [
      "00585ac8",
      "READ",
      [
        "storage",
        "00ca76b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00585ba4",
      "DATA",
      [
        "storage",
        "00c6d840",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00585d04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00585/00585a2c.md#insn-00585d04) · [`00585d24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00585/00585a2c.md#insn-00585d24) · [`00585d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00585/00585a2c.md#insn-00585d90)
- 新版 [`00585d14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585a3c.md#insn-00585d14) · [`00585d34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585a3c.md#insn-00585d34) · [`00585da0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585a3c.md#insn-00585da0)

~~~diff
- 00585d04 ["COPY", "register:0:8", ["register:4048:8"]]
- 00585d04 ["INT_ADD", "register:40f0:8", ["const:585d04:8", "const:4:8"]]
- 00585d04 ["CALLIND", null, ["register:0:8"]]
+ 00585d14 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00585d14 ["INT_ADD", "register:40f0:8", ["const:585d14:8", "const:4:8"]]
+ 00585d14 ["CALLIND", null, ["register:0:8"]]
- 00585d04 bytes 20013fd6
+ 00585d14 bytes 20013fd6
- 00585d24 ["INT_ADD", "register:40f0:8", ["const:585d24:8", "const:4:8"]]
- 00585d24 ["CALL", null, ["callee:00c55020:8"]]
+ 00585d34 ["INT_ADD", "register:40f0:8", ["const:585d34:8", "const:4:8"]]
+ 00585d34 ["CALL", null, ["callee:00c55020:8"]]
- 00585d24 bytes 1b3c1b94
+ 00585d34 bytes bb3c1b94
- 00585d90 ["COPY", "register:0:8", ["register:4048:8"]]
- 00585d90 ["INT_ADD", "register:40f0:8", ["const:585d90:8", "const:4:8"]]
- 00585d90 ["CALLIND", null, ["register:0:8"]]
+ 00585da0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00585da0 ["INT_ADD", "register:40f0:8", ["const:585da0:8", "const:4:8"]]
+ 00585da0 ["CALLIND", null, ["register:0:8"]]
- 00585d90 bytes 20013fd6
+ 00585da0 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fc52a644a73839f90f5fb6d185184060"></a>

### [`00586270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586270.md) → [`00586280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586280.md) Java_jp_co_ponos_battlecats_MyActivity_onResponseCodeHeaders

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 12件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`0046d7f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d7f0.md) [`005860b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/005860b0.md) [`005886b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/005886b4.md) [`00589cb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589cb4.md)
- 新版 呼出元 0件  · 呼出先 12件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`005860c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/005860c0.md) [`005886c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/005886c4.md) [`00589cc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589cc4.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_condition

命令の説明率　旧版 96.50% / 新版 96.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 2件, `store_condition` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "005862b4",
      "incomplete_value": true,
      "site": "005862b4",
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
      "definition_site": "005862a4",
      "incomplete_value": true,
      "site": "005862a4",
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
      "definition_site": "005863cc",
      "incomplete_value": true,
      "site": "005863cc",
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
      "definition_site": "005863bc",
      "incomplete_value": true,
      "site": "005863bc",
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
    "ordinal": 12,
    "slot": 0
  },
  {
    "confidence": "limited",
    "guard": [
      [
        "FALL_THROUGH",
        "005863bc"
      ],
      [
        "FALL_THROUGH",
        "005863cc"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "005863cc",
      "incomplete_value": true,
      "site": "005863ec",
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
      "definition_site": "005863bc",
      "incomplete_value": true,
      "site": "005863dc",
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
    "ordinal": 13,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005862ac",
      "READ",
      [
        "storage",
        "00ca7400",
        null,
        "undefined8"
      ]
    ],
    [
      "00586308",
      "READ",
      [
        "storage",
        "00ca7450",
        null,
        "undefined8"
      ]
    ],
    [
      "005863c4",
      "READ",
      [
        "storage",
        "00ca73a0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "005862ac",
      "READ",
      [
        "storage",
        "00ca7680",
        null,
        "undefined8"
      ]
    ],
    [
      "00586308",
      "READ",
      [
        "storage",
        "00ca76d0",
        null,
        "undefined8"
      ]
    ],
    [
      "005863c4",
      "READ",
      [
        "storage",
        "00ca7620",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005863d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586270.md#insn-005863d0) · [`005863f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586270.md#insn-005863f0) · [`00586298`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586270.md#insn-00586298)
- 新版 [`005863e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586280.md#insn-005863e0) · [`00586400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586280.md#insn-00586400) · [`005862a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586280.md#insn-005862a8)

~~~diff
- 005863d0 ["COPY", "register:0:8", ["register:4048:8"]]
- 005863d0 ["INT_ADD", "register:40f0:8", ["const:5863d0:8", "const:4:8"]]
- 005863d0 ["CALLIND", null, ["register:0:8"]]
+ 005863e0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005863e0 ["INT_ADD", "register:40f0:8", ["const:5863e0:8", "const:4:8"]]
+ 005863e0 ["CALLIND", null, ["register:0:8"]]
- 005863d0 bytes 20013fd6
+ 005863e0 bytes 20013fd6
- 005863f0 ["INT_ADD", "register:40f0:8", ["const:5863f0:8", "const:4:8"]]
- 005863f0 ["CALL", null, ["callee:00c55020:8"]]
+ 00586400 ["INT_ADD", "register:40f0:8", ["const:586400:8", "const:4:8"]]
+ 00586400 ["CALL", null, ["callee:00c55020:8"]]
- 005863f0 bytes 683a1b94
+ 00586400 bytes 083b1b94
- 00586298 ["COPY", "tmp:0:8", ["const:400:8"]]
- 00586298 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00586298 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00586298 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005862a8 ["COPY", "tmp:0:8", ["const:680:8"]]
+ 005862a8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005862a8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005862a8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00586298 bytes 08011091
+ 005862a8 bytes 08011a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8e39d402891245662f135bae91606718"></a>

### [`00586644`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586644.md) → [`00586654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586654.md) Java_jp_co_ponos_battlecats_MyActivity_onResponseData

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 9件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`0057e3f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057e3f0.md) [`00582170`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/00582170.md) [`00589f48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589f48.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md)
- 新版 呼出元 0件  · 呼出先 9件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`0057e400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e400.md) [`00582180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582180.md) [`00589f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589f58.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_condition

命令の説明率　旧版 96.23% / 新版 96.23%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00586684",
      "incomplete_value": true,
      "site": "00586684",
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
      "definition_site": "00586674",
      "incomplete_value": true,
      "site": "00586674",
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
      "definition_site": "005867c4",
      "incomplete_value": true,
      "site": "005867c4",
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
      "definition_site": "005867b4",
      "incomplete_value": true,
      "site": "005867b4",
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
    "ordinal": 14,
    "slot": 0
  },
  {
    "confidence": "limited",
    "guard": [
      [
        "FALL_THROUGH",
        "005867b4"
      ],
      [
        "FALL_THROUGH",
        "005867c4"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "005867c4",
      "incomplete_value": true,
      "site": "005867e4",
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
      "definition_site": "005867b4",
      "incomplete_value": true,
      "site": "005867d4",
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
      "00586680",
      "READ",
      [
        "storage",
        "00ca7400",
        null,
        "undefined8"
      ]
    ],
    [
      "005866d8",
      "READ",
      [
        "storage",
        "00ca7480",
        null,
        "undefined8"
      ]
    ],
    [
      "00586708",
      "DATA",
      [
        "storage",
        "00c6d5b0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00586680",
      "READ",
      [
        "storage",
        "00ca7680",
        null,
        "undefined8"
      ]
    ],
    [
      "005866d8",
      "READ",
      [
        "storage",
        "00ca7700",
        null,
        "undefined8"
      ]
    ],
    [
      "00586708",
      "DATA",
      [
        "storage",
        "00c6d840",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005867c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586644.md#insn-005867c8) · [`005867e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586644.md#insn-005867e8) · [`0058666c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586644.md#insn-0058666c)
- 新版 [`005867d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586654.md#insn-005867d8) · [`005867f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586654.md#insn-005867f8) · [`0058667c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586654.md#insn-0058667c)

~~~diff
- 005867c8 ["COPY", "register:0:8", ["register:4048:8"]]
- 005867c8 ["INT_ADD", "register:40f0:8", ["const:5867c8:8", "const:4:8"]]
- 005867c8 ["CALLIND", null, ["register:0:8"]]
+ 005867d8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005867d8 ["INT_ADD", "register:40f0:8", ["const:5867d8:8", "const:4:8"]]
+ 005867d8 ["CALLIND", null, ["register:0:8"]]
- 005867c8 bytes 20013fd6
+ 005867d8 bytes 20013fd6
- 005867e8 ["INT_ADD", "register:40f0:8", ["const:5867e8:8", "const:4:8"]]
- 005867e8 ["CALL", null, ["callee:00c55020:8"]]
+ 005867f8 ["INT_ADD", "register:40f0:8", ["const:5867f8:8", "const:4:8"]]
+ 005867f8 ["CALL", null, ["callee:00c55020:8"]]
- 005867e8 bytes 6a391b94
+ 005867f8 bytes 0a3a1b94
- 0058666c ["COPY", "tmp:0:8", ["const:400:8"]]
- 0058666c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0058666c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0058666c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058667c ["COPY", "tmp:0:8", ["const:680:8"]]
+ 0058667c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058667c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058667c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0058666c bytes 08011091
+ 0058667c bytes 08011a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aee9a8216debbdb1996bd676b2e50ad2"></a>

### [`0058693c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/0058693c.md) → [`0058694c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/0058694c.md) FUN_0058694c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00586a3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586a3c.md) · 呼出先 4件 [`0046d7f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d7f0.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00586a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586a4c.md) · 呼出先 4件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.88% / 新版 96.88%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00586968",
      "incomplete_value": false,
      "site": "0058696c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:c18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00586958",
      "incomplete_value": false,
      "site": "0058695c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:988:8"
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
      "0058696c",
      "DATA",
      [
        "storage",
        "00c6d988",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0058696c",
      "DATA",
      [
        "storage",
        "00c6dc18",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00586958`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/0058693c.md#insn-00586958) · [`00586994`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/0058693c.md#insn-00586994) · [`005869a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/0058693c.md#insn-005869a8)
- 新版 [`00586968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/0058694c.md#insn-00586968) · [`005869a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/0058694c.md#insn-005869a4) · [`005869b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/0058694c.md#insn-005869b8)

~~~diff
- 00586958 ["COPY", "tmp:0:8", ["const:988:8"]]
- 00586958 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00586958 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00586958 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00586968 ["COPY", "tmp:0:8", ["const:c18:8"]]
+ 00586968 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00586968 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00586968 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00586958 bytes 08212691
+ 00586968 bytes 08613091
- 00586994 ["INT_ADD", "register:40f0:8", ["const:586994:8", "const:4:8"]]
- 00586994 ["CALL", null, ["callee:00c55020:8"]]
+ 005869a4 ["INT_ADD", "register:40f0:8", ["const:5869a4:8", "const:4:8"]]
+ 005869a4 ["CALL", null, ["callee:00c55020:8"]]
- 00586994 bytes ff381b94
+ 005869a4 bytes 9f391b94
- 005869a8 ["COPY", "register:0:8", ["register:4040:8"]]
- 005869a8 ["INT_ADD", "register:40f0:8", ["const:5869a8:8", "const:4:8"]]
- 005869a8 ["CALLIND", null, ["register:0:8"]]
+ 005869b8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005869b8 ["INT_ADD", "register:40f0:8", ["const:5869b8:8", "const:4:8"]]
+ 005869b8 ["CALLIND", null, ["register:0:8"]]
- 005869a8 bytes 00013fd6
+ 005869b8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-99fcdcd208fc402fcb727ba040069203"></a>

### [`00586a60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586a60.md) → [`00586a70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586a70.md) FUN_00586a70

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.12% / 新版 94.12%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00586a88",
      "incomplete_value": false,
      "site": "00586a8c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:bf8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00586a78",
      "incomplete_value": false,
      "site": "00586a7c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:968:8"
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
      "00586a8c",
      "DATA",
      [
        "storage",
        "00c6d968",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00586a8c",
      "DATA",
      [
        "storage",
        "00c6dbf8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00586a78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586a60.md#insn-00586a78) · [`00586aac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586a60.md#insn-00586aac) · [`00586abc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586a60.md#insn-00586abc)
- 新版 [`00586a88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586a70.md#insn-00586a88) · [`00586abc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586a70.md#insn-00586abc) · [`00586acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586a70.md#insn-00586acc)

~~~diff
- 00586a78 ["COPY", "tmp:0:8", ["const:968:8"]]
- 00586a78 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00586a78 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00586a78 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00586a88 ["COPY", "tmp:0:8", ["const:bf8:8"]]
+ 00586a88 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00586a88 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00586a88 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00586a78 bytes 29a12591
+ 00586a88 bytes 29e12f91
- 00586aac ["INT_ADD", "register:40f0:8", ["const:586aac:8", "const:4:8"]]
- 00586aac ["CALL", null, ["callee:00c591e0:8"]]
+ 00586abc ["INT_ADD", "register:40f0:8", ["const:586abc:8", "const:4:8"]]
+ 00586abc ["CALL", null, ["callee:00c591e0:8"]]
- 00586aac bytes 29491b94
+ 00586abc bytes c9491b94
- 00586abc ["INT_ADD", "register:40f0:8", ["const:586abc:8", "const:4:8"]]
- 00586abc ["CALL", null, ["callee:00c591e0:8"]]
+ 00586acc ["INT_ADD", "register:40f0:8", ["const:586acc:8", "const:4:8"]]
+ 00586acc ["CALL", null, ["callee:00c591e0:8"]]
- 00586abc bytes 25491b94
+ 00586acc bytes c5491b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e00f23fc9032df264ff506b1f6ab29b7"></a>

### [`00586ae8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586ae8.md) → [`00586af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586af8.md) FUN_00586af8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.12% / 新版 94.12%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00586b10",
      "incomplete_value": false,
      "site": "00586b14",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:bf8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00586b00",
      "incomplete_value": false,
      "site": "00586b04",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:968:8"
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
      "00586b14",
      "DATA",
      [
        "storage",
        "00c6d968",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00586b14",
      "DATA",
      [
        "storage",
        "00c6dbf8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00586b00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586ae8.md#insn-00586b00) · [`00586b28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586ae8.md#insn-00586b28) · [`00586b40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586ae8.md#insn-00586b40)
- 新版 [`00586b10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586af8.md#insn-00586b10) · [`00586b38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586af8.md#insn-00586b38) · [`00586b50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586af8.md#insn-00586b50)

~~~diff
- 00586b00 ["COPY", "tmp:0:8", ["const:968:8"]]
- 00586b00 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00586b00 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00586b00 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00586b10 ["COPY", "tmp:0:8", ["const:bf8:8"]]
+ 00586b10 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00586b10 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00586b10 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00586b00 bytes 29a12591
+ 00586b10 bytes 29e12f91
- 00586b28 ["INT_ADD", "register:40f0:8", ["const:586b28:8", "const:4:8"]]
- 00586b28 ["CALL", null, ["callee:00c591e0:8"]]
+ 00586b38 ["INT_ADD", "register:40f0:8", ["const:586b38:8", "const:4:8"]]
+ 00586b38 ["CALL", null, ["callee:00c591e0:8"]]
- 00586b28 bytes 0a491b94
+ 00586b38 bytes aa491b94
- 00586b40 ["INT_ADD", "register:40f0:8", ["const:586b40:8", "const:4:8"]]
- 00586b40 ["CALL", null, ["callee:00c591e0:8"]]
+ 00586b50 ["INT_ADD", "register:40f0:8", ["const:586b50:8", "const:4:8"]]
+ 00586b50 ["CALL", null, ["callee:00c591e0:8"]]
- 00586b40 bytes 04491b94
+ 00586b50 bytes a4491b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-74d2c751f9d208491a92c242ce771a94"></a>

### [`00587438`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587438.md) → [`00587448`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587448.md) FUN_00587448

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
      "definition_site": "0058744c",
      "incomplete_value": false,
      "site": "00587450",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:d38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058743c",
      "incomplete_value": false,
      "site": "00587440",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:aa8:8"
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
      "00587450",
      "DATA",
      [
        "storage",
        "00c6daa8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00587450",
      "DATA",
      [
        "storage",
        "00c6dd38",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058743c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587438.md#insn-0058743c)
- 新版 [`0058744c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587448.md#insn-0058744c)

~~~diff
- 0058743c ["COPY", "tmp:0:8", ["const:aa8:8"]]
- 0058743c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0058743c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0058743c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058744c ["COPY", "tmp:0:8", ["const:d38:8"]]
+ 0058744c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058744c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058744c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0058743c bytes 08a12a91
+ 0058744c bytes 08e13491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-57d3653cc1780235968c1b2ecb902d66"></a>

### [`00587788`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587788.md) → [`00587798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587798.md) FUN_00587798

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
      "definition_site": "0058779c",
      "incomplete_value": false,
      "site": "005877a0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:d88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058778c",
      "incomplete_value": false,
      "site": "00587790",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:af8:8"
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
      "005877a0",
      "DATA",
      [
        "storage",
        "00c6daf8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005877a0",
      "DATA",
      [
        "storage",
        "00c6dd88",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058778c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587788.md#insn-0058778c)
- 新版 [`0058779c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587798.md#insn-0058779c)

~~~diff
- 0058778c ["COPY", "tmp:0:8", ["const:af8:8"]]
- 0058778c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0058778c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0058778c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058779c ["COPY", "tmp:0:8", ["const:d88:8"]]
+ 0058779c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058779c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058779c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0058778c bytes 08e12b91
+ 0058779c bytes 08213691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c86581d837840652dd4d93b0babbdd33"></a>

### [`00587798`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587798.md) → [`005877a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005877a8.md) FUN_005877a8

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
      "definition_site": "005877b8",
      "incomplete_value": false,
      "site": "005877c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:d88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005877a8",
      "incomplete_value": false,
      "site": "005877b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:af8:8"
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
      "005877c0",
      "DATA",
      [
        "storage",
        "00c6daf8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005877c0",
      "DATA",
      [
        "storage",
        "00c6dd88",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005877a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587798.md#insn-005877a8) · [`005877b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587798.md#insn-005877b4)
- 新版 [`005877b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005877a8.md#insn-005877b8) · [`005877c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005877a8.md#insn-005877c4)

~~~diff
- 005877a8 ["COPY", "tmp:0:8", ["const:af8:8"]]
- 005877a8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005877a8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005877a8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005877b8 ["COPY", "tmp:0:8", ["const:d88:8"]]
+ 005877b8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005877b8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005877b8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005877a8 bytes 08e12b91
+ 005877b8 bytes 08213691
- 005877b4 ["INT_ADD", "register:40f0:8", ["const:5877b4:8", "const:4:8"]]
- 005877b4 ["CALL", null, ["callee:00c591d0:8"]]
+ 005877c4 ["INT_ADD", "register:40f0:8", ["const:5877c4:8", "const:4:8"]]
+ 005877c4 ["CALL", null, ["callee:00c591d0:8"]]
- 005877b4 bytes e3451b94
+ 005877c4 bytes 83461b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-44ba7bf2583a5c2caaef1899d96bccb7"></a>

### [`005877d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/005877d4.md) → [`005877e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005877e4.md) FUN_005877e4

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
      "definition_site": "00587808",
      "incomplete_value": true,
      "site": "00587808",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "005877f8",
      "incomplete_value": true,
      "site": "005877f8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "005877fc",
      "READ",
      [
        "storage",
        "00c9bcf0",
        null,
        "pointer"
      ]
    ],
    [
      "00587808",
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
      "005877fc",
      "READ",
      [
        "storage",
        "00c9bf80",
        null,
        "pointer"
      ]
    ],
    [
      "00587808",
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

- 旧版 [`005877ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/005877d4.md#insn-005877ec) · [`005877fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/005877d4.md#insn-005877fc) · [`00587804`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/005877d4.md#insn-00587804)
- 新版 [`005877fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005877e4.md#insn-005877fc) · [`0058780c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005877e4.md#insn-0058780c) · [`00587814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005877e4.md#insn-00587814)

~~~diff
- 005877ec ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:cf0:8"]]
- 005877ec ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 005877fc ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:f80:8"]]
+ 005877fc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 005877ec bytes 087946f9
+ 005877fc bytes 08c147f9
- 005877fc ["INT_ADD", "register:40f0:8", ["const:5877fc:8", "const:4:8"]]
- 005877fc ["CALL", null, ["callee:00c59400:8"]]
+ 0058780c ["INT_ADD", "register:40f0:8", ["const:58780c:8", "const:4:8"]]
+ 0058780c ["CALL", null, ["callee:00c59400:8"]]
- 005877fc bytes 5d461b94
+ 0058780c bytes fd461b94
- 00587804 ["INT_ADD", "register:40f0:8", ["const:587804:8", "const:4:8"]]
- 00587804 ["CALL", null, ["callee:00c59190:8"]]
+ 00587814 ["INT_ADD", "register:40f0:8", ["const:587814:8", "const:4:8"]]
+ 00587814 ["CALL", null, ["callee:00c59190:8"]]
- 00587804 bytes bf451b94
+ 00587814 bytes 5f461b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fb60bfe535370ca95be68a8ef2d61f75"></a>

### [`00587948`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587948.md) → [`00587958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587958.md) FUN_00587958

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005877c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/005877c8.md) · 呼出先 12件 [`0045aa28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045aa28.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c59390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59390.md)
- 新版 呼出元 1件 [`005877d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005877d8.md) · 呼出先 12件 [`0045aa38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aa38.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59620.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.15% / 新版 93.15%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005879fc",
      "incomplete_value": true,
      "site": "00587a00",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "005879ec",
      "incomplete_value": true,
      "site": "005879f0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "005879d8",
      "incomplete_value": true,
      "site": "005879e0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "005879c8",
      "incomplete_value": true,
      "site": "005879d0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "005879d4",
      "incomplete_value": false,
      "site": "005879e0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:45a000:8"
          ],
          [
            "leaf",
            "const:a38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005879c4",
      "incomplete_value": false,
      "site": "005879d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:45a000:8"
          ],
          [
            "leaf",
            "const:a28:8"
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
      "005879d4",
      "PARAM",
      [
        "storage",
        "0045aa28",
        null,
        null
      ]
    ],
    [
      "005879d8",
      "READ",
      [
        "storage",
        "00c9bcf8",
        null,
        "pointer"
      ]
    ],
    [
      "005879d8",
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
      "005879d4",
      "PARAM",
      [
        "storage",
        "0045aa38",
        null,
        null
      ]
    ],
    [
      "005879d8",
      "READ",
      [
        "storage",
        "00c9bf88",
        null,
        "pointer"
      ]
    ],
    [
      "005879d8",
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

- 旧版 [`005879d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587948.md#insn-005879d0) · [`00587a00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587948.md#insn-00587a00) · [`00587988`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587948.md#insn-00587988)
- 新版 [`005879e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587958.md#insn-005879e0) · [`00587a10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587958.md#insn-00587a10) · [`00587998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587958.md#insn-00587998)

~~~diff
- 005879d0 ["INT_ADD", "register:40f0:8", ["const:5879d0:8", "const:4:8"]]
- 005879d0 ["CALL", null, ["callee:00c59660:8"]]
+ 005879e0 ["INT_ADD", "register:40f0:8", ["const:5879e0:8", "const:4:8"]]
+ 005879e0 ["CALL", null, ["callee:00c59660:8"]]
- 005879d0 bytes 80461b94
+ 005879e0 bytes 20471b94
- 00587a00 ["INT_ADD", "register:40f0:8", ["const:587a00:8", "const:4:8"]]
- 00587a00 ["CALL", null, ["callee:00c59680:8"]]
+ 00587a10 ["INT_ADD", "register:40f0:8", ["const:587a10:8", "const:4:8"]]
+ 00587a10 ["CALL", null, ["callee:00c59680:8"]]
- 00587a00 bytes 7c461b94
+ 00587a10 bytes 1c471b94
- 00587988 ["INT_ADD", "register:40f0:8", ["const:587988:8", "const:4:8"]]
- 00587988 ["CALL", null, ["callee:00c59620:8"]]
+ 00587998 ["INT_ADD", "register:40f0:8", ["const:587998:8", "const:4:8"]]
+ 00587998 ["CALL", null, ["callee:00c59620:8"]]
- 00587988 bytes 82461b94
+ 00587998 bytes 22471b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-96df185579d9be9bdfa3aa0cd924cb7d"></a>

### [`00587a70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587a70.md) → [`00587a80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587a80.md) FUN_00587a80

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
      "definition_site": "00587a94",
      "incomplete_value": false,
      "site": "00587a98",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:e20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00587a84",
      "incomplete_value": false,
      "site": "00587a88",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:b90:8"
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
      "00587a98",
      "DATA",
      [
        "storage",
        "00c6db90",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00587a98",
      "DATA",
      [
        "storage",
        "00c6de20",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00587a98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587a70.md#insn-00587a98) · [`00587a84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587a70.md#insn-00587a84) · [`00587ab8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587a70.md#insn-00587ab8)
- 新版 [`00587aa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587a80.md#insn-00587aa8) · [`00587a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587a80.md#insn-00587a94) · [`00587ac8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587a80.md#insn-00587ac8)

~~~diff
- 00587a98 ["INT_ADD", "register:40f0:8", ["const:587a98:8", "const:4:8"]]
- 00587a98 ["CALL", null, ["callee:00c55020:8"]]
+ 00587aa8 ["INT_ADD", "register:40f0:8", ["const:587aa8:8", "const:4:8"]]
+ 00587aa8 ["CALL", null, ["callee:00c55020:8"]]
- 00587a98 bytes be341b94
+ 00587aa8 bytes 5e351b94
- 00587a84 ["COPY", "tmp:0:8", ["const:b90:8"]]
- 00587a84 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00587a84 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00587a84 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00587a94 ["COPY", "tmp:0:8", ["const:e20:8"]]
+ 00587a94 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00587a94 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00587a94 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00587a84 bytes 08412e91
+ 00587a94 bytes 08813891
- 00587ab8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00587ab8 ["INT_ADD", "register:40f0:8", ["const:587ab8:8", "const:4:8"]]
- 00587ab8 ["CALLIND", null, ["register:0:8"]]
+ 00587ac8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00587ac8 ["INT_ADD", "register:40f0:8", ["const:587ac8:8", "const:4:8"]]
+ 00587ac8 ["CALLIND", null, ["register:0:8"]]
- 00587ab8 bytes 00013fd6
+ 00587ac8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-483db87828d7683890e8525406b02998"></a>

### [`00587acc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587acc.md) → [`00587adc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587adc.md) FUN_00587adc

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
      "definition_site": "00587af4",
      "incomplete_value": false,
      "site": "00587af8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:e20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00587ae4",
      "incomplete_value": false,
      "site": "00587ae8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:b90:8"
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
      "00587af8",
      "DATA",
      [
        "storage",
        "00c6db90",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00587af8",
      "DATA",
      [
        "storage",
        "00c6de20",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00587af8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587acc.md#insn-00587af8) · [`00587ae4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587acc.md#insn-00587ae4) · [`00587b0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587acc.md#insn-00587b0c)
- 新版 [`00587b08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587adc.md#insn-00587b08) · [`00587af4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587adc.md#insn-00587af4) · [`00587b1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587adc.md#insn-00587b1c)

~~~diff
- 00587af8 ["INT_ADD", "register:40f0:8", ["const:587af8:8", "const:4:8"]]
- 00587af8 ["CALL", null, ["callee:00c55020:8"]]
+ 00587b08 ["INT_ADD", "register:40f0:8", ["const:587b08:8", "const:4:8"]]
+ 00587b08 ["CALL", null, ["callee:00c55020:8"]]
- 00587af8 bytes a6341b94
+ 00587b08 bytes 46351b94
- 00587ae4 ["COPY", "tmp:0:8", ["const:b90:8"]]
- 00587ae4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00587ae4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00587ae4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00587af4 ["COPY", "tmp:0:8", ["const:e20:8"]]
+ 00587af4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00587af4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00587af4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00587ae4 bytes 08412e91
+ 00587af4 bytes 08813891
- 00587b0c ["COPY", "register:0:8", ["register:4040:8"]]
- 00587b0c ["INT_ADD", "register:40f0:8", ["const:587b0c:8", "const:4:8"]]
- 00587b0c ["CALLIND", null, ["register:0:8"]]
+ 00587b1c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00587b1c ["INT_ADD", "register:40f0:8", ["const:587b1c:8", "const:4:8"]]
+ 00587b1c ["CALLIND", null, ["register:0:8"]]
- 00587b0c bytes 00013fd6
+ 00587b1c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-afc55b288463b5dc90aa33fe87c1c43e"></a>

### [`00587b28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587b28.md) → [`00587b38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587b38.md) FUN_00587b38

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
      "definition_site": "00587b5c",
      "incomplete_value": false,
      "site": "00587b5c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:e20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00587b4c",
      "incomplete_value": false,
      "site": "00587b4c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:b90:8"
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
      "00587b5c",
      "DATA",
      [
        "storage",
        "00c6db90",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00587b5c",
      "DATA",
      [
        "storage",
        "00c6de20",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00587b3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587b28.md#insn-00587b3c) · [`00587b48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587b28.md#insn-00587b48) · [`00587b64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587b28.md#insn-00587b64)
- 新版 [`00587b4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587b38.md#insn-00587b4c) · [`00587b58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587b38.md#insn-00587b58) · [`00587b74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587b38.md#insn-00587b74)

~~~diff
- 00587b3c ["INT_ADD", "register:40f0:8", ["const:587b3c:8", "const:4:8"]]
- 00587b3c ["CALL", null, ["callee:00c591c0:8"]]
+ 00587b4c ["INT_ADD", "register:40f0:8", ["const:587b4c:8", "const:4:8"]]
+ 00587b4c ["CALL", null, ["callee:00c591c0:8"]]
- 00587b3c bytes fd441b94
+ 00587b4c bytes 9d451b94
- 00587b48 ["COPY", "tmp:0:8", ["const:b90:8"]]
- 00587b48 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00587b48 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00587b48 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00587b58 ["COPY", "tmp:0:8", ["const:e20:8"]]
+ 00587b58 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00587b58 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00587b58 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00587b48 bytes 29412e91
+ 00587b58 bytes 29813891
- 00587b64 ["INT_ADD", "register:40f0:8", ["const:587b64:8", "const:4:8"]]
- 00587b64 ["CALL", null, ["callee:00c54ff0:8"]]
+ 00587b74 ["INT_ADD", "register:40f0:8", ["const:587b74:8", "const:4:8"]]
+ 00587b74 ["CALL", null, ["callee:00c54ff0:8"]]
- 00587b64 bytes 7f341b94
+ 00587b74 bytes 1f351b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3ea28fc435a616b503298a0de8f6be65"></a>

### [`00587b78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587b78.md) → [`00587b88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587b88.md) FUN_00587b88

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
      "definition_site": "00587b94",
      "incomplete_value": false,
      "site": "00587b94",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:e20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00587b84",
      "incomplete_value": false,
      "site": "00587b84",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:b90:8"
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
      "00587b94",
      "DATA",
      [
        "storage",
        "00c6db90",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00587b94",
      "DATA",
      [
        "storage",
        "00c6de20",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00587b80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587b78.md#insn-00587b80) · [`00587ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587b78.md#insn-00587ba0)
- 新版 [`00587b90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587b88.md#insn-00587b90) · [`00587bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587b88.md#insn-00587bb0)

~~~diff
- 00587b80 ["COPY", "tmp:0:8", ["const:b90:8"]]
- 00587b80 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00587b80 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00587b80 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00587b90 ["COPY", "tmp:0:8", ["const:e20:8"]]
+ 00587b90 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00587b90 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00587b90 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00587b80 bytes 29412e91
+ 00587b90 bytes 29813891
- 00587ba0 ["INT_ADD", "register:40f0:8", ["const:587ba0:8", "const:4:8"]]
- 00587ba0 ["CALL", null, ["callee:00c54ff0:8"]]
+ 00587bb0 ["INT_ADD", "register:40f0:8", ["const:587bb0:8", "const:4:8"]]
+ 00587bb0 ["CALL", null, ["callee:00c54ff0:8"]]
- 00587ba0 bytes 70341b94
+ 00587bb0 bytes 10351b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9efa3cb42b2e7f076857aaf50e11ebe7"></a>

### [`005880f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/005880f4.md) → [`00588104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588104.md) FUN_00588104

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00587fb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587fb4.md) · 呼出先 1件 [`0043bad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bad8.md)
- 新版 呼出元 1件 [`00587fc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587fc4.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)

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
      "definition_site": "00588110",
      "incomplete_value": false,
      "site": "00588114",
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
      "definition_site": "00588100",
      "incomplete_value": false,
      "site": "00588104",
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
      "00588110",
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
      "00588110",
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

- 旧版 [`00588104`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/005880f4.md#insn-00588104) · [`005880fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/005880f4.md#insn-005880fc) · [`00588100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/005880f4.md#insn-00588100)
- 新版 [`00588114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588104.md#insn-00588114) · [`0058810c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588104.md#insn-0058810c) · [`00588110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588104.md#insn-00588110)

~~~diff
- 00588104 ["INT_ADD", "register:40f0:8", ["const:588104:8", "const:4:8"]]
- 00588104 ["CALL", null, ["callee:0043bae8:8"]]
+ 00588114 ["INT_ADD", "register:40f0:8", ["const:588114:8", "const:4:8"]]
+ 00588114 ["CALL", null, ["callee:0043bae8:8"]]
- 00588104 bytes 75cefa97
+ 00588114 bytes 75cefa97
- 005880fc ["COPY", "register:4000:8", ["const:2b8000:8"]]
+ 0058810c ["COPY", "register:4000:8", ["const:2b7000:8"]]
- 005880fc bytes 80e9ff90
+ 0058810c bytes 60e9fff0
- 00588100 ["COPY", "tmp:0:8", ["const:5b:8"]]
- 00588100 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00588100 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00588100 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00588110 ["COPY", "tmp:0:8", ["const:fc7:8"]]
+ 00588110 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00588110 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00588110 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00588100 bytes 006c0191
+ 00588110 bytes 001c3f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f20720c7542851f5546ea9c73e51f913"></a>

### [`00588108`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588108.md) → [`00588118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588118.md) FUN_00588118

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00585684`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00585/00585684.md) · 呼出先 1件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md)
- 新版 呼出元 1件 [`00585694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585694.md) · 呼出先 1件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 88.64% / 新版 88.64%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00588134",
      "incomplete_value": false,
      "site": "00588134",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:ea0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00588124",
      "incomplete_value": false,
      "site": "00588124",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:c10:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00588140",
      "incomplete_value": false,
      "site": "00588140",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:c18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00588130",
      "incomplete_value": false,
      "site": "00588130",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:988:8"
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
      "00588134",
      "DATA",
      [
        "storage",
        "00c6dc10",
        null,
        "undefined *"
      ]
    ],
    [
      "00588140",
      "DATA",
      [
        "storage",
        "00c6d988",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00588134",
      "DATA",
      [
        "storage",
        "00c6dea0",
        null,
        "undefined *"
      ]
    ],
    [
      "00588140",
      "DATA",
      [
        "storage",
        "00c6dc18",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058811c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588108.md#insn-0058811c) · [`00588128`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588108.md#insn-00588128) · [`0058812c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588108.md#insn-0058812c)
- 新版 [`0058812c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588118.md#insn-0058812c) · [`0058813c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588118.md#insn-0058813c)

~~~diff
- 0058811c ["COPY", "tmp:0:8", ["const:c10:8"]]
- 0058811c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0058811c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0058811c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058812c ["COPY", "tmp:0:8", ["const:ea0:8"]]
+ 0058812c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058812c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058812c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0058811c bytes 08413091
+ 0058812c bytes 08813a91
- 00588128 ["COPY", "register:4040:8", ["const:c6d000:8"]]
- 00588128 bytes 283700b0
- 0058812c ["COPY", "tmp:0:8", ["const:988:8"]]
- 0058812c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0058812c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0058812c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058813c ["COPY", "tmp:0:8", ["const:c18:8"]]
+ 0058813c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058813c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058813c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0058812c bytes 08212691
+ 0058813c bytes 08613091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ebfb63b840b466fec96d1432f542d43c"></a>

### [`005881e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/005881e4.md) → [`005881f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/005881f4.md) FUN_005881f4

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
      "definition_site": "005881f8",
      "incomplete_value": false,
      "site": "005881fc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:ea0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005881e8",
      "incomplete_value": false,
      "site": "005881ec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:c10:8"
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
      "005881fc",
      "DATA",
      [
        "storage",
        "00c6dc10",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005881fc",
      "DATA",
      [
        "storage",
        "00c6dea0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005881e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/005881e4.md#insn-005881e8)
- 新版 [`005881f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/005881f4.md#insn-005881f8)

~~~diff
- 005881e8 ["COPY", "tmp:0:8", ["const:c10:8"]]
- 005881e8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005881e8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005881e8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005881f8 ["COPY", "tmp:0:8", ["const:ea0:8"]]
+ 005881f8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005881f8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005881f8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005881e8 bytes 08413091
+ 005881f8 bytes 08813a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2419e4d4505504bc58ea6f8be22874cc"></a>

### [`005881f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/005881f4.md) → [`00588204`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588204.md) FUN_00588204

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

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
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00588214",
      "incomplete_value": true,
      "site": "0058821c",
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
            "const:ea0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00588204",
      "incomplete_value": true,
      "site": "0058820c",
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
            "const:c10:8"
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
      "0058821c",
      "DATA",
      [
        "storage",
        "00c6dc10",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0058821c",
      "DATA",
      [
        "storage",
        "00c6dea0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00588204`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/005881f4.md#insn-00588204) · [`00588210`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/005881f4.md#insn-00588210)
- 新版 [`00588214`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588204.md#insn-00588214) · [`00588220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588204.md#insn-00588220)

~~~diff
- 00588204 ["COPY", "tmp:0:8", ["const:c10:8"]]
- 00588204 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00588204 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00588204 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00588214 ["COPY", "tmp:0:8", ["const:ea0:8"]]
+ 00588214 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00588214 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00588214 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00588204 bytes 08413091
+ 00588214 bytes 08813a91
- 00588210 ["INT_ADD", "register:40f0:8", ["const:588210:8", "const:4:8"]]
- 00588210 ["CALL", null, ["callee:00c591d0:8"]]
+ 00588220 ["INT_ADD", "register:40f0:8", ["const:588220:8", "const:4:8"]]
+ 00588220 ["CALL", null, ["callee:00c591d0:8"]]
- 00588210 bytes 4c431b94
+ 00588220 bytes ec431b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c4717c62d08df0264da723806f816a2f"></a>

### [`00588234`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588234.md) → [`00588244`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588244.md) FUN_00588244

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
      "definition_site": "00588248",
      "incomplete_value": false,
      "site": "0058824c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:ef0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00588238",
      "incomplete_value": false,
      "site": "0058823c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:c60:8"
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
      "0058824c",
      "DATA",
      [
        "storage",
        "00c6dc60",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0058824c",
      "DATA",
      [
        "storage",
        "00c6def0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00588238`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588234.md#insn-00588238)
- 新版 [`00588248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588244.md#insn-00588248)

~~~diff
- 00588238 ["COPY", "tmp:0:8", ["const:c60:8"]]
- 00588238 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00588238 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00588238 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00588248 ["COPY", "tmp:0:8", ["const:ef0:8"]]
+ 00588248 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00588248 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00588248 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00588238 bytes 08813191
+ 00588248 bytes 08c13b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0c6728c65d41e8e4425aa0b2a90d06d2"></a>

### [`00588244`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588244.md) → [`00588254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588254.md) FUN_00588254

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
      "definition_site": "00588264",
      "incomplete_value": false,
      "site": "0058826c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:ef0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00588254",
      "incomplete_value": false,
      "site": "0058825c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:c60:8"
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
      "0058826c",
      "DATA",
      [
        "storage",
        "00c6dc60",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0058826c",
      "DATA",
      [
        "storage",
        "00c6def0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00588254`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588244.md#insn-00588254) · [`00588260`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588244.md#insn-00588260)
- 新版 [`00588264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588254.md#insn-00588264) · [`00588270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588254.md#insn-00588270)

~~~diff
- 00588254 ["COPY", "tmp:0:8", ["const:c60:8"]]
- 00588254 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00588254 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00588254 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00588264 ["COPY", "tmp:0:8", ["const:ef0:8"]]
+ 00588264 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00588264 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00588264 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00588254 bytes 08813191
+ 00588264 bytes 08c13b91
- 00588260 ["INT_ADD", "register:40f0:8", ["const:588260:8", "const:4:8"]]
- 00588260 ["CALL", null, ["callee:00c591d0:8"]]
+ 00588270 ["INT_ADD", "register:40f0:8", ["const:588270:8", "const:4:8"]]
+ 00588270 ["CALL", null, ["callee:00c591d0:8"]]
- 00588260 bytes 38431b94
+ 00588270 bytes d8431b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cd05061f42409c8478e8c15f564eadfd"></a>

### [`00588274`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588274.md) → [`00588284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588284.md) FUN_00588284

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`0058572c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00585/0058572c.md) · 呼出先 2件 [`005873d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/005873d8.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`0058573c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/0058573c.md) · 呼出先 2件 [`005873e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005873e8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 89.47% / 新版 89.47%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00588298",
      "incomplete_value": false,
      "site": "005882a0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:bc8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00588288",
      "incomplete_value": false,
      "site": "00588290",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:938:8"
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
      "005882a0",
      "DATA",
      [
        "storage",
        "00c6d938",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005882a0",
      "DATA",
      [
        "storage",
        "00c6dbc8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00588288`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588274.md#insn-00588288) · [`00588298`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588274.md#insn-00588298)
- 新版 [`00588298`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588284.md#insn-00588298) · [`005882a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588284.md#insn-005882a8)

~~~diff
- 00588288 ["COPY", "tmp:0:8", ["const:938:8"]]
- 00588288 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00588288 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00588288 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00588298 ["COPY", "tmp:0:8", ["const:bc8:8"]]
+ 00588298 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00588298 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00588298 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00588288 bytes 08e12491
+ 00588298 bytes 08212f91
- 00588298 ["INT_ADD", "register:40f0:8", ["const:588298:8", "const:4:8"]]
- 00588298 ["CALL", null, ["callee:005873e8:8"]]
+ 005882a8 ["INT_ADD", "register:40f0:8", ["const:5882a8:8", "const:4:8"]]
+ 005882a8 ["CALL", null, ["callee:005873e8:8"]]
- 00588298 bytes 50fcff97
+ 005882a8 bytes 50fcff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5d0f31b2b8065f4b6cae98893bd32000"></a>

### [`005882c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/005882c4.md) → [`005882d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/005882d4.md) FUN_005882d4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`0058572c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00585/0058572c.md) · 呼出先 7件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`0058573c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/0058573c.md) · 呼出先 7件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.80% / 新版 97.80%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00588384",
      "incomplete_value": false,
      "site": "0058838c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:bc8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00588374",
      "incomplete_value": false,
      "site": "0058837c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:938:8"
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
      "0058838c",
      "DATA",
      [
        "storage",
        "00c6d938",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0058838c",
      "DATA",
      [
        "storage",
        "00c6dbc8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005882fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/005882c4.md#insn-005882fc) · [`00588348`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/005882c4.md#insn-00588348) · [`00588368`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/005882c4.md#insn-00588368)
- 新版 [`0058830c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/005882d4.md#insn-0058830c) · [`00588358`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/005882d4.md#insn-00588358) · [`00588378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/005882d4.md#insn-00588378)

~~~diff
- 005882fc ["INT_ADD", "register:40f0:8", ["const:5882fc:8", "const:4:8"]]
- 005882fc ["CALL", null, ["callee:00c59310:8"]]
+ 0058830c ["INT_ADD", "register:40f0:8", ["const:58830c:8", "const:4:8"]]
+ 0058830c ["CALL", null, ["callee:00c59310:8"]]
- 005882fc bytes 61431b94
+ 0058830c bytes 01441b94
- 00588348 ["INT_ADD", "register:40f0:8", ["const:588348:8", "const:4:8"]]
- 00588348 ["CALL", null, ["callee:00c591c0:8"]]
+ 00588358 ["INT_ADD", "register:40f0:8", ["const:588358:8", "const:4:8"]]
+ 00588358 ["CALL", null, ["callee:00c591c0:8"]]
- 00588348 bytes fa421b94
+ 00588358 bytes 9a431b94
- 00588368 ["INT_ADD", "register:40f0:8", ["const:588368:8", "const:4:8"]]
- 00588368 ["CALL", null, ["callee:00c59330:8"]]
+ 00588378 ["INT_ADD", "register:40f0:8", ["const:588378:8", "const:4:8"]]
+ 00588378 ["CALL", null, ["callee:00c59330:8"]]
- 00588368 bytes 4e431b94
+ 00588378 bytes ee431b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

