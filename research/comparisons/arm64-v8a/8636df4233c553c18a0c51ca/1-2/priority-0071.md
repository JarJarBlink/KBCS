# v16.0.3 → v16.0.4 · 最優先の変更候補 (71)

[一覧の目次](README.md)

<a id="compare-bfbb3a8c6bd5357750f487e0e525ee14"></a>

### [`00b451e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b451e0.md) → [`00b45464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45464.md) _ZN8firebase23LogMessageWithCallbackVENS_8LogLevelEPKcSt9__va_list

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c1c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1c0.md) · 呼出先 8件 [`00b451b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b451b0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md)
- 新版 呼出元 1件 [`00c5c450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c450.md) · 呼出先 8件 [`00b45434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45434.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 63.93% / 新版 63.93%

CFGの説明率　旧版 16.67% / 新版 20.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_condition` 3件, `unresolved_branch_alignment` 2件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4520c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b45490"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4521c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b4520c",
      "WRITE",
      [
        "storage",
        "Stack[-0x48]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b45210",
      "READ",
      [
        "storage",
        "00c9c778",
        null,
        "pointer"
      ]
    ],
    [
      "unmatched:00b45218",
      "READ",
      [
        "storage",
        "011264d8",
        "_ZN8firebase11g_log_mutexE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b45490",
      "WRITE",
      [
        "storage",
        "Stack[-0x48]",
        null,
        null
      ]
    ],
    [
      "00b45494",
      "READ",
      [
        "storage",
        "00c9ca08",
        null,
        "pointer"
      ]
    ],
    [
      "00b4549c",
      "READ",
      [
        "storage",
        "01126758",
        "_ZN8firebase11g_log_mutexE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4520c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b451e0.md#insn-00b4520c) · [`00b4521c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b451e0.md#insn-00b4521c) · [`00b45254`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b451e0.md#insn-00b45254)

~~~diff
- 00b4520c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:28:8"]]
- 00b4520c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00b4520c bytes e81700f9
- 00b4521c ["INT_NOTEQUAL", "tmp:0:1", ["register:4098:8", "const:0:8"]]
- 00b4521c ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b4521c bytes f30000b5
- 00b45254 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00b45254 ["INT_EQUAL", "tmp:1:1", ["register:100:1", "register:103:1"]]
- 00b45254 ["BOOL_AND", "tmp:2:1", ["tmp:0:1", "tmp:1:1"]]
- 00b45254 ["CBRANCH", null, ["local:b8:8", "tmp:2:1"]]
- 00b45254 bytes 6c020054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-abf65c31e3d46c853de5cf29bd7fdd53"></a>

### [`00b4545c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b4545c.md) → [`00b456e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b456e0.md) _ZN8firebase10LogWarningEPKcz

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5be80.md) · 呼出先 2件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5c1c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1c0.md)
- 新版 呼出元 1件 [`00c5c110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c110.md) · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5c450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c450.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 73.17% / 新版 73.17%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_store_alignment` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b454b4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b454b8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b454b8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b454b4",
      "WRITE",
      [
        "storage",
        "Stack[-0x28]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b454b8",
      "WRITE",
      [
        "storage",
        "Stack[-0x48]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b454bc",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b45738",
      "WRITE",
      [
        "storage",
        "Stack[-0x28]",
        null,
        null
      ]
    ],
    [
      "00b4573c",
      "WRITE",
      [
        "storage",
        "Stack[-0x48]",
        null,
        null
      ]
    ],
    [
      "00b45740",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b454b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b4545c.md#insn-00b454b4) · [`00b454b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b4545c.md#insn-00b454b8) · [`00b454bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b4545c.md#insn-00b454bc)

~~~diff
- 00b454b4 ["COPY", "tmp:0:8", ["register:4068:8"]]
- 00b454b4 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:ffffffffffffffe8:8"]]
- 00b454b4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00b454b4 bytes ad831ef8
- 00b454b8 ["COPY", "tmp:0:8", ["register:4058:8"]]
- 00b454b8 ["COPY", "tmp:1:8", ["register:4050:8"]]
- 00b454b8 ["INT_ADD", "tmp:2:8", ["register:40e8:8", "const:ffffffffffffffc8:8"]]
- 00b454b8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b454b8 bytes abab3ca9
- 00b454bc ["COPY", "tmp:0:8", ["register:4070:8"]]
- 00b454bc ["COPY", "tmp:1:8", ["register:4060:8"]]
- 00b454bc ["INT_ADD", "tmp:2:8", ["register:40e8:8", "const:ffffffffffffffd8:8"]]
- 00b454bc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b454bc bytes aeb33da9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-094ed99cf140fdc8c78350e3f20208cc"></a>

### [`00b45500`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b45500.md) → [`00b45784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45784.md) _ZN8firebase8LogErrorEPKcz

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5bd40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd40.md) · 呼出先 2件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5c1c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1c0.md)
- 新版 呼出元 1件 [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5c450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c450.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 90.24% / 新版 90.24%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b45578"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b45578"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b457fc"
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
      "unmatched:00b45578",
      "WRITE",
      [
        "storage",
        "Stack[-0x70]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b457fc",
      "WRITE",
      [
        "storage",
        "Stack[-0x70]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b45578`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b45500.md#insn-00b45578) · [`00b4557c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b45500.md#insn-00b4557c)
- 新版 [`00b45800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45784.md#insn-00b45800) · [`00b457fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45784.md#insn-00b457fc)

~~~diff
- 00b45578 ["INT_ADD", "tmp:0:8", ["register:40e8:8", "const:ffffffffffffffa0:8"]]
- 00b45578 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5020:16"]]
- 00b45578 ["INT_ADD", "tmp:1:8", ["tmp:0:8", "const:10:8"]]
- 00b45578 ["STORE", null, ["const:1b1:8", "tmp:1:8", "register:5000:16"]]
- 00b45578 bytes a1033dad
- 00b4557c ["INT_ADD", "register:40f0:8", ["const:b4557c:8", "const:4:8"]]
- 00b4557c ["CALL", null, ["callee:00c5c450:8"]]
+ 00b45800 ["INT_ADD", "register:40f0:8", ["const:b45800:8", "const:4:8"]]
+ 00b45800 ["CALL", null, ["callee:00c5c450:8"]]
- 00b4557c bytes 115b0494
+ 00b45800 bytes 145b0494
+ 00b457fc ["INT_ADD", "tmp:0:8", ["register:40e8:8", "const:ffffffffffffffa0:8"]]
+ 00b457fc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5020:16"]]
+ 00b457fc ["INT_ADD", "tmp:1:8", ["tmp:0:8", "const:10:8"]]
+ 00b457fc ["STORE", null, ["const:1b1:8", "tmp:1:8", "register:5000:16"]]
+ 00b457fc bytes a1033dad
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9b99aae8b760f142aede764eef4438f8"></a>

### [`00b455a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b455a4.md) → [`00b45828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45828.md) _ZN8firebase9LogAssertEPKcz

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md) · 呼出先 2件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5c1c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1c0.md)
- 新版 呼出元 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5c450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c450.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 24.39% / 新版 24.39%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_store_alignment` 26件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b455a8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b455a8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b455ac"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b455a8",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b455ac",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b455b4",
      "WRITE",
      [
        "storage",
        "Stack[-0xa8]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4582c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b45830",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b45838",
      "WRITE",
      [
        "storage",
        "Stack[-0xa8]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b455a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b455a4.md#insn-00b455a8) · [`00b455ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b455a4.md#insn-00b455ac) · [`00b455b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b455a4.md#insn-00b455b4)

~~~diff
- 00b455a8 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 00b455a8 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b455a8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:110:8"]]
- 00b455a8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b455a8 bytes fc4f11a9
- 00b455ac ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b455ac ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b455ac ["INT_ADD", "tmp:2:8", ["register:8:8", "const:120:8"]]
- 00b455ac ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b455ac bytes fd7b12a9
- 00b455b4 ["COPY", "tmp:0:8", ["register:4008:8"]]
- 00b455b4 ["COPY", "tmp:1:8", ["register:4010:8"]]
- 00b455b4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:88:8"]]
- 00b455b4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b455b4 bytes e18b08a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ecfc0a95f4506af56b9b1f94eb618120"></a>

### [`00b45750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b45750.md) → [`00b459d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b459d4.md) FUN_00b459d4

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00b451b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b451b0.md) · 呼出先 2件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5c180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c180.md)
- 新版 呼出元 1件 [`00b45434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45434.md) · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5c410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c410.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 56.41% / 新版 56.41%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_store_alignment` 15件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b45754"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b45754"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b45758"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b45754",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b45758",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b45760",
      "WRITE",
      [
        "storage",
        "Stack[-0xa0]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b459d8",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b459dc",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b459e4",
      "WRITE",
      [
        "storage",
        "Stack[-0xa0]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b45754`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b45750.md#insn-00b45754) · [`00b45758`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b45750.md#insn-00b45758) · [`00b45760`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b45750.md#insn-00b45760)

~~~diff
- 00b45754 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 00b45754 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b45754 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:100:8"]]
- 00b45754 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b45754 bytes fc4f10a9
- 00b45758 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b45758 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b45758 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:110:8"]]
- 00b45758 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b45758 bytes fd7b11a9
- 00b45760 ["COPY", "tmp:0:8", ["register:4010:8"]]
- 00b45760 ["COPY", "tmp:1:8", ["register:4018:8"]]
- 00b45760 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:80:8"]]
- 00b45760 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b45760 bytes e20f08a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-610ffc3b1a16130c137b226c6cd34b5c"></a>

### [`00b457ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b457ec.md) → [`00b45a70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45a70.md) _INIT_278

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c5bd20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5bfb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfb0.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, constant, control_flow, operands_and_dependencies, store_condition

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 33.33% / 新版 25.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b45a88",
      "incomplete_value": true,
      "site": "00b45a88",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "LOAD"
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
      "definition_site": "00b45804",
      "incomplete_value": true,
      "site": "00b45804",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "LOAD"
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
    "new": null,
    "old": {
      "definition_site": "00b45810",
      "incomplete_value": false,
      "site": "00b45818",
      "value": [
        "leaf",
        "const:1:8"
      ]
    },
    "ordinal": 1,
    "slot": 2
  },
  {
    "confidence": "limited",
    "guard": [
      [
        "FALL_THROUGH",
        "00b45804"
      ],
      [
        "FALL_THROUGH",
        "00b45a88"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00b45a88",
      "incomplete_value": true,
      "site": "00b45aa0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "LOAD"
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
      "definition_site": "00b45804",
      "incomplete_value": true,
      "site": "00b4581c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "LOAD"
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
      "00b45a80",
      "READ",
      [
        "storage",
        "00c9c778",
        null,
        "pointer"
      ]
    ],
    [
      "00b45a84",
      "READ",
      [
        "storage",
        "011264d8",
        "_ZN8firebase11g_log_mutexE",
        "undefined8"
      ]
    ],
    [
      "00b45aa0",
      "WRITE",
      [
        "storage",
        "011264d8",
        "_ZN8firebase11g_log_mutexE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b45a80",
      "READ",
      [
        "storage",
        "00c9ca08",
        null,
        "pointer"
      ]
    ],
    [
      "00b45a84",
      "READ",
      [
        "storage",
        "01126758",
        "_ZN8firebase11g_log_mutexE",
        "undefined8"
      ]
    ],
    [
      "00b45aa0",
      "WRITE",
      [
        "storage",
        "01126758",
        "_ZN8firebase11g_log_mutexE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b45804`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b457ec.md#insn-00b45804) · [`00b45818`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b457ec.md#insn-00b45818) · [`00b457fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b457ec.md#insn-00b457fc)
- 新版 [`00b45a88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45a70.md#insn-00b45a88) · [`00b45a9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45a70.md#insn-00b45a9c) · [`00b45a80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45a70.md#insn-00b45a80)

~~~diff
- 00b45804 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b45804 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00b45a88 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b45a88 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b45804 bytes e80000b5
+ 00b45a88 bytes e80000b5
- 00b45818 ["INT_ADD", "register:40f0:8", ["const:b45818:8", "const:4:8"]]
- 00b45818 ["CALL", null, ["callee:00c5bfb0:8"]]
+ 00b45a9c ["INT_ADD", "register:40f0:8", ["const:b45a9c:8", "const:4:8"]]
+ 00b45a9c ["CALL", null, ["callee:00c5bfb0:8"]]
- 00b45818 bytes 42590494
+ 00b45a9c bytes 45590494
- 00b457fc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:778:8"]]
- 00b457fc ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b45a80 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a08:8"]]
+ 00b45a80 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
- 00b457fc bytes 94be43f9
+ 00b45a80 bytes 940645f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ed1863defc6234d7e2ec84a0b69ca046"></a>

### [`00b45830`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b45830.md) → [`00b45ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45ab4.md) _ZN8firebase18AndroidLogMessageVEiPKcS1_St9__va_list

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5c290`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c290.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5c520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c520.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 65.00% / 新版 65.00%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b45834"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b45838"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b45838"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b45834",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b45838",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b45848",
      "WRITE",
      [
        "storage",
        "Stack[-0x28]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b45ab8",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b45abc",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b45acc",
      "WRITE",
      [
        "storage",
        "Stack[-0x28]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b45834`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b45830.md#insn-00b45834) · [`00b45838`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b45830.md#insn-00b45838) · [`00b45848`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b45830.md#insn-00b45848)

~~~diff
- 00b45834 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:30:8"]]
- 00b45834 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4098:8"]]
- 00b45834 bytes f31b00f9
- 00b45838 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b45838 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b45838 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:40:8"]]
- 00b45838 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b45838 bytes fd7b04a9
- 00b45848 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00b45848 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:ffffffffffffffe8:8"]]
- 00b45848 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00b45848 bytes a8831ef8
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9de611e4665c55df0b1886df239b9649"></a>

### [`00b45988`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b45988.md) → [`00b45c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45c0c.md) _ZN8firebase4util12class_loader19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEE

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
      "site": "00b459b4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b45c38"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b45c20",
      "incomplete_value": true,
      "site": "00b45c20",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4599c",
      "incomplete_value": true,
      "site": "00b4599c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b45c1c",
      "READ",
      [
        "storage",
        "011266e8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b459a8",
      "PARAM",
      [
        "storage",
        "002b8aa1",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b459ac",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5c240"
      ]
    ]
  ],
  "added": [
    [
      "00b45c1c",
      "READ",
      [
        "storage",
        "01126968",
        null,
        "undefined8"
      ]
    ],
    [
      "00b45c2c",
      "PARAM",
      [
        "storage",
        "002b8a0d",
        null,
        "string"
      ]
    ],
    [
      "00b45c30",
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

- 旧版 [`00b4599c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b45988.md#insn-00b4599c) · [`00b459ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b45988.md#insn-00b459ac) · [`00b459b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b45988.md#insn-00b459b4)
- 新版 [`00b45c20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45c0c.md#insn-00b45c20)

~~~diff
- 00b4599c ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b4599c ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00b45c20 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b45c20 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b4599c bytes e80000b5
+ 00b45c20 bytes e80000b5
- 00b459ac ["INT_ADD", "register:40f0:8", ["const:b459ac:8", "const:4:8"]]
- 00b459ac ["CALL", null, ["callee:00c5c240:8"]]
- 00b459ac bytes 81590494
- 00b459b4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:6e8:8"]]
- 00b459b4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b459b4 bytes 607603f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b883ac52cedc33e03e22f7fca776c91b"></a>

### [`00b459c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b459c8.md) → [`00b45c4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45c4c.md) _ZN8firebase4util15FindClassGlobalEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKcNS0_16ClassReq

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md) · 呼出先 4件 [`00c5bd40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd40.md) [`00c5c1d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1d0.md) [`00c5c3d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c3d0.md) [`00c5c610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c610.md)
- 新版 呼出元 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) · 呼出先 4件 [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c460.md) [`00c5c660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c660.md) [`00c5c8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8a0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 94.74% / 新版 94.74%

CFGの説明率　旧版 61.11% / 新版 57.89%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件, `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b45a9c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00b45d20"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b45c6c",
      "incomplete_value": false,
      "site": "00b45c80",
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
            "const:c04:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b459e8",
      "incomplete_value": false,
      "site": "00b459fc",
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
            "const:d23:8"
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
      "00b45c6c",
      "PARAM",
      [
        "storage",
        "002b6d23",
        null,
        "string"
      ]
    ],
    [
      "00b45cb8",
      "PARAM",
      [
        "storage",
        "002b2610",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b45a78",
      "PARAM",
      [
        "storage",
        "002a9631",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b45c6c",
      "PARAM",
      [
        "storage",
        "002b6c04",
        null,
        "string"
      ]
    ],
    [
      "00b45cb8",
      "PARAM",
      [
        "storage",
        "002b2585",
        null,
        "string"
      ]
    ],
    [
      "00b45cfc",
      "PARAM",
      [
        "storage",
        "002a95a6",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b459fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b459c8.md#insn-00b459fc) · [`00b45a28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b459c8.md#insn-00b45a28) · [`00b45a40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b459c8.md#insn-00b45a40)
- 新版 [`00b45c80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45c4c.md#insn-00b45c80) · [`00b45cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45c4c.md#insn-00b45cac) · [`00b45cc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45c4c.md#insn-00b45cc4)

~~~diff
- 00b459fc ["INT_ADD", "register:40f0:8", ["const:b459fc:8", "const:4:8"]]
- 00b459fc ["CALL", null, ["callee:00c5c460:8"]]
+ 00b45c80 ["INT_ADD", "register:40f0:8", ["const:b45c80:8", "const:4:8"]]
+ 00b45c80 ["CALL", null, ["callee:00c5c460:8"]]
- 00b459fc bytes f5590494
+ 00b45c80 bytes f8590494
- 00b45a28 ["INT_ADD", "register:40f0:8", ["const:b45a28:8", "const:4:8"]]
- 00b45a28 ["CALL", null, ["callee:00c5c660:8"]]
+ 00b45cac ["INT_ADD", "register:40f0:8", ["const:b45cac:8", "const:4:8"]]
+ 00b45cac ["CALL", null, ["callee:00c5c660:8"]]
- 00b45a28 bytes 6a5a0494
+ 00b45cac bytes 6d5a0494
- 00b45a40 ["INT_ADD", "register:40f0:8", ["const:b45a40:8", "const:4:8"]]
- 00b45a40 ["CALL", null, ["callee:00c5c460:8"]]
+ 00b45cc4 ["INT_ADD", "register:40f0:8", ["const:b45cc4:8", "const:4:8"]]
+ 00b45cc4 ["CALL", null, ["callee:00c5c460:8"]]
- 00b45a40 bytes e4590494
+ 00b45cc4 bytes e7590494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-510afa0cad9097fae30ba0155f97e299"></a>

### [`00b45af8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b45af8.md) → [`00b45d7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45d7c.md) _ZN8firebase4util12class_loader19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEE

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
      "definition_site": "00b45da8",
      "incomplete_value": true,
      "site": "00b45da8",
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
    "old": {
      "definition_site": "00b45b24",
      "incomplete_value": true,
      "site": "00b45b24",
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
            "const:6e8:8"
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
      "definition_site": "00b45d90",
      "incomplete_value": true,
      "site": "00b45d90",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b45b0c",
      "incomplete_value": true,
      "site": "00b45b0c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b45d98",
      "incomplete_value": false,
      "site": "00b45da0",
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
            "const:a0d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b45b14",
      "incomplete_value": false,
      "site": "00b45b1c",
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
            "const:aa1:8"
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
      "00b45d8c",
      "READ",
      [
        "storage",
        "011266e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b45d98",
      "PARAM",
      [
        "storage",
        "002b8aa1",
        null,
        "string"
      ]
    ],
    [
      "00b45da8",
      "WRITE",
      [
        "storage",
        "011266e8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b45d8c",
      "READ",
      [
        "storage",
        "01126968",
        null,
        "undefined8"
      ]
    ],
    [
      "00b45d98",
      "PARAM",
      [
        "storage",
        "002b8a0d",
        null,
        "string"
      ]
    ],
    [
      "00b45da8",
      "WRITE",
      [
        "storage",
        "01126968",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b45b1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b45af8.md#insn-00b45b1c) · [`00b45b24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b45af8.md#insn-00b45b24) · [`00b45b08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b45af8.md#insn-00b45b08)
- 新版 [`00b45da0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45d7c.md#insn-00b45da0) · [`00b45da8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45d7c.md#insn-00b45da8) · [`00b45d8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45d7c.md#insn-00b45d8c)

~~~diff
- 00b45b1c ["INT_ADD", "register:40f0:8", ["const:b45b1c:8", "const:4:8"]]
- 00b45b1c ["CALL", null, ["callee:00c5c240:8"]]
+ 00b45da0 ["INT_ADD", "register:40f0:8", ["const:b45da0:8", "const:4:8"]]
+ 00b45da0 ["CALL", null, ["callee:00c5c240:8"]]
- 00b45b1c bytes 25590494
+ 00b45da0 bytes 28590494
- 00b45b24 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:6e8:8"]]
- 00b45b24 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b45da8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:968:8"]]
+ 00b45da8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b45b24 bytes 607603f9
+ 00b45da8 bytes 60b604f9
- 00b45b08 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:6e8:8"]]
- 00b45b08 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b45d8c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:968:8"]]
+ 00b45d8c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b45b08 bytes 687643f9
+ 00b45d8c bytes 68b644f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-09b2d0a13c153004e65344d4291f6009"></a>

### [`00b45b38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b45b38.md) → [`00b45dbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45dbc.md) _ZN8firebase4util12class_loader10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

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
      "site": "00b45b68"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b45dec"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b45dd0",
      "incomplete_value": true,
      "site": "00b45dd0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b45b4c",
      "incomplete_value": true,
      "site": "00b45b4c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b45dcc",
      "READ",
      [
        "storage",
        "011266e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b45dd0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b45b6c"
      ]
    ],
    [
      "unmatched:00b45b58",
      "PARAM",
      [
        "storage",
        "002b8aa1",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b45dcc",
      "READ",
      [
        "storage",
        "01126968",
        null,
        "undefined8"
      ]
    ],
    [
      "00b45dd0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b45df0"
      ]
    ],
    [
      "00b45ddc",
      "PARAM",
      [
        "storage",
        "002b8a0d",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b45b4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b45b38.md#insn-00b45b4c) · [`00b45b60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b45b38.md#insn-00b45b60) · [`00b45b68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b45b38.md#insn-00b45b68)
- 新版 [`00b45dd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45dbc.md#insn-00b45dd0)

~~~diff
- 00b45b4c ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b45b4c ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00b45dd0 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b45dd0 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00b45b4c bytes 080100b5
+ 00b45dd0 bytes 080100b5
- 00b45b60 ["INT_ADD", "register:40f0:8", ["const:b45b60:8", "const:4:8"]]
- 00b45b60 ["CALL", null, ["callee:00c5c240:8"]]
- 00b45b60 bytes 14590494
- 00b45b68 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:6e8:8"]]
- 00b45b68 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b45b68 bytes 607603f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c430e416084b07d17eadc61eb42c5363"></a>

### [`00b45b7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b45b7c.md) → [`00b45e00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45e00.md) _ZN8firebase4util12class_loader10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 25.00% / 新版 33.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b45bac"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b45e30"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b45e14",
      "incomplete_value": true,
      "site": "00b45e14",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b45b90",
      "incomplete_value": true,
      "site": "00b45b90",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b45e10",
      "READ",
      [
        "storage",
        "011266e8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b45b98",
      "PARAM",
      [
        "storage",
        "002b8aa1",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b45bac",
      "WRITE",
      [
        "storage",
        "011266e8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b45e10",
      "READ",
      [
        "storage",
        "01126968",
        null,
        "undefined8"
      ]
    ],
    [
      "00b45e1c",
      "PARAM",
      [
        "storage",
        "002b8a0d",
        null,
        "string"
      ]
    ],
    [
      "00b45e30",
      "WRITE",
      [
        "storage",
        "01126968",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b45b90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b45b7c.md#insn-00b45b90) · [`00b45ba4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b45b7c.md#insn-00b45ba4) · [`00b45bac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b45b7c.md#insn-00b45bac)
- 新版 [`00b45e14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45e00.md#insn-00b45e14) · [`00b45e28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45e00.md#insn-00b45e28)

~~~diff
- 00b45b90 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b45b90 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00b45e14 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b45e14 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b45b90 bytes 080100b5
+ 00b45e14 bytes 080100b5
- 00b45ba4 ["INT_ADD", "register:40f0:8", ["const:b45ba4:8", "const:4:8"]]
- 00b45ba4 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b45e28 ["INT_ADD", "register:40f0:8", ["const:b45e28:8", "const:4:8"]]
+ 00b45e28 ["CALL", null, ["callee:00c5c240:8"]]
- 00b45ba4 bytes 03590494
+ 00b45e28 bytes 06590494
- 00b45bac ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:6e8:8"]]
- 00b45bac ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b45bac bytes 607603f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-acd6b5eb0c3f3e048d065da32ef4c92d"></a>

### [`00b45bcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b45bcc.md) → [`00b45e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45e50.md) _ZN8firebase4util12class_loader15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 call, call_count, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_call_alignment, unresolved_return_alignment

命令の説明率　旧版 71.79% / 新版 71.79%

CFGの説明率　旧版 20.00% / 新版 18.18%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件, `unresolved_call_alignment` 2件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b45ed8",
      "incomplete_value": true,
      "site": "00b45ed8",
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
            "const:970:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b45c54",
      "incomplete_value": true,
      "site": "00b45c54",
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
            "const:6f0:8"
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
      "site": "00b45c0c"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b45c48"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b45e64",
      "READ",
      [
        "storage",
        "011266f0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b45e70",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b45c58"
      ]
    ],
    [
      "unmatched:00b45c00",
      "READ",
      [
        "storage",
        "011266e8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b45e64",
      "READ",
      [
        "storage",
        "01126970",
        null,
        "undefined1"
      ]
    ],
    [
      "00b45e70",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "00b45edc"
      ]
    ],
    [
      "00b45e84",
      "READ",
      [
        "storage",
        "01126968",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b45c0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b45bcc.md#insn-00b45c0c) · [`00b45c48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b45bcc.md#insn-00b45c48) · [`00b45c54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b45bcc.md#insn-00b45c54)
- 新版 [`00b45ed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45e50.md#insn-00b45ed8)

~~~diff
- 00b45c0c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b45c0c ["INT_ADD", "register:40f0:8", ["const:b45c0c:8", "const:4:8"]]
- 00b45c0c ["CALLIND", null, ["register:0:8"]]
- 00b45c0c bytes 00013fd6
- 00b45c48 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b45c48 ["INT_ADD", "register:40f0:8", ["const:b45c48:8", "const:4:8"]]
- 00b45c48 ["CALLIND", null, ["register:0:8"]]
- 00b45c48 bytes 00013fd6
- 00b45c54 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b45c54 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:6f0:8"]]
- 00b45c54 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b45ed8 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b45ed8 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:970:8"]]
+ 00b45ed8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b45c54 bytes a0c21b39
+ 00b45ed8 bytes a0c22539
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-205a58d9c4fe715c09c46cf6815c7e78"></a>

### [`00b45cc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b45cc4.md) → [`00b45f48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45f48.md) _ZN8firebase4util12class_loader12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, branch_value, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 77.50% / 新版 77.50%

CFGの説明率　旧版 30.00% / 新版 27.27%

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
      "site": "00b45d00"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b45fd4",
      "incomplete_value": true,
      "site": "00b45fd4",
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
    "old": {
      "definition_site": "00b45d50",
      "incomplete_value": true,
      "site": "00b45d50",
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
            "const:6e8:8"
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
      "site": "00b45f84"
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
      "00b45f5c",
      "READ",
      [
        "storage",
        "011266e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b45f68",
      "READ",
      [
        "storage",
        "011266f0",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:00b45d00",
      "WRITE",
      [
        "storage",
        "011266f0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b45f5c",
      "READ",
      [
        "storage",
        "01126968",
        null,
        "undefined8"
      ]
    ],
    [
      "00b45f68",
      "READ",
      [
        "storage",
        "01126970",
        null,
        "undefined1"
      ]
    ],
    [
      "00b45f84",
      "WRITE",
      [
        "storage",
        "01126970",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b45cdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b45cc4.md#insn-00b45cdc) · [`00b45d00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b45cc4.md#insn-00b45d00) · [`00b45d28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b45cc4.md#insn-00b45d28)
- 新版 [`00b45f60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45f48.md#insn-00b45f60)

~~~diff
- 00b45cdc ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b45cdc ["CBRANCH", null, ["local:b7:8", "tmp:0:1"]]
+ 00b45f60 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
+ 00b45f60 ["CBRANCH", null, ["local:b8:8", "tmp:0:1"]]
- 00b45cdc bytes c10300b4
+ 00b45f60 bytes c10300b4
- 00b45d00 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b45d00 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b45d00 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:6f0:8"]]
- 00b45d00 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b45d00 bytes bfc21b39
- 00b45d28 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b45d28 ["INT_ADD", "register:40f0:8", ["const:b45d28:8", "const:4:8"]]
- 00b45d28 ["CALLIND", null, ["register:0:8"]]
- 00b45d28 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0f0a30b3149fffc8861dd51343688638"></a>

### [`00b45d64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b45d64.md) → [`00b45fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45fe8.md) _ZN8firebase4util12class_loader14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "site": "00b45da4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b46028"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b45d80"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b45d78",
      "READ",
      [
        "storage",
        "011266e8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b45d80",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4602c"
      ]
    ],
    [
      "unmatched:00b45d88",
      "PARAM",
      [
        "storage",
        "002b8aa1",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b45ffc",
      "READ",
      [
        "storage",
        "01126968",
        null,
        "undefined8"
      ]
    ],
    [
      "00b46004",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4602c"
      ]
    ],
    [
      "00b4600c",
      "PARAM",
      [
        "storage",
        "002b8a0d",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b45d80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b45d64.md#insn-00b45d80) · [`00b45d9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b45d64.md#insn-00b45d9c) · [`00b45da4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b45d64.md#insn-00b45da4)
- 新版 [`00b46020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45fe8.md#insn-00b46020)

~~~diff
- 00b45d80 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b45d80 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b45d80 bytes 410100b5
- 00b45d9c ["INT_ADD", "register:40f0:8", ["const:b45d9c:8", "const:4:8"]]
- 00b45d9c ["CALL", null, ["callee:00c5c240:8"]]
+ 00b46020 ["INT_ADD", "register:40f0:8", ["const:b46020:8", "const:4:8"]]
+ 00b46020 ["CALL", null, ["callee:00c5c240:8"]]
- 00b45d9c bytes 85580494
+ 00b46020 bytes 88580494
- 00b45da4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:6e8:8"]]
- 00b45da4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b45da4 bytes 807603f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5d0b1037749ed186acd8a5ee0738bb99"></a>

### [`00b45dd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b45dd4.md) → [`00b46058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46058.md) _ZN8firebase4util15LookupMethodIdsEP7_JNIEnvP7_jclassPKNS0_19MethodNameSignatureEmPP10_jmethodIDPKc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5bfd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfd0.md) · 呼出先 5件 [`00b52830`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b52/00b52830.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5bd40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd40.md) [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md) [`00c5c1d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1d0.md)
- 新版 呼出元 1件 [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md) · 呼出先 5件 [`00b52ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52ab4.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c460.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment

命令の説明率　旧版 84.52% / 新版 84.52%

CFGの説明率　旧版 42.59% / 新版 46.94%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件, `unresolved_branch_alignment` 4件, `unresolved_call_alignment` 3件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b45f20"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b45f50"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b45fa0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b460a0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b45fa4"
      ]
    ],
    [
      "00b460a8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b45fc4"
      ]
    ],
    [
      "unmatched:00b45f20",
      "PARAM",
      [
        "storage",
        "002b162a",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b460a0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b46228"
      ]
    ],
    [
      "00b460a8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b46248"
      ]
    ],
    [
      "00b461a4",
      "PARAM",
      [
        "storage",
        "002b159f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b45ed4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b45dd4.md#insn-00b45ed4) · [`00b45f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b45dd4.md#insn-00b45f20) · [`00b45f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b45dd4.md#insn-00b45f50)

~~~diff
- 00b45ed4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b45ed4 ["INT_ADD", "register:40f0:8", ["const:b45ed4:8", "const:4:8"]]
- 00b45ed4 ["CALLIND", null, ["register:0:8"]]
- 00b45ed4 bytes 00013fd6
- 00b45f20 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00b45f20 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00b45f20 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00b45f20 ["COPY", "register:4038:8", ["tmp:0:8"]]
- 00b45f20 bytes 2701889a
- 00b45f50 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 00b45f50 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00b45f50 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 00b45f50 ["COPY", "register:4020:8", ["tmp:0:8"]]
- 00b45f50 bytes 44039c9a
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-331c384ae84086e7a9520a3b4200128b"></a>

### [`00b4607c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b4607c.md) → [`00b46300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46300.md) _ZN8firebase4util12class_loader13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bf90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bf90.md) [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 53.57% / 新版 53.57%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4607c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4607c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46080"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b4607c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b46080",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b46090",
      "READ",
      [
        "storage",
        "011266e8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b46300",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b46304",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b46314",
      "READ",
      [
        "storage",
        "01126968",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4607c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b4607c.md#insn-00b4607c) · [`00b46080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b4607c.md#insn-00b46080) · [`00b46098`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b4607c.md#insn-00b46098)

~~~diff
- 00b4607c ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b4607c ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b4607c ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00b4607c ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b4607c bytes f44fbea9
- 00b46080 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b46080 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b46080 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b46080 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b46080 bytes fd7b01a9
- 00b46098 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b46098 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00b46098 bytes 410100b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4369a8e728b5c7759256ccf8c66ad8d2"></a>

### [`00b460ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b460ec.md) → [`00b46370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46370.md) _ZN8firebase4util14LookupFieldIdsEP7_JNIEnvP7_jclassPKNS0_15FieldDescriptorEmPP9_jfieldIDPKc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5bf90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bf90.md) · 呼出先 5件 [`00b52830`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b52/00b52830.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5bd40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd40.md) [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md) [`00c5c1d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1d0.md)
- 新版 呼出元 1件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) · 呼出先 5件 [`00b52ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52ab4.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c460.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment

命令の説明率　旧版 85.16% / 新版 85.16%

CFGの説明率　旧版 44.44% / 新版 43.64%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件, `unresolved_branch_alignment` 3件, `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46238"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46268"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46308"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b463b8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b462bc"
      ]
    ],
    [
      "00b463c8",
      "PARAM",
      [
        "storage",
        "002b6d07",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b46238",
      "PARAM",
      [
        "storage",
        "002b162a",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b463b8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b46540"
      ]
    ],
    [
      "00b463c8",
      "PARAM",
      [
        "storage",
        "002b6be8",
        null,
        "string"
      ]
    ],
    [
      "00b464bc",
      "PARAM",
      [
        "storage",
        "002b159f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4614c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b460ec.md#insn-00b4614c) · [`00b46238`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b460ec.md#insn-00b46238) · [`00b46268`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b460ec.md#insn-00b46268)
- 新版 [`00b463d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46370.md#insn-00b463d0)

~~~diff
- 00b4614c ["INT_ADD", "register:40f0:8", ["const:b4614c:8", "const:4:8"]]
- 00b4614c ["CALL", null, ["callee:00c5c460:8"]]
+ 00b463d0 ["INT_ADD", "register:40f0:8", ["const:b463d0:8", "const:4:8"]]
+ 00b463d0 ["CALL", null, ["callee:00c5c460:8"]]
- 00b4614c bytes 21580494
+ 00b463d0 bytes 24580494
- 00b46238 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00b46238 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00b46238 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00b46238 ["COPY", "register:4038:8", ["tmp:0:8"]]
- 00b46238 bytes 2701889a
- 00b46268 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 00b46268 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00b46268 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 00b46268 ["COPY", "register:4020:8", ["tmp:0:8"]]
- 00b46268 bytes 44039c9a
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6d9b2a98e303e988a96ee61f287cc4a5"></a>

### [`00b46394`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46394.md) → [`00b46618`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46618.md) _ZN8firebase4util17jniresultcallback19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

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
      "site": "00b463c0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b46644"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4662c",
      "incomplete_value": true,
      "site": "00b4662c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b463a8",
      "incomplete_value": true,
      "site": "00b463a8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b46628",
      "READ",
      [
        "storage",
        "01126710",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b463b4",
      "PARAM",
      [
        "storage",
        "002b0578",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b463b8",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5c240"
      ]
    ]
  ],
  "added": [
    [
      "00b46628",
      "READ",
      [
        "storage",
        "01126990",
        null,
        "undefined8"
      ]
    ],
    [
      "00b46638",
      "PARAM",
      [
        "storage",
        "002b04ed",
        null,
        "string"
      ]
    ],
    [
      "00b4663c",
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

- 旧版 [`00b463a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46394.md#insn-00b463a8) · [`00b463b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46394.md#insn-00b463b8) · [`00b463c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46394.md#insn-00b463c0)
- 新版 [`00b4662c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46618.md#insn-00b4662c)

~~~diff
- 00b463a8 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b463a8 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00b4662c ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b4662c ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b463a8 bytes e80000b5
+ 00b4662c bytes e80000b5
- 00b463b8 ["INT_ADD", "register:40f0:8", ["const:b463b8:8", "const:4:8"]]
- 00b463b8 ["CALL", null, ["callee:00c5c240:8"]]
- 00b463b8 bytes fe560494
- 00b463c0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:710:8"]]
- 00b463c0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b463c0 bytes 608a03f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a158354c1c22e0a52889d8d2e6bc2759"></a>

### [`00b463d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b463d4.md) → [`00b46658`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46658.md) _ZN8firebase4util17jniresultcallback19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS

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
      "definition_site": "00b46684",
      "incomplete_value": true,
      "site": "00b46684",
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
            "const:990:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b46400",
      "incomplete_value": true,
      "site": "00b46400",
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
            "const:710:8"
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
      "definition_site": "00b4666c",
      "incomplete_value": true,
      "site": "00b4666c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b463e8",
      "incomplete_value": true,
      "site": "00b463e8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b46674",
      "incomplete_value": false,
      "site": "00b4667c",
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
            "const:4ed:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b463f0",
      "incomplete_value": false,
      "site": "00b463f8",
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
            "const:578:8"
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
      "00b46668",
      "READ",
      [
        "storage",
        "01126710",
        null,
        "undefined8"
      ]
    ],
    [
      "00b46674",
      "PARAM",
      [
        "storage",
        "002b0578",
        null,
        "string"
      ]
    ],
    [
      "00b46684",
      "WRITE",
      [
        "storage",
        "01126710",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b46668",
      "READ",
      [
        "storage",
        "01126990",
        null,
        "undefined8"
      ]
    ],
    [
      "00b46674",
      "PARAM",
      [
        "storage",
        "002b04ed",
        null,
        "string"
      ]
    ],
    [
      "00b46684",
      "WRITE",
      [
        "storage",
        "01126990",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b463f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b463d4.md#insn-00b463f8) · [`00b46400`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b463d4.md#insn-00b46400) · [`00b463e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b463d4.md#insn-00b463e4)
- 新版 [`00b4667c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46658.md#insn-00b4667c) · [`00b46684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46658.md#insn-00b46684) · [`00b46668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46658.md#insn-00b46668)

~~~diff
- 00b463f8 ["INT_ADD", "register:40f0:8", ["const:b463f8:8", "const:4:8"]]
- 00b463f8 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4667c ["INT_ADD", "register:40f0:8", ["const:b4667c:8", "const:4:8"]]
+ 00b4667c ["CALL", null, ["callee:00c5c240:8"]]
- 00b463f8 bytes ee560494
+ 00b4667c bytes f1560494
- 00b46400 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:710:8"]]
- 00b46400 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b46684 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:990:8"]]
+ 00b46684 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b46400 bytes 608a03f9
+ 00b46684 bytes 60ca04f9
- 00b463e4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:710:8"]]
- 00b463e4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b46668 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:990:8"]]
+ 00b46668 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b463e4 bytes 688a43f9
+ 00b46668 bytes 68ca44f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-849767d9e9c05bf2aca5c727f2183989"></a>

### [`00b46414`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46414.md) → [`00b46698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46698.md) _ZN8firebase4util17jniresultcallback10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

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
      "definition_site": "00b466c8",
      "incomplete_value": true,
      "site": "00b466c8",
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
            "const:990:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b46444",
      "incomplete_value": true,
      "site": "00b46444",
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
            "const:710:8"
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
      "definition_site": "00b466ac",
      "incomplete_value": true,
      "site": "00b466ac",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b46428",
      "incomplete_value": true,
      "site": "00b46428",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b466b8",
      "incomplete_value": false,
      "site": "00b466c0",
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
            "const:4ed:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b46434",
      "incomplete_value": false,
      "site": "00b4643c",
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
            "const:578:8"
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
      "00b466a8",
      "READ",
      [
        "storage",
        "01126710",
        null,
        "undefined8"
      ]
    ],
    [
      "00b466b8",
      "PARAM",
      [
        "storage",
        "002b0578",
        null,
        "string"
      ]
    ],
    [
      "00b466c8",
      "WRITE",
      [
        "storage",
        "01126710",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b466a8",
      "READ",
      [
        "storage",
        "01126990",
        null,
        "undefined8"
      ]
    ],
    [
      "00b466b8",
      "PARAM",
      [
        "storage",
        "002b04ed",
        null,
        "string"
      ]
    ],
    [
      "00b466c8",
      "WRITE",
      [
        "storage",
        "01126990",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4643c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46414.md#insn-00b4643c) · [`00b46444`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46414.md#insn-00b46444) · [`00b46424`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46414.md#insn-00b46424)
- 新版 [`00b466c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46698.md#insn-00b466c0) · [`00b466c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46698.md#insn-00b466c8) · [`00b466a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46698.md#insn-00b466a8)

~~~diff
- 00b4643c ["INT_ADD", "register:40f0:8", ["const:b4643c:8", "const:4:8"]]
- 00b4643c ["CALL", null, ["callee:00c5c240:8"]]
+ 00b466c0 ["INT_ADD", "register:40f0:8", ["const:b466c0:8", "const:4:8"]]
+ 00b466c0 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4643c bytes dd560494
+ 00b466c0 bytes e0560494
- 00b46444 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:710:8"]]
- 00b46444 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b466c8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:990:8"]]
+ 00b466c8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b46444 bytes 608a03f9
+ 00b466c8 bytes 60ca04f9
- 00b46424 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:710:8"]]
- 00b46424 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b466a8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:990:8"]]
+ 00b466a8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b46424 bytes 688a43f9
+ 00b466a8 bytes 68ca44f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-09785ec99fa3cc44e3403b0488152d43"></a>

### [`00b46458`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46458.md) → [`00b466dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b466dc.md) _ZN8firebase4util17jniresultcallback10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4670c",
      "incomplete_value": true,
      "site": "00b4670c",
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
            "const:990:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b46488",
      "incomplete_value": true,
      "site": "00b46488",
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
            "const:710:8"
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
      "definition_site": "00b466f0",
      "incomplete_value": true,
      "site": "00b466f0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4646c",
      "incomplete_value": true,
      "site": "00b4646c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b466f8",
      "incomplete_value": false,
      "site": "00b46704",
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
            "const:4ed:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b46474",
      "incomplete_value": false,
      "site": "00b46480",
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
            "const:578:8"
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
      "00b466ec",
      "READ",
      [
        "storage",
        "01126710",
        null,
        "undefined8"
      ]
    ],
    [
      "00b466f8",
      "PARAM",
      [
        "storage",
        "002b0578",
        null,
        "string"
      ]
    ],
    [
      "00b4670c",
      "WRITE",
      [
        "storage",
        "01126710",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b466ec",
      "READ",
      [
        "storage",
        "01126990",
        null,
        "undefined8"
      ]
    ],
    [
      "00b466f8",
      "PARAM",
      [
        "storage",
        "002b04ed",
        null,
        "string"
      ]
    ],
    [
      "00b4670c",
      "WRITE",
      [
        "storage",
        "01126990",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b46480`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46458.md#insn-00b46480) · [`00b46488`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46458.md#insn-00b46488) · [`00b46468`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46458.md#insn-00b46468)
- 新版 [`00b46704`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b466dc.md#insn-00b46704) · [`00b4670c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b466dc.md#insn-00b4670c) · [`00b466ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b466dc.md#insn-00b466ec)

~~~diff
- 00b46480 ["INT_ADD", "register:40f0:8", ["const:b46480:8", "const:4:8"]]
- 00b46480 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b46704 ["INT_ADD", "register:40f0:8", ["const:b46704:8", "const:4:8"]]
+ 00b46704 ["CALL", null, ["callee:00c5c240:8"]]
- 00b46480 bytes cc560494
+ 00b46704 bytes cf560494
- 00b46488 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:710:8"]]
- 00b46488 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4670c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:990:8"]]
+ 00b4670c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b46488 bytes 608a03f9
+ 00b4670c bytes 60ca04f9
- 00b46468 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:710:8"]]
- 00b46468 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b466ec ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:990:8"]]
+ 00b466ec ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b46468 bytes 688a43f9
+ 00b466ec bytes 68ca44f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-84340d2473d8391965b3f428f30cc363"></a>

### [`00b464a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b464a8.md) → [`00b4672c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b4672c.md) _ZN8firebase4util17jniresultcallback15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 71.79% / 新版 71.79%

CFGの説明率　旧版 30.00% / 新版 42.86%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b467b4",
      "incomplete_value": true,
      "site": "00b467b4",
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
            "const:998:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b46530",
      "incomplete_value": true,
      "site": "00b46530",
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
            "const:718:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46504"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00b46788"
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
      "00b46740",
      "READ",
      [
        "storage",
        "01126718",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:00b464dc",
      "READ",
      [
        "storage",
        "01126710",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b46504",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b467ac"
      ]
    ]
  ],
  "added": [
    [
      "00b46740",
      "READ",
      [
        "storage",
        "01126998",
        null,
        "undefined1"
      ]
    ],
    [
      "00b46760",
      "READ",
      [
        "storage",
        "01126990",
        null,
        "undefined8"
      ]
    ],
    [
      "00b46788",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b467ac"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b464e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b464a8.md#insn-00b464e8) · [`00b46504`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b464a8.md#insn-00b46504) · [`00b46514`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b464a8.md#insn-00b46514)
- 新版 [`00b4676c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b4672c.md#insn-00b4676c)

~~~diff
- 00b464e8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b464e8 ["INT_ADD", "register:40f0:8", ["const:b464e8:8", "const:4:8"]]
- 00b464e8 ["CALLIND", null, ["register:0:8"]]
+ 00b4676c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4676c ["INT_ADD", "register:40f0:8", ["const:b4676c:8", "const:4:8"]]
+ 00b4676c ["CALLIND", null, ["register:0:8"]]
- 00b464e8 bytes 00013fd6
+ 00b4676c bytes 00013fd6
- 00b46504 ["CBRANCH", null, ["local:b7:8", "register:101:1"]]
- 00b46504 bytes 20010054
- 00b46514 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b46514 ["INT_ADD", "register:40f0:8", ["const:b46514:8", "const:4:8"]]
- 00b46514 ["CALLIND", null, ["register:0:8"]]
- 00b46514 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-29bea6bf569a86d99f7d9e789b7aa574"></a>

### [`00b465e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b465e4.md) → [`00b46868`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46868.md) _ZN8firebase4util17jniresultcallback14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "site": "00b465e4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b465e4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b465e8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b465e4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b465e8",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b465f8",
      "READ",
      [
        "storage",
        "01126710",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b46868",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b4686c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b4687c",
      "READ",
      [
        "storage",
        "01126990",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b465e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b465e4.md#insn-00b465e4) · [`00b465e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b465e4.md#insn-00b465e8) · [`00b46600`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b465e4.md#insn-00b46600)

~~~diff
- 00b465e4 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b465e4 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b465e4 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00b465e4 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b465e4 bytes f44fbea9
- 00b465e8 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b465e8 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b465e8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b465e8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b465e8 bytes fd7b01a9
- 00b46600 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b46600 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b46600 bytes 410100b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0b033955ee101c8028072f4d52c64d13"></a>

### [`00b46690`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46690.md) → [`00b46914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46914.md) _ZN8firebase4util17jniresultcallback13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "site": "00b466d0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b46954"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b466ac"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b466a4",
      "READ",
      [
        "storage",
        "01126710",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b466ac",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b46958"
      ]
    ],
    [
      "unmatched:00b466b4",
      "PARAM",
      [
        "storage",
        "002b0578",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b46928",
      "READ",
      [
        "storage",
        "01126990",
        null,
        "undefined8"
      ]
    ],
    [
      "00b46930",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b46958"
      ]
    ],
    [
      "00b46938",
      "PARAM",
      [
        "storage",
        "002b04ed",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b466ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46690.md#insn-00b466ac) · [`00b466c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46690.md#insn-00b466c8) · [`00b466d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46690.md#insn-00b466d0)
- 新版 [`00b4694c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46914.md#insn-00b4694c)

~~~diff
- 00b466ac ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b466ac ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b466ac bytes 410100b5
- 00b466c8 ["INT_ADD", "register:40f0:8", ["const:b466c8:8", "const:4:8"]]
- 00b466c8 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4694c ["INT_ADD", "register:40f0:8", ["const:b4694c:8", "const:4:8"]]
+ 00b4694c ["CALL", null, ["callee:00c5c240:8"]]
- 00b466c8 bytes 3a560494
+ 00b4694c bytes 3d560494
- 00b466d0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:710:8"]]
- 00b466d0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b466d0 bytes 808a03f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eff273e8385d12d2f4f86718b52351fd"></a>

### [`00b4677c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b4677c.md) → [`00b46a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46a00.md) _ZN8firebase4util26cppthreaddispatchercontext19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9al

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, return_value_candidate, unresolved_store_alignment

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `return_value_candidate` 1件, `unresolved_store_alignment` 4件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4677c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46780"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46780"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b4677c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b46780",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b46a10",
      "READ",
      [
        "storage",
        "01126738",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b46a00",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b46a04",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b46a10",
      "READ",
      [
        "storage",
        "011269b8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4677c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b4677c.md#insn-00b4677c) · [`00b46780`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b4677c.md#insn-00b46780) · [`00b46790`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b4677c.md#insn-00b46790)
- 新版 [`00b46a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46a00.md#insn-00b46a14)

~~~diff
- 00b4677c ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00b4677c ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00b4677c ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b4677c bytes f30f1ef8
- 00b46780 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b46780 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b46780 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b46780 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b46780 bytes fd7b01a9
- 00b46790 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b46790 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
+ 00b46a14 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b46a14 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b46790 bytes e80000b5
+ 00b46a14 bytes e80000b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c2b203f25add196218105aac6c0edcfc"></a>

### [`00b467bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b467bc.md) → [`00b46a40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46a40.md) _ZN8firebase4util26cppthreaddispatchercontext10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_condition, store_destination, unresolved_branch_alignment, unresolved_return_alignment

命令の説明率　旧版 58.82% / 新版 58.82%

CFGの説明率　旧版 12.50% / 新版 20.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 1件, `store_destination` 1件, `unresolved_branch_alignment` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b46a70",
      "incomplete_value": true,
      "site": "00b46a70",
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
            "const:9b8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b467ec",
      "incomplete_value": true,
      "site": "00b467ec",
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
            "const:738:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b467d0"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00b46a54"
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
      "unmatched:00b467cc",
      "READ",
      [
        "storage",
        "01126738",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b467d0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b467f0"
      ]
    ],
    [
      "00b46a70",
      "WRITE",
      [
        "storage",
        "01126738",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b46a50",
      "READ",
      [
        "storage",
        "011269b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b46a54",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b46a74"
      ]
    ],
    [
      "00b46a70",
      "WRITE",
      [
        "storage",
        "011269b8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b467d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b467bc.md#insn-00b467d0) · [`00b467ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b467bc.md#insn-00b467ec) · [`00b467fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b467bc.md#insn-00b467fc)
- 新版 [`00b46a70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46a40.md#insn-00b46a70)

~~~diff
- 00b467d0 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b467d0 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00b467d0 bytes 080100b5
- 00b467ec ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:738:8"]]
- 00b467ec ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b46a70 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9b8:8"]]
+ 00b46a70 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b467ec bytes 609e03f9
+ 00b46a70 bytes 60de04f9
- 00b467fc ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b467fc ["RETURN", null, ["register:0:8"]]
- 00b467fc bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3ce2f5ced3a71f5c2a6171bbba2e6ad4"></a>

### [`00b46800`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46800.md) → [`00b46a84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46a84.md) _ZN8firebase4util26cppthreaddispatchercontext10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 47.06% / 新版 47.06%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 4件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46800"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46804"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46804"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b46800",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b46804",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b46a94",
      "READ",
      [
        "storage",
        "01126738",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b46a84",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b46a88",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b46a94",
      "READ",
      [
        "storage",
        "011269b8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b46800`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46800.md#insn-00b46800) · [`00b46804`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46800.md#insn-00b46804) · [`00b46814`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46800.md#insn-00b46814)
- 新版 [`00b46a98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46a84.md#insn-00b46a98)

~~~diff
- 00b46800 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00b46800 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00b46800 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b46800 bytes f30f1ef8
- 00b46804 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b46804 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b46804 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b46804 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b46804 bytes fd7b01a9
- 00b46814 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b46814 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00b46a98 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b46a98 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00b46814 bytes 080100b5
+ 00b46a98 bytes 080100b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d7bda5aaa92c6467db186d29c1aed33c"></a>

### [`00b46850`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46850.md) → [`00b46ad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46ad4.md) _ZN8firebase4util26cppthreaddispatchercontext15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 79.49% / 新版 79.49%

CFGの説明率　旧版 18.18% / 新版 25.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b468d8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b46b5c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b46b08",
      "incomplete_value": true,
      "site": "00b46b14",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:9b8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": null,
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
      "unmatched:00b46864",
      "READ",
      [
        "storage",
        "01126740",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:00b46884",
      "READ",
      [
        "storage",
        "01126738",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b468d8",
      "WRITE",
      [
        "storage",
        "01126740",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b46ae8",
      "READ",
      [
        "storage",
        "011269c0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b46b08",
      "READ",
      [
        "storage",
        "011269b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b46b5c",
      "WRITE",
      [
        "storage",
        "011269c0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b46890`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46850.md#insn-00b46890) · [`00b468a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46850.md#insn-00b468a4) · [`00b468cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46850.md#insn-00b468cc)
- 新版 [`00b46b14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46ad4.md#insn-00b46b14)

~~~diff
- 00b46890 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b46890 ["INT_ADD", "register:40f0:8", ["const:b46890:8", "const:4:8"]]
- 00b46890 ["CALLIND", null, ["register:0:8"]]
+ 00b46b14 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b46b14 ["INT_ADD", "register:40f0:8", ["const:b46b14:8", "const:4:8"]]
+ 00b46b14 ["CALLIND", null, ["register:0:8"]]
- 00b46890 bytes 00013fd6
+ 00b46b14 bytes 00013fd6
- 00b468a4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b468a4 ["INT_ADD", "register:40f0:8", ["const:b468a4:8", "const:4:8"]]
- 00b468a4 ["CALLIND", null, ["register:0:8"]]
- 00b468a4 bytes 00013fd6
- 00b468cc ["COPY", "register:0:8", ["register:4040:8"]]
- 00b468cc ["INT_ADD", "register:40f0:8", ["const:b468cc:8", "const:4:8"]]
- 00b468cc ["CALLIND", null, ["register:0:8"]]
- 00b468cc bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fa9247ef22cbc42982108f8d19318067"></a>

### [`00b4698c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b4698c.md) → [`00b46c10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46c10.md) _ZN8firebase4util26cppthreaddispatchercontext14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md) [`00c5bfd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfd0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 71.43% / 新版 71.43%

CFGの説明率　旧版 12.50% / 新版 5.26%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b469cc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b46c50"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b469a8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b469a0",
      "READ",
      [
        "storage",
        "01126738",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b469a8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b46c54"
      ]
    ],
    [
      "unmatched:00b469b0",
      "PARAM",
      [
        "storage",
        "002be615",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b46c24",
      "READ",
      [
        "storage",
        "011269b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b46c2c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b46c54"
      ]
    ],
    [
      "00b46c34",
      "PARAM",
      [
        "storage",
        "002be615",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b469a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b4698c.md#insn-00b469a8) · [`00b469c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b4698c.md#insn-00b469c4) · [`00b469cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b4698c.md#insn-00b469cc)
- 新版 [`00b46c48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46c10.md#insn-00b46c48)

~~~diff
- 00b469a8 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b469a8 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b469a8 bytes 410100b5
- 00b469c4 ["INT_ADD", "register:40f0:8", ["const:b469c4:8", "const:4:8"]]
- 00b469c4 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b46c48 ["INT_ADD", "register:40f0:8", ["const:b46c48:8", "const:4:8"]]
+ 00b46c48 ["CALL", null, ["callee:00c5c240:8"]]
- 00b469c4 bytes 7b550494
+ 00b46c48 bytes 7e550494
- 00b469cc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:738:8"]]
- 00b469cc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b469cc bytes 809e03f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-449f11e0f8e35fd7ab53c4a0145fe69d"></a>

### [`00b46a38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46a38.md) → [`00b46cbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46cbc.md) _ZN8firebase4util26cppthreaddispatchercontext13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bf90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bf90.md) [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 71.43% / 新版 71.43%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46a78"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b46cfc"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46a54"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b46a4c",
      "READ",
      [
        "storage",
        "01126738",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b46a54",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b46d00"
      ]
    ],
    [
      "unmatched:00b46a5c",
      "PARAM",
      [
        "storage",
        "002be615",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b46cd0",
      "READ",
      [
        "storage",
        "011269b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b46cd8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b46d00"
      ]
    ],
    [
      "00b46ce0",
      "PARAM",
      [
        "storage",
        "002be615",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b46a54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46a38.md#insn-00b46a54) · [`00b46a70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46a38.md#insn-00b46a70) · [`00b46a78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46a38.md#insn-00b46a78)
- 新版 [`00b46cf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46cbc.md#insn-00b46cf4)

~~~diff
- 00b46a54 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b46a54 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00b46a54 bytes 410100b5
- 00b46a70 ["INT_ADD", "register:40f0:8", ["const:b46a70:8", "const:4:8"]]
- 00b46a70 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b46cf4 ["INT_ADD", "register:40f0:8", ["const:b46cf4:8", "const:4:8"]]
+ 00b46cf4 ["CALL", null, ["callee:00c5c240:8"]]
- 00b46a70 bytes 50550494
+ 00b46cf4 bytes 53550494
- 00b46a78 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:738:8"]]
- 00b46a78 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b46a78 bytes 809e03f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b4ab8392c0e192be96aefff15320e207"></a>

### [`00b46b24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46b24.md) → [`00b46da8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46da8.md) _ZN8firebase4util19cppthreaddispatcher19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocator

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 68.75% / 新版 68.75%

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
      "site": "00b46b50"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b46dd4"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b46dbc",
      "incomplete_value": true,
      "site": "00b46dbc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b46b38",
      "incomplete_value": true,
      "site": "00b46b38",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b46db8",
      "READ",
      [
        "storage",
        "01126770",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b46b40",
      "PARAM",
      [
        "storage",
        "002bae2d",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b46b48",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5c240"
      ]
    ]
  ],
  "added": [
    [
      "00b46db8",
      "READ",
      [
        "storage",
        "011269f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b46dc4",
      "PARAM",
      [
        "storage",
        "002bad8a",
        null,
        "string"
      ]
    ],
    [
      "00b46dcc",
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

- 旧版 [`00b46b38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46b24.md#insn-00b46b38) · [`00b46b48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46b24.md#insn-00b46b48) · [`00b46b50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46b24.md#insn-00b46b50)
- 新版 [`00b46dbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46da8.md#insn-00b46dbc)

~~~diff
- 00b46b38 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b46b38 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00b46dbc ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b46dbc ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00b46b38 bytes e80000b5
+ 00b46dbc bytes e80000b5
- 00b46b48 ["INT_ADD", "register:40f0:8", ["const:b46b48:8", "const:4:8"]]
- 00b46b48 ["CALL", null, ["callee:00c5c240:8"]]
- 00b46b48 bytes 1a550494
- 00b46b50 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:770:8"]]
- 00b46b50 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b46b50 bytes 60ba03f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-80fa7fc0fce9ce9324cc2bc7bc1403ab"></a>

### [`00b46ba8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46ba8.md) → [`00b46e2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46e2c.md) _ZN8firebase4util19cppthreaddispatcher10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, return_value_candidate, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 70.59% / 新版 70.59%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `return_value_candidate` 1件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46bd8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b46e5c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46bbc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b46bb8",
      "READ",
      [
        "storage",
        "01126770",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b46bbc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b46e60"
      ]
    ],
    [
      "unmatched:00b46bc4",
      "PARAM",
      [
        "storage",
        "002bae2d",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b46e3c",
      "READ",
      [
        "storage",
        "011269f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b46e40",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b46e60"
      ]
    ],
    [
      "00b46e48",
      "PARAM",
      [
        "storage",
        "002bad8a",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b46bbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46ba8.md#insn-00b46bbc) · [`00b46bd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46ba8.md#insn-00b46bd0) · [`00b46bd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46ba8.md#insn-00b46bd8)
- 新版 [`00b46e54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46e2c.md#insn-00b46e54)

~~~diff
- 00b46bbc ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b46bbc ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b46bbc bytes 080100b5
- 00b46bd0 ["INT_ADD", "register:40f0:8", ["const:b46bd0:8", "const:4:8"]]
- 00b46bd0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b46e54 ["INT_ADD", "register:40f0:8", ["const:b46e54:8", "const:4:8"]]
+ 00b46e54 ["CALL", null, ["callee:00c5c240:8"]]
- 00b46bd0 bytes f8540494
+ 00b46e54 bytes fb540494
- 00b46bd8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:770:8"]]
- 00b46bd8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b46bd8 bytes 60ba03f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9761196d14421768c9d9bc52431c8b04"></a>

### [`00b46bf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46bf8.md) → [`00b46e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46e7c.md) _ZN8firebase4util19cppthreaddispatcher15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 66.67% / 新版 66.67%

CFGの説明率　旧版 8.33% / 新版 6.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件, `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46bf8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46bfc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46bfc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b46bf8",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b46bfc",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b46c00",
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
      "00b46e7c",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b46e80",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b46e84",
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

- 旧版 [`00b46bf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46bf8.md#insn-00b46bf8) · [`00b46bfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46bf8.md#insn-00b46bfc) · [`00b46c00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46bf8.md#insn-00b46c00)

~~~diff
- 00b46bf8 ["COPY", "tmp:0:8", ["register:40a8:8"]]
- 00b46bf8 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00b46bf8 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b46bf8 bytes f50f1df8
- 00b46bfc ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b46bfc ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b46bfc ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b46bfc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b46bfc bytes f44f01a9
- 00b46c00 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b46c00 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b46c00 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b46c00 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b46c00 bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-45dfd3abe40c46fef967d6b4e92f10b7"></a>

### [`00b46d34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46d34.md) → [`00b46fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46fb8.md) _ZN8firebase4util19cppthreaddispatcher14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md) [`00c5bfd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfd0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)

変更の種類 branch_condition_or_target, call_argument_candidate, comparison, comparison_count, constant, control_flow, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 11.11% / 新版 11.11%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46d74"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b46ff8"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "00b46d5c",
      "incomplete_value": true,
      "site": "00b46d6c",
      "value": [
        "live",
        "register:4098:8"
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
      "00b46fcc",
      "READ",
      [
        "storage",
        "01126770",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b46d58",
      "PARAM",
      [
        "storage",
        "002bae2d",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b46d74",
      "WRITE",
      [
        "storage",
        "01126770",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b46fcc",
      "READ",
      [
        "storage",
        "011269f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b46fdc",
      "PARAM",
      [
        "storage",
        "002bad8a",
        null,
        "string"
      ]
    ],
    [
      "00b46ff8",
      "WRITE",
      [
        "storage",
        "011269f0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b46d6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46d34.md#insn-00b46d6c) · [`00b46d74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46d34.md#insn-00b46d74)
- 新版 [`00b46ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46fb8.md#insn-00b46ff0) · [`00b46ff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46fb8.md#insn-00b46ff8)

~~~diff
- 00b46d6c ["INT_ADD", "register:40f0:8", ["const:b46d6c:8", "const:4:8"]]
- 00b46d6c ["CALL", null, ["callee:00c5c240:8"]]
+ 00b46ff0 ["INT_ADD", "register:40f0:8", ["const:b46ff0:8", "const:4:8"]]
+ 00b46ff0 ["CALL", null, ["callee:00c5c240:8"]]
- 00b46d6c bytes 91540494
+ 00b46ff0 bytes 94540494
- 00b46d74 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:770:8"]]
- 00b46d74 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b46d74 bytes 80ba03f9
+ 00b46ff8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:9f0:8"]]
+ 00b46ff8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b46ff8 bytes 80fa04f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-00e1284a240cb0a980e4d4555e542999"></a>

### [`00b46de0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46de0.md) → [`00b47064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47064.md) _ZN8firebase4util19cppthreaddispatcher13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bf90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bf90.md) [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 67.86% / 新版 67.86%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46e20"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b470a4"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46dfc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b46df4",
      "READ",
      [
        "storage",
        "01126770",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b46dfc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b470a8"
      ]
    ],
    [
      "unmatched:00b46e04",
      "PARAM",
      [
        "storage",
        "002bae2d",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b47078",
      "READ",
      [
        "storage",
        "011269f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b47080",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b470a8"
      ]
    ],
    [
      "00b47088",
      "PARAM",
      [
        "storage",
        "002bad8a",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b46dfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46de0.md#insn-00b46dfc) · [`00b46e18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46de0.md#insn-00b46e18) · [`00b46e20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46de0.md#insn-00b46e20)
- 新版 [`00b4709c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47064.md#insn-00b4709c)

~~~diff
- 00b46dfc ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b46dfc ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00b46dfc bytes 410100b5
- 00b46e18 ["INT_ADD", "register:40f0:8", ["const:b46e18:8", "const:4:8"]]
- 00b46e18 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4709c ["INT_ADD", "register:40f0:8", ["const:b4709c:8", "const:4:8"]]
+ 00b4709c ["CALL", null, ["callee:00c5c240:8"]]
- 00b46e18 bytes 66540494
+ 00b4709c bytes 69540494
- 00b46e20 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:770:8"]]
- 00b46e20 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b46e20 bytes 80ba03f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f940ae87c9150a128a419ffed9943755"></a>

### [`00b46ecc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46ecc.md) → [`00b47150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47150.md) _ZN8firebase4util3log19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, return_value_candidate, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 25.00% / 新版 25.00%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 1件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46ecc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46ed0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46ed0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b46ecc",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b46ed0",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b46edc",
      "READ",
      [
        "storage",
        "01126798",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b47150",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b47154",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b47160",
      "READ",
      [
        "storage",
        "01126a18",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b46ecc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46ecc.md#insn-00b46ecc) · [`00b46ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46ecc.md#insn-00b46ed0) · [`00b46ee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46ecc.md#insn-00b46ee0)

~~~diff
- 00b46ecc ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00b46ecc ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00b46ecc ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b46ecc bytes f30f1ef8
- 00b46ed0 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b46ed0 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b46ed0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b46ed0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b46ed0 bytes fd7b01a9
- 00b46ee0 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b46ee0 ["CBRANCH", null, ["local:b8:8", "tmp:0:1"]]
- 00b46ee0 bytes e80000b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ec310762954ea651bcdb973691597978"></a>

### [`00b46f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46f50.md) → [`00b471d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b471d4.md) _ZN8firebase4util3log10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, return_value_candidate, unresolved_store_alignment

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 25.00% / 新版 12.50%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `return_value_candidate` 1件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46f80"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b47204"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b471e8",
      "incomplete_value": true,
      "site": "00b471e8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b46f64",
      "incomplete_value": true,
      "site": "00b46f64",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b471e4",
      "READ",
      [
        "storage",
        "01126798",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b46f6c",
      "PARAM",
      [
        "storage",
        "002bbe41",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b46f80",
      "WRITE",
      [
        "storage",
        "01126798",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b471e4",
      "READ",
      [
        "storage",
        "01126a18",
        null,
        "undefined8"
      ]
    ],
    [
      "00b471f0",
      "PARAM",
      [
        "storage",
        "002bbd9e",
        null,
        "string"
      ]
    ],
    [
      "00b47204",
      "WRITE",
      [
        "storage",
        "01126a18",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b46f64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46f50.md#insn-00b46f64) · [`00b46f78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46f50.md#insn-00b46f78) · [`00b46f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46f50.md#insn-00b46f80)
- 新版 [`00b471e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b471d4.md#insn-00b471e8) · [`00b471fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b471d4.md#insn-00b471fc)

~~~diff
- 00b46f64 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b46f64 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00b471e8 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b471e8 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00b46f64 bytes 080100b5
+ 00b471e8 bytes 080100b5
- 00b46f78 ["INT_ADD", "register:40f0:8", ["const:b46f78:8", "const:4:8"]]
- 00b46f78 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b471fc ["INT_ADD", "register:40f0:8", ["const:b471fc:8", "const:4:8"]]
+ 00b471fc ["CALL", null, ["callee:00c5c240:8"]]
- 00b46f78 bytes 0e540494
+ 00b471fc bytes 11540494
- 00b46f80 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:798:8"]]
- 00b46f80 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b46f80 bytes 60ce03f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e17a8a14afe531ffb8939d9b593c33af"></a>

### [`00b46fa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46fa0.md) → [`00b47224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47224.md) _ZN8firebase4util3log15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 38.46% / 新版 38.46%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 3件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46fa0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46fa4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b46fa4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b46fa0",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b46fa4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b46fa8",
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
      "00b47224",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b47228",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b4722c",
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

- 旧版 [`00b46fa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46fa0.md#insn-00b46fa0) · [`00b46fa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46fa0.md#insn-00b46fa4) · [`00b46fa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b46fa0.md#insn-00b46fa8)

~~~diff
- 00b46fa0 ["COPY", "tmp:0:8", ["register:40a8:8"]]
- 00b46fa0 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00b46fa0 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b46fa0 bytes f50f1df8
- 00b46fa4 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b46fa4 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b46fa4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b46fa4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b46fa4 bytes f44f01a9
- 00b46fa8 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b46fa8 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b46fa8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b46fa8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b46fa8 bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ddbb198a9e1363590d286aee816f66e5"></a>

### [`00b470dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b470dc.md) → [`00b47360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47360.md) _ZN8firebase4util3log14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "site": "00b4711c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b473a0"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b470f8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b470f0",
      "READ",
      [
        "storage",
        "01126798",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b470f8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b473a4"
      ]
    ],
    [
      "unmatched:00b47100",
      "PARAM",
      [
        "storage",
        "002bbe41",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b47374",
      "READ",
      [
        "storage",
        "01126a18",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4737c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b473a4"
      ]
    ],
    [
      "00b47384",
      "PARAM",
      [
        "storage",
        "002bbd9e",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b470f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b470dc.md#insn-00b470f8) · [`00b47114`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b470dc.md#insn-00b47114) · [`00b4711c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b470dc.md#insn-00b4711c)
- 新版 [`00b47398`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47360.md#insn-00b47398)

~~~diff
- 00b470f8 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b470f8 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b470f8 bytes 410100b5
- 00b47114 ["INT_ADD", "register:40f0:8", ["const:b47114:8", "const:4:8"]]
- 00b47114 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b47398 ["INT_ADD", "register:40f0:8", ["const:b47398:8", "const:4:8"]]
+ 00b47398 ["CALL", null, ["callee:00c5c240:8"]]
- 00b47114 bytes a7530494
+ 00b47398 bytes aa530494
- 00b4711c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:798:8"]]
- 00b4711c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4711c bytes 80ce03f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6ba3e1770a6616409d35927a3ab8ea79"></a>

### [`00b47188`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47188.md) → [`00b4740c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b4740c.md) _ZN8firebase4util3log13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "site": "00b471c8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4744c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b471a4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b4719c",
      "READ",
      [
        "storage",
        "01126798",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b471a4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b47450"
      ]
    ],
    [
      "unmatched:00b471ac",
      "PARAM",
      [
        "storage",
        "002bbe41",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b47420",
      "READ",
      [
        "storage",
        "01126a18",
        null,
        "undefined8"
      ]
    ],
    [
      "00b47428",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b47450"
      ]
    ],
    [
      "00b47430",
      "PARAM",
      [
        "storage",
        "002bbd9e",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b471a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47188.md#insn-00b471a4) · [`00b471c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47188.md#insn-00b471c0) · [`00b471c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47188.md#insn-00b471c8)
- 新版 [`00b47444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b4740c.md#insn-00b47444)

~~~diff
- 00b471a4 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b471a4 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b471a4 bytes 410100b5
- 00b471c0 ["INT_ADD", "register:40f0:8", ["const:b471c0:8", "const:4:8"]]
- 00b471c0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b47444 ["INT_ADD", "register:40f0:8", ["const:b47444:8", "const:4:8"]]
+ 00b47444 ["CALL", null, ["callee:00c5c240:8"]]
- 00b471c0 bytes 7c530494
+ 00b47444 bytes 7f530494
- 00b471c8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:798:8"]]
- 00b471c8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b471c8 bytes 80ce03f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bc38228290617c816472b71dffeed56c"></a>

### [`00b471f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b471f8.md) → [`00b4747c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b4747c.md) _ZN8firebase4util3log10GetFieldIdENS1_5FieldE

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
      "definition_site": "00b47498",
      "incomplete_value": false,
      "site": "00b4749c",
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
      "definition_site": "00b47214",
      "incomplete_value": false,
      "site": "00b47218",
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
      "definition_site": "00b474a8",
      "incomplete_value": true,
      "site": "00b474b4",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "00b47224",
      "incomplete_value": true,
      "site": "00b47230",
      "value": [
        "LOAD",
        "8",
        [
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
      "00b47498",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00b474a8",
      "DATA",
      [
        "storage",
        "011267b0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b47498",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b474a8",
      "DATA",
      [
        "storage",
        "01126a30",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b47218`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b471f8.md#insn-00b47218) · [`00b47214`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b471f8.md#insn-00b47214) · [`00b47220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b471f8.md#insn-00b47220)
- 新版 [`00b4749c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b4747c.md#insn-00b4749c) · [`00b47498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b4747c.md#insn-00b47498) · [`00b474a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b4747c.md#insn-00b474a4)

~~~diff
- 00b47218 ["INT_ADD", "register:40f0:8", ["const:b47218:8", "const:4:8"]]
- 00b47218 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b4749c ["INT_ADD", "register:40f0:8", ["const:b4749c:8", "const:4:8"]]
+ 00b4749c ["CALL", null, ["callee:00c5c330:8"]]
- 00b47218 bytes a2530494
+ 00b4749c bytes a5530494
- 00b47214 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00b47214 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b47214 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b47214 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b47498 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00b47498 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b47498 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b47498 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b47214 bytes 00681891
+ 00b47498 bytes 003c1691
- 00b47220 ["COPY", "tmp:0:8", ["const:7b0:8"]]
- 00b47220 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b47220 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b47220 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b474a4 ["COPY", "tmp:0:8", ["const:a30:8"]]
+ 00b474a4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b474a4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b474a4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b47220 bytes 08c11e91
+ 00b474a4 bytes 08c12891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1207f1c948449590c81c42c9994e180b"></a>

### [`00b47274`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47274.md) → [`00b474f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b474f8.md) _ZN8firebase4util10uribuilder19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, call, call_count, comparison, comparison_count, constant, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 50.00% / 新版 50.00%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_store_alignment` 4件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b47274"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b47278"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b47278"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b47274",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b47278",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b47508",
      "READ",
      [
        "storage",
        "011267b8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b474f8",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b474fc",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b47508",
      "READ",
      [
        "storage",
        "01126a38",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b47274`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47274.md#insn-00b47274) · [`00b47278`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47274.md#insn-00b47278) · [`00b47298`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47274.md#insn-00b47298)

~~~diff
- 00b47274 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00b47274 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00b47274 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b47274 bytes f30f1ef8
- 00b47278 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b47278 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b47278 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b47278 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b47278 bytes fd7b01a9
- 00b47298 ["INT_ADD", "register:40f0:8", ["const:b47298:8", "const:4:8"]]
- 00b47298 ["CALL", null, ["callee:00c5c240:8"]]
- 00b47298 bytes 46530494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ada7fb8ce673eb06c056e06417617ad2"></a>

### [`00b472b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b472b4.md) → [`00b47538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47538.md) _ZN8firebase4util10uribuilder10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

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
      "definition_site": "00b47568",
      "incomplete_value": true,
      "site": "00b47568",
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
            "const:a38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b472e4",
      "incomplete_value": true,
      "site": "00b472e4",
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
            "const:7b8:8"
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
      "definition_site": "00b4754c",
      "incomplete_value": true,
      "site": "00b4754c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b472c8",
      "incomplete_value": true,
      "site": "00b472c8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b47558",
      "incomplete_value": false,
      "site": "00b47560",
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
            "const:2fd:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b472d4",
      "incomplete_value": false,
      "site": "00b472dc",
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
            "const:388:8"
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
      "00b47548",
      "READ",
      [
        "storage",
        "011267b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b47558",
      "PARAM",
      [
        "storage",
        "002af388",
        null,
        "string"
      ]
    ],
    [
      "00b47568",
      "WRITE",
      [
        "storage",
        "011267b8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b47548",
      "READ",
      [
        "storage",
        "01126a38",
        null,
        "undefined8"
      ]
    ],
    [
      "00b47558",
      "PARAM",
      [
        "storage",
        "002af2fd",
        null,
        "string"
      ]
    ],
    [
      "00b47568",
      "WRITE",
      [
        "storage",
        "01126a38",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b472dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b472b4.md#insn-00b472dc) · [`00b472e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b472b4.md#insn-00b472e4) · [`00b472c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b472b4.md#insn-00b472c4)
- 新版 [`00b47560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47538.md#insn-00b47560) · [`00b47568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47538.md#insn-00b47568) · [`00b47548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47538.md#insn-00b47548)

~~~diff
- 00b472dc ["INT_ADD", "register:40f0:8", ["const:b472dc:8", "const:4:8"]]
- 00b472dc ["CALL", null, ["callee:00c5c240:8"]]
+ 00b47560 ["INT_ADD", "register:40f0:8", ["const:b47560:8", "const:4:8"]]
+ 00b47560 ["CALL", null, ["callee:00c5c240:8"]]
- 00b472dc bytes 35530494
+ 00b47560 bytes 38530494
- 00b472e4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:7b8:8"]]
- 00b472e4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b47568 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a38:8"]]
+ 00b47568 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b472e4 bytes 60de03f9
+ 00b47568 bytes 601e05f9
- 00b472c4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:7b8:8"]]
- 00b472c4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b47548 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a38:8"]]
+ 00b47548 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b472c4 bytes 68de43f9
+ 00b47548 bytes 681e45f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c7e42d5f6a28535d02731a2517e93e13"></a>

### [`00b472f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b472f8.md) → [`00b4757c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b4757c.md) _ZN8firebase4util10uribuilder10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00b475ac",
      "incomplete_value": true,
      "site": "00b475ac",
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
            "const:a38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b47328",
      "incomplete_value": true,
      "site": "00b47328",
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
            "const:7b8:8"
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
      "definition_site": "00b47590",
      "incomplete_value": true,
      "site": "00b47590",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4730c",
      "incomplete_value": true,
      "site": "00b4730c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b47598",
      "incomplete_value": false,
      "site": "00b475a4",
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
            "const:2fd:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b47314",
      "incomplete_value": false,
      "site": "00b47320",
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
            "const:388:8"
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
      "00b4758c",
      "READ",
      [
        "storage",
        "011267b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b47598",
      "PARAM",
      [
        "storage",
        "002af388",
        null,
        "string"
      ]
    ],
    [
      "00b475ac",
      "WRITE",
      [
        "storage",
        "011267b8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4758c",
      "READ",
      [
        "storage",
        "01126a38",
        null,
        "undefined8"
      ]
    ],
    [
      "00b47598",
      "PARAM",
      [
        "storage",
        "002af2fd",
        null,
        "string"
      ]
    ],
    [
      "00b475ac",
      "WRITE",
      [
        "storage",
        "01126a38",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b47320`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b472f8.md#insn-00b47320) · [`00b47328`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b472f8.md#insn-00b47328) · [`00b47308`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b472f8.md#insn-00b47308)
- 新版 [`00b475a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b4757c.md#insn-00b475a4) · [`00b475ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b4757c.md#insn-00b475ac) · [`00b4758c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b4757c.md#insn-00b4758c)

~~~diff
- 00b47320 ["INT_ADD", "register:40f0:8", ["const:b47320:8", "const:4:8"]]
- 00b47320 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b475a4 ["INT_ADD", "register:40f0:8", ["const:b475a4:8", "const:4:8"]]
+ 00b475a4 ["CALL", null, ["callee:00c5c240:8"]]
- 00b47320 bytes 24530494
+ 00b475a4 bytes 27530494
- 00b47328 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:7b8:8"]]
- 00b47328 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b475ac ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a38:8"]]
+ 00b475ac ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b47328 bytes 60de03f9
+ 00b475ac bytes 601e05f9
- 00b47308 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:7b8:8"]]
- 00b47308 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4758c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a38:8"]]
+ 00b4758c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b47308 bytes 68de43f9
+ 00b4758c bytes 681e45f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7c98a2851938f604cd481c437db718ff"></a>

### [`00b47348`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47348.md) → [`00b475cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b475cc.md) _ZN8firebase4util10uribuilder15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_call_alignment

命令の説明率　旧版 74.36% / 新版 74.36%

CFGの説明率　旧版 57.14% / 新版 44.44%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件, `unresolved_call_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b47654",
      "incomplete_value": true,
      "site": "00b47654",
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
            "const:a40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b473d0",
      "incomplete_value": true,
      "site": "00b473d0",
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
            "const:7c0:8"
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
      "site": "00b47388"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4739c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b475e0",
      "READ",
      [
        "storage",
        "011267c0",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:00b4737c",
      "READ",
      [
        "storage",
        "011267b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b47654",
      "WRITE",
      [
        "storage",
        "011267c0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b475e0",
      "READ",
      [
        "storage",
        "01126a40",
        null,
        "undefined1"
      ]
    ],
    [
      "00b47600",
      "READ",
      [
        "storage",
        "01126a38",
        null,
        "undefined8"
      ]
    ],
    [
      "00b47654",
      "WRITE",
      [
        "storage",
        "01126a40",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b47388`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47348.md#insn-00b47388) · [`00b4739c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47348.md#insn-00b4739c) · [`00b473d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47348.md#insn-00b473d0)
- 新版 [`00b47654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b475cc.md#insn-00b47654)

~~~diff
- 00b47388 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b47388 ["INT_ADD", "register:40f0:8", ["const:b47388:8", "const:4:8"]]
- 00b47388 ["CALLIND", null, ["register:0:8"]]
- 00b47388 bytes 00013fd6
- 00b4739c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4739c ["INT_ADD", "register:40f0:8", ["const:b4739c:8", "const:4:8"]]
- 00b4739c ["CALLIND", null, ["register:0:8"]]
- 00b4739c bytes 00013fd6
- 00b473d0 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b473d0 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:7c0:8"]]
- 00b473d0 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b47654 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b47654 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:a40:8"]]
+ 00b47654 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b473d0 bytes a0021f39
+ 00b47654 bytes a0022939
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fe768f70febb8812468d46f87ced1571"></a>

### [`00b473e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b473e4.md) → [`00b47668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47668.md) _ZN8firebase4util10uribuilder12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, constant, control_flow, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_store_alignment

命令の説明率　旧版 92.50% / 新版 92.50%

CFGの説明率　旧版 50.00% / 新版 55.56%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b47420"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b476f4",
      "incomplete_value": true,
      "site": "00b476f4",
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
            "const:a38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b47470",
      "incomplete_value": true,
      "site": "00b47470",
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
            "const:7b8:8"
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
      "site": "00b476a4"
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
      "00b4767c",
      "READ",
      [
        "storage",
        "011267b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b47688",
      "READ",
      [
        "storage",
        "011267c0",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:00b47420",
      "WRITE",
      [
        "storage",
        "011267c0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4767c",
      "READ",
      [
        "storage",
        "01126a38",
        null,
        "undefined8"
      ]
    ],
    [
      "00b47688",
      "READ",
      [
        "storage",
        "01126a40",
        null,
        "undefined1"
      ]
    ],
    [
      "00b476a4",
      "WRITE",
      [
        "storage",
        "01126a40",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b473fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b473e4.md#insn-00b473fc) · [`00b47420`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b473e4.md#insn-00b47420) · [`00b4746c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b473e4.md#insn-00b4746c)
- 新版 [`00b47680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47668.md#insn-00b47680) · [`00b476f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47668.md#insn-00b476f0)

~~~diff
- 00b473fc ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b473fc ["CBRANCH", null, ["local:b7:8", "tmp:0:1"]]
+ 00b47680 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
+ 00b47680 ["CBRANCH", null, ["local:b6:8", "tmp:0:1"]]
- 00b473fc bytes c10300b4
+ 00b47680 bytes c10300b4
- 00b47420 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b47420 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b47420 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:7c0:8"]]
- 00b47420 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b47420 bytes bf021f39
- 00b4746c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4746c ["INT_ADD", "register:40f0:8", ["const:b4746c:8", "const:4:8"]]
- 00b4746c ["CALLIND", null, ["register:0:8"]]
+ 00b476f0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b476f0 ["INT_ADD", "register:40f0:8", ["const:b476f0:8", "const:4:8"]]
+ 00b476f0 ["CALLIND", null, ["register:0:8"]]
- 00b4746c bytes 00013fd6
+ 00b476f0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3cd2c0cd242b41ba576452a39e66c31a"></a>

### [`00b47484`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47484.md) → [`00b47708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47708.md) _ZN8firebase4util10uribuilder14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md) [`00c5bfd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfd0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)

変更の種類 branch_condition_or_target, call_argument_candidate, comparison, comparison_count, constant, control_flow, control_flow_count, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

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
      "site": "00b474c4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b47748"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b474a0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b47498",
      "READ",
      [
        "storage",
        "011267b8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b474a0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4774c"
      ]
    ],
    [
      "unmatched:00b474a8",
      "PARAM",
      [
        "storage",
        "002af388",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4771c",
      "READ",
      [
        "storage",
        "01126a38",
        null,
        "undefined8"
      ]
    ],
    [
      "00b47724",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4774c"
      ]
    ],
    [
      "00b4772c",
      "PARAM",
      [
        "storage",
        "002af2fd",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b474a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47484.md#insn-00b474a0) · [`00b474bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47484.md#insn-00b474bc) · [`00b474c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47484.md#insn-00b474c4)
- 新版 [`00b47740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47708.md#insn-00b47740)

~~~diff
- 00b474a0 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b474a0 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b474a0 bytes 410100b5
- 00b474bc ["INT_ADD", "register:40f0:8", ["const:b474bc:8", "const:4:8"]]
- 00b474bc ["CALL", null, ["callee:00c5c240:8"]]
+ 00b47740 ["INT_ADD", "register:40f0:8", ["const:b47740:8", "const:4:8"]]
+ 00b47740 ["CALL", null, ["callee:00c5c240:8"]]
- 00b474bc bytes bd520494
+ 00b47740 bytes c0520494
- 00b474c4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:7b8:8"]]
- 00b474c4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b474c4 bytes 80de03f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3395aa75b17539808cd20d171fe2f4dc"></a>

### [`00b474f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b474f4.md) → [`00b47778`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47778.md) _ZN8firebase4util10uribuilder11GetMethodIdENS1_6MethodE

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
      "definition_site": "00b47794",
      "incomplete_value": false,
      "site": "00b47798",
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
      "definition_site": "00b47510",
      "incomplete_value": false,
      "site": "00b47514",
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
      "definition_site": "00b477a4",
      "incomplete_value": true,
      "site": "00b477b0",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "00b47520",
      "incomplete_value": true,
      "site": "00b4752c",
      "value": [
        "LOAD",
        "8",
        [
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
      "00b47794",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00b477a4",
      "DATA",
      [
        "storage",
        "011267c8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b47794",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b477a4",
      "DATA",
      [
        "storage",
        "01126a48",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b47514`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b474f4.md#insn-00b47514) · [`00b47510`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b474f4.md#insn-00b47510) · [`00b4751c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b474f4.md#insn-00b4751c)
- 新版 [`00b47798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47778.md#insn-00b47798) · [`00b47794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47778.md#insn-00b47794) · [`00b477a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47778.md#insn-00b477a0)

~~~diff
- 00b47514 ["INT_ADD", "register:40f0:8", ["const:b47514:8", "const:4:8"]]
- 00b47514 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b47798 ["INT_ADD", "register:40f0:8", ["const:b47798:8", "const:4:8"]]
+ 00b47798 ["CALL", null, ["callee:00c5c330:8"]]
- 00b47514 bytes e3520494
+ 00b47798 bytes e6520494
- 00b47510 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00b47510 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b47510 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b47510 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b47794 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00b47794 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b47794 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b47794 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b47510 bytes 008c1191
+ 00b47794 bytes 00600f91
- 00b4751c ["COPY", "tmp:0:8", ["const:7c8:8"]]
- 00b4751c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b4751c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b4751c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b477a0 ["COPY", "tmp:0:8", ["const:a48:8"]]
+ 00b477a0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b477a0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b477a0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b4751c bytes 08211f91
+ 00b477a0 bytes 08212991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-95ed9f2114a555e086f0201534ff9437"></a>

### [`00b47530`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47530.md) → [`00b477b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b477b4.md) _ZN8firebase4util10uribuilder13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b477f4",
      "incomplete_value": true,
      "site": "00b477f4",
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
            "const:a38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b47570",
      "incomplete_value": true,
      "site": "00b47570",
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
            "const:7b8:8"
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
      "definition_site": "00b477d0",
      "incomplete_value": true,
      "site": "00b477d0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4754c",
      "incomplete_value": true,
      "site": "00b4754c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b477d8",
      "incomplete_value": false,
      "site": "00b477ec",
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
            "const:2fd:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b47554",
      "incomplete_value": false,
      "site": "00b47568",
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
            "const:388:8"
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
      "00b477c8",
      "READ",
      [
        "storage",
        "011267b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b477d8",
      "PARAM",
      [
        "storage",
        "002af388",
        null,
        "string"
      ]
    ],
    [
      "00b477f4",
      "WRITE",
      [
        "storage",
        "011267b8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b477c8",
      "READ",
      [
        "storage",
        "01126a38",
        null,
        "undefined8"
      ]
    ],
    [
      "00b477d8",
      "PARAM",
      [
        "storage",
        "002af2fd",
        null,
        "string"
      ]
    ],
    [
      "00b477f4",
      "WRITE",
      [
        "storage",
        "01126a38",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b47568`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47530.md#insn-00b47568) · [`00b47570`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47530.md#insn-00b47570) · [`00b47544`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47530.md#insn-00b47544)
- 新版 [`00b477ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b477b4.md#insn-00b477ec) · [`00b477f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b477b4.md#insn-00b477f4) · [`00b477c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b477b4.md#insn-00b477c8)

~~~diff
- 00b47568 ["INT_ADD", "register:40f0:8", ["const:b47568:8", "const:4:8"]]
- 00b47568 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b477ec ["INT_ADD", "register:40f0:8", ["const:b477ec:8", "const:4:8"]]
+ 00b477ec ["CALL", null, ["callee:00c5c240:8"]]
- 00b47568 bytes 92520494
+ 00b477ec bytes 95520494
- 00b47570 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:7b8:8"]]
- 00b47570 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b477f4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a38:8"]]
+ 00b477f4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b47570 bytes 80de03f9
+ 00b477f4 bytes 801e05f9
- 00b47544 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:7b8:8"]]
- 00b47544 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b477c8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a38:8"]]
+ 00b477c8 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b47544 bytes 81de43f9
+ 00b477c8 bytes 811e45f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d299927ed4b52e4ac956f8e9838a7d30"></a>

### [`00b475a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b475a0.md) → [`00b47824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47824.md) _ZN8firebase4util10uribuilder10GetFieldIdENS1_5FieldE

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
      "definition_site": "00b47840",
      "incomplete_value": false,
      "site": "00b47844",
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
      "definition_site": "00b475bc",
      "incomplete_value": false,
      "site": "00b475c0",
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
      "definition_site": "00b47850",
      "incomplete_value": true,
      "site": "00b4785c",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "00b475cc",
      "incomplete_value": true,
      "site": "00b475d8",
      "value": [
        "LOAD",
        "8",
        [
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
      "00b47840",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00b47850",
      "DATA",
      [
        "storage",
        "011267e0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b47840",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b47850",
      "DATA",
      [
        "storage",
        "01126a60",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b475c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b475a0.md#insn-00b475c0) · [`00b475bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b475a0.md#insn-00b475bc) · [`00b475c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b475a0.md#insn-00b475c8)
- 新版 [`00b47844`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47824.md#insn-00b47844) · [`00b47840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47824.md#insn-00b47840) · [`00b4784c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47824.md#insn-00b4784c)

~~~diff
- 00b475c0 ["INT_ADD", "register:40f0:8", ["const:b475c0:8", "const:4:8"]]
- 00b475c0 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b47844 ["INT_ADD", "register:40f0:8", ["const:b47844:8", "const:4:8"]]
+ 00b47844 ["CALL", null, ["callee:00c5c330:8"]]
- 00b475c0 bytes b8520494
+ 00b47844 bytes bb520494
- 00b475bc ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00b475bc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b475bc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b475bc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b47840 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00b47840 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b47840 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b47840 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b475bc bytes 00681891
+ 00b47840 bytes 003c1691
- 00b475c8 ["COPY", "tmp:0:8", ["const:7e0:8"]]
- 00b475c8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b475c8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b475c8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b4784c ["COPY", "tmp:0:8", ["const:a60:8"]]
+ 00b4784c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4784c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4784c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b475c8 bytes 08811f91
+ 00b4784c bytes 08812991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2d5011577c8d936e126586fd1fd6fd1d"></a>

### [`00b475dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b475dc.md) → [`00b47860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47860.md) _ZN8firebase4util3url19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS0_16Cla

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
      "definition_site": "00b4788c",
      "incomplete_value": true,
      "site": "00b4788c",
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
    "old": {
      "definition_site": "00b47608",
      "incomplete_value": true,
      "site": "00b47608",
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
            "const:7e8:8"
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
      "definition_site": "00b47874",
      "incomplete_value": true,
      "site": "00b47874",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b475f0",
      "incomplete_value": true,
      "site": "00b475f0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b47880",
      "incomplete_value": false,
      "site": "00b47884",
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
            "const:117:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b475fc",
      "incomplete_value": false,
      "site": "00b47600",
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
            "const:1ab:8"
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
      "00b47870",
      "READ",
      [
        "storage",
        "011267e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b47880",
      "PARAM",
      [
        "storage",
        "002bd1ab",
        null,
        "string"
      ]
    ],
    [
      "00b4788c",
      "WRITE",
      [
        "storage",
        "011267e8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b47870",
      "READ",
      [
        "storage",
        "01126a68",
        null,
        "undefined8"
      ]
    ],
    [
      "00b47880",
      "PARAM",
      [
        "storage",
        "002bd117",
        null,
        "string"
      ]
    ],
    [
      "00b4788c",
      "WRITE",
      [
        "storage",
        "01126a68",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b47600`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b475dc.md#insn-00b47600) · [`00b47608`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b475dc.md#insn-00b47608) · [`00b475ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b475dc.md#insn-00b475ec)
- 新版 [`00b47884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47860.md#insn-00b47884) · [`00b4788c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47860.md#insn-00b4788c) · [`00b47870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47860.md#insn-00b47870)

~~~diff
- 00b47600 ["INT_ADD", "register:40f0:8", ["const:b47600:8", "const:4:8"]]
- 00b47600 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b47884 ["INT_ADD", "register:40f0:8", ["const:b47884:8", "const:4:8"]]
+ 00b47884 ["CALL", null, ["callee:00c5c240:8"]]
- 00b47600 bytes 6c520494
+ 00b47884 bytes 6f520494
- 00b47608 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:7e8:8"]]
- 00b47608 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4788c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a68:8"]]
+ 00b4788c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b47608 bytes 60f603f9
+ 00b4788c bytes 603605f9
- 00b475ec ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:7e8:8"]]
- 00b475ec ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b47870 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a68:8"]]
+ 00b47870 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b475ec bytes 68f643f9
+ 00b47870 bytes 683645f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d3ef0fd627d4f558b4fe6ad9dd964b3f"></a>

### [`00b4761c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b4761c.md) → [`00b478a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b478a0.md) _ZN8firebase4util3url19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "site": "00b47648"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b478cc"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b478b4",
      "incomplete_value": true,
      "site": "00b478b4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b47630",
      "incomplete_value": true,
      "site": "00b47630",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b478b0",
      "READ",
      [
        "storage",
        "011267e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b478b4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b4764c"
      ]
    ],
    [
      "unmatched:00b47638",
      "PARAM",
      [
        "storage",
        "002bd1ab",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b478b0",
      "READ",
      [
        "storage",
        "01126a68",
        null,
        "undefined8"
      ]
    ],
    [
      "00b478b4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b478d0"
      ]
    ],
    [
      "00b478bc",
      "PARAM",
      [
        "storage",
        "002bd117",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b47640`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b4761c.md#insn-00b47640) · [`00b47648`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b4761c.md#insn-00b47648) · [`00b47658`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b4761c.md#insn-00b47658)

~~~diff
- 00b47640 ["INT_ADD", "register:40f0:8", ["const:b47640:8", "const:4:8"]]
- 00b47640 ["CALL", null, ["callee:00c5c240:8"]]
- 00b47640 bytes 5c520494
- 00b47648 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:7e8:8"]]
- 00b47648 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b47648 bytes 60f603f9
- 00b47658 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b47658 ["RETURN", null, ["register:0:8"]]
- 00b47658 bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-54f94bb9391c567751106247ef3c49c5"></a>

### [`00b4765c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b4765c.md) → [`00b478e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b478e0.md) _ZN8firebase4util3url10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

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
      "site": "00b4768c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b47910"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b478f4",
      "incomplete_value": true,
      "site": "00b478f4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b47670",
      "incomplete_value": true,
      "site": "00b47670",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b478f0",
      "READ",
      [
        "storage",
        "011267e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b478f4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b47690"
      ]
    ],
    [
      "unmatched:00b4767c",
      "PARAM",
      [
        "storage",
        "002bd1ab",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b478f0",
      "READ",
      [
        "storage",
        "01126a68",
        null,
        "undefined8"
      ]
    ],
    [
      "00b478f4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b47914"
      ]
    ],
    [
      "00b47900",
      "PARAM",
      [
        "storage",
        "002bd117",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b47684`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b4765c.md#insn-00b47684) · [`00b4768c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b4765c.md#insn-00b4768c) · [`00b4769c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b4765c.md#insn-00b4769c)

~~~diff
- 00b47684 ["INT_ADD", "register:40f0:8", ["const:b47684:8", "const:4:8"]]
- 00b47684 ["CALL", null, ["callee:00c5c240:8"]]
- 00b47684 bytes 4b520494
- 00b4768c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:7e8:8"]]
- 00b4768c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4768c bytes 60f603f9
- 00b4769c ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b4769c ["RETURN", null, ["register:0:8"]]
- 00b4769c bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-506d3dcefb10ee492bfbd0d4267a242c"></a>

### [`00b476a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b476a0.md) → [`00b47924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47924.md) _ZN8firebase4util3url10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00b47954",
      "incomplete_value": true,
      "site": "00b47954",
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
    "old": {
      "definition_site": "00b476d0",
      "incomplete_value": true,
      "site": "00b476d0",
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
            "const:7e8:8"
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
      "definition_site": "00b47938",
      "incomplete_value": true,
      "site": "00b47938",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b476b4",
      "incomplete_value": true,
      "site": "00b476b4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b47940",
      "incomplete_value": false,
      "site": "00b4794c",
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
            "const:117:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b476bc",
      "incomplete_value": false,
      "site": "00b476c8",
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
            "const:1ab:8"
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
      "00b47934",
      "READ",
      [
        "storage",
        "011267e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b47940",
      "PARAM",
      [
        "storage",
        "002bd1ab",
        null,
        "string"
      ]
    ],
    [
      "00b47954",
      "WRITE",
      [
        "storage",
        "011267e8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b47934",
      "READ",
      [
        "storage",
        "01126a68",
        null,
        "undefined8"
      ]
    ],
    [
      "00b47940",
      "PARAM",
      [
        "storage",
        "002bd117",
        null,
        "string"
      ]
    ],
    [
      "00b47954",
      "WRITE",
      [
        "storage",
        "01126a68",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b476c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b476a0.md#insn-00b476c8) · [`00b476d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b476a0.md#insn-00b476d0) · [`00b476b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b476a0.md#insn-00b476b0)
- 新版 [`00b4794c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47924.md#insn-00b4794c) · [`00b47954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47924.md#insn-00b47954) · [`00b47934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47924.md#insn-00b47934)

~~~diff
- 00b476c8 ["INT_ADD", "register:40f0:8", ["const:b476c8:8", "const:4:8"]]
- 00b476c8 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4794c ["INT_ADD", "register:40f0:8", ["const:b4794c:8", "const:4:8"]]
+ 00b4794c ["CALL", null, ["callee:00c5c240:8"]]
- 00b476c8 bytes 3a520494
+ 00b4794c bytes 3d520494
- 00b476d0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:7e8:8"]]
- 00b476d0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b47954 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a68:8"]]
+ 00b47954 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b476d0 bytes 60f603f9
+ 00b47954 bytes 603605f9
- 00b476b0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:7e8:8"]]
- 00b476b0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b47934 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a68:8"]]
+ 00b47934 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b476b0 bytes 68f643f9
+ 00b47934 bytes 683645f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cca4bbc3f0a61f5a45dd27c05e88ee08"></a>

### [`00b476f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b476f0.md) → [`00b47974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47974.md) _ZN8firebase4util3url15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 84.62% / 新版 84.62%

CFGの説明率　旧版 22.22% / 新版 28.57%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_store_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b476f0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b476f4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b476f4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b476f0",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b476f4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b476f8",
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
      "00b47974",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b47978",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b4797c",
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

- 旧版 [`00b476f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b476f0.md#insn-00b476f0) · [`00b476f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b476f0.md#insn-00b476f4) · [`00b476f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b476f0.md#insn-00b476f8)

~~~diff
- 00b476f0 ["COPY", "tmp:0:8", ["register:40a8:8"]]
- 00b476f0 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00b476f0 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b476f0 bytes f50f1df8
- 00b476f4 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b476f4 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b476f4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b476f4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b476f4 bytes f44f01a9
- 00b476f8 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b476f8 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b476f8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b476f8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b476f8 bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-154a5ae413690395a2dee6f941ba2b0f"></a>

### [`00b4778c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b4778c.md) → [`00b47a10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47a10.md) _ZN8firebase4util3url12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_store_alignment

命令の説明率　旧版 82.50% / 新版 82.50%

CFGの説明率　旧版 18.18% / 新版 20.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件, `unresolved_store_alignment` 6件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4778c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b47790"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b47790"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b4778c",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b47790",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b47794",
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
      "00b47a10",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b47a14",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b47a18",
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

- 旧版 [`00b4778c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b4778c.md#insn-00b4778c) · [`00b47790`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b4778c.md#insn-00b47790) · [`00b47794`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b4778c.md#insn-00b47794)

~~~diff
- 00b4778c ["COPY", "tmp:0:8", ["register:40a8:8"]]
- 00b4778c ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00b4778c ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b4778c bytes f50f1df8
- 00b47790 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b47790 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b47790 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b47790 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b47790 bytes f44f01a9
- 00b47794 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b47794 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b47794 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b47794 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b47794 bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-60040bb806f90ff32b055c9a978dda17"></a>

### [`00b4782c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b4782c.md) → [`00b47ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47ab0.md) _ZN8firebase4util3url14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md) [`00c5bfd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfd0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 67.86% / 新版 67.86%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4786c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b47af0"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b47848"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b47840",
      "READ",
      [
        "storage",
        "011267e8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b47848",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b47af4"
      ]
    ],
    [
      "unmatched:00b47850",
      "PARAM",
      [
        "storage",
        "002bd1ab",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b47ac4",
      "READ",
      [
        "storage",
        "01126a68",
        null,
        "undefined8"
      ]
    ],
    [
      "00b47acc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b47af4"
      ]
    ],
    [
      "00b47ad4",
      "PARAM",
      [
        "storage",
        "002bd117",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b47848`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b4782c.md#insn-00b47848) · [`00b47864`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b4782c.md#insn-00b47864) · [`00b4786c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b4782c.md#insn-00b4786c)
- 新版 [`00b47ae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47ab0.md#insn-00b47ae8)

~~~diff
- 00b47848 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b47848 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b47848 bytes 410100b5
- 00b47864 ["INT_ADD", "register:40f0:8", ["const:b47864:8", "const:4:8"]]
- 00b47864 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b47ae8 ["INT_ADD", "register:40f0:8", ["const:b47ae8:8", "const:4:8"]]
+ 00b47ae8 ["CALL", null, ["callee:00c5c240:8"]]
- 00b47864 bytes d3510494
+ 00b47ae8 bytes d6510494
- 00b4786c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:7e8:8"]]
- 00b4786c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4786c bytes 80f603f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-acf919385a201d1a2a89964204857d4d"></a>

### [`00b4789c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b4789c.md) → [`00b47b20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47b20.md) _ZN8firebase4util3url11GetMethodIdENS1_6MethodE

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
      "definition_site": "00b47b3c",
      "incomplete_value": false,
      "site": "00b47b40",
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
      "definition_site": "00b478b8",
      "incomplete_value": false,
      "site": "00b478bc",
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
      "definition_site": "00b47b4c",
      "incomplete_value": true,
      "site": "00b47b58",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "00b478c8",
      "incomplete_value": true,
      "site": "00b478d4",
      "value": [
        "LOAD",
        "8",
        [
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
      "00b47b3c",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00b47b4c",
      "DATA",
      [
        "storage",
        "011267f8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b47b3c",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b47b4c",
      "DATA",
      [
        "storage",
        "01126a78",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b478bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b4789c.md#insn-00b478bc) · [`00b478b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b4789c.md#insn-00b478b8) · [`00b478c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b4789c.md#insn-00b478c4)
- 新版 [`00b47b40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47b20.md#insn-00b47b40) · [`00b47b3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47b20.md#insn-00b47b3c) · [`00b47b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47b20.md#insn-00b47b48)

~~~diff
- 00b478bc ["INT_ADD", "register:40f0:8", ["const:b478bc:8", "const:4:8"]]
- 00b478bc ["CALL", null, ["callee:00c5c330:8"]]
+ 00b47b40 ["INT_ADD", "register:40f0:8", ["const:b47b40:8", "const:4:8"]]
+ 00b47b40 ["CALL", null, ["callee:00c5c330:8"]]
- 00b478bc bytes f9510494
+ 00b47b40 bytes fc510494
- 00b478b8 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00b478b8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b478b8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b478b8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b47b3c ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00b47b3c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b47b3c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b47b3c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b478b8 bytes 008c1191
+ 00b47b3c bytes 00600f91
- 00b478c4 ["COPY", "tmp:0:8", ["const:7f8:8"]]
- 00b478c4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b478c4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b478c4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b47b48 ["COPY", "tmp:0:8", ["const:a78:8"]]
+ 00b47b48 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b47b48 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b47b48 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b478c4 bytes 08e11f91
+ 00b47b48 bytes 08e12991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-69d9717f13ab35fb0a63827eb3fb6234"></a>

### [`00b478d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b478d8.md) → [`00b47b5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47b5c.md) _ZN8firebase4util3url13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "site": "00b47918"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b47b9c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b478f4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b478ec",
      "READ",
      [
        "storage",
        "011267e8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b478f4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b47ba0"
      ]
    ],
    [
      "unmatched:00b478fc",
      "PARAM",
      [
        "storage",
        "002bd1ab",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b47b70",
      "READ",
      [
        "storage",
        "01126a68",
        null,
        "undefined8"
      ]
    ],
    [
      "00b47b78",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b47ba0"
      ]
    ],
    [
      "00b47b80",
      "PARAM",
      [
        "storage",
        "002bd117",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b478f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b478d8.md#insn-00b478f4) · [`00b47910`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b478d8.md#insn-00b47910) · [`00b47918`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b478d8.md#insn-00b47918)
- 新版 [`00b47b94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47b5c.md#insn-00b47b94)

~~~diff
- 00b478f4 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b478f4 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b478f4 bytes 410100b5
- 00b47910 ["INT_ADD", "register:40f0:8", ["const:b47910:8", "const:4:8"]]
- 00b47910 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b47b94 ["INT_ADD", "register:40f0:8", ["const:b47b94:8", "const:4:8"]]
+ 00b47b94 ["CALL", null, ["callee:00c5c240:8"]]
- 00b47910 bytes a8510494
+ 00b47b94 bytes ab510494
- 00b47918 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:7e8:8"]]
- 00b47918 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b47918 bytes 80f603f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2f9aa868d3629064154c226f3e4d0032"></a>

### [`00b47948`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47948.md) → [`00b47bcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47bcc.md) _ZN8firebase4util3url10GetFieldIdENS1_5FieldE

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
      "definition_site": "00b47be8",
      "incomplete_value": false,
      "site": "00b47bec",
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
      "definition_site": "00b47964",
      "incomplete_value": false,
      "site": "00b47968",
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
      "definition_site": "00b47bf8",
      "incomplete_value": true,
      "site": "00b47c04",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "00b47974",
      "incomplete_value": true,
      "site": "00b47980",
      "value": [
        "LOAD",
        "8",
        [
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
      "00b47be8",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00b47bf8",
      "DATA",
      [
        "storage",
        "01126808",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b47be8",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b47bf8",
      "DATA",
      [
        "storage",
        "01126a88",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b47968`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47948.md#insn-00b47968) · [`00b47964`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47948.md#insn-00b47964) · [`00b47970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47948.md#insn-00b47970)
- 新版 [`00b47bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47bcc.md#insn-00b47bec) · [`00b47be8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47bcc.md#insn-00b47be8) · [`00b47bf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47bcc.md#insn-00b47bf4)

~~~diff
- 00b47968 ["INT_ADD", "register:40f0:8", ["const:b47968:8", "const:4:8"]]
- 00b47968 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b47bec ["INT_ADD", "register:40f0:8", ["const:b47bec:8", "const:4:8"]]
+ 00b47bec ["CALL", null, ["callee:00c5c330:8"]]
- 00b47968 bytes ce510494
+ 00b47bec bytes d1510494
- 00b47964 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00b47964 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b47964 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b47964 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b47be8 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00b47be8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b47be8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b47be8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b47964 bytes 00681891
+ 00b47be8 bytes 003c1691
- 00b47970 ["COPY", "tmp:0:8", ["const:808:8"]]
- 00b47970 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b47970 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b47970 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b47bf4 ["COPY", "tmp:0:8", ["const:a88:8"]]
+ 00b47bf4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b47bf4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b47bf4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b47970 bytes 08212091
+ 00b47bf4 bytes 08212a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-335c934eeb46cb31f68d41232cedf092"></a>

### [`00b47984`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47984.md) → [`00b47c08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47c08.md) _ZN8firebase4util18file_output_stream19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorI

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
      "definition_site": "00b47c34",
      "incomplete_value": true,
      "site": "00b47c34",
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
            "const:a90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b479b0",
      "incomplete_value": true,
      "site": "00b479b0",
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
            "const:810:8"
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
      "definition_site": "00b47c1c",
      "incomplete_value": true,
      "site": "00b47c1c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b47998",
      "incomplete_value": true,
      "site": "00b47998",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b47c28",
      "incomplete_value": false,
      "site": "00b47c2c",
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
            "const:524:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b479a4",
      "incomplete_value": false,
      "site": "00b479a8",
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
            "const:5af:8"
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
      "00b47c18",
      "READ",
      [
        "storage",
        "01126810",
        null,
        "undefined8"
      ]
    ],
    [
      "00b47c28",
      "PARAM",
      [
        "storage",
        "002b05af",
        null,
        "string"
      ]
    ],
    [
      "00b47c34",
      "WRITE",
      [
        "storage",
        "01126810",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b47c18",
      "READ",
      [
        "storage",
        "01126a90",
        null,
        "undefined8"
      ]
    ],
    [
      "00b47c28",
      "PARAM",
      [
        "storage",
        "002b0524",
        null,
        "string"
      ]
    ],
    [
      "00b47c34",
      "WRITE",
      [
        "storage",
        "01126a90",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b479a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47984.md#insn-00b479a8) · [`00b479b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47984.md#insn-00b479b0) · [`00b47994`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47984.md#insn-00b47994)
- 新版 [`00b47c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47c08.md#insn-00b47c2c) · [`00b47c34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47c08.md#insn-00b47c34) · [`00b47c18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47c08.md#insn-00b47c18)

~~~diff
- 00b479a8 ["INT_ADD", "register:40f0:8", ["const:b479a8:8", "const:4:8"]]
- 00b479a8 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b47c2c ["INT_ADD", "register:40f0:8", ["const:b47c2c:8", "const:4:8"]]
+ 00b47c2c ["CALL", null, ["callee:00c5c240:8"]]
- 00b479a8 bytes 82510494
+ 00b47c2c bytes 85510494
- 00b479b0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:810:8"]]
- 00b479b0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b47c34 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a90:8"]]
+ 00b47c34 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b479b0 bytes 600a04f9
+ 00b47c34 bytes 604a05f9
- 00b47994 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:810:8"]]
- 00b47994 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b47c18 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a90:8"]]
+ 00b47c18 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b47994 bytes 680a44f9
+ 00b47c18 bytes 684a45f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f342fbaf1825712c75d646fa349e3901"></a>

### [`00b479c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b479c4.md) → [`00b47c48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47c48.md) _ZN8firebase4util18file_output_stream19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorI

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
      "definition_site": "00b47c74",
      "incomplete_value": true,
      "site": "00b47c74",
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
            "const:a90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b479f0",
      "incomplete_value": true,
      "site": "00b479f0",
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
            "const:810:8"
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
      "definition_site": "00b47c5c",
      "incomplete_value": true,
      "site": "00b47c5c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b479d8",
      "incomplete_value": true,
      "site": "00b479d8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b47c64",
      "incomplete_value": false,
      "site": "00b47c6c",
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
            "const:524:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b479e0",
      "incomplete_value": false,
      "site": "00b479e8",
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
            "const:5af:8"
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
      "00b47c58",
      "READ",
      [
        "storage",
        "01126810",
        null,
        "undefined8"
      ]
    ],
    [
      "00b47c64",
      "PARAM",
      [
        "storage",
        "002b05af",
        null,
        "string"
      ]
    ],
    [
      "00b47c74",
      "WRITE",
      [
        "storage",
        "01126810",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b47c58",
      "READ",
      [
        "storage",
        "01126a90",
        null,
        "undefined8"
      ]
    ],
    [
      "00b47c64",
      "PARAM",
      [
        "storage",
        "002b0524",
        null,
        "string"
      ]
    ],
    [
      "00b47c74",
      "WRITE",
      [
        "storage",
        "01126a90",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b479e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b479c4.md#insn-00b479e8) · [`00b479f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b479c4.md#insn-00b479f0) · [`00b479d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b479c4.md#insn-00b479d4)
- 新版 [`00b47c6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47c48.md#insn-00b47c6c) · [`00b47c74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47c48.md#insn-00b47c74) · [`00b47c58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47c48.md#insn-00b47c58)

~~~diff
- 00b479e8 ["INT_ADD", "register:40f0:8", ["const:b479e8:8", "const:4:8"]]
- 00b479e8 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b47c6c ["INT_ADD", "register:40f0:8", ["const:b47c6c:8", "const:4:8"]]
+ 00b47c6c ["CALL", null, ["callee:00c5c240:8"]]
- 00b479e8 bytes 72510494
+ 00b47c6c bytes 75510494
- 00b479f0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:810:8"]]
- 00b479f0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b47c74 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a90:8"]]
+ 00b47c74 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b479f0 bytes 600a04f9
+ 00b47c74 bytes 604a05f9
- 00b479d4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:810:8"]]
- 00b479d4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b47c58 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a90:8"]]
+ 00b47c58 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b479d4 bytes 680a44f9
+ 00b47c58 bytes 684a45f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-abccddf13dbd884025dd0b34618fe8a9"></a>

### [`00b47a04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47a04.md) → [`00b47c88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47c88.md) _ZN8firebase4util18file_output_stream10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 70.59% / 新版 70.59%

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
      "site": "00b47a34"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b47cb8"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b47c9c",
      "incomplete_value": true,
      "site": "00b47c9c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b47a18",
      "incomplete_value": true,
      "site": "00b47a18",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b47c98",
      "READ",
      [
        "storage",
        "01126810",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b47a24",
      "PARAM",
      [
        "storage",
        "002b05af",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b47a2c",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5c240"
      ]
    ]
  ],
  "added": [
    [
      "00b47c98",
      "READ",
      [
        "storage",
        "01126a90",
        null,
        "undefined8"
      ]
    ],
    [
      "00b47ca8",
      "PARAM",
      [
        "storage",
        "002b0524",
        null,
        "string"
      ]
    ],
    [
      "00b47cb0",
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

- 旧版 [`00b47a18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47a04.md#insn-00b47a18) · [`00b47a2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47a04.md#insn-00b47a2c) · [`00b47a34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47a04.md#insn-00b47a34)
- 新版 [`00b47c9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47c88.md#insn-00b47c9c)

~~~diff
- 00b47a18 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b47a18 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00b47c9c ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b47c9c ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b47a18 bytes 080100b5
+ 00b47c9c bytes 080100b5
- 00b47a2c ["INT_ADD", "register:40f0:8", ["const:b47a2c:8", "const:4:8"]]
- 00b47a2c ["CALL", null, ["callee:00c5c240:8"]]
- 00b47a2c bytes 61510494
- 00b47a34 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:810:8"]]
- 00b47a34 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b47a34 bytes 600a04f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0a34c18817975c226bf46954bd5da05e"></a>

### [`00b47a48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47a48.md) → [`00b47ccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47ccc.md) _ZN8firebase4util18file_output_stream10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b47a78"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b47cfc"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b47ce0",
      "incomplete_value": true,
      "site": "00b47ce0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b47a5c",
      "incomplete_value": true,
      "site": "00b47a5c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b47cdc",
      "READ",
      [
        "storage",
        "01126810",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b47a64",
      "PARAM",
      [
        "storage",
        "002b05af",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b47a78",
      "WRITE",
      [
        "storage",
        "01126810",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b47cdc",
      "READ",
      [
        "storage",
        "01126a90",
        null,
        "undefined8"
      ]
    ],
    [
      "00b47ce8",
      "PARAM",
      [
        "storage",
        "002b0524",
        null,
        "string"
      ]
    ],
    [
      "00b47cfc",
      "WRITE",
      [
        "storage",
        "01126a90",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b47a5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47a48.md#insn-00b47a5c) · [`00b47a70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47a48.md#insn-00b47a70) · [`00b47a78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47a48.md#insn-00b47a78)
- 新版 [`00b47ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47ccc.md#insn-00b47ce0) · [`00b47cf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47ccc.md#insn-00b47cf4)

~~~diff
- 00b47a5c ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b47a5c ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
+ 00b47ce0 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b47ce0 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b47a5c bytes 080100b5
+ 00b47ce0 bytes 080100b5
- 00b47a70 ["INT_ADD", "register:40f0:8", ["const:b47a70:8", "const:4:8"]]
- 00b47a70 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b47cf4 ["INT_ADD", "register:40f0:8", ["const:b47cf4:8", "const:4:8"]]
+ 00b47cf4 ["CALL", null, ["callee:00c5c240:8"]]
- 00b47a70 bytes 50510494
+ 00b47cf4 bytes 53510494
- 00b47a78 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:810:8"]]
- 00b47a78 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b47a78 bytes 600a04f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-df26aebc78f2910c30cebfdb0e148169"></a>

### [`00b47a98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47a98.md) → [`00b47d1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47d1c.md) _ZN8firebase4util18file_output_stream15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_call_alignment

命令の説明率　旧版 89.74% / 新版 89.74%

CFGの説明率　旧版 37.50% / 新版 33.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_destination` 1件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b47da4",
      "incomplete_value": true,
      "site": "00b47da4",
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
            "const:a98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b47b20",
      "incomplete_value": true,
      "site": "00b47b20",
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
            "const:818:8"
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
      "definition_site": "00b47d50",
      "incomplete_value": true,
      "site": "00b47d5c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:a90:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b47acc",
      "incomplete_value": true,
      "site": "00b47ad8",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:810:8"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b47d48",
      "incomplete_value": true,
      "site": "00b47d5c",
      "value": [
        "live",
        "register:4010:8"
      ]
    },
    "old": null,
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
      "00b47d30",
      "READ",
      [
        "storage",
        "01126818",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:00b47acc",
      "READ",
      [
        "storage",
        "01126810",
        null,
        "undefined8"
      ]
    ],
    [
      "00b47da4",
      "WRITE",
      [
        "storage",
        "01126818",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b47d30",
      "READ",
      [
        "storage",
        "01126a98",
        null,
        "undefined1"
      ]
    ],
    [
      "00b47d50",
      "READ",
      [
        "storage",
        "01126a90",
        null,
        "undefined8"
      ]
    ],
    [
      "00b47da4",
      "WRITE",
      [
        "storage",
        "01126a98",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b47ad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47a98.md#insn-00b47ad8) · [`00b47b04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47a98.md#insn-00b47b04) · [`00b47b20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47a98.md#insn-00b47b20)
- 新版 [`00b47d5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47d1c.md#insn-00b47d5c) · [`00b47da4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47d1c.md#insn-00b47da4)

~~~diff
- 00b47ad8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b47ad8 ["INT_ADD", "register:40f0:8", ["const:b47ad8:8", "const:4:8"]]
- 00b47ad8 ["CALLIND", null, ["register:0:8"]]
+ 00b47d5c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b47d5c ["INT_ADD", "register:40f0:8", ["const:b47d5c:8", "const:4:8"]]
+ 00b47d5c ["CALLIND", null, ["register:0:8"]]
- 00b47ad8 bytes 00013fd6
+ 00b47d5c bytes 00013fd6
- 00b47b04 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b47b04 ["INT_ADD", "register:40f0:8", ["const:b47b04:8", "const:4:8"]]
- 00b47b04 ["CALLIND", null, ["register:0:8"]]
- 00b47b04 bytes 00013fd6
- 00b47b20 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b47b20 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:818:8"]]
- 00b47b20 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b47da4 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b47da4 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:a98:8"]]
+ 00b47da4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b47b20 bytes a0622039
+ 00b47da4 bytes a0622a39
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-621b9831d72fa722d96db3c98559279e"></a>

### [`00b47b34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47b34.md) → [`00b47db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47db8.md) _ZN8firebase4util18file_output_stream12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 33.33% / 新版 40.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b47b34"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b47b38"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b47b38"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b47b34",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b47b38",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b47b3c",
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
      "00b47db8",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b47dbc",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b47dc0",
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

- 旧版 [`00b47b34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47b34.md#insn-00b47b34) · [`00b47b38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47b34.md#insn-00b47b38) · [`00b47b3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47b34.md#insn-00b47b3c)

~~~diff
- 00b47b34 ["COPY", "tmp:0:8", ["register:40a8:8"]]
- 00b47b34 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00b47b34 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b47b34 bytes f50f1df8
- 00b47b38 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b47b38 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b47b38 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b47b38 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b47b38 bytes f44f01a9
- 00b47b3c ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b47b3c ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b47b3c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b47b3c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b47b3c bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f3e0ea853472b23486ffda2bd943b36c"></a>

### [`00b47bd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47bd4.md) → [`00b47e58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47e58.md) _ZN8firebase4util18file_output_stream14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md) [`00c5bfd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfd0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)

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
      "site": "00b47c14"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b47e98"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b47bf0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b47be8",
      "READ",
      [
        "storage",
        "01126810",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b47bf0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b47e9c"
      ]
    ],
    [
      "unmatched:00b47bf8",
      "PARAM",
      [
        "storage",
        "002b05af",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b47e6c",
      "READ",
      [
        "storage",
        "01126a90",
        null,
        "undefined8"
      ]
    ],
    [
      "00b47e74",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b47e9c"
      ]
    ],
    [
      "00b47e7c",
      "PARAM",
      [
        "storage",
        "002b0524",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b47bf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47bd4.md#insn-00b47bf0) · [`00b47c0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47bd4.md#insn-00b47c0c) · [`00b47c14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47bd4.md#insn-00b47c14)
- 新版 [`00b47e90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47e58.md#insn-00b47e90)

~~~diff
- 00b47bf0 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b47bf0 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b47bf0 bytes 410100b5
- 00b47c0c ["INT_ADD", "register:40f0:8", ["const:b47c0c:8", "const:4:8"]]
- 00b47c0c ["CALL", null, ["callee:00c5c240:8"]]
+ 00b47e90 ["INT_ADD", "register:40f0:8", ["const:b47e90:8", "const:4:8"]]
+ 00b47e90 ["CALL", null, ["callee:00c5c240:8"]]
- 00b47c0c bytes e9500494
+ 00b47e90 bytes ec500494
- 00b47c14 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:810:8"]]
- 00b47c14 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b47c14 bytes 800a04f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-555aaa9f1d55a230ef680695f4392cda"></a>

### [`00b47c80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47c80.md) → [`00b47f04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47f04.md) _ZN8firebase4util18file_output_stream13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b47f44",
      "incomplete_value": true,
      "site": "00b47f44",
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
            "const:a90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b47cc0",
      "incomplete_value": true,
      "site": "00b47cc0",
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
            "const:810:8"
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
      "definition_site": "00b47f20",
      "incomplete_value": true,
      "site": "00b47f20",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b47c9c",
      "incomplete_value": true,
      "site": "00b47c9c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b47f28",
      "incomplete_value": false,
      "site": "00b47f3c",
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
            "const:524:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b47ca4",
      "incomplete_value": false,
      "site": "00b47cb8",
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
            "const:5af:8"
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
      "00b47f18",
      "READ",
      [
        "storage",
        "01126810",
        null,
        "undefined8"
      ]
    ],
    [
      "00b47f28",
      "PARAM",
      [
        "storage",
        "002b05af",
        null,
        "string"
      ]
    ],
    [
      "00b47f44",
      "WRITE",
      [
        "storage",
        "01126810",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b47f18",
      "READ",
      [
        "storage",
        "01126a90",
        null,
        "undefined8"
      ]
    ],
    [
      "00b47f28",
      "PARAM",
      [
        "storage",
        "002b0524",
        null,
        "string"
      ]
    ],
    [
      "00b47f44",
      "WRITE",
      [
        "storage",
        "01126a90",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b47cb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47c80.md#insn-00b47cb8) · [`00b47cc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47c80.md#insn-00b47cc0) · [`00b47c94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47c80.md#insn-00b47c94)
- 新版 [`00b47f3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47f04.md#insn-00b47f3c) · [`00b47f44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47f04.md#insn-00b47f44) · [`00b47f18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47f04.md#insn-00b47f18)

~~~diff
- 00b47cb8 ["INT_ADD", "register:40f0:8", ["const:b47cb8:8", "const:4:8"]]
- 00b47cb8 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b47f3c ["INT_ADD", "register:40f0:8", ["const:b47f3c:8", "const:4:8"]]
+ 00b47f3c ["CALL", null, ["callee:00c5c240:8"]]
- 00b47cb8 bytes be500494
+ 00b47f3c bytes c1500494
- 00b47cc0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:810:8"]]
- 00b47cc0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b47f44 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a90:8"]]
+ 00b47f44 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b47cc0 bytes 800a04f9
+ 00b47f44 bytes 804a05f9
- 00b47c94 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:810:8"]]
- 00b47c94 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b47f18 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a90:8"]]
+ 00b47f18 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b47c94 bytes 810a44f9
+ 00b47f18 bytes 814a45f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aa759bae1476a910bfa4d16359289b25"></a>

### [`00b47d2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47d2c.md) → [`00b47fb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47fb0.md) _ZN8firebase4util16dex_class_loader19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9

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
      "definition_site": "00b47fdc",
      "incomplete_value": true,
      "site": "00b47fdc",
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
            "const:ac0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b47d58",
      "incomplete_value": true,
      "site": "00b47d58",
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
            "const:840:8"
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
      "definition_site": "00b47fc4",
      "incomplete_value": true,
      "site": "00b47fc4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b47d40",
      "incomplete_value": true,
      "site": "00b47d40",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b47fd0",
      "incomplete_value": false,
      "site": "00b47fd4",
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
            "const:a3d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b47d4c",
      "incomplete_value": false,
      "site": "00b47d50",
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
            "const:ad1:8"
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
      "00b47fc0",
      "READ",
      [
        "storage",
        "01126840",
        null,
        "undefined8"
      ]
    ],
    [
      "00b47fd0",
      "PARAM",
      [
        "storage",
        "002b8ad1",
        null,
        "string"
      ]
    ],
    [
      "00b47fdc",
      "WRITE",
      [
        "storage",
        "01126840",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b47fc0",
      "READ",
      [
        "storage",
        "01126ac0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b47fd0",
      "PARAM",
      [
        "storage",
        "002b8a3d",
        null,
        "string"
      ]
    ],
    [
      "00b47fdc",
      "WRITE",
      [
        "storage",
        "01126ac0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b47d50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47d2c.md#insn-00b47d50) · [`00b47d58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47d2c.md#insn-00b47d58) · [`00b47d3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47d2c.md#insn-00b47d3c)
- 新版 [`00b47fd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47fb0.md#insn-00b47fd4) · [`00b47fdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47fb0.md#insn-00b47fdc) · [`00b47fc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47fb0.md#insn-00b47fc0)

~~~diff
- 00b47d50 ["INT_ADD", "register:40f0:8", ["const:b47d50:8", "const:4:8"]]
- 00b47d50 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b47fd4 ["INT_ADD", "register:40f0:8", ["const:b47fd4:8", "const:4:8"]]
+ 00b47fd4 ["CALL", null, ["callee:00c5c240:8"]]
- 00b47d50 bytes 98500494
+ 00b47fd4 bytes 9b500494
- 00b47d58 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:840:8"]]
- 00b47d58 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b47fdc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ac0:8"]]
+ 00b47fdc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b47d58 bytes 602204f9
+ 00b47fdc bytes 606205f9
- 00b47d3c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:840:8"]]
- 00b47d3c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b47fc0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ac0:8"]]
+ 00b47fc0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b47d3c bytes 682244f9
+ 00b47fc0 bytes 686245f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3c5ad54100ff0d0009cc5c87684433b7"></a>

### [`00b47d6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47d6c.md) → [`00b47ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b47/00b47ff0.md) _ZN8firebase4util16dex_class_loader19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9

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
      "site": "00b47d98"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4801c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b48004",
      "incomplete_value": true,
      "site": "00b48004",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b47d80",
      "incomplete_value": true,
      "site": "00b47d80",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b48000",
      "READ",
      [
        "storage",
        "01126840",
        null,
        "undefined8"
      ]
    ],
    [
      "00b48004",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b47d9c"
      ]
    ],
    [
      "unmatched:00b47d88",
      "PARAM",
      [
        "storage",
        "002b8ad1",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b48000",
      "READ",
      [
        "storage",
        "01126ac0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b48004",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b48020"
      ]
    ],
    [
      "00b4800c",
      "PARAM",
      [
        "storage",
        "002b8a3d",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b47d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47d6c.md#insn-00b47d90) · [`00b47d98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47d6c.md#insn-00b47d98) · [`00b47da8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47d6c.md#insn-00b47da8)

~~~diff
- 00b47d90 ["INT_ADD", "register:40f0:8", ["const:b47d90:8", "const:4:8"]]
- 00b47d90 ["CALL", null, ["callee:00c5c240:8"]]
- 00b47d90 bytes 88500494
- 00b47d98 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:840:8"]]
- 00b47d98 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b47d98 bytes 602204f9
- 00b47da8 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b47da8 ["RETURN", null, ["register:0:8"]]
- 00b47da8 bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-594d9057567bd923f8d540266d9cb66a"></a>

### [`00b47dac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47dac.md) → [`00b48030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48030.md) _ZN8firebase4util16dex_class_loader10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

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
      "definition_site": "00b48060",
      "incomplete_value": true,
      "site": "00b48060",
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
            "const:ac0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b47ddc",
      "incomplete_value": true,
      "site": "00b47ddc",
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
            "const:840:8"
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
      "definition_site": "00b48044",
      "incomplete_value": true,
      "site": "00b48044",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b47dc0",
      "incomplete_value": true,
      "site": "00b47dc0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b48050",
      "incomplete_value": false,
      "site": "00b48058",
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
            "const:a3d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b47dcc",
      "incomplete_value": false,
      "site": "00b47dd4",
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
            "const:ad1:8"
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
      "00b48040",
      "READ",
      [
        "storage",
        "01126840",
        null,
        "undefined8"
      ]
    ],
    [
      "00b48050",
      "PARAM",
      [
        "storage",
        "002b8ad1",
        null,
        "string"
      ]
    ],
    [
      "00b48060",
      "WRITE",
      [
        "storage",
        "01126840",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b48040",
      "READ",
      [
        "storage",
        "01126ac0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b48050",
      "PARAM",
      [
        "storage",
        "002b8a3d",
        null,
        "string"
      ]
    ],
    [
      "00b48060",
      "WRITE",
      [
        "storage",
        "01126ac0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b47dd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47dac.md#insn-00b47dd4) · [`00b47ddc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47dac.md#insn-00b47ddc) · [`00b47dbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47dac.md#insn-00b47dbc)
- 新版 [`00b48058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48030.md#insn-00b48058) · [`00b48060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48030.md#insn-00b48060) · [`00b48040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48030.md#insn-00b48040)

~~~diff
- 00b47dd4 ["INT_ADD", "register:40f0:8", ["const:b47dd4:8", "const:4:8"]]
- 00b47dd4 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b48058 ["INT_ADD", "register:40f0:8", ["const:b48058:8", "const:4:8"]]
+ 00b48058 ["CALL", null, ["callee:00c5c240:8"]]
- 00b47dd4 bytes 77500494
+ 00b48058 bytes 7a500494
- 00b47ddc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:840:8"]]
- 00b47ddc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b48060 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ac0:8"]]
+ 00b48060 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b47ddc bytes 602204f9
+ 00b48060 bytes 606205f9
- 00b47dbc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:840:8"]]
- 00b47dbc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b48040 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ac0:8"]]
+ 00b48040 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b47dbc bytes 682244f9
+ 00b48040 bytes 686245f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-33d14b295e762b5ceb5ec24b8a9ac876"></a>

### [`00b47df0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47df0.md) → [`00b48074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48074.md) _ZN8firebase4util16dex_class_loader10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, call_argument_candidate, comparison, comparison_count, constant, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 70.59% / 新版 70.59%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_store_alignment` 4件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b47df0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b47df4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b47df4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b47df0",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b47df4",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b48084",
      "READ",
      [
        "storage",
        "01126840",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b48074",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b48078",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b48084",
      "READ",
      [
        "storage",
        "01126ac0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b47df0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47df0.md#insn-00b47df0) · [`00b47df4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47df0.md#insn-00b47df4) · [`00b47e18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47df0.md#insn-00b47e18)
- 新版 [`00b4809c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48074.md#insn-00b4809c)

~~~diff
- 00b47df0 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00b47df0 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00b47df0 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b47df0 bytes f30f1ef8
- 00b47df4 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b47df4 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b47df4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b47df4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b47df4 bytes fd7b01a9
- 00b47e18 ["INT_ADD", "register:40f0:8", ["const:b47e18:8", "const:4:8"]]
- 00b47e18 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4809c ["INT_ADD", "register:40f0:8", ["const:b4809c:8", "const:4:8"]]
+ 00b4809c ["CALL", null, ["callee:00c5c240:8"]]
- 00b47e18 bytes 66500494
+ 00b4809c bytes 69500494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e34829cc1abfcc27e81d8a029eb3e1c8"></a>

### [`00b47e40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47e40.md) → [`00b480c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b480c4.md) _ZN8firebase4util16dex_class_loader15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 92.31% / 新版 92.31%

CFGの説明率　旧版 28.57% / 新版 22.22%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b47ec8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4814c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b480f8",
      "incomplete_value": true,
      "site": "00b48104",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ac0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b47e74",
      "incomplete_value": true,
      "site": "00b47e80",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:840:8"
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
      "00b480d8",
      "READ",
      [
        "storage",
        "01126848",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:00b47e74",
      "READ",
      [
        "storage",
        "01126840",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b47ec8",
      "WRITE",
      [
        "storage",
        "01126848",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b480d8",
      "READ",
      [
        "storage",
        "01126ac8",
        null,
        "undefined1"
      ]
    ],
    [
      "00b480f8",
      "READ",
      [
        "storage",
        "01126ac0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4814c",
      "WRITE",
      [
        "storage",
        "01126ac8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b47e80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47e40.md#insn-00b47e80) · [`00b47ec8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47e40.md#insn-00b47ec8)
- 新版 [`00b48104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b480c4.md#insn-00b48104) · [`00b4814c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b480c4.md#insn-00b4814c)

~~~diff
- 00b47e80 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b47e80 ["INT_ADD", "register:40f0:8", ["const:b47e80:8", "const:4:8"]]
- 00b47e80 ["CALLIND", null, ["register:0:8"]]
+ 00b48104 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b48104 ["INT_ADD", "register:40f0:8", ["const:b48104:8", "const:4:8"]]
+ 00b48104 ["CALLIND", null, ["register:0:8"]]
- 00b47e80 bytes 00013fd6
+ 00b48104 bytes 00013fd6
- 00b47ec8 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b47ec8 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:848:8"]]
- 00b47ec8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b47ec8 bytes a0222139
+ 00b4814c ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b4814c ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:ac8:8"]]
+ 00b4814c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b4814c bytes a0222b39
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cf7fd937b5a9f33c30735d0a2b023e3c"></a>

### [`00b47edc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47edc.md) → [`00b48160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48160.md) _ZN8firebase4util16dex_class_loader12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_store_alignment

命令の説明率　旧版 90.00% / 新版 90.00%

CFGの説明率　旧版 55.56% / 新版 50.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b47f18"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b481ec",
      "incomplete_value": true,
      "site": "00b481ec",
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
            "const:ac0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b47f68",
      "incomplete_value": true,
      "site": "00b47f68",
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
            "const:840:8"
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
      "site": "00b4819c"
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
      "00b48174",
      "READ",
      [
        "storage",
        "01126840",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b47efc",
      "READ",
      [
        "storage",
        "01126848",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:00b47f18",
      "WRITE",
      [
        "storage",
        "01126848",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b48174",
      "READ",
      [
        "storage",
        "01126ac0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b48180",
      "READ",
      [
        "storage",
        "01126ac8",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4819c",
      "WRITE",
      [
        "storage",
        "01126ac8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b47ef4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47edc.md#insn-00b47ef4) · [`00b47f18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47edc.md#insn-00b47f18) · [`00b47f64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47edc.md#insn-00b47f64)
- 新版 [`00b48178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48160.md#insn-00b48178) · [`00b481e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48160.md#insn-00b481e8)

~~~diff
- 00b47ef4 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b47ef4 ["CBRANCH", null, ["local:b6:8", "tmp:0:1"]]
+ 00b48178 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
+ 00b48178 ["CBRANCH", null, ["local:b7:8", "tmp:0:1"]]
- 00b47ef4 bytes c10300b4
+ 00b48178 bytes c10300b4
- 00b47f18 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b47f18 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b47f18 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:848:8"]]
- 00b47f18 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b47f18 bytes bf222139
- 00b47f64 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b47f64 ["INT_ADD", "register:40f0:8", ["const:b47f64:8", "const:4:8"]]
- 00b47f64 ["CALLIND", null, ["register:0:8"]]
+ 00b481e8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b481e8 ["INT_ADD", "register:40f0:8", ["const:b481e8:8", "const:4:8"]]
+ 00b481e8 ["CALLIND", null, ["register:0:8"]]
- 00b47f64 bytes 00013fd6
+ 00b481e8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cdd459fcb409fa9d176de605782de170"></a>

### [`00b47f7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47f7c.md) → [`00b48200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48200.md) _ZN8firebase4util16dex_class_loader14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b48240",
      "incomplete_value": true,
      "site": "00b48240",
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
            "const:ac0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b47fbc",
      "incomplete_value": true,
      "site": "00b47fbc",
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
            "const:840:8"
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
      "definition_site": "00b4821c",
      "incomplete_value": true,
      "site": "00b4821c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b47f98",
      "incomplete_value": true,
      "site": "00b47f98",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b48224",
      "incomplete_value": false,
      "site": "00b48238",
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
            "const:a3d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b47fa0",
      "incomplete_value": false,
      "site": "00b47fb4",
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
            "const:ad1:8"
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
      "00b48214",
      "READ",
      [
        "storage",
        "01126840",
        null,
        "undefined8"
      ]
    ],
    [
      "00b48224",
      "PARAM",
      [
        "storage",
        "002b8ad1",
        null,
        "string"
      ]
    ],
    [
      "00b48240",
      "WRITE",
      [
        "storage",
        "01126840",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b48214",
      "READ",
      [
        "storage",
        "01126ac0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b48224",
      "PARAM",
      [
        "storage",
        "002b8a3d",
        null,
        "string"
      ]
    ],
    [
      "00b48240",
      "WRITE",
      [
        "storage",
        "01126ac0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b47fb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47f7c.md#insn-00b47fb4) · [`00b47fbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47f7c.md#insn-00b47fbc) · [`00b47f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b47/00b47f7c.md#insn-00b47f90)
- 新版 [`00b48238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48200.md#insn-00b48238) · [`00b48240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48200.md#insn-00b48240) · [`00b48214`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48200.md#insn-00b48214)

~~~diff
- 00b47fb4 ["INT_ADD", "register:40f0:8", ["const:b47fb4:8", "const:4:8"]]
- 00b47fb4 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b48238 ["INT_ADD", "register:40f0:8", ["const:b48238:8", "const:4:8"]]
+ 00b48238 ["CALL", null, ["callee:00c5c240:8"]]
- 00b47fb4 bytes ff4f0494
+ 00b48238 bytes 02500494
- 00b47fbc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:840:8"]]
- 00b47fbc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b48240 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ac0:8"]]
+ 00b48240 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b47fbc bytes 802204f9
+ 00b48240 bytes 806205f9
- 00b47f90 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:840:8"]]
- 00b47f90 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b48214 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ac0:8"]]
+ 00b48214 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b47f90 bytes 812244f9
+ 00b48214 bytes 816245f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-51fb9355c4d1dc00f3be0886bddf0b96"></a>

### [`00b48028`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48028.md) → [`00b482ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b482ac.md) _ZN8firebase4util16dex_class_loader13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b482ec",
      "incomplete_value": true,
      "site": "00b482ec",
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
            "const:ac0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48068",
      "incomplete_value": true,
      "site": "00b48068",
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
            "const:840:8"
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
      "definition_site": "00b482c8",
      "incomplete_value": true,
      "site": "00b482c8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b48044",
      "incomplete_value": true,
      "site": "00b48044",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b482d0",
      "incomplete_value": false,
      "site": "00b482e4",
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
            "const:a3d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4804c",
      "incomplete_value": false,
      "site": "00b48060",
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
            "const:ad1:8"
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
      "00b482c0",
      "READ",
      [
        "storage",
        "01126840",
        null,
        "undefined8"
      ]
    ],
    [
      "00b482d0",
      "PARAM",
      [
        "storage",
        "002b8ad1",
        null,
        "string"
      ]
    ],
    [
      "00b482ec",
      "WRITE",
      [
        "storage",
        "01126840",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b482c0",
      "READ",
      [
        "storage",
        "01126ac0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b482d0",
      "PARAM",
      [
        "storage",
        "002b8a3d",
        null,
        "string"
      ]
    ],
    [
      "00b482ec",
      "WRITE",
      [
        "storage",
        "01126ac0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48060`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48028.md#insn-00b48060) · [`00b48068`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48028.md#insn-00b48068) · [`00b4803c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48028.md#insn-00b4803c)
- 新版 [`00b482e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b482ac.md#insn-00b482e4) · [`00b482ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b482ac.md#insn-00b482ec) · [`00b482c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b482ac.md#insn-00b482c0)

~~~diff
- 00b48060 ["INT_ADD", "register:40f0:8", ["const:b48060:8", "const:4:8"]]
- 00b48060 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b482e4 ["INT_ADD", "register:40f0:8", ["const:b482e4:8", "const:4:8"]]
+ 00b482e4 ["CALL", null, ["callee:00c5c240:8"]]
- 00b48060 bytes d44f0494
+ 00b482e4 bytes d74f0494
- 00b48068 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:840:8"]]
- 00b48068 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b482ec ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ac0:8"]]
+ 00b482ec ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b48068 bytes 802204f9
+ 00b482ec bytes 806205f9
- 00b4803c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:840:8"]]
- 00b4803c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b482c0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ac0:8"]]
+ 00b482c0 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4803c bytes 812244f9
+ 00b482c0 bytes 816245f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-83e966e0f7bcfc75312cbb4e12864d01"></a>

### [`00b480d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b480d4.md) → [`00b48358`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48358.md) _ZN8firebase4util9resources19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS0

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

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
      "site": "00b48100"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b48384"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4836c",
      "incomplete_value": true,
      "site": "00b4836c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b480e8",
      "incomplete_value": true,
      "site": "00b480e8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b48368",
      "READ",
      [
        "storage",
        "01126868",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b480f4",
      "PARAM",
      [
        "storage",
        "002b59cc",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b480f8",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5c240"
      ]
    ]
  ],
  "added": [
    [
      "00b48368",
      "READ",
      [
        "storage",
        "01126ae8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b48378",
      "PARAM",
      [
        "storage",
        "002b58ad",
        null,
        "string"
      ]
    ],
    [
      "00b4837c",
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

- 旧版 [`00b480e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b480d4.md#insn-00b480e8) · [`00b480f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b480d4.md#insn-00b480f8) · [`00b48100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b480d4.md#insn-00b48100)
- 新版 [`00b4836c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48358.md#insn-00b4836c)

~~~diff
- 00b480e8 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b480e8 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00b4836c ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b4836c ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b480e8 bytes e80000b5
+ 00b4836c bytes e80000b5
- 00b480f8 ["INT_ADD", "register:40f0:8", ["const:b480f8:8", "const:4:8"]]
- 00b480f8 ["CALL", null, ["callee:00c5c240:8"]]
- 00b480f8 bytes ae4f0494
- 00b48100 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:868:8"]]
- 00b48100 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b48100 bytes 603604f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a0f6295924d5b4c6e4d4d87c517bc81e"></a>

### [`00b48114`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48114.md) → [`00b48398`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48398.md) _ZN8firebase4util9resources19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "site": "00b48140"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b483c4"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b483ac",
      "incomplete_value": true,
      "site": "00b483ac",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b48128",
      "incomplete_value": true,
      "site": "00b48128",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b483a8",
      "READ",
      [
        "storage",
        "01126868",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b48130",
      "PARAM",
      [
        "storage",
        "002b59cc",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b48138",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5c240"
      ]
    ]
  ],
  "added": [
    [
      "00b483a8",
      "READ",
      [
        "storage",
        "01126ae8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b483b4",
      "PARAM",
      [
        "storage",
        "002b58ad",
        null,
        "string"
      ]
    ],
    [
      "00b483bc",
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

- 旧版 [`00b48128`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48114.md#insn-00b48128) · [`00b48138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48114.md#insn-00b48138) · [`00b48140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48114.md#insn-00b48140)
- 新版 [`00b483ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48398.md#insn-00b483ac)

~~~diff
- 00b48128 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b48128 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00b483ac ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b483ac ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b48128 bytes e80000b5
+ 00b483ac bytes e80000b5
- 00b48138 ["INT_ADD", "register:40f0:8", ["const:b48138:8", "const:4:8"]]
- 00b48138 ["CALL", null, ["callee:00c5c240:8"]]
- 00b48138 bytes 9e4f0494
- 00b48140 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:868:8"]]
- 00b48140 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b48140 bytes 603604f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a7003ba69f2b6baa59d167c77160bb80"></a>

### [`00b48154`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48154.md) → [`00b483d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b483d8.md) _ZN8firebase4util9resources10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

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
      "definition_site": "00b48408",
      "incomplete_value": true,
      "site": "00b48408",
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
            "const:ae8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48184",
      "incomplete_value": true,
      "site": "00b48184",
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
            "const:868:8"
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
      "definition_site": "00b483ec",
      "incomplete_value": true,
      "site": "00b483ec",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b48168",
      "incomplete_value": true,
      "site": "00b48168",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b483f8",
      "incomplete_value": false,
      "site": "00b48400",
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
            "const:8ad:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48174",
      "incomplete_value": false,
      "site": "00b4817c",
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
            "const:9cc:8"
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
      "00b483e8",
      "READ",
      [
        "storage",
        "01126868",
        null,
        "undefined8"
      ]
    ],
    [
      "00b483f8",
      "PARAM",
      [
        "storage",
        "002b59cc",
        null,
        "string"
      ]
    ],
    [
      "00b48408",
      "WRITE",
      [
        "storage",
        "01126868",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b483e8",
      "READ",
      [
        "storage",
        "01126ae8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b483f8",
      "PARAM",
      [
        "storage",
        "002b58ad",
        null,
        "string"
      ]
    ],
    [
      "00b48408",
      "WRITE",
      [
        "storage",
        "01126ae8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4817c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48154.md#insn-00b4817c) · [`00b48184`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48154.md#insn-00b48184) · [`00b48164`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48154.md#insn-00b48164)
- 新版 [`00b48400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b483d8.md#insn-00b48400) · [`00b48408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b483d8.md#insn-00b48408) · [`00b483e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b483d8.md#insn-00b483e8)

~~~diff
- 00b4817c ["INT_ADD", "register:40f0:8", ["const:b4817c:8", "const:4:8"]]
- 00b4817c ["CALL", null, ["callee:00c5c240:8"]]
+ 00b48400 ["INT_ADD", "register:40f0:8", ["const:b48400:8", "const:4:8"]]
+ 00b48400 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4817c bytes 8d4f0494
+ 00b48400 bytes 904f0494
- 00b48184 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:868:8"]]
- 00b48184 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b48408 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ae8:8"]]
+ 00b48408 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b48184 bytes 603604f9
+ 00b48408 bytes 607605f9
- 00b48164 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:868:8"]]
- 00b48164 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b483e8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ae8:8"]]
+ 00b483e8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b48164 bytes 683644f9
+ 00b483e8 bytes 687645f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cf8365c2972c5e9943d113542cc8b56e"></a>

### [`00b48198`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48198.md) → [`00b4841c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b4841c.md) _ZN8firebase4util9resources10CacheClassEP7_JNIEnvP8_jobject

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
      "site": "00b481c8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4844c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b48430",
      "incomplete_value": true,
      "site": "00b48430",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b481ac",
      "incomplete_value": true,
      "site": "00b481ac",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b4842c",
      "READ",
      [
        "storage",
        "01126868",
        null,
        "undefined8"
      ]
    ],
    [
      "00b48430",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b481cc"
      ]
    ],
    [
      "unmatched:00b481b4",
      "PARAM",
      [
        "storage",
        "002b59cc",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4842c",
      "READ",
      [
        "storage",
        "01126ae8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b48430",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b48450"
      ]
    ],
    [
      "00b48438",
      "PARAM",
      [
        "storage",
        "002b58ad",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b481c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48198.md#insn-00b481c0) · [`00b481c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48198.md#insn-00b481c8) · [`00b481d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48198.md#insn-00b481d8)
- 新版 [`00b48444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b4841c.md#insn-00b48444)

~~~diff
- 00b481c0 ["INT_ADD", "register:40f0:8", ["const:b481c0:8", "const:4:8"]]
- 00b481c0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b48444 ["INT_ADD", "register:40f0:8", ["const:b48444:8", "const:4:8"]]
+ 00b48444 ["CALL", null, ["callee:00c5c240:8"]]
- 00b481c0 bytes 7c4f0494
+ 00b48444 bytes 7f4f0494
- 00b481c8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:868:8"]]
- 00b481c8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b481c8 bytes 603604f9
- 00b481d8 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b481d8 ["RETURN", null, ["register:0:8"]]
- 00b481d8 bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-813c55bbff285476ba9e8c488f94a242"></a>

### [`00b481e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b481e8.md) → [`00b4846c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b4846c.md) _ZN8firebase4util9resources15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_call_alignment

命令の説明率　旧版 87.18% / 新版 87.18%

CFGの説明率　旧版 57.14% / 新版 50.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b484f4",
      "incomplete_value": true,
      "site": "00b484f4",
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
            "const:af0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48270",
      "incomplete_value": true,
      "site": "00b48270",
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
            "const:870:8"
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
      "site": "00b48228"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "00b484ac"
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
      "00b48480",
      "READ",
      [
        "storage",
        "01126870",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:00b4821c",
      "READ",
      [
        "storage",
        "01126868",
        null,
        "undefined8"
      ]
    ],
    [
      "00b484f4",
      "WRITE",
      [
        "storage",
        "01126870",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b48480",
      "READ",
      [
        "storage",
        "01126af0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b484a0",
      "READ",
      [
        "storage",
        "01126ae8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b484f4",
      "WRITE",
      [
        "storage",
        "01126af0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48228`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b481e8.md#insn-00b48228) · [`00b48270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b481e8.md#insn-00b48270)
- 新版 [`00b484f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b4846c.md#insn-00b484f4) · [`00b484ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b4846c.md#insn-00b484ac)

~~~diff
- 00b48228 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b48228 ["INT_ADD", "register:40f0:8", ["const:b48228:8", "const:4:8"]]
- 00b48228 ["CALLIND", null, ["register:0:8"]]
- 00b48228 bytes 00013fd6
- 00b48270 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b48270 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:870:8"]]
- 00b48270 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b484f4 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b484f4 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:af0:8"]]
+ 00b484f4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b48270 bytes a0c22139
+ 00b484f4 bytes a0c22b39
+ 00b484ac ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b484ac ["INT_ADD", "register:40f0:8", ["const:b484ac:8", "const:4:8"]]
+ 00b484ac ["CALLIND", null, ["register:0:8"]]
+ 00b484ac bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-33e14cfe39c3028d2519c77241ad5bd0"></a>

### [`00b48284`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48284.md) → [`00b48508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48508.md) _ZN8firebase4util9resources12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00b48544",
      "incomplete_value": true,
      "site": "00b48544",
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
            "const:af0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b482c0",
      "incomplete_value": true,
      "site": "00b482c0",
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
            "const:870:8"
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
      "definition_site": "00b48594",
      "incomplete_value": true,
      "site": "00b48594",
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
            "const:ae8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48310",
      "incomplete_value": true,
      "site": "00b48310",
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
            "const:868:8"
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
      "definition_site": "00b48520",
      "incomplete_value": true,
      "site": "00b48520",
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
      "definition_site": "00b4829c",
      "incomplete_value": true,
      "site": "00b4829c",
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
      "00b4851c",
      "READ",
      [
        "storage",
        "01126868",
        null,
        "undefined8"
      ]
    ],
    [
      "00b48528",
      "READ",
      [
        "storage",
        "01126870",
        null,
        "undefined1"
      ]
    ],
    [
      "00b48544",
      "WRITE",
      [
        "storage",
        "01126870",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4851c",
      "READ",
      [
        "storage",
        "01126ae8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b48528",
      "READ",
      [
        "storage",
        "01126af0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b48544",
      "WRITE",
      [
        "storage",
        "01126af0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b482c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48284.md#insn-00b482c0) · [`00b4830c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48284.md#insn-00b4830c) · [`00b48310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48284.md#insn-00b48310)
- 新版 [`00b48544`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48508.md#insn-00b48544) · [`00b48590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48508.md#insn-00b48590) · [`00b48594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48508.md#insn-00b48594)

~~~diff
- 00b482c0 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b482c0 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b482c0 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:870:8"]]
- 00b482c0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b48544 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b48544 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b48544 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:af0:8"]]
+ 00b48544 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b482c0 bytes bfc22139
+ 00b48544 bytes bfc22b39
- 00b4830c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4830c ["INT_ADD", "register:40f0:8", ["const:b4830c:8", "const:4:8"]]
- 00b4830c ["CALLIND", null, ["register:0:8"]]
+ 00b48590 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b48590 ["INT_ADD", "register:40f0:8", ["const:b48590:8", "const:4:8"]]
+ 00b48590 ["CALLIND", null, ["register:0:8"]]
- 00b4830c bytes 00013fd6
+ 00b48590 bytes 00013fd6
- 00b48310 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:868:8"]]
- 00b48310 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b48310 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b48594 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ae8:8"]]
+ 00b48594 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b48594 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b48310 bytes 9f3604f9
+ 00b48594 bytes 9f7605f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5ecca7edd353f64f3971566e3665ea90"></a>

### [`00b48324`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48324.md) → [`00b485a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b485a8.md) _ZN8firebase4util9resources14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b485e8",
      "incomplete_value": true,
      "site": "00b485e8",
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
            "const:ae8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48364",
      "incomplete_value": true,
      "site": "00b48364",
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
            "const:868:8"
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
      "definition_site": "00b485c4",
      "incomplete_value": true,
      "site": "00b485c4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b48340",
      "incomplete_value": true,
      "site": "00b48340",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b485cc",
      "incomplete_value": false,
      "site": "00b485e0",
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
            "const:8ad:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48348",
      "incomplete_value": false,
      "site": "00b4835c",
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
            "const:9cc:8"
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
      "00b485bc",
      "READ",
      [
        "storage",
        "01126868",
        null,
        "undefined8"
      ]
    ],
    [
      "00b485cc",
      "PARAM",
      [
        "storage",
        "002b59cc",
        null,
        "string"
      ]
    ],
    [
      "00b485e8",
      "WRITE",
      [
        "storage",
        "01126868",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b485bc",
      "READ",
      [
        "storage",
        "01126ae8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b485cc",
      "PARAM",
      [
        "storage",
        "002b58ad",
        null,
        "string"
      ]
    ],
    [
      "00b485e8",
      "WRITE",
      [
        "storage",
        "01126ae8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4835c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48324.md#insn-00b4835c) · [`00b48364`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48324.md#insn-00b48364) · [`00b48338`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48324.md#insn-00b48338)
- 新版 [`00b485e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b485a8.md#insn-00b485e0) · [`00b485e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b485a8.md#insn-00b485e8) · [`00b485bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b485a8.md#insn-00b485bc)

~~~diff
- 00b4835c ["INT_ADD", "register:40f0:8", ["const:b4835c:8", "const:4:8"]]
- 00b4835c ["CALL", null, ["callee:00c5c240:8"]]
+ 00b485e0 ["INT_ADD", "register:40f0:8", ["const:b485e0:8", "const:4:8"]]
+ 00b485e0 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4835c bytes 154f0494
+ 00b485e0 bytes 184f0494
- 00b48364 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:868:8"]]
- 00b48364 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b485e8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ae8:8"]]
+ 00b485e8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b48364 bytes 803604f9
+ 00b485e8 bytes 807605f9
- 00b48338 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:868:8"]]
- 00b48338 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b485bc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ae8:8"]]
+ 00b485bc ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b48338 bytes 813644f9
+ 00b485bc bytes 817645f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-33c2c4578b9b3570ab190ab1307fff65"></a>

### [`00b48394`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48394.md) → [`00b48618`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48618.md) _ZN8firebase4util9resources11GetMethodIdENS1_6MethodE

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
      "definition_site": "00b48634",
      "incomplete_value": false,
      "site": "00b48638",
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
      "definition_site": "00b483b0",
      "incomplete_value": false,
      "site": "00b483b4",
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
      "definition_site": "00b48644",
      "incomplete_value": true,
      "site": "00b48650",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "00b483c0",
      "incomplete_value": true,
      "site": "00b483cc",
      "value": [
        "LOAD",
        "8",
        [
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
      "00b48634",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00b48644",
      "DATA",
      [
        "storage",
        "01126878",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b48634",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b48644",
      "DATA",
      [
        "storage",
        "01126af8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b483b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48394.md#insn-00b483b4) · [`00b483b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48394.md#insn-00b483b0) · [`00b483bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48394.md#insn-00b483bc)
- 新版 [`00b48638`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48618.md#insn-00b48638) · [`00b48634`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48618.md#insn-00b48634) · [`00b48640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48618.md#insn-00b48640)

~~~diff
- 00b483b4 ["INT_ADD", "register:40f0:8", ["const:b483b4:8", "const:4:8"]]
- 00b483b4 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b48638 ["INT_ADD", "register:40f0:8", ["const:b48638:8", "const:4:8"]]
+ 00b48638 ["CALL", null, ["callee:00c5c330:8"]]
- 00b483b4 bytes 3b4f0494
+ 00b48638 bytes 3e4f0494
- 00b483b0 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00b483b0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b483b0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b483b0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b48634 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00b48634 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b48634 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b48634 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b483b0 bytes 008c1191
+ 00b48634 bytes 00600f91
- 00b483bc ["COPY", "tmp:0:8", ["const:878:8"]]
- 00b483bc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b483bc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b483bc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b48640 ["COPY", "tmp:0:8", ["const:af8:8"]]
+ 00b48640 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b48640 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b48640 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b483bc bytes 08e12191
+ 00b48640 bytes 08e12b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-45ba791c99f100ff9eeda811ba0680b6"></a>

### [`00b483d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b483d0.md) → [`00b48654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48654.md) _ZN8firebase4util9resources13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b48694",
      "incomplete_value": true,
      "site": "00b48694",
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
            "const:ae8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48410",
      "incomplete_value": true,
      "site": "00b48410",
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
            "const:868:8"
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
      "definition_site": "00b48670",
      "incomplete_value": true,
      "site": "00b48670",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b483ec",
      "incomplete_value": true,
      "site": "00b483ec",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b48678",
      "incomplete_value": false,
      "site": "00b4868c",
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
            "const:8ad:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b483f4",
      "incomplete_value": false,
      "site": "00b48408",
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
            "const:9cc:8"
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
      "00b48668",
      "READ",
      [
        "storage",
        "01126868",
        null,
        "undefined8"
      ]
    ],
    [
      "00b48678",
      "PARAM",
      [
        "storage",
        "002b59cc",
        null,
        "string"
      ]
    ],
    [
      "00b48694",
      "WRITE",
      [
        "storage",
        "01126868",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b48668",
      "READ",
      [
        "storage",
        "01126ae8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b48678",
      "PARAM",
      [
        "storage",
        "002b58ad",
        null,
        "string"
      ]
    ],
    [
      "00b48694",
      "WRITE",
      [
        "storage",
        "01126ae8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48408`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b483d0.md#insn-00b48408) · [`00b48410`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b483d0.md#insn-00b48410) · [`00b483e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b483d0.md#insn-00b483e4)
- 新版 [`00b4868c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48654.md#insn-00b4868c) · [`00b48694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48654.md#insn-00b48694) · [`00b48668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48654.md#insn-00b48668)

~~~diff
- 00b48408 ["INT_ADD", "register:40f0:8", ["const:b48408:8", "const:4:8"]]
- 00b48408 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4868c ["INT_ADD", "register:40f0:8", ["const:b4868c:8", "const:4:8"]]
+ 00b4868c ["CALL", null, ["callee:00c5c240:8"]]
- 00b48408 bytes ea4e0494
+ 00b4868c bytes ed4e0494
- 00b48410 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:868:8"]]
- 00b48410 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b48694 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ae8:8"]]
+ 00b48694 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b48410 bytes 803604f9
+ 00b48694 bytes 807605f9
- 00b483e4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:868:8"]]
- 00b483e4 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b48668 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ae8:8"]]
+ 00b48668 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b483e4 bytes 813644f9
+ 00b48668 bytes 817645f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a5e8cc9dfcb54db4cefca70bd2a1f03a"></a>

### [`00b48440`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48440.md) → [`00b486c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b486c4.md) _ZN8firebase4util9resources10GetFieldIdENS1_5FieldE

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
      "definition_site": "00b486e0",
      "incomplete_value": false,
      "site": "00b486e4",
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
      "definition_site": "00b4845c",
      "incomplete_value": false,
      "site": "00b48460",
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
      "definition_site": "00b486f0",
      "incomplete_value": true,
      "site": "00b486fc",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "00b4846c",
      "incomplete_value": true,
      "site": "00b48478",
      "value": [
        "LOAD",
        "8",
        [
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
      "00b486e0",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00b486f0",
      "DATA",
      [
        "storage",
        "01126880",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b486e0",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b486f0",
      "DATA",
      [
        "storage",
        "01126b00",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48460`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48440.md#insn-00b48460) · [`00b4845c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48440.md#insn-00b4845c) · [`00b48468`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48440.md#insn-00b48468)
- 新版 [`00b486e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b486c4.md#insn-00b486e4) · [`00b486e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b486c4.md#insn-00b486e0) · [`00b486ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b486c4.md#insn-00b486ec)

~~~diff
- 00b48460 ["INT_ADD", "register:40f0:8", ["const:b48460:8", "const:4:8"]]
- 00b48460 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b486e4 ["INT_ADD", "register:40f0:8", ["const:b486e4:8", "const:4:8"]]
+ 00b486e4 ["CALL", null, ["callee:00c5c330:8"]]
- 00b48460 bytes 104f0494
+ 00b486e4 bytes 134f0494
- 00b4845c ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00b4845c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4845c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4845c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b486e0 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00b486e0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b486e0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b486e0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4845c bytes 00681891
+ 00b486e0 bytes 003c1691
- 00b48468 ["COPY", "tmp:0:8", ["const:880:8"]]
- 00b48468 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b48468 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b48468 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b486ec ["COPY", "tmp:0:8", ["const:b00:8"]]
+ 00b486ec ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b486ec ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b486ec ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b48468 bytes 08012291
+ 00b486ec bytes 08012c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5c23b8acc2ff7c40023e7d8051a69fe3"></a>

### [`00b4847c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b4847c.md) → [`00b48700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48700.md) _ZN8firebase4util8activity19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS0_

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
      "definition_site": "00b4872c",
      "incomplete_value": true,
      "site": "00b4872c",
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
            "const:b08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b484a8",
      "incomplete_value": true,
      "site": "00b484a8",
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
            "const:888:8"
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
      "definition_site": "00b48714",
      "incomplete_value": true,
      "site": "00b48714",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b48490",
      "incomplete_value": true,
      "site": "00b48490",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00b48490"
      ],
      [
        "FALL_THROUGH",
        "00b48714"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00b48714",
      "incomplete_value": true,
      "site": "00b4872c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b48490",
      "incomplete_value": true,
      "site": "00b484a8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b48710",
      "READ",
      [
        "storage",
        "01126888",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4872c",
      "WRITE",
      [
        "storage",
        "01126888",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b48710",
      "READ",
      [
        "storage",
        "01126b08",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4872c",
      "WRITE",
      [
        "storage",
        "01126b08",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b484a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b4847c.md#insn-00b484a8) · [`00b4848c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b4847c.md#insn-00b4848c) · [`00b484a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b4847c.md#insn-00b484a0)
- 新版 [`00b4872c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48700.md#insn-00b4872c) · [`00b48710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48700.md#insn-00b48710) · [`00b48724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48700.md#insn-00b48724)

~~~diff
- 00b484a8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:888:8"]]
- 00b484a8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4872c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b08:8"]]
+ 00b4872c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b484a8 bytes 604604f9
+ 00b4872c bytes 608605f9
- 00b4848c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:888:8"]]
- 00b4848c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b48710 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b08:8"]]
+ 00b48710 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4848c bytes 684644f9
+ 00b48710 bytes 688645f9
- 00b484a0 ["INT_ADD", "register:40f0:8", ["const:b484a0:8", "const:4:8"]]
- 00b484a0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b48724 ["INT_ADD", "register:40f0:8", ["const:b48724:8", "const:4:8"]]
+ 00b48724 ["CALL", null, ["callee:00c5c240:8"]]
- 00b484a0 bytes c44e0494
+ 00b48724 bytes c74e0494
~~~


<a id="compare-f5cff84d7c168e7fbf21f963e616ff5f"></a>

### [`00b484bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b484bc.md) → [`00b48740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48740.md) _ZN8firebase4util8activity19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00b4876c",
      "incomplete_value": true,
      "site": "00b4876c",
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
            "const:b08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b484e8",
      "incomplete_value": true,
      "site": "00b484e8",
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
            "const:888:8"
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
      "definition_site": "00b48754",
      "incomplete_value": true,
      "site": "00b48754",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b484d0",
      "incomplete_value": true,
      "site": "00b484d0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00b484d0"
      ],
      [
        "FALL_THROUGH",
        "00b48754"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00b48754",
      "incomplete_value": true,
      "site": "00b4876c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b484d0",
      "incomplete_value": true,
      "site": "00b484e8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b48750",
      "READ",
      [
        "storage",
        "01126888",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4876c",
      "WRITE",
      [
        "storage",
        "01126888",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b48750",
      "READ",
      [
        "storage",
        "01126b08",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4876c",
      "WRITE",
      [
        "storage",
        "01126b08",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b484e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b484bc.md#insn-00b484e8) · [`00b484cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b484bc.md#insn-00b484cc) · [`00b484e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b484bc.md#insn-00b484e0)
- 新版 [`00b4876c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48740.md#insn-00b4876c) · [`00b48750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48740.md#insn-00b48750) · [`00b48764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48740.md#insn-00b48764)

~~~diff
- 00b484e8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:888:8"]]
- 00b484e8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4876c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b08:8"]]
+ 00b4876c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b484e8 bytes 604604f9
+ 00b4876c bytes 608605f9
- 00b484cc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:888:8"]]
- 00b484cc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b48750 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b08:8"]]
+ 00b48750 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b484cc bytes 684644f9
+ 00b48750 bytes 688645f9
- 00b484e0 ["INT_ADD", "register:40f0:8", ["const:b484e0:8", "const:4:8"]]
- 00b484e0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b48764 ["INT_ADD", "register:40f0:8", ["const:b48764:8", "const:4:8"]]
+ 00b48764 ["CALL", null, ["callee:00c5c240:8"]]
- 00b484e0 bytes b44e0494
+ 00b48764 bytes b74e0494
~~~


<a id="compare-1c55316d34570a71c94068c12041cc48"></a>

### [`00b484fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b484fc.md) → [`00b48780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48780.md) _ZN8firebase4util8activity10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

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
      "definition_site": "00b487b0",
      "incomplete_value": true,
      "site": "00b487b0",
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
            "const:b08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4852c",
      "incomplete_value": true,
      "site": "00b4852c",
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
            "const:888:8"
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
      "definition_site": "00b48794",
      "incomplete_value": true,
      "site": "00b48794",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b48510",
      "incomplete_value": true,
      "site": "00b48510",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00b48510"
      ],
      [
        "FALL_THROUGH",
        "00b48794"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00b48794",
      "incomplete_value": true,
      "site": "00b487b0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b48510",
      "incomplete_value": true,
      "site": "00b4852c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b48790",
      "READ",
      [
        "storage",
        "01126888",
        null,
        "undefined8"
      ]
    ],
    [
      "00b487b0",
      "WRITE",
      [
        "storage",
        "01126888",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b48790",
      "READ",
      [
        "storage",
        "01126b08",
        null,
        "undefined8"
      ]
    ],
    [
      "00b487b0",
      "WRITE",
      [
        "storage",
        "01126b08",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4852c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b484fc.md#insn-00b4852c) · [`00b4850c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b484fc.md#insn-00b4850c) · [`00b48524`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b484fc.md#insn-00b48524)
- 新版 [`00b487b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48780.md#insn-00b487b0) · [`00b48790`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48780.md#insn-00b48790) · [`00b487a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48780.md#insn-00b487a8)

~~~diff
- 00b4852c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:888:8"]]
- 00b4852c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b487b0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b08:8"]]
+ 00b487b0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4852c bytes 604604f9
+ 00b487b0 bytes 608605f9
- 00b4850c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:888:8"]]
- 00b4850c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b48790 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b08:8"]]
+ 00b48790 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4850c bytes 684644f9
+ 00b48790 bytes 688645f9
- 00b48524 ["INT_ADD", "register:40f0:8", ["const:b48524:8", "const:4:8"]]
- 00b48524 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b487a8 ["INT_ADD", "register:40f0:8", ["const:b487a8:8", "const:4:8"]]
+ 00b487a8 ["CALL", null, ["callee:00c5c240:8"]]
- 00b48524 bytes a34e0494
+ 00b487a8 bytes a64e0494
~~~


<a id="compare-216feeaee953834ec572120568aa82ed"></a>

### [`00b48540`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48540.md) → [`00b487c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b487c4.md) _ZN8firebase4util8activity10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00b487f4",
      "incomplete_value": true,
      "site": "00b487f4",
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
            "const:b08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b48570",
      "incomplete_value": true,
      "site": "00b48570",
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
            "const:888:8"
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
      "definition_site": "00b487d8",
      "incomplete_value": true,
      "site": "00b487d8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b48554",
      "incomplete_value": true,
      "site": "00b48554",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00b48554"
      ],
      [
        "FALL_THROUGH",
        "00b487d8"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00b487d8",
      "incomplete_value": true,
      "site": "00b487f4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b48554",
      "incomplete_value": true,
      "site": "00b48570",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b487d4",
      "READ",
      [
        "storage",
        "01126888",
        null,
        "undefined8"
      ]
    ],
    [
      "00b487f4",
      "WRITE",
      [
        "storage",
        "01126888",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b487d4",
      "READ",
      [
        "storage",
        "01126b08",
        null,
        "undefined8"
      ]
    ],
    [
      "00b487f4",
      "WRITE",
      [
        "storage",
        "01126b08",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48570`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48540.md#insn-00b48570) · [`00b48550`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48540.md#insn-00b48550) · [`00b48568`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48540.md#insn-00b48568)
- 新版 [`00b487f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b487c4.md#insn-00b487f4) · [`00b487d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b487c4.md#insn-00b487d4) · [`00b487ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b487c4.md#insn-00b487ec)

~~~diff
- 00b48570 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:888:8"]]
- 00b48570 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b487f4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b08:8"]]
+ 00b487f4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b48570 bytes 604604f9
+ 00b487f4 bytes 608605f9
- 00b48550 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:888:8"]]
- 00b48550 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b487d4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b08:8"]]
+ 00b487d4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b48550 bytes 684644f9
+ 00b487d4 bytes 688645f9
- 00b48568 ["INT_ADD", "register:40f0:8", ["const:b48568:8", "const:4:8"]]
- 00b48568 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b487ec ["INT_ADD", "register:40f0:8", ["const:b487ec:8", "const:4:8"]]
+ 00b487ec ["CALL", null, ["callee:00c5c240:8"]]
- 00b48568 bytes 924e0494
+ 00b487ec bytes 954e0494
~~~


<a id="compare-956dadbd503235b15745acd05146551b"></a>

### [`00b48590`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48590.md) → [`00b48814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48814.md) _ZN8firebase4util8activity15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00b4889c",
      "incomplete_value": true,
      "site": "00b4889c",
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
    "old": {
      "definition_site": "00b48618",
      "incomplete_value": true,
      "site": "00b48618",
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
            "const:890:8"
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
      "definition_site": "00b48848",
      "incomplete_value": true,
      "site": "00b48854",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b08:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b485c4",
      "incomplete_value": true,
      "site": "00b485d0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:888:8"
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
      "00b48828",
      "READ",
      [
        "storage",
        "01126890",
        null,
        "undefined1"
      ]
    ],
    [
      "00b48848",
      "READ",
      [
        "storage",
        "01126888",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4889c",
      "WRITE",
      [
        "storage",
        "01126890",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b48828",
      "READ",
      [
        "storage",
        "01126b10",
        null,
        "undefined1"
      ]
    ],
    [
      "00b48848",
      "READ",
      [
        "storage",
        "01126b08",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4889c",
      "WRITE",
      [
        "storage",
        "01126b10",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b485d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48590.md#insn-00b485d0) · [`00b48618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48590.md#insn-00b48618) · [`00b485a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48590.md#insn-00b485a4)
- 新版 [`00b48854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48814.md#insn-00b48854) · [`00b4889c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48814.md#insn-00b4889c) · [`00b48828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48814.md#insn-00b48828)

~~~diff
- 00b485d0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b485d0 ["INT_ADD", "register:40f0:8", ["const:b485d0:8", "const:4:8"]]
- 00b485d0 ["CALLIND", null, ["register:0:8"]]
+ 00b48854 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b48854 ["INT_ADD", "register:40f0:8", ["const:b48854:8", "const:4:8"]]
+ 00b48854 ["CALLIND", null, ["register:0:8"]]
- 00b485d0 bytes 00013fd6
+ 00b48854 bytes 00013fd6
- 00b48618 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b48618 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:890:8"]]
- 00b48618 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b4889c ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b4889c ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:b10:8"]]
+ 00b4889c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b48618 bytes a0422239
+ 00b4889c bytes a0422c39
- 00b485a4 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:890:8"]]
- 00b485a4 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00b485a4 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00b48828 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:b10:8"]]
+ 00b48828 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00b48828 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00b485a4 bytes a8426239
+ 00b48828 bytes a8426c39
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4d9deceda0586bd12b00316c51454a45"></a>

### [`00b4862c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b4862c.md) → [`00b488b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b488b0.md) _ZN8firebase4util8activity12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00b488ec",
      "incomplete_value": true,
      "site": "00b488ec",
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
    "old": {
      "definition_site": "00b48668",
      "incomplete_value": true,
      "site": "00b48668",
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
            "const:890:8"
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
      "definition_site": "00b4893c",
      "incomplete_value": true,
      "site": "00b4893c",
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
            "const:b08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b486b8",
      "incomplete_value": true,
      "site": "00b486b8",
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
            "const:888:8"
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
      "definition_site": "00b488c8",
      "incomplete_value": true,
      "site": "00b488c8",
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
      "definition_site": "00b48644",
      "incomplete_value": true,
      "site": "00b48644",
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
      "00b488c4",
      "READ",
      [
        "storage",
        "01126888",
        null,
        "undefined8"
      ]
    ],
    [
      "00b488d0",
      "READ",
      [
        "storage",
        "01126890",
        null,
        "undefined1"
      ]
    ],
    [
      "00b488ec",
      "WRITE",
      [
        "storage",
        "01126890",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b488c4",
      "READ",
      [
        "storage",
        "01126b08",
        null,
        "undefined8"
      ]
    ],
    [
      "00b488d0",
      "READ",
      [
        "storage",
        "01126b10",
        null,
        "undefined1"
      ]
    ],
    [
      "00b488ec",
      "WRITE",
      [
        "storage",
        "01126b10",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48668`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b4862c.md#insn-00b48668) · [`00b486b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b4862c.md#insn-00b486b4) · [`00b486b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b4862c.md#insn-00b486b8)
- 新版 [`00b488ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b488b0.md#insn-00b488ec) · [`00b48938`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b488b0.md#insn-00b48938) · [`00b4893c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b488b0.md#insn-00b4893c)

~~~diff
- 00b48668 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b48668 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b48668 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:890:8"]]
- 00b48668 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b488ec ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b488ec ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b488ec ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:b10:8"]]
+ 00b488ec ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b48668 bytes bf422239
+ 00b488ec bytes bf422c39
- 00b486b4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b486b4 ["INT_ADD", "register:40f0:8", ["const:b486b4:8", "const:4:8"]]
- 00b486b4 ["CALLIND", null, ["register:0:8"]]
+ 00b48938 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b48938 ["INT_ADD", "register:40f0:8", ["const:b48938:8", "const:4:8"]]
+ 00b48938 ["CALLIND", null, ["register:0:8"]]
- 00b486b4 bytes 00013fd6
+ 00b48938 bytes 00013fd6
- 00b486b8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:888:8"]]
- 00b486b8 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b486b8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b4893c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b08:8"]]
+ 00b4893c ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b4893c ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b486b8 bytes 9f4604f9
+ 00b4893c bytes 9f8605f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d37760c8646a84169351e0b38ea17960"></a>

### [`00b486cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b486cc.md) → [`00b48950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48950.md) _ZN8firebase4util8activity14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b48990",
      "incomplete_value": true,
      "site": "00b48990",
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
            "const:b08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4870c",
      "incomplete_value": true,
      "site": "00b4870c",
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
            "const:888:8"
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
      "definition_site": "00b4896c",
      "incomplete_value": true,
      "site": "00b4896c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b486e8",
      "incomplete_value": true,
      "site": "00b486e8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00b486e8"
      ],
      [
        "FALL_THROUGH",
        "00b4896c"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00b4896c",
      "incomplete_value": true,
      "site": "00b48990",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b486e8",
      "incomplete_value": true,
      "site": "00b4870c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b48964",
      "READ",
      [
        "storage",
        "01126888",
        null,
        "undefined8"
      ]
    ],
    [
      "00b48990",
      "WRITE",
      [
        "storage",
        "01126888",
        null,
        "undefined8"
      ]
    ],
    [
      "00b489a4",
      "PARAM",
      [
        "storage",
        "00c90a20",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b48964",
      "READ",
      [
        "storage",
        "01126b08",
        null,
        "undefined8"
      ]
    ],
    [
      "00b48990",
      "WRITE",
      [
        "storage",
        "01126b08",
        null,
        "undefined8"
      ]
    ],
    [
      "00b489a4",
      "PARAM",
      [
        "storage",
        "00c90cb0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4870c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b486cc.md#insn-00b4870c) · [`00b486e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b486cc.md#insn-00b486e0) · [`00b48704`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b486cc.md#insn-00b48704)
- 新版 [`00b48990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48950.md#insn-00b48990) · [`00b48964`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48950.md#insn-00b48964) · [`00b48988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48950.md#insn-00b48988)

~~~diff
- 00b4870c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:888:8"]]
- 00b4870c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b48990 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b08:8"]]
+ 00b48990 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4870c bytes 804604f9
+ 00b48990 bytes 808605f9
- 00b486e0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:888:8"]]
- 00b486e0 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b48964 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b08:8"]]
+ 00b48964 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b486e0 bytes 814644f9
+ 00b48964 bytes 818645f9
- 00b48704 ["INT_ADD", "register:40f0:8", ["const:b48704:8", "const:4:8"]]
- 00b48704 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b48988 ["INT_ADD", "register:40f0:8", ["const:b48988:8", "const:4:8"]]
+ 00b48988 ["CALL", null, ["callee:00c5c240:8"]]
- 00b48704 bytes 2b4e0494
+ 00b48988 bytes 2e4e0494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2c72df596465c748f8e4213274303742"></a>

### [`00b4873c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b4873c.md) → [`00b489c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b489c0.md) _ZN8firebase4util8activity11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5c5f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c5f0.md) · 呼出先 1件 [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 1件 [`00c5c880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c880.md) · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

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
      "definition_site": "00b489dc",
      "incomplete_value": false,
      "site": "00b489e0",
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
      "definition_site": "00b48758",
      "incomplete_value": false,
      "site": "00b4875c",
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
      "definition_site": "00b489ec",
      "incomplete_value": true,
      "site": "00b489f8",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "00b48768",
      "incomplete_value": true,
      "site": "00b48774",
      "value": [
        "LOAD",
        "8",
        [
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
      "00b489dc",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00b489ec",
      "DATA",
      [
        "storage",
        "01126898",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b489dc",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b489ec",
      "DATA",
      [
        "storage",
        "01126b18",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4875c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b4873c.md#insn-00b4875c) · [`00b48758`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b4873c.md#insn-00b48758) · [`00b48764`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b4873c.md#insn-00b48764)
- 新版 [`00b489e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b489c0.md#insn-00b489e0) · [`00b489dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b489c0.md#insn-00b489dc) · [`00b489e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b489c0.md#insn-00b489e8)

~~~diff
- 00b4875c ["INT_ADD", "register:40f0:8", ["const:b4875c:8", "const:4:8"]]
- 00b4875c ["CALL", null, ["callee:00c5c330:8"]]
+ 00b489e0 ["INT_ADD", "register:40f0:8", ["const:b489e0:8", "const:4:8"]]
+ 00b489e0 ["CALL", null, ["callee:00c5c330:8"]]
- 00b4875c bytes 514e0494
+ 00b489e0 bytes 544e0494
- 00b48758 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00b48758 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b48758 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b48758 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b489dc ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00b489dc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b489dc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b489dc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b48758 bytes 008c1191
+ 00b489dc bytes 00600f91
- 00b48764 ["COPY", "tmp:0:8", ["const:898:8"]]
- 00b48764 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b48764 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b48764 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b489e8 ["COPY", "tmp:0:8", ["const:b18:8"]]
+ 00b489e8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b489e8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b489e8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b48764 bytes 08612291
+ 00b489e8 bytes 08612c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6c2c217ff4b3de0da7c65408c32fe6fe"></a>

### [`00b48778`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48778.md) → [`00b489fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b489fc.md) _ZN8firebase4util8activity13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b48a3c",
      "incomplete_value": true,
      "site": "00b48a3c",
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
            "const:b08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b487b8",
      "incomplete_value": true,
      "site": "00b487b8",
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
            "const:888:8"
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
      "definition_site": "00b48a18",
      "incomplete_value": true,
      "site": "00b48a18",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b48794",
      "incomplete_value": true,
      "site": "00b48794",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00b48794"
      ],
      [
        "FALL_THROUGH",
        "00b48a18"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00b48a18",
      "incomplete_value": true,
      "site": "00b48a3c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b48794",
      "incomplete_value": true,
      "site": "00b487b8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b48a10",
      "READ",
      [
        "storage",
        "01126888",
        null,
        "undefined8"
      ]
    ],
    [
      "00b48a3c",
      "WRITE",
      [
        "storage",
        "01126888",
        null,
        "undefined8"
      ]
    ],
    [
      "00b48a54",
      "PARAM",
      [
        "storage",
        "011268e8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b48a10",
      "READ",
      [
        "storage",
        "01126b08",
        null,
        "undefined8"
      ]
    ],
    [
      "00b48a3c",
      "WRITE",
      [
        "storage",
        "01126b08",
        null,
        "undefined8"
      ]
    ],
    [
      "00b48a54",
      "PARAM",
      [
        "storage",
        "01126b68",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b487b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48778.md#insn-00b487b8) · [`00b4878c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48778.md#insn-00b4878c) · [`00b487b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48778.md#insn-00b487b0)
- 新版 [`00b48a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b489fc.md#insn-00b48a3c) · [`00b48a10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b489fc.md#insn-00b48a10) · [`00b48a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b489fc.md#insn-00b48a34)

~~~diff
- 00b487b8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:888:8"]]
- 00b487b8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b48a3c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b08:8"]]
+ 00b48a3c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b487b8 bytes 804604f9
+ 00b48a3c bytes 808605f9
- 00b4878c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:888:8"]]
- 00b4878c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b48a10 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b08:8"]]
+ 00b48a10 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4878c bytes 814644f9
+ 00b48a10 bytes 818645f9
- 00b487b0 ["INT_ADD", "register:40f0:8", ["const:b487b0:8", "const:4:8"]]
- 00b487b0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b48a34 ["INT_ADD", "register:40f0:8", ["const:b48a34:8", "const:4:8"]]
+ 00b48a34 ["CALL", null, ["callee:00c5c240:8"]]
- 00b487b0 bytes 004e0494
+ 00b48a34 bytes 034e0494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e65c00437c1168fd176679052d7a5eba"></a>

### [`00b487e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b487e8.md) → [`00b48a6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48a6c.md) _ZN8firebase4util8activity10GetFieldIdENS1_5FieldE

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
      "definition_site": "00b48a88",
      "incomplete_value": false,
      "site": "00b48a8c",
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
      "definition_site": "00b48804",
      "incomplete_value": false,
      "site": "00b48808",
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
      "definition_site": "00b48a98",
      "incomplete_value": true,
      "site": "00b48aa4",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "00b48814",
      "incomplete_value": true,
      "site": "00b48820",
      "value": [
        "LOAD",
        "8",
        [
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
      "00b48a88",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00b48a98",
      "DATA",
      [
        "storage",
        "011268e8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b48a88",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b48a98",
      "DATA",
      [
        "storage",
        "01126b68",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b48808`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b487e8.md#insn-00b48808) · [`00b48804`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b487e8.md#insn-00b48804) · [`00b48810`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b487e8.md#insn-00b48810)
- 新版 [`00b48a8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48a6c.md#insn-00b48a8c) · [`00b48a88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48a6c.md#insn-00b48a88) · [`00b48a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48a6c.md#insn-00b48a94)

~~~diff
- 00b48808 ["INT_ADD", "register:40f0:8", ["const:b48808:8", "const:4:8"]]
- 00b48808 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b48a8c ["INT_ADD", "register:40f0:8", ["const:b48a8c:8", "const:4:8"]]
+ 00b48a8c ["CALL", null, ["callee:00c5c330:8"]]
- 00b48808 bytes 264e0494
+ 00b48a8c bytes 294e0494
- 00b48804 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00b48804 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b48804 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b48804 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b48a88 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00b48a88 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b48a88 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b48a88 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b48804 bytes 00681891
+ 00b48a88 bytes 003c1691
- 00b48810 ["COPY", "tmp:0:8", ["const:8e8:8"]]
- 00b48810 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b48810 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b48810 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b48a94 ["COPY", "tmp:0:8", ["const:b68:8"]]
+ 00b48a94 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b48a94 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b48a94 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b48810 bytes 08a12391
+ 00b48a94 bytes 08a12d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f6e1359c4cadef5f2af738f8b194df6c"></a>

### [`00b48824`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48824.md) → [`00b48aa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48aa8.md) _ZN8firebase4util10array_list19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEEN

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
      "definition_site": "00b48ad4",
      "incomplete_value": true,
      "site": "00b48ad4",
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
      "definition_site": "00b48850",
      "incomplete_value": true,
      "site": "00b48850",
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
      "definition_site": "00b48abc",
      "incomplete_value": true,
      "site": "00b48abc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b48838",
      "incomplete_value": true,
      "site": "00b48838",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b48ac8",
      "incomplete_value": false,
      "site": "00b48acc",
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
      "definition_site": "00b48844",
      "incomplete_value": false,
      "site": "00b48848",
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
      "00b48ab8",
      "READ",
      [
        "storage",
        "011268f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b48ac8",
      "PARAM",
      [
        "storage",
        "002a7210",
        null,
        "string"
      ]
    ],
    [
      "00b48ad4",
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
      "00b48ab8",
      "READ",
      [
        "storage",
        "01126b70",
        null,
        "undefined8"
      ]
    ],
    [
      "00b48ac8",
      "PARAM",
      [
        "storage",
        "002a70f8",
        null,
        "string"
      ]
    ],
    [
      "00b48ad4",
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

- 旧版 [`00b48848`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48824.md#insn-00b48848) · [`00b48850`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48824.md#insn-00b48850) · [`00b48834`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48824.md#insn-00b48834)
- 新版 [`00b48acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48aa8.md#insn-00b48acc) · [`00b48ad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48aa8.md#insn-00b48ad4) · [`00b48ab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48aa8.md#insn-00b48ab8)

~~~diff
- 00b48848 ["INT_ADD", "register:40f0:8", ["const:b48848:8", "const:4:8"]]
- 00b48848 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b48acc ["INT_ADD", "register:40f0:8", ["const:b48acc:8", "const:4:8"]]
+ 00b48acc ["CALL", null, ["callee:00c5c240:8"]]
- 00b48848 bytes da4d0494
+ 00b48acc bytes dd4d0494
- 00b48850 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8f0:8"]]
- 00b48850 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b48ad4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b70:8"]]
+ 00b48ad4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b48850 bytes 607a04f9
+ 00b48ad4 bytes 60ba05f9
- 00b48834 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8f0:8"]]
- 00b48834 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b48ab8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b70:8"]]
+ 00b48ab8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b48834 bytes 687a44f9
+ 00b48ab8 bytes 68ba45f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8ea3b8c8f30b7f1f2441cf06248fd4c2"></a>

### [`00b48864`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48864.md) → [`00b48ae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48ae8.md) _ZN8firebase4util10array_list19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00b48b14",
      "incomplete_value": true,
      "site": "00b48b14",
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
      "definition_site": "00b48890",
      "incomplete_value": true,
      "site": "00b48890",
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
      "definition_site": "00b48afc",
      "incomplete_value": true,
      "site": "00b48afc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b48878",
      "incomplete_value": true,
      "site": "00b48878",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b48b04",
      "incomplete_value": false,
      "site": "00b48b0c",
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
      "definition_site": "00b48880",
      "incomplete_value": false,
      "site": "00b48888",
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
      "00b48af8",
      "READ",
      [
        "storage",
        "011268f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b48b04",
      "PARAM",
      [
        "storage",
        "002a7210",
        null,
        "string"
      ]
    ],
    [
      "00b48b14",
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
      "00b48af8",
      "READ",
      [
        "storage",
        "01126b70",
        null,
        "undefined8"
      ]
    ],
    [
      "00b48b04",
      "PARAM",
      [
        "storage",
        "002a70f8",
        null,
        "string"
      ]
    ],
    [
      "00b48b14",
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

- 旧版 [`00b48888`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48864.md#insn-00b48888) · [`00b48890`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48864.md#insn-00b48890) · [`00b48874`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b48864.md#insn-00b48874)
- 新版 [`00b48b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48ae8.md#insn-00b48b0c) · [`00b48b14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48ae8.md#insn-00b48b14) · [`00b48af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48ae8.md#insn-00b48af8)

~~~diff
- 00b48888 ["INT_ADD", "register:40f0:8", ["const:b48888:8", "const:4:8"]]
- 00b48888 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b48b0c ["INT_ADD", "register:40f0:8", ["const:b48b0c:8", "const:4:8"]]
+ 00b48b0c ["CALL", null, ["callee:00c5c240:8"]]
- 00b48888 bytes ca4d0494
+ 00b48b0c bytes cd4d0494
- 00b48890 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8f0:8"]]
- 00b48890 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b48b14 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b70:8"]]
+ 00b48b14 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b48890 bytes 607a04f9
+ 00b48b14 bytes 60ba05f9
- 00b48874 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8f0:8"]]
- 00b48874 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b48af8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b70:8"]]
+ 00b48af8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b48874 bytes 687a44f9
+ 00b48af8 bytes 68ba45f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f83ca97a9c07233ce36c605e624501c8"></a>

### [`00b488a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b488a4.md) → [`00b48b28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48b28.md) _ZN8firebase4util10array_list10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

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
      "definition_site": "00b48b58",
      "incomplete_value": true,
      "site": "00b48b58",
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
      "definition_site": "00b488d4",
      "incomplete_value": true,
      "site": "00b488d4",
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
    "old": {
      "definition_site": "00b488b8",
      "incomplete_value": true,
      "site": "00b488b8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b48b48",
      "incomplete_value": false,
      "site": "00b48b50",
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
      "definition_site": "00b488c4",
      "incomplete_value": false,
      "site": "00b488cc",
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
      "00b48b38",
      "READ",
      [
        "storage",
        "011268f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b48b48",
      "PARAM",
      [
        "storage",
        "002a7210",
        null,
        "string"
      ]
    ],
    [
      "00b48b58",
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
      "00b48b38",
      "READ",
      [
        "storage",
        "01126b70",
        null,
        "undefined8"
      ]
    ],
    [
      "00b48b48",
      "PARAM",
      [
        "storage",
        "002a70f8",
        null,
        "string"
      ]
    ],
    [
      "00b48b58",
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

- 旧版 [`00b488cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b488a4.md#insn-00b488cc) · [`00b488d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b488a4.md#insn-00b488d4) · [`00b488b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b48/00b488a4.md#insn-00b488b4)
- 新版 [`00b48b50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48b28.md#insn-00b48b50) · [`00b48b58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48b28.md#insn-00b48b58) · [`00b48b38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b48/00b48b28.md#insn-00b48b38)

~~~diff
- 00b488cc ["INT_ADD", "register:40f0:8", ["const:b488cc:8", "const:4:8"]]
- 00b488cc ["CALL", null, ["callee:00c5c240:8"]]
+ 00b48b50 ["INT_ADD", "register:40f0:8", ["const:b48b50:8", "const:4:8"]]
+ 00b48b50 ["CALL", null, ["callee:00c5c240:8"]]
- 00b488cc bytes b94d0494
+ 00b48b50 bytes bc4d0494
- 00b488d4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8f0:8"]]
- 00b488d4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b48b58 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b70:8"]]
+ 00b48b58 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b488d4 bytes 607a04f9
+ 00b48b58 bytes 60ba05f9
- 00b488b4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8f0:8"]]
- 00b488b4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b48b38 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b70:8"]]
+ 00b48b38 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b488b4 bytes 687a44f9
+ 00b48b38 bytes 68ba45f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

