# v16.0.3 → v16.0.4 · 最優先の変更候補 (75)

[一覧の目次](README.md)

<a id="compare-f9a2d937462c6c174dc1999974e024e3"></a>

### [`00b54ae4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b54/00b54ae4.md) → [`00b54d68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b54d68.md) _ZN8firebase4util21JavaListToVariantListEP7_JNIEnvPNSt6__ndk16vectorINS_7VariantENS3_9allocatorIS5_EEEEP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5c540`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c540.md) · 呼出先 8件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00576618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/00576618.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5b8d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b8d0.md) [`00c5b8e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b8e0.md)
- 新版 呼出元 1件 [`00c5c7d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c7d0.md) · 呼出先 8件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00576628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576628.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md) [`00c5bb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb70.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.10% / 新版 99.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b54e6c",
      "incomplete_value": true,
      "site": "00b54e7c",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:f30:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b54be8",
      "incomplete_value": true,
      "site": "00b54bf8",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:cb0:8"
              ]
            ]
          ]
        ]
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
      "00b54da4",
      "READ",
      [
        "storage",
        "01126cc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b54e6c",
      "READ",
      [
        "storage",
        "01126cb0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b54da4",
      "READ",
      [
        "storage",
        "01126f40",
        null,
        "undefined8"
      ]
    ],
    [
      "00b54e6c",
      "READ",
      [
        "storage",
        "01126f30",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b54bf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b54/00b54ae4.md#insn-00b54bf8) · [`00b54b20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b54/00b54ae4.md#insn-00b54b20) · [`00b54b28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b54/00b54ae4.md#insn-00b54b28)
- 新版 [`00b54e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b54d68.md#insn-00b54e7c) · [`00b54da4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b54d68.md#insn-00b54da4) · [`00b54dac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b54d68.md#insn-00b54dac)

~~~diff
- 00b54bf8 ["INT_ADD", "register:40f0:8", ["const:b54bf8:8", "const:4:8"]]
- 00b54bf8 ["CALL", null, ["callee:00497ba4:8"]]
+ 00b54e7c ["INT_ADD", "register:40f0:8", ["const:b54e7c:8", "const:4:8"]]
+ 00b54e7c ["CALL", null, ["callee:00497ba4:8"]]
- 00b54bf8 bytes e70be597
+ 00b54e7c bytes 4a0be597
- 00b54b20 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:cc0:8"]]
- 00b54b20 ["LOAD", "register:4010:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b54da4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:f40:8"]]
+ 00b54da4 ["LOAD", "register:4010:8", ["const:1b1:8", "tmp:0:8"]]
- 00b54b20 bytes 026146f9
+ 00b54da4 bytes 02a147f9
- 00b54b28 ["INT_ADD", "register:40f0:8", ["const:b54b28:8", "const:4:8"]]
- 00b54b28 ["CALL", null, ["callee:00576628:8"]]
+ 00b54dac ["INT_ADD", "register:40f0:8", ["const:b54dac:8", "const:4:8"]]
+ 00b54dac ["CALL", null, ["callee:00576628:8"]]
- 00b54b28 bytes bc86e897
+ 00b54dac bytes 1f86e897
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3ea26164f3249866dae6c4ab47718f3a"></a>

### [`00b555d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b555d4.md) → [`00b55858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55858.md) _ZN8firebase4util12IsJByteArrayEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.67% / 新版 96.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b55874",
      "incomplete_value": false,
      "site": "00b55880",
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
            "const:d9b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b555f0",
      "incomplete_value": false,
      "site": "00b555fc",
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
            "const:e3e:8"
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
      "00b55874",
      "PARAM",
      [
        "storage",
        "002bbe3e",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b55874",
      "PARAM",
      [
        "storage",
        "002bbd9b",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b555fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b555d4.md#insn-00b555fc) · [`00b555f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b555d4.md#insn-00b555f0) · [`00b55618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b555d4.md#insn-00b55618)
- 新版 [`00b55880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55858.md#insn-00b55880) · [`00b55874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55858.md#insn-00b55874) · [`00b5589c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55858.md#insn-00b5589c)

~~~diff
- 00b555fc ["COPY", "register:0:8", ["register:4040:8"]]
- 00b555fc ["INT_ADD", "register:40f0:8", ["const:b555fc:8", "const:4:8"]]
- 00b555fc ["CALLIND", null, ["register:0:8"]]
+ 00b55880 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b55880 ["INT_ADD", "register:40f0:8", ["const:b55880:8", "const:4:8"]]
+ 00b55880 ["CALLIND", null, ["register:0:8"]]
- 00b555fc bytes 00013fd6
+ 00b55880 bytes 00013fd6
- 00b555f0 ["COPY", "tmp:0:8", ["const:e3e:8"]]
- 00b555f0 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 00b555f0 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 00b555f0 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 00b55874 ["COPY", "tmp:0:8", ["const:d9b:8"]]
+ 00b55874 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 00b55874 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 00b55874 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 00b555f0 bytes 21f83891
+ 00b55874 bytes 216c3691
- 00b55618 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b55618 ["INT_ADD", "register:40f0:8", ["const:b55618:8", "const:4:8"]]
- 00b55618 ["CALLIND", null, ["register:0:8"]]
+ 00b5589c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b5589c ["INT_ADD", "register:40f0:8", ["const:b5589c:8", "const:4:8"]]
+ 00b5589c ["CALLIND", null, ["register:0:8"]]
- 00b55618 bytes 00013fd6
+ 00b5589c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-17e675a7d1a709096e7511a4cf008bea"></a>

### [`00b556c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b556c4.md) → [`00b55948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55948.md) _ZN8firebase4util13IsJShortArrayEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.67% / 新版 96.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b55964",
      "incomplete_value": false,
      "site": "00b55970",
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
            "const:5bb:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b556e0",
      "incomplete_value": false,
      "site": "00b556ec",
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
            "const:6da:8"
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
      "00b55964",
      "PARAM",
      [
        "storage",
        "002b46da",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b55964",
      "PARAM",
      [
        "storage",
        "002b45bb",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b556ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b556c4.md#insn-00b556ec) · [`00b556e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b556c4.md#insn-00b556e0) · [`00b55708`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b556c4.md#insn-00b55708)
- 新版 [`00b55970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55948.md#insn-00b55970) · [`00b55964`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55948.md#insn-00b55964) · [`00b5598c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55948.md#insn-00b5598c)

~~~diff
- 00b556ec ["COPY", "register:0:8", ["register:4040:8"]]
- 00b556ec ["INT_ADD", "register:40f0:8", ["const:b556ec:8", "const:4:8"]]
- 00b556ec ["CALLIND", null, ["register:0:8"]]
+ 00b55970 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b55970 ["INT_ADD", "register:40f0:8", ["const:b55970:8", "const:4:8"]]
+ 00b55970 ["CALLIND", null, ["register:0:8"]]
- 00b556ec bytes 00013fd6
+ 00b55970 bytes 00013fd6
- 00b556e0 ["COPY", "tmp:0:8", ["const:6da:8"]]
- 00b556e0 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 00b556e0 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 00b556e0 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 00b55964 ["COPY", "tmp:0:8", ["const:5bb:8"]]
+ 00b55964 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 00b55964 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 00b55964 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 00b556e0 bytes 21681b91
+ 00b55964 bytes 21ec1691
- 00b55708 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b55708 ["INT_ADD", "register:40f0:8", ["const:b55708:8", "const:4:8"]]
- 00b55708 ["CALLIND", null, ["register:0:8"]]
+ 00b5598c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b5598c ["INT_ADD", "register:40f0:8", ["const:b5598c:8", "const:4:8"]]
+ 00b5598c ["CALLIND", null, ["register:0:8"]]
- 00b55708 bytes 00013fd6
+ 00b5598c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eab7e5ba8c5f34b29f33ef9195d208fa"></a>

### [`00b5573c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b5573c.md) → [`00b559c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b559c0.md) _ZN8firebase4util11IsJIntArrayEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.67% / 新版 96.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b559dc",
      "incomplete_value": false,
      "site": "00b559e8",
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
            "const:d7d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b55758",
      "incomplete_value": false,
      "site": "00b55764",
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
            "const:e20:8"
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
      "00b559dc",
      "PARAM",
      [
        "storage",
        "002bae20",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b559dc",
      "PARAM",
      [
        "storage",
        "002bad7d",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b55764`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b5573c.md#insn-00b55764) · [`00b55758`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b5573c.md#insn-00b55758) · [`00b55780`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b5573c.md#insn-00b55780)
- 新版 [`00b559e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b559c0.md#insn-00b559e8) · [`00b559dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b559c0.md#insn-00b559dc) · [`00b55a04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b559c0.md#insn-00b55a04)

~~~diff
- 00b55764 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b55764 ["INT_ADD", "register:40f0:8", ["const:b55764:8", "const:4:8"]]
- 00b55764 ["CALLIND", null, ["register:0:8"]]
+ 00b559e8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b559e8 ["INT_ADD", "register:40f0:8", ["const:b559e8:8", "const:4:8"]]
+ 00b559e8 ["CALLIND", null, ["register:0:8"]]
- 00b55764 bytes 00013fd6
+ 00b559e8 bytes 00013fd6
- 00b55758 ["COPY", "tmp:0:8", ["const:e20:8"]]
- 00b55758 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 00b55758 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 00b55758 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 00b559dc ["COPY", "tmp:0:8", ["const:d7d:8"]]
+ 00b559dc ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 00b559dc ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 00b559dc ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 00b55758 bytes 21803891
+ 00b559dc bytes 21f43591
- 00b55780 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b55780 ["INT_ADD", "register:40f0:8", ["const:b55780:8", "const:4:8"]]
- 00b55780 ["CALLIND", null, ["register:0:8"]]
+ 00b55a04 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b55a04 ["INT_ADD", "register:40f0:8", ["const:b55a04:8", "const:4:8"]]
+ 00b55a04 ["CALLIND", null, ["register:0:8"]]
- 00b55780 bytes 00013fd6
+ 00b55a04 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b265061a182e17749c47e0452c98fe8c"></a>

### [`00b557b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b557b4.md) → [`00b55a38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55a38.md) _ZN8firebase4util12IsJLongArrayEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.67% / 新版 96.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b55a54",
      "incomplete_value": false,
      "site": "00b55a60",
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
            "const:415:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b557d0",
      "incomplete_value": false,
      "site": "00b557dc",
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
            "const:4a0:8"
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
      "00b55a54",
      "PARAM",
      [
        "storage",
        "002a84a0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b55a54",
      "PARAM",
      [
        "storage",
        "002a8415",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b557dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b557b4.md#insn-00b557dc) · [`00b557d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b557b4.md#insn-00b557d0) · [`00b557f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b557b4.md#insn-00b557f8)
- 新版 [`00b55a60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55a38.md#insn-00b55a60) · [`00b55a54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55a38.md#insn-00b55a54) · [`00b55a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55a38.md#insn-00b55a7c)

~~~diff
- 00b557dc ["COPY", "register:0:8", ["register:4040:8"]]
- 00b557dc ["INT_ADD", "register:40f0:8", ["const:b557dc:8", "const:4:8"]]
- 00b557dc ["CALLIND", null, ["register:0:8"]]
+ 00b55a60 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b55a60 ["INT_ADD", "register:40f0:8", ["const:b55a60:8", "const:4:8"]]
+ 00b55a60 ["CALLIND", null, ["register:0:8"]]
- 00b557dc bytes 00013fd6
+ 00b55a60 bytes 00013fd6
- 00b557d0 ["COPY", "tmp:0:8", ["const:4a0:8"]]
- 00b557d0 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 00b557d0 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 00b557d0 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 00b55a54 ["COPY", "tmp:0:8", ["const:415:8"]]
+ 00b55a54 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 00b55a54 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 00b55a54 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 00b557d0 bytes 21801291
+ 00b55a54 bytes 21541091
- 00b557f8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b557f8 ["INT_ADD", "register:40f0:8", ["const:b557f8:8", "const:4:8"]]
- 00b557f8 ["CALLIND", null, ["register:0:8"]]
+ 00b55a7c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b55a7c ["INT_ADD", "register:40f0:8", ["const:b55a7c:8", "const:4:8"]]
+ 00b55a7c ["CALLIND", null, ["register:0:8"]]
- 00b557f8 bytes 00013fd6
+ 00b55a7c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b82ab8a80b795d76a9dc696c922ad90c"></a>

### [`00b558a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b558a4.md) → [`00b55b28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55b28.md) _ZN8firebase4util14IsJDoubleArrayEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.67% / 新版 96.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b55b44",
      "incomplete_value": false,
      "site": "00b55b50",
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
            "const:5a3:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b558c0",
      "incomplete_value": false,
      "site": "00b558cc",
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
            "const:62e:8"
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
      "00b55b44",
      "PARAM",
      [
        "storage",
        "002a962e",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b55b44",
      "PARAM",
      [
        "storage",
        "002a95a3",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b558cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b558a4.md#insn-00b558cc) · [`00b558c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b558a4.md#insn-00b558c0) · [`00b558e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b558a4.md#insn-00b558e8)
- 新版 [`00b55b50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55b28.md#insn-00b55b50) · [`00b55b44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55b28.md#insn-00b55b44) · [`00b55b6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55b28.md#insn-00b55b6c)

~~~diff
- 00b558cc ["COPY", "register:0:8", ["register:4040:8"]]
- 00b558cc ["INT_ADD", "register:40f0:8", ["const:b558cc:8", "const:4:8"]]
- 00b558cc ["CALLIND", null, ["register:0:8"]]
+ 00b55b50 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b55b50 ["INT_ADD", "register:40f0:8", ["const:b55b50:8", "const:4:8"]]
+ 00b55b50 ["CALLIND", null, ["register:0:8"]]
- 00b558cc bytes 00013fd6
+ 00b55b50 bytes 00013fd6
- 00b558c0 ["COPY", "tmp:0:8", ["const:62e:8"]]
- 00b558c0 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 00b558c0 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 00b558c0 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 00b55b44 ["COPY", "tmp:0:8", ["const:5a3:8"]]
+ 00b55b44 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 00b55b44 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 00b55b44 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 00b558c0 bytes 21b81891
+ 00b55b44 bytes 218c1691
- 00b558e8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b558e8 ["INT_ADD", "register:40f0:8", ["const:b558e8:8", "const:4:8"]]
- 00b558e8 ["CALLIND", null, ["register:0:8"]]
+ 00b55b6c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b55b6c ["INT_ADD", "register:40f0:8", ["const:b55b6c:8", "const:4:8"]]
+ 00b55b6c ["CALLIND", null, ["register:0:8"]]
- 00b558e8 bytes 00013fd6
+ 00b55b6c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-040a5751ad05f71013aee7f96b1b5146"></a>

### [`00b56664`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b56/00b56664.md) → [`00b568e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b568e8.md) _ZN8firebase4util15JArrayToVariantEP7_JNIEnvP7_jarray

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5c3a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c3a0.md) · 呼出先 11件 [`00497da8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497da8.md) [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md) [`00c5c450`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c450.md) [`00c5c470`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c470.md) [`00c5c480`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c480.md)
- 新版 呼出元 1件 [`00c5c630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c630.md) · 呼出先 11件 [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c6e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c6e0.md) [`00c5c700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c700.md) [`00c5c710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c710.md)

変更の種類 call_argument_candidate, constant, memory_read, memory_read_count, operands_and_dependencies, operation_sequence

命令の説明率　旧版 96.31% / 新版 96.31%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 9件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b56918",
      "incomplete_value": true,
      "site": "00b56928",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ca8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b56694",
      "incomplete_value": true,
      "site": "00b566a4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:a28:8"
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
      "definition_site": "00b56988",
      "incomplete_value": false,
      "site": "00b5698c",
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
            "const:d7f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b56704",
      "incomplete_value": false,
      "site": "00b56708",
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
            "const:e0a:8"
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
      "definition_site": "00b56998",
      "incomplete_value": false,
      "site": "00b569a4",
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
            "const:f74:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b56714",
      "incomplete_value": false,
      "site": "00b56720",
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
            "const:fff:8"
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
      "00b56918",
      "READ",
      [
        "storage",
        "01126a28",
        null,
        "undefined8"
      ]
    ],
    [
      "00b56980",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b5670c"
      ]
    ],
    [
      "00b56988",
      "PARAM",
      [
        "storage",
        "002a4e0a",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b56918",
      "READ",
      [
        "storage",
        "01126ca8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b56980",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b56990"
      ]
    ],
    [
      "00b56988",
      "PARAM",
      [
        "storage",
        "002a4d7f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b566a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b56/00b56664.md#insn-00b566a4) · [`00b56708`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b56/00b56664.md#insn-00b56708) · [`00b56720`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b56/00b56664.md#insn-00b56720)
- 新版 [`00b56928`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b568e8.md#insn-00b56928) · [`00b5698c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b568e8.md#insn-00b5698c) · [`00b569a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b568e8.md#insn-00b569a4)

~~~diff
- 00b566a4 ["INT_ADD", "register:40f0:8", ["const:b566a4:8", "const:4:8"]]
- 00b566a4 ["CALL", null, ["callee:00497db8:8"]]
+ 00b56928 ["INT_ADD", "register:40f0:8", ["const:b56928:8", "const:4:8"]]
+ 00b56928 ["CALL", null, ["callee:00497db8:8"]]
- 00b566a4 bytes c105e597
+ 00b56928 bytes 2405e597
- 00b56708 ["INT_ADD", "register:40f0:8", ["const:b56708:8", "const:4:8"]]
- 00b56708 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b5698c ["INT_ADD", "register:40f0:8", ["const:b5698c:8", "const:4:8"]]
+ 00b5698c ["CALL", null, ["callee:00c5c330:8"]]
- 00b56708 bytes 66160494
+ 00b5698c bytes 69160494
- 00b56720 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b56720 ["INT_ADD", "register:40f0:8", ["const:b56720:8", "const:4:8"]]
- 00b56720 ["CALLIND", null, ["register:0:8"]]
+ 00b569a4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b569a4 ["INT_ADD", "register:40f0:8", ["const:b569a4:8", "const:4:8"]]
+ 00b569a4 ["CALLIND", null, ["register:0:8"]]
- 00b56720 bytes 00013fd6
+ 00b569a4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-733ca71e3da095707f3d570a87a390e5"></a>

### [`00b56f34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b56/00b56f34.md) → [`00b571b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b571b8.md) _ZN8firebase4util22RegisterCallbackOnTaskEP7_JNIEnvP8_jobjectPFvS2_S4_NS0_12FutureResultEPKcPvES8_S7_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5bfe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfe0.md) · 呼出先 6件 [`00589a54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589a54.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5c680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c680.md) [`00c5c740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c740.md)
- 新版 呼出元 1件 [`00c5c270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c270.md) · 呼出先 6件 [`00589a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589a64.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5c910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c910.md) [`00c5c9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9d0.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.38% / 新版 95.38%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b57204",
      "incomplete_value": true,
      "site": "00b57204",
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
      "definition_site": "00b56f80",
      "incomplete_value": true,
      "site": "00b56f80",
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
      "definition_site": "00b571dc",
      "incomplete_value": false,
      "site": "00b571f0",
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
            "const:c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b56f58",
      "incomplete_value": false,
      "site": "00b56f6c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1126000:8"
          ],
          [
            "leaf",
            "const:e48:8"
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
      "definition_site": "00b57308",
      "incomplete_value": false,
      "site": "00b5730c",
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
            "const:c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b57084",
      "incomplete_value": false,
      "site": "00b57088",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1126000:8"
          ],
          [
            "leaf",
            "const:e48:8"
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
      "00b571dc",
      "PARAM",
      [
        "storage",
        "01126e48",
        null,
        null
      ]
    ],
    [
      "00b571f8",
      "READ",
      [
        "storage",
        "01126e40",
        null,
        "undefined8"
      ]
    ],
    [
      "00b57308",
      "PARAM",
      [
        "storage",
        "01126e48",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b571dc",
      "PARAM",
      [
        "storage",
        "011270c8",
        null,
        null
      ]
    ],
    [
      "00b571f8",
      "READ",
      [
        "storage",
        "011270c0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b57308",
      "PARAM",
      [
        "storage",
        "011270c8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b56f6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b56/00b56f34.md#insn-00b56f6c) · [`00b57088`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b56/00b56f34.md#insn-00b57088) · [`00b570ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b56/00b56f34.md#insn-00b570ac)
- 新版 [`00b571f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b571b8.md#insn-00b571f0) · [`00b5730c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b571b8.md#insn-00b5730c) · [`00b57330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b571b8.md#insn-00b57330)

~~~diff
- 00b56f6c ["INT_ADD", "register:40f0:8", ["const:b56f6c:8", "const:4:8"]]
- 00b56f6c ["CALL", null, ["callee:00c5c9d0:8"]]
+ 00b571f0 ["INT_ADD", "register:40f0:8", ["const:b571f0:8", "const:4:8"]]
+ 00b571f0 ["CALL", null, ["callee:00c5c9d0:8"]]
- 00b56f6c bytes f5150494
+ 00b571f0 bytes f8150494
- 00b57088 ["INT_ADD", "register:40f0:8", ["const:b57088:8", "const:4:8"]]
- 00b57088 ["CALL", null, ["callee:00c5c9e0:8"]]
+ 00b5730c ["INT_ADD", "register:40f0:8", ["const:b5730c:8", "const:4:8"]]
+ 00b5730c ["CALL", null, ["callee:00c5c9e0:8"]]
- 00b57088 bytes b2150494
+ 00b5730c bytes b5150494
- 00b570ac ["INT_ADD", "register:40f0:8", ["const:b570ac:8", "const:4:8"]]
- 00b570ac ["CALL", null, ["callee:00589a64:8"]]
+ 00b57330 ["INT_ADD", "register:40f0:8", ["const:b57330:8", "const:4:8"]]
+ 00b57330 ["CALL", null, ["callee:00589a64:8"]]
- 00b570ac bytes 6acae897
+ 00b57330 bytes cdc9e897
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8766977bdaf9de58f181b0eacca32f08"></a>

### [`00b5713c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b57/00b5713c.md) → [`00b573c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b573c0.md) _ZN8firebase4util32JniResultCallback_nativeOnResultEP7_JNIEnvP8_jobjectS4_hhP8_jstringll

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5bfc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfc0.md) [`00c5c740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c740.md) [`00c5c750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c750.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5c250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c250.md) [`00c5c9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9d0.md) [`00c5c9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.37% / 新版 97.37%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b573f0",
      "incomplete_value": true,
      "site": "00b57410",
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
            "const:c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5716c",
      "incomplete_value": true,
      "site": "00b5718c",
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
            "const:e48:8"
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
      "00b573f0",
      "PARAM",
      [
        "storage",
        "01126e48",
        null,
        null
      ]
    ],
    [
      "00b5745c",
      "PARAM",
      [
        "storage",
        "01126e48",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b573f0",
      "PARAM",
      [
        "storage",
        "011270c8",
        null,
        null
      ]
    ],
    [
      "00b5745c",
      "PARAM",
      [
        "storage",
        "011270c8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5718c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b57/00b5713c.md#insn-00b5718c) · [`00b57168`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b57/00b5713c.md#insn-00b57168) · [`00b5716c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b57/00b5713c.md#insn-00b5716c)
- 新版 [`00b57410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b573c0.md#insn-00b57410) · [`00b573ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b573c0.md#insn-00b573ec) · [`00b573f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b573c0.md#insn-00b573f0)

~~~diff
- 00b5718c ["INT_ADD", "register:40f0:8", ["const:b5718c:8", "const:4:8"]]
- 00b5718c ["CALL", null, ["callee:00c5c9d0:8"]]
+ 00b57410 ["INT_ADD", "register:40f0:8", ["const:b57410:8", "const:4:8"]]
+ 00b57410 ["CALL", null, ["callee:00c5c9d0:8"]]
- 00b5718c bytes 6d150494
+ 00b57410 bytes 70150494
- 00b57168 ["COPY", "register:4000:8", ["const:1126000:8"]]
+ 00b573ec ["COPY", "register:4000:8", ["const:1127000:8"]]
- 00b57168 bytes 602e00f0
+ 00b573ec bytes 802e0090
- 00b5716c ["COPY", "tmp:0:8", ["const:e48:8"]]
- 00b5716c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b5716c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b5716c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b573f0 ["COPY", "tmp:0:8", ["const:c8:8"]]
+ 00b573f0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b573f0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b573f0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b5716c bytes 00203991
+ 00b573f0 bytes 00200391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-67ceff082939e2f844a0a423861c8e32"></a>

### [`00b573f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b57/00b573f0.md) → [`00b57674`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57674.md) _ZN8firebase4util17JavaThreadContext9TerminateEP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5c420`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c420.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00c5c6b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c6b0.md) · 呼出先 0件 

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 91.55% / 新版 91.55%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_destination` 4件

アドレスに依存する影響 `branch_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b576b0",
      "incomplete_value": true,
      "site": "00b576b0",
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
            "const:9c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5742c",
      "incomplete_value": true,
      "site": "00b5742c",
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
            "const:740:8"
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
      "definition_site": "00b57700",
      "incomplete_value": true,
      "site": "00b57700",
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
            "const:9b8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5747c",
      "incomplete_value": true,
      "site": "00b5747c",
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
            "const:738:8"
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
      "definition_site": "00b5772c",
      "incomplete_value": true,
      "site": "00b5772c",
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
    "old": {
      "definition_site": "00b574a8",
      "incomplete_value": true,
      "site": "00b574a8",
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
            "const:778:8"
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
      "00b57688",
      "READ",
      [
        "storage",
        "01126738",
        null,
        "undefined8"
      ]
    ],
    [
      "00b57698",
      "READ",
      [
        "storage",
        "01126740",
        null,
        "undefined1"
      ]
    ],
    [
      "00b576b0",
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
      "00b57688",
      "READ",
      [
        "storage",
        "011269b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b57698",
      "READ",
      [
        "storage",
        "011269c0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b576b0",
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

- 旧版 [`00b5742c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b57/00b573f0.md#insn-00b5742c) · [`00b57478`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b57/00b573f0.md#insn-00b57478) · [`00b5747c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b57/00b573f0.md#insn-00b5747c)
- 新版 [`00b576b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57674.md#insn-00b576b0) · [`00b576fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57674.md#insn-00b576fc) · [`00b57700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57674.md#insn-00b57700)

~~~diff
- 00b5742c ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b5742c ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b5742c ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:740:8"]]
- 00b5742c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b576b0 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b576b0 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b576b0 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:9c0:8"]]
+ 00b576b0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b5742c bytes bf021d39
+ 00b576b0 bytes bf022739
- 00b57478 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b57478 ["INT_ADD", "register:40f0:8", ["const:b57478:8", "const:4:8"]]
- 00b57478 ["CALLIND", null, ["register:0:8"]]
+ 00b576fc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b576fc ["INT_ADD", "register:40f0:8", ["const:b576fc:8", "const:4:8"]]
+ 00b576fc ["CALLIND", null, ["register:0:8"]]
- 00b57478 bytes 00013fd6
+ 00b576fc bytes 00013fd6
- 00b5747c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:738:8"]]
- 00b5747c ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b5747c ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b57700 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:9b8:8"]]
+ 00b57700 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b57700 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b5747c bytes 9f9e03f9
+ 00b57700 bytes 9fde04f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a19bab8e2bf0c1d5bf03df6ee52dd667"></a>

### [`00b5750c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b57/00b5750c.md) → [`00b57790`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57790.md) _ZN8firebase4util17JavaThreadContext13SetupInstanceEP7_JNIEnvPFvPvES4_S6_PS1_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00589a54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589a54.md) [`00c5c220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c220.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00589a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589a64.md) [`00c5c4b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c4b0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 94.74% / 新版 94.74%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b577b8",
      "incomplete_value": true,
      "site": "00b577c4",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:9b8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b57534",
      "incomplete_value": true,
      "site": "00b57540",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:738:8"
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
      "definition_site": "00b577bc",
      "incomplete_value": true,
      "site": "00b577c4",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:9c8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b57538",
      "incomplete_value": true,
      "site": "00b57540",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:748:8"
              ]
            ]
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
      "00b577b8",
      "READ",
      [
        "storage",
        "01126738",
        null,
        "undefined8"
      ]
    ],
    [
      "00b577bc",
      "READ",
      [
        "storage",
        "01126748",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b577b8",
      "READ",
      [
        "storage",
        "011269b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b577bc",
      "READ",
      [
        "storage",
        "011269c8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b57540`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b57/00b5750c.md#insn-00b57540) · [`00b57534`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b57/00b5750c.md#insn-00b57534) · [`00b57538`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b57/00b5750c.md#insn-00b57538)
- 新版 [`00b577c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57790.md#insn-00b577c4) · [`00b577b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57790.md#insn-00b577b8) · [`00b577bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57790.md#insn-00b577bc)

~~~diff
- 00b57540 ["INT_ADD", "register:40f0:8", ["const:b57540:8", "const:4:8"]]
- 00b57540 ["CALL", null, ["callee:00589a64:8"]]
+ 00b577c4 ["INT_ADD", "register:40f0:8", ["const:b577c4:8", "const:4:8"]]
+ 00b577c4 ["CALL", null, ["callee:00589a64:8"]]
- 00b57540 bytes 45c9e897
+ 00b577c4 bytes a8c8e897
- 00b57534 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:738:8"]]
- 00b57534 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b577b8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:9b8:8"]]
+ 00b577b8 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b57534 bytes 019d43f9
+ 00b577b8 bytes 01dd44f9
- 00b57538 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:748:8"]]
- 00b57538 ["LOAD", "register:4010:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b577bc ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:9c8:8"]]
+ 00b577bc ["LOAD", "register:4010:8", ["const:1b1:8", "tmp:0:8"]]
- 00b57538 bytes 22a543f9
+ 00b577bc bytes 22e544f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-577d409148603fd1a0c41e42db09344f"></a>

### [`00b575a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b57/00b575a4.md) → [`00b57828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57828.md) _ZN8firebase4util17JavaThreadContext15RunOnMainThreadEP7_JNIEnvP8_jobjectPFvPvES6_S8_PS1_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5c400`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c400.md) · 呼出先 3件 [`00589a54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589a54.md) [`00c5c220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c220.md) [`00c5c2e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c2e0.md)
- 新版 呼出元 1件 [`00c5c690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c690.md) · 呼出先 3件 [`00589a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589a64.md) [`00c5c4b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c4b0.md) [`00c5c570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c570.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 93.75% / 新版 93.75%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b57854",
      "incomplete_value": true,
      "site": "00b57860",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:9b8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b575d0",
      "incomplete_value": true,
      "site": "00b575dc",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:738:8"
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
      "definition_site": "00b57858",
      "incomplete_value": true,
      "site": "00b57860",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:9c8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b575d4",
      "incomplete_value": true,
      "site": "00b575dc",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:748:8"
              ]
            ]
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
      "00b57854",
      "READ",
      [
        "storage",
        "01126738",
        null,
        "undefined8"
      ]
    ],
    [
      "00b57858",
      "READ",
      [
        "storage",
        "01126748",
        null,
        "undefined8"
      ]
    ],
    [
      "00b578b8",
      "READ",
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
      "00b57854",
      "READ",
      [
        "storage",
        "011269b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b57858",
      "READ",
      [
        "storage",
        "011269c8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b578b8",
      "READ",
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

- 旧版 [`00b575dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b57/00b575a4.md#insn-00b575dc) · [`00b575d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b57/00b575a4.md#insn-00b575d0) · [`00b575d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b57/00b575a4.md#insn-00b575d4)
- 新版 [`00b57860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57828.md#insn-00b57860) · [`00b57854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57828.md#insn-00b57854) · [`00b57858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57828.md#insn-00b57858)

~~~diff
- 00b575dc ["INT_ADD", "register:40f0:8", ["const:b575dc:8", "const:4:8"]]
- 00b575dc ["CALL", null, ["callee:00589a64:8"]]
+ 00b57860 ["INT_ADD", "register:40f0:8", ["const:b57860:8", "const:4:8"]]
+ 00b57860 ["CALL", null, ["callee:00589a64:8"]]
- 00b575dc bytes 1ec9e897
+ 00b57860 bytes 81c8e897
- 00b575d0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:738:8"]]
- 00b575d0 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b57854 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:9b8:8"]]
+ 00b57854 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b575d0 bytes 019d43f9
+ 00b57854 bytes 01dd44f9
- 00b575d4 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:748:8"]]
- 00b575d4 ["LOAD", "register:4010:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b57858 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:9c8:8"]]
+ 00b57858 ["LOAD", "register:4010:8", ["const:1b1:8", "tmp:0:8"]]
- 00b575d4 bytes 22a543f9
+ 00b57858 bytes 22e544f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5c77ab15510aba8e2bae64c7ec7c05c1"></a>

### [`00b576a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b57/00b576a4.md) → [`00b57928`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57928.md) _ZN8firebase4util17JavaThreadContext21RunOnBackgroundThreadEP7_JNIEnvPFvPvES4_S6_PS1_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5c410`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c410.md) · 呼出先 3件 [`00589a54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589a54.md) [`00c5c220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c220.md) [`00c5c2e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c2e0.md)
- 新版 呼出元 1件 [`00c5c6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c6a0.md) · 呼出先 3件 [`00589a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589a64.md) [`00c5c4b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c4b0.md) [`00c5c570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c570.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 93.55% / 新版 93.55%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b57950",
      "incomplete_value": true,
      "site": "00b5795c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:9b8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b576cc",
      "incomplete_value": true,
      "site": "00b576d8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:738:8"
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
      "definition_site": "00b57954",
      "incomplete_value": true,
      "site": "00b5795c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "old": {
      "definition_site": "00b576d0",
      "incomplete_value": true,
      "site": "00b576d8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:748:8"
              ]
            ]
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
      "00b57950",
      "READ",
      [
        "storage",
        "01126738",
        null,
        "undefined8"
      ]
    ],
    [
      "00b57954",
      "READ",
      [
        "storage",
        "01126748",
        null,
        "undefined8"
      ]
    ],
    [
      "00b579b4",
      "READ",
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
      "00b57950",
      "READ",
      [
        "storage",
        "011269b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b57954",
      "READ",
      [
        "storage",
        "011269c8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b579b4",
      "READ",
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

- 旧版 [`00b576d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b57/00b576a4.md#insn-00b576d8) · [`00b576cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b57/00b576a4.md#insn-00b576cc) · [`00b576d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b57/00b576a4.md#insn-00b576d0)
- 新版 [`00b5795c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57928.md#insn-00b5795c) · [`00b57950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57928.md#insn-00b57950) · [`00b57954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57928.md#insn-00b57954)

~~~diff
- 00b576d8 ["INT_ADD", "register:40f0:8", ["const:b576d8:8", "const:4:8"]]
- 00b576d8 ["CALL", null, ["callee:00589a64:8"]]
+ 00b5795c ["INT_ADD", "register:40f0:8", ["const:b5795c:8", "const:4:8"]]
+ 00b5795c ["CALL", null, ["callee:00589a64:8"]]
- 00b576d8 bytes dfc8e897
+ 00b5795c bytes 42c8e897
- 00b576cc ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:738:8"]]
- 00b576cc ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b57950 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:9b8:8"]]
+ 00b57950 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b576cc bytes 019d43f9
+ 00b57950 bytes 01dd44f9
- 00b576d0 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:748:8"]]
- 00b576d0 ["LOAD", "register:4010:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b57954 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:9c8:8"]]
+ 00b57954 ["LOAD", "register:4010:8", ["const:1b1:8", "tmp:0:8"]]
- 00b576d0 bytes 22a543f9
+ 00b57954 bytes 22e544f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-13b67b5eff6f4db073be01b523d933ef"></a>

### [`00b577a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b57/00b577a4.md) → [`00b57a28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57a28.md) _ZN8firebase4util9FindClassEP7_JNIEnvPKc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5c610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c610.md) · 呼出先 1件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md)
- 新版 呼出元 1件 [`00c5c8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8a0.md) · 呼出先 1件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 89.69% / 新版 89.69%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 2件, `call_argument_candidate` 2件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b57aa0",
      "incomplete_value": true,
      "site": "00b57aa4",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              "LOAD",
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
      "definition_site": "00b5781c",
      "incomplete_value": true,
      "site": "00b57820",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              "LOAD",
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
    "ordinal": 1,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b57acc",
      "incomplete_value": true,
      "site": "00b57ad0",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              "INT_ADD",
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
      "definition_site": "00b57848",
      "incomplete_value": true,
      "site": "00b5784c",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              "INT_ADD",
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
    "ordinal": 2,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b57b3c",
      "incomplete_value": true,
      "site": "00b57b40",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              "INT_ADD",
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
      "definition_site": "00b578b8",
      "incomplete_value": true,
      "site": "00b578bc",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              "INT_ADD",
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
      "00b57a94",
      "READ",
      [
        "storage",
        "01126e30",
        null,
        "undefined8"
      ]
    ],
    [
      "00b57ac0",
      "READ",
      [
        "storage",
        "01126e30",
        null,
        "undefined8"
      ]
    ],
    [
      "00b57ad8",
      "READ",
      [
        "storage",
        "01126700",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b57a94",
      "READ",
      [
        "storage",
        "011270b0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b57ac0",
      "READ",
      [
        "storage",
        "011270b0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b57ad8",
      "READ",
      [
        "storage",
        "01126980",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b57860`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b57/00b577a4.md#insn-00b57860) · [`00b578d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b57/00b577a4.md#insn-00b578d0) · [`00b577c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b57/00b577a4.md#insn-00b577c8)
- 新版 [`00b57ae4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57a28.md#insn-00b57ae4) · [`00b57b54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57a28.md#insn-00b57b54) · [`00b57a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57a28.md#insn-00b57a4c)

~~~diff
- 00b57860 ["INT_ADD", "register:40f0:8", ["const:b57860:8", "const:4:8"]]
- 00b57860 ["CALL", null, ["callee:00497ba4:8"]]
+ 00b57ae4 ["INT_ADD", "register:40f0:8", ["const:b57ae4:8", "const:4:8"]]
+ 00b57ae4 ["CALL", null, ["callee:00497ba4:8"]]
- 00b57860 bytes cd00e597
+ 00b57ae4 bytes 3000e597
- 00b578d0 ["INT_ADD", "register:40f0:8", ["const:b578d0:8", "const:4:8"]]
- 00b578d0 ["CALL", null, ["callee:00497ba4:8"]]
+ 00b57b54 ["INT_ADD", "register:40f0:8", ["const:b57b54:8", "const:4:8"]]
+ 00b57b54 ["CALL", null, ["callee:00497ba4:8"]]
- 00b578d0 bytes b100e597
+ 00b57b54 bytes 1400e597
- 00b577c8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b577c8 ["INT_ADD", "register:40f0:8", ["const:b577c8:8", "const:4:8"]]
- 00b577c8 ["CALLIND", null, ["register:0:8"]]
+ 00b57a4c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b57a4c ["INT_ADD", "register:40f0:8", ["const:b57a4c:8", "const:4:8"]]
+ 00b57a4c ["CALLIND", null, ["register:0:8"]]
- 00b577c8 bytes 00013fd6
+ 00b57a4c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4e1535459324d97e584ad05de54d6fca"></a>

### [`00b57928`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b57/00b57928.md) → [`00b57bac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57bac.md) _ZN8firebase4util16FindClassInFilesEP7_JNIEnvP8_jobjectRKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEPKc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5c3d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c3d0.md) · 呼出先 13件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00589a54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589a54.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00c5c660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c660.md) · 呼出先 13件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00589a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589a64.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 96.88% / 新版 96.88%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 3件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b57cd0",
      "incomplete_value": true,
      "site": "00b57cd4",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:0:8"
              ]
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
      "definition_site": "00b57a4c",
      "incomplete_value": true,
      "site": "00b57a50",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:0:8"
              ]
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
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b57bf4",
      "incomplete_value": true,
      "site": "00b57c04",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b57970",
      "incomplete_value": true,
      "site": "00b57980",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:8a0:8"
              ]
            ]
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
      "definition_site": "00b57c48",
      "incomplete_value": true,
      "site": "00b57c54",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:de8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b579c4",
      "incomplete_value": true,
      "site": "00b579d0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b68:8"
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
      "00b57bf4",
      "READ",
      [
        "storage",
        "011268a0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b57c48",
      "READ",
      [
        "storage",
        "01126b68",
        null,
        "undefined8"
      ]
    ],
    [
      "00b57cc0",
      "READ",
      [
        "storage",
        "011268e0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b57bf4",
      "READ",
      [
        "storage",
        "01126b20",
        null,
        "undefined8"
      ]
    ],
    [
      "00b57c48",
      "READ",
      [
        "storage",
        "01126de8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b57cc0",
      "READ",
      [
        "storage",
        "01126b60",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b57980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b57/00b57928.md#insn-00b57980) · [`00b579d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b57/00b57928.md#insn-00b579d0) · [`00b57aa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b57/00b57928.md#insn-00b57aa0)
- 新版 [`00b57c04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57bac.md#insn-00b57c04) · [`00b57c54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57bac.md#insn-00b57c54) · [`00b57d24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57bac.md#insn-00b57d24)

~~~diff
- 00b57980 ["INT_ADD", "register:40f0:8", ["const:b57980:8", "const:4:8"]]
- 00b57980 ["CALL", null, ["callee:00497ba4:8"]]
+ 00b57c04 ["INT_ADD", "register:40f0:8", ["const:b57c04:8", "const:4:8"]]
+ 00b57c04 ["CALL", null, ["callee:00497ba4:8"]]
- 00b57980 bytes 8500e597
+ 00b57c04 bytes e8ffe497
- 00b579d0 ["INT_ADD", "register:40f0:8", ["const:b579d0:8", "const:4:8"]]
- 00b579d0 ["CALL", null, ["callee:00497ba4:8"]]
+ 00b57c54 ["INT_ADD", "register:40f0:8", ["const:b57c54:8", "const:4:8"]]
+ 00b57c54 ["CALL", null, ["callee:00497ba4:8"]]
- 00b579d0 bytes 7100e597
+ 00b57c54 bytes d4ffe497
- 00b57aa0 ["INT_ADD", "register:40f0:8", ["const:b57aa0:8", "const:4:8"]]
- 00b57aa0 ["CALL", null, ["callee:00497ba4:8"]]
+ 00b57d24 ["INT_ADD", "register:40f0:8", ["const:b57d24:8", "const:4:8"]]
+ 00b57d24 ["CALL", null, ["callee:00497ba4:8"]]
- 00b57aa0 bytes 3d00e597
+ 00b57d24 bytes a0ffe497
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d6490bcc4ca7900bd7a767cff388b903"></a>

### [`00b58158`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b58/00b58158.md) → [`00b583dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b583dc.md) _ZN8firebase4util25GetResourceIdFromActivityEP7_JNIEnvP8_jobjectPKcNS0_12ResourceTypeE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00576618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/00576618.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00576628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576628.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.27% / 新版 97.27%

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
      "definition_site": "00b583f8",
      "incomplete_value": true,
      "site": "00b58408",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b40:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b58174",
      "incomplete_value": true,
      "site": "00b58184",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:8c0:8"
              ]
            ]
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
      "definition_site": "00b5844c",
      "incomplete_value": true,
      "site": "00b58458",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b38:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b581c8",
      "incomplete_value": true,
      "site": "00b581d4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:8b8:8"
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
      "definition_site": "00b584a4",
      "incomplete_value": true,
      "site": "00b584b0",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "00b58220",
      "incomplete_value": true,
      "site": "00b5822c",
      "value": [
        "LOAD",
        "8",
        [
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
      "00b583f8",
      "READ",
      [
        "storage",
        "011268c0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5844c",
      "READ",
      [
        "storage",
        "011268b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b584a4",
      "DATA",
      [
        "storage",
        "00c91290",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b583f8",
      "READ",
      [
        "storage",
        "01126b40",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5844c",
      "READ",
      [
        "storage",
        "01126b38",
        null,
        "undefined8"
      ]
    ],
    [
      "00b584a4",
      "DATA",
      [
        "storage",
        "00c91520",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b58184`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b58/00b58158.md#insn-00b58184) · [`00b581d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b58/00b58158.md#insn-00b581d4) · [`00b5822c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b58/00b58158.md#insn-00b5822c)
- 新版 [`00b58408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b583dc.md#insn-00b58408) · [`00b58458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b583dc.md#insn-00b58458) · [`00b584b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b583dc.md#insn-00b584b0)

~~~diff
- 00b58184 ["INT_ADD", "register:40f0:8", ["const:b58184:8", "const:4:8"]]
- 00b58184 ["CALL", null, ["callee:00497ba4:8"]]
+ 00b58408 ["INT_ADD", "register:40f0:8", ["const:b58408:8", "const:4:8"]]
+ 00b58408 ["CALL", null, ["callee:00497ba4:8"]]
- 00b58184 bytes 84fee497
+ 00b58408 bytes e7fde497
- 00b581d4 ["INT_ADD", "register:40f0:8", ["const:b581d4:8", "const:4:8"]]
- 00b581d4 ["CALL", null, ["callee:00497ba4:8"]]
+ 00b58458 ["INT_ADD", "register:40f0:8", ["const:b58458:8", "const:4:8"]]
+ 00b58458 ["CALL", null, ["callee:00497ba4:8"]]
- 00b581d4 bytes 70fee497
+ 00b58458 bytes d3fde497
- 00b5822c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b5822c ["INT_ADD", "register:40f0:8", ["const:b5822c:8", "const:4:8"]]
- 00b5822c ["CALLIND", null, ["register:0:8"]]
+ 00b584b0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b584b0 ["INT_ADD", "register:40f0:8", ["const:b584b0:8", "const:4:8"]]
+ 00b584b0 ["CALLIND", null, ["register:0:8"]]
- 00b5822c bytes 00013fd6
+ 00b584b0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8ed4ebf7a4c7f96c040b41dd8fd6b069"></a>

### [`00b58310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b58/00b58310.md) → [`00b58594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58594.md) _ZN8firebase4util29GetResourceStringFromActivityEP7_JNIEnvP8_jobjecti

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00c5bfc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfc0.md) [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00c5c250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c250.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.78% / 新版 97.78%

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
      "definition_site": "00b585bc",
      "incomplete_value": true,
      "site": "00b585c0",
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
            "const:87d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b58338",
      "incomplete_value": true,
      "site": "00b5833c",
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
            "const:99c:8"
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
      "definition_site": "00b585c8",
      "incomplete_value": true,
      "site": "00b585d8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b58:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b58344",
      "incomplete_value": true,
      "site": "00b58354",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:8d8:8"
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
      "00b585bc",
      "PARAM",
      [
        "storage",
        "002b599c",
        null,
        "string"
      ]
    ],
    [
      "00b585c8",
      "READ",
      [
        "storage",
        "011268d8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b585bc",
      "PARAM",
      [
        "storage",
        "002b587d",
        null,
        "string"
      ]
    ],
    [
      "00b585c8",
      "READ",
      [
        "storage",
        "01126b58",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5833c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b58/00b58310.md#insn-00b5833c) · [`00b58354`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b58/00b58310.md#insn-00b58354) · [`00b58338`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b58/00b58310.md#insn-00b58338)
- 新版 [`00b585c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58594.md#insn-00b585c0) · [`00b585d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58594.md#insn-00b585d8) · [`00b585bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58594.md#insn-00b585bc)

~~~diff
- 00b5833c ["INT_ADD", "register:40f0:8", ["const:b5833c:8", "const:4:8"]]
- 00b5833c ["CALL", null, ["callee:00c5c330:8"]]
+ 00b585c0 ["INT_ADD", "register:40f0:8", ["const:b585c0:8", "const:4:8"]]
+ 00b585c0 ["CALL", null, ["callee:00c5c330:8"]]
- 00b5833c bytes 590f0494
+ 00b585c0 bytes 5c0f0494
- 00b58354 ["INT_ADD", "register:40f0:8", ["const:b58354:8", "const:4:8"]]
- 00b58354 ["CALL", null, ["callee:00497ba4:8"]]
+ 00b585d8 ["INT_ADD", "register:40f0:8", ["const:b585d8:8", "const:4:8"]]
+ 00b585d8 ["CALL", null, ["callee:00497ba4:8"]]
- 00b58354 bytes 10fee497
+ 00b585d8 bytes 73fde497
- 00b58338 ["COPY", "tmp:0:8", ["const:99c:8"]]
- 00b58338 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b58338 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b58338 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b585bc ["COPY", "tmp:0:8", ["const:87d:8"]]
+ 00b585bc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b585bc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b585bc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b58338 bytes 00702691
+ 00b585bc bytes 00f42191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f7dcdea577ea65ae47ae5fc0f3a3ae9c"></a>

### [`00b589bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b58/00b589bc.md) → [`00b58c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58c40.md) _ZN8firebase4util19GetThreadsafeJNIEnvEP7_JavaVM

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5c460`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c460.md) · 呼出先 4件 [`00b589a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b58/00b589a8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c591e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591e0.md) [`00c5c760`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c760.md)
- 新版 呼出元 1件 [`00c5c6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c6f0.md) · 呼出先 4件 [`00b58c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58c2c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59470.md) [`00c5c9f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9f0.md)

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
      "definition_site": "00b58c68",
      "incomplete_value": true,
      "site": "00b58c70",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:4000:8"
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
      "definition_site": "00b589e4",
      "incomplete_value": true,
      "site": "00b589ec",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:4000:8"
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
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b58c6c",
      "incomplete_value": true,
      "site": "00b58c70",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:a40:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b589e8",
      "incomplete_value": true,
      "site": "00b589ec",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:7b0:8"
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
      "00b58c68",
      "READ",
      [
        "storage",
        "00c9c7d8",
        null,
        "pointer"
      ]
    ],
    [
      "00b58c68",
      "PARAM",
      [
        "storage",
        "01127078",
        "_ZN8firebase4util23pthread_key_initializedE",
        "undefined4"
      ]
    ],
    [
      "00b58c6c",
      "READ",
      [
        "storage",
        "00c9c7b0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b58c68",
      "READ",
      [
        "storage",
        "00c9ca68",
        null,
        "pointer"
      ]
    ],
    [
      "00b58c68",
      "PARAM",
      [
        "storage",
        "011272f8",
        "_ZN8firebase4util23pthread_key_initializedE",
        "undefined4"
      ]
    ],
    [
      "00b58c6c",
      "READ",
      [
        "storage",
        "00c9ca40",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b589ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b58/00b589bc.md#insn-00b589ec) · [`00b589e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b58/00b589bc.md#insn-00b589e4) · [`00b589e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b58/00b589bc.md#insn-00b589e8)
- 新版 [`00b58c70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58c40.md#insn-00b58c70) · [`00b58c68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58c40.md#insn-00b58c68) · [`00b58c6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58c40.md#insn-00b58c6c)

~~~diff
- 00b589ec ["INT_ADD", "register:40f0:8", ["const:b589ec:8", "const:4:8"]]
- 00b589ec ["CALL", null, ["callee:00c5c9f0:8"]]
+ 00b58c70 ["INT_ADD", "register:40f0:8", ["const:b58c70:8", "const:4:8"]]
+ 00b58c70 ["CALL", null, ["callee:00c5c9f0:8"]]
- 00b589ec bytes 5d0f0494
+ 00b58c70 bytes 600f0494
- 00b589e4 ["INT_ADD", "tmp:0:8", ["register:4000:8", "const:7d8:8"]]
- 00b589e4 ["LOAD", "register:4000:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b58c68 ["INT_ADD", "tmp:0:8", ["register:4000:8", "const:a68:8"]]
+ 00b58c68 ["LOAD", "register:4000:8", ["const:1b1:8", "tmp:0:8"]]
- 00b589e4 bytes 00ec43f9
+ 00b58c68 bytes 003445f9
- 00b589e8 ["INT_ADD", "tmp:0:8", ["register:4008:8", "const:7b0:8"]]
- 00b589e8 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b58c6c ["INT_ADD", "tmp:0:8", ["register:4008:8", "const:a40:8"]]
+ 00b58c6c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b589e8 bytes 21d843f9
+ 00b58c6c bytes 212045f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8ca5de202548240853c4961fcde69796"></a>

### [`00b59a98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b59a98.md) → [`00b59d1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59d1c.md) Java_com_google_firebase_app_internal_cpp_Log_nativeLog

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5bfc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfc0.md) [`00c5c160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c160.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5c250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c250.md) [`00c5c3f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3f0.md)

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
      "definition_site": "00b59da8",
      "incomplete_value": true,
      "site": "00b59dac",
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
            "const:79:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b59b24",
      "incomplete_value": true,
      "site": "00b59b28",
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
            "const:191:8"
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
      "00b59da8",
      "PARAM",
      [
        "storage",
        "002a6191",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b59da8",
      "PARAM",
      [
        "storage",
        "002a6079",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b59b28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b59a98.md#insn-00b59b28) · [`00b59ad4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b59a98.md#insn-00b59ad4) · [`00b59ae8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b59a98.md#insn-00b59ae8)
- 新版 [`00b59dac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59d1c.md#insn-00b59dac) · [`00b59d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59d1c.md#insn-00b59d58) · [`00b59d6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59d1c.md#insn-00b59d6c)

~~~diff
- 00b59b28 ["INT_ADD", "register:40f0:8", ["const:b59b28:8", "const:4:8"]]
- 00b59b28 ["CALL", null, ["callee:00c5c3f0:8"]]
+ 00b59dac ["INT_ADD", "register:40f0:8", ["const:b59dac:8", "const:4:8"]]
+ 00b59dac ["CALL", null, ["callee:00c5c3f0:8"]]
- 00b59b28 bytes 8e090494
+ 00b59dac bytes 91090494
- 00b59ad4 ["INT_ADD", "register:40f0:8", ["const:b59ad4:8", "const:4:8"]]
- 00b59ad4 ["CALL", null, ["callee:00c5c250:8"]]
+ 00b59d58 ["INT_ADD", "register:40f0:8", ["const:b59d58:8", "const:4:8"]]
+ 00b59d58 ["CALL", null, ["callee:00c5c250:8"]]
- 00b59ad4 bytes 3b090494
+ 00b59d58 bytes 3e090494
- 00b59ae8 ["INT_ADD", "register:40f0:8", ["const:b59ae8:8", "const:4:8"]]
- 00b59ae8 ["CALL", null, ["callee:00c5c250:8"]]
+ 00b59d6c ["INT_ADD", "register:40f0:8", ["const:b59d6c:8", "const:4:8"]]
+ 00b59d6c ["CALL", null, ["callee:00c5c250:8"]]
- 00b59ae8 bytes 36090494
+ 00b59d6c bytes 39090494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1bbefd53fe97cb83b8d47959d8257bc5"></a>

### [`00b5a0d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5a/00b5a0d0.md) → [`00b5a354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a354.md) _ZN8firebase10app_common6AddAppEPNS_3AppEPNSt6__ndk13mapINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEENS_10InitResultENS3_4l

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5c7f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c7f0.md) · 呼出先 20件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`00c5ca80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ca80.md) · 呼出先 20件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination, store_value

命令の説明率　旧版 97.29% / 新版 97.29%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 3件, `store_condition` 4件, `store_destination` 1件

アドレスに依存する影響 `call_argument_candidate` 1件, `store_destination` 1件, `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b5a3f8",
      "incomplete_value": false,
      "site": "00b5a3f8",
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
            "const:310:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5a174",
      "incomplete_value": false,
      "site": "00b5a174",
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
            "const:90:8"
          ]
        ]
      ]
    },
    "ordinal": 13,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b5a434",
      "incomplete_value": true,
      "site": "00b5a434",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b5a1b0",
      "incomplete_value": true,
      "site": "00b5a1b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b5a434",
      "incomplete_value": true,
      "site": "00b5a434",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:a88:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5a1b0",
      "incomplete_value": true,
      "site": "00b5a1b0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:7f8:8"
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
      "00b5a3a4",
      "PARAM",
      [
        "storage",
        "002ad17a",
        null,
        "string"
      ]
    ],
    [
      "00b5a3c4",
      "READ",
      [
        "storage",
        "01127080",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5a3e8",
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
      "00b5a3a4",
      "PARAM",
      [
        "storage",
        "002ad0ef",
        null,
        "string"
      ]
    ],
    [
      "00b5a3c4",
      "READ",
      [
        "storage",
        "01127300",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5a3e8",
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

- 旧版 [`00b5a124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5a/00b5a0d0.md#insn-00b5a124) · [`00b5a148`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5a/00b5a0d0.md#insn-00b5a148) · [`00b5a168`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5a/00b5a0d0.md#insn-00b5a168)
- 新版 [`00b5a3a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a354.md#insn-00b5a3a8) · [`00b5a3cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a354.md#insn-00b5a3cc) · [`00b5a3ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a354.md#insn-00b5a3ec)

~~~diff
- 00b5a124 ["INT_ADD", "register:40f0:8", ["const:b5a124:8", "const:4:8"]]
- 00b5a124 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b5a3a8 ["INT_ADD", "register:40f0:8", ["const:b5a3a8:8", "const:4:8"]]
+ 00b5a3a8 ["CALL", null, ["callee:00c5c330:8"]]
- 00b5a124 bytes df070494
+ 00b5a3a8 bytes e2070494
- 00b5a148 ["INT_ADD", "register:40f0:8", ["const:b5a148:8", "const:4:8"]]
- 00b5a148 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b5a3cc ["INT_ADD", "register:40f0:8", ["const:b5a3cc:8", "const:4:8"]]
+ 00b5a3cc ["CALL", null, ["callee:00c5bd30:8"]]
- 00b5a148 bytes 56060494
+ 00b5a3cc bytes 59060494
- 00b5a168 ["INT_ADD", "register:40f0:8", ["const:b5a168:8", "const:4:8"]]
- 00b5a168 ["CALL", null, ["callee:00c5cb80:8"]]
+ 00b5a3ec ["INT_ADD", "register:40f0:8", ["const:b5a3ec:8", "const:4:8"]]
+ 00b5a3ec ["CALL", null, ["callee:00c5cb80:8"]]
- 00b5a168 bytes e2090494
+ 00b5a3ec bytes e5090494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-51c4d1cad99caf5b0f4d88c30f06f667"></a>

### [`00b5a444`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5a/00b5a444.md) → [`00b5a6c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a6c8.md) _ZN8firebase10app_common13FindAppByNameEPKc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5c790`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c790.md) · 呼出先 9件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`00c5ca20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ca20.md) · 呼出先 9件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition

命令の説明率　旧版 96.15% / 新版 96.15%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `store_condition` 3件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b5a70c",
      "incomplete_value": true,
      "site": "00b5a70c",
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
      "definition_site": "00b5a488",
      "incomplete_value": true,
      "site": "00b5a488",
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
      "definition_site": "00b5a6fc",
      "incomplete_value": true,
      "site": "00b5a700",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:300:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5a478",
      "incomplete_value": true,
      "site": "00b5a47c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:80:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "guard": [
      [
        "FALL_THROUGH",
        "00b5a488"
      ],
      [
        "FALL_THROUGH",
        "00b5a70c"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00b5a70c",
      "incomplete_value": true,
      "site": "00b5a714",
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
      "definition_site": "00b5a488",
      "incomplete_value": true,
      "site": "00b5a490",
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
      "00b5a6f8",
      "READ",
      [
        "storage",
        "01127080",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5a708",
      "READ",
      [
        "storage",
        "01127098",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5a7a0",
      "READ",
      [
        "storage",
        "01127098",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b5a6f8",
      "READ",
      [
        "storage",
        "01127300",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5a708",
      "READ",
      [
        "storage",
        "01127318",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5a7a0",
      "READ",
      [
        "storage",
        "01127318",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5a47c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5a/00b5a444.md#insn-00b5a47c) · [`00b5a474`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5a/00b5a444.md#insn-00b5a474) · [`00b5a484`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5a/00b5a444.md#insn-00b5a484)
- 新版 [`00b5a700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a6c8.md#insn-00b5a700) · [`00b5a6f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a6c8.md#insn-00b5a6f8) · [`00b5a708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a6c8.md#insn-00b5a708)

~~~diff
- 00b5a47c ["INT_ADD", "register:40f0:8", ["const:b5a47c:8", "const:4:8"]]
- 00b5a47c ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b5a700 ["INT_ADD", "register:40f0:8", ["const:b5a700:8", "const:4:8"]]
+ 00b5a700 ["CALL", null, ["callee:00c5bd30:8"]]
- 00b5a47c bytes 89050494
+ 00b5a700 bytes 8c050494
- 00b5a474 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:80:8"]]
- 00b5a474 ["LOAD", "register:4098:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b5a6f8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:300:8"]]
+ 00b5a6f8 ["LOAD", "register:4098:8", ["const:1b1:8", "tmp:0:8"]]
- 00b5a474 bytes 134140f9
+ 00b5a6f8 bytes 138141f9
- 00b5a484 ["INT_ADD", "tmp:0:8", ["register:40d0:8", "const:98:8"]]
- 00b5a484 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b5a708 ["INT_ADD", "tmp:0:8", ["register:40d0:8", "const:318:8"]]
+ 00b5a708 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
- 00b5a484 bytes 544f40f9
+ 00b5a708 bytes 548f41f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e45d81fc80952f0d900a23a331984455"></a>

### [`00b5a57c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5a/00b5a57c.md) → [`00b5a800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a800.md) _ZN8firebase10app_common16IsDefaultAppNameEPKc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5c7d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c7d0.md) · 呼出先 1件 [`00c5c8f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c8f0.md)
- 新版 呼出元 1件 [`00c5ca60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ca60.md) · 呼出先 1件 [`00c5cb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb80.md)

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
      "definition_site": "00b5a810",
      "incomplete_value": false,
      "site": "00b5a814",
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
            "const:922:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5a58c",
      "incomplete_value": false,
      "site": "00b5a590",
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
            "const:a41:8"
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
      "00b5a810",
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
      "00b5a810",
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

- 旧版 [`00b5a590`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5a/00b5a57c.md#insn-00b5a590) · [`00b5a58c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5a/00b5a57c.md#insn-00b5a58c)
- 新版 [`00b5a814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a800.md#insn-00b5a814) · [`00b5a810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a800.md#insn-00b5a810)

~~~diff
- 00b5a590 ["INT_ADD", "register:40f0:8", ["const:b5a590:8", "const:4:8"]]
- 00b5a590 ["CALL", null, ["callee:00c5cb80:8"]]
+ 00b5a814 ["INT_ADD", "register:40f0:8", ["const:b5a814:8", "const:4:8"]]
+ 00b5a814 ["CALL", null, ["callee:00c5cb80:8"]]
- 00b5a590 bytes d8080494
+ 00b5a814 bytes db080494
- 00b5a58c ["COPY", "tmp:0:8", ["const:a41:8"]]
- 00b5a58c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b5a58c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b5a58c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b5a810 ["COPY", "tmp:0:8", ["const:922:8"]]
+ 00b5a810 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b5a810 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b5a810 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b5a58c bytes 00042991
+ 00b5a810 bytes 00882491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-16be790f134f93378ad850704374e1e2"></a>

### [`00b5a618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5a/00b5a618.md) → [`00b5a89c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a89c.md) _ZN8firebase10app_common10GetAllAppsEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5c770`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c770.md) · 呼出先 7件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md)
- 新版 呼出元 1件 [`00c5ca00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ca00.md) · 呼出先 7件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.36% / 新版 96.36%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b5a91c",
      "incomplete_value": true,
      "site": "00b5a920",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              [
                "live",
                "register:40b0:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b5a698",
      "incomplete_value": true,
      "site": "00b5a69c",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              [
                "live",
                "register:40b0:8"
              ],
              "INT_ADD"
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
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b5a8cc",
      "incomplete_value": true,
      "site": "00b5a8d8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:300:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5a648",
      "incomplete_value": true,
      "site": "00b5a654",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:80:8"
              ]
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
      "00b5a8bc",
      "READ",
      [
        "storage",
        "01127080",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5a8c8",
      "READ",
      [
        "storage",
        "01127090",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5a8e0",
      "READ",
      [
        "storage",
        "01127098",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b5a8bc",
      "READ",
      [
        "storage",
        "01127300",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5a8c8",
      "READ",
      [
        "storage",
        "01127310",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5a8e0",
      "READ",
      [
        "storage",
        "01127318",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5a654`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5a/00b5a618.md#insn-00b5a654) · [`00b5a638`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5a/00b5a618.md#insn-00b5a638) · [`00b5a644`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5a/00b5a618.md#insn-00b5a644)
- 新版 [`00b5a8d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a89c.md#insn-00b5a8d8) · [`00b5a8bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a89c.md#insn-00b5a8bc) · [`00b5a8c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a89c.md#insn-00b5a8c8)

~~~diff
- 00b5a654 ["INT_ADD", "register:40f0:8", ["const:b5a654:8", "const:4:8"]]
- 00b5a654 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b5a8d8 ["INT_ADD", "register:40f0:8", ["const:b5a8d8:8", "const:4:8"]]
+ 00b5a8d8 ["CALL", null, ["callee:00c5bd30:8"]]
- 00b5a654 bytes 13050494
+ 00b5a8d8 bytes 16050494
- 00b5a638 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:80:8"]]
- 00b5a638 ["LOAD", "register:4098:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b5a8bc ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:300:8"]]
+ 00b5a8bc ["LOAD", "register:4098:8", ["const:1b1:8", "tmp:0:8"]]
- 00b5a638 bytes 334140f9
+ 00b5a8bc bytes 338141f9
- 00b5a644 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:90:8"]]
- 00b5a644 ["LOAD", "register:40c0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b5a8c8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:310:8"]]
+ 00b5a8c8 ["LOAD", "register:40c0:8", ["const:1b1:8", "tmp:0:8"]]
- 00b5a644 bytes 184940f9
+ 00b5a8c8 bytes 188941f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0c0fc3929d4917f3d80c0f6b37478f84"></a>

### [`00b5a7d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5a/00b5a7d0.md) → [`00b5aa54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5aa54.md) _ZN8firebase10app_common9RemoveAppEPNS_3AppE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5c800`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c800.md) · 呼出先 16件 [`0046d7f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d7f0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md)
- 新版 呼出元 1件 [`00c5ca90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ca90.md) · 呼出先 16件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 90.15% / 新版 90.15%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 3件, `call_argument_candidate` 2件, `store_destination` 2件

アドレスに依存する影響 `branch_value` 2件, `call_argument_candidate` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b5abac",
      "incomplete_value": true,
      "site": "00b5abac",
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
            "const:310:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5a928",
      "incomplete_value": true,
      "site": "00b5a928",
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
            "const:90:8"
          ]
        ]
      ]
    },
    "ordinal": 21,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b5ac18",
      "incomplete_value": true,
      "site": "00b5ac18",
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
            "const:318:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5a994",
      "incomplete_value": true,
      "site": "00b5a994",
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
            "const:98:8"
          ]
        ]
      ]
    },
    "ordinal": 22,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b5aa9c",
      "incomplete_value": true,
      "site": "00b5aa9c",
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
      "definition_site": "00b5a818",
      "incomplete_value": true,
      "site": "00b5a818",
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
      "00b5aa88",
      "READ",
      [
        "storage",
        "01127080",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5aa98",
      "READ",
      [
        "storage",
        "01127098",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5ab48",
      "READ",
      [
        "storage",
        "01127098",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b5aa88",
      "READ",
      [
        "storage",
        "01127300",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5aa98",
      "READ",
      [
        "storage",
        "01127318",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5ab48",
      "READ",
      [
        "storage",
        "01127318",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5a80c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5a/00b5a7d0.md#insn-00b5a80c) · [`00b5a8f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5a/00b5a7d0.md#insn-00b5a8f4) · [`00b5a914`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5a/00b5a7d0.md#insn-00b5a914)
- 新版 [`00b5aa90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5aa54.md#insn-00b5aa90) · [`00b5ab78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5aa54.md#insn-00b5ab78) · [`00b5ab98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5aa54.md#insn-00b5ab98)

~~~diff
- 00b5a80c ["INT_ADD", "register:40f0:8", ["const:b5a80c:8", "const:4:8"]]
- 00b5a80c ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b5aa90 ["INT_ADD", "register:40f0:8", ["const:b5aa90:8", "const:4:8"]]
+ 00b5aa90 ["CALL", null, ["callee:00c5bd30:8"]]
- 00b5a80c bytes a5040494
+ 00b5aa90 bytes a8040494
- 00b5a8f4 ["INT_ADD", "register:40f0:8", ["const:b5a8f4:8", "const:4:8"]]
- 00b5a8f4 ["CALL", null, ["callee:00c5c460:8"]]
+ 00b5ab78 ["INT_ADD", "register:40f0:8", ["const:b5ab78:8", "const:4:8"]]
+ 00b5ab78 ["CALL", null, ["callee:00c5c460:8"]]
- 00b5a8f4 bytes 37060494
+ 00b5ab78 bytes 3a060494
- 00b5a914 ["INT_ADD", "register:40f0:8", ["const:b5a914:8", "const:4:8"]]
- 00b5a914 ["CALL", null, ["callee:00c5cb50:8"]]
+ 00b5ab98 ["INT_ADD", "register:40f0:8", ["const:b5ab98:8", "const:4:8"]]
+ 00b5ab98 ["CALL", null, ["callee:00c5cb50:8"]]
- 00b5a914 bytes eb070494
+ 00b5ab98 bytes ee070494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-96927e58327102cfcba8d4fc7d2b6c01"></a>

### [`00b5a9e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5a/00b5a9e0.md) → [`00b5ac64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5ac64.md) _ZN8firebase10app_common14DestroyAllAppsEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 7件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.71% / 新版 97.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件

アドレスに依存する影響 `branch_value` 1件, `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b5aca0",
      "incomplete_value": true,
      "site": "00b5aca0",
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
      "definition_site": "00b5aa1c",
      "incomplete_value": true,
      "site": "00b5aa1c",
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
      "definition_site": "00b5acd0",
      "incomplete_value": true,
      "site": "00b5acd4",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              [
                "live",
                "register:40d8:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b5aa4c",
      "incomplete_value": true,
      "site": "00b5aa50",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              [
                "live",
                "register:40d8:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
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
      "definition_site": "00b5ac90",
      "incomplete_value": true,
      "site": "00b5ac94",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:300:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5aa0c",
      "incomplete_value": true,
      "site": "00b5aa10",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:80:8"
              ]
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
      "00b5ac84",
      "READ",
      [
        "storage",
        "01127080",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5ac8c",
      "READ",
      [
        "storage",
        "01127090",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5ac9c",
      "READ",
      [
        "storage",
        "01127098",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b5ac84",
      "READ",
      [
        "storage",
        "01127300",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5ac8c",
      "READ",
      [
        "storage",
        "01127310",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5ac9c",
      "READ",
      [
        "storage",
        "01127318",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5aa10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5a/00b5a9e0.md#insn-00b5aa10) · [`00b5aa00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5a/00b5a9e0.md#insn-00b5aa00) · [`00b5aa08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5a/00b5a9e0.md#insn-00b5aa08)
- 新版 [`00b5ac94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5ac64.md#insn-00b5ac94) · [`00b5ac84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5ac64.md#insn-00b5ac84) · [`00b5ac8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5ac64.md#insn-00b5ac8c)

~~~diff
- 00b5aa10 ["INT_ADD", "register:40f0:8", ["const:b5aa10:8", "const:4:8"]]
- 00b5aa10 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b5ac94 ["INT_ADD", "register:40f0:8", ["const:b5ac94:8", "const:4:8"]]
+ 00b5ac94 ["CALL", null, ["callee:00c5bd30:8"]]
- 00b5aa10 bytes 24040494
+ 00b5ac94 bytes 27040494
- 00b5aa00 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:80:8"]]
- 00b5aa00 ["LOAD", "register:4098:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b5ac84 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:300:8"]]
+ 00b5ac84 ["LOAD", "register:4098:8", ["const:1b1:8", "tmp:0:8"]]
- 00b5aa00 bytes 334140f9
+ 00b5ac84 bytes 338141f9
- 00b5aa08 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:90:8"]]
- 00b5aa08 ["LOAD", "register:40b8:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b5ac8c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:310:8"]]
+ 00b5ac8c ["LOAD", "register:40b8:8", ["const:1b1:8", "tmp:0:8"]]
- 00b5aa08 bytes 174940f9
+ 00b5ac8c bytes 178941f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cc1e0456bc34130b1a45c52c84bb5ff5"></a>

### [`00b5ac9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5a/00b5ac9c.md) → [`00b5af20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5af20.md) _ZN8firebase10app_common15RegisterLibraryEPKcS2_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5c7c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c7c0.md) · 呼出先 5件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5c7a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c7a0.md) [`00c5c7b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c7b0.md)
- 新版 呼出元 1件 [`00c5ca50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ca50.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5ca30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ca30.md) [`00c5ca40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ca40.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_condition

命令の説明率　旧版 92.11% / 新版 92.11%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `store_condition` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b5af58",
      "incomplete_value": true,
      "site": "00b5af58",
      "value": [
        "INT_NOTEQUAL",
        "1",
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
      "definition_site": "00b5acd4",
      "incomplete_value": true,
      "site": "00b5acd4",
      "value": [
        "INT_NOTEQUAL",
        "1",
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
    "guard": [
      [
        "FALL_THROUGH",
        "00b5acd4"
      ],
      [
        "FALL_THROUGH",
        "00b5af58"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00b5af58",
      "incomplete_value": true,
      "site": "00b5af6c",
      "value": [
        "INT_NOTEQUAL",
        "1",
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
      "definition_site": "00b5acd4",
      "incomplete_value": true,
      "site": "00b5ace8",
      "value": [
        "INT_NOTEQUAL",
        "1",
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
    "ordinal": 7,
    "slot": 0
  },
  {
    "confidence": "limited",
    "guard": [
      [
        "FALL_THROUGH",
        "00b5acd4"
      ],
      [
        "FALL_THROUGH",
        "00b5af58"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00b5af58",
      "incomplete_value": true,
      "site": "00b5af6c",
      "value": [
        "INT_NOTEQUAL",
        "1",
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
      "definition_site": "00b5acd4",
      "incomplete_value": true,
      "site": "00b5ace8",
      "value": [
        "INT_NOTEQUAL",
        "1",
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
      "00b5af38",
      "READ",
      [
        "storage",
        "01127080",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5af50",
      "READ",
      [
        "storage",
        "00c9c7f0",
        null,
        "pointer"
      ]
    ],
    [
      "00b5af54",
      "READ",
      [
        "storage",
        "01127088",
        "_ZN8firebase10app_common15LibraryRegistry17library_registry_E",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b5af38",
      "READ",
      [
        "storage",
        "01127300",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5af50",
      "READ",
      [
        "storage",
        "00c9ca80",
        null,
        "pointer"
      ]
    ],
    [
      "00b5af54",
      "READ",
      [
        "storage",
        "01127308",
        "_ZN8firebase10app_common15LibraryRegistry17library_registry_E",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5acb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5a/00b5ac9c.md#insn-00b5acb4) · [`00b5acc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5a/00b5ac9c.md#insn-00b5acc4) · [`00b5accc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5a/00b5ac9c.md#insn-00b5accc)
- 新版 [`00b5af38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5af20.md#insn-00b5af38) · [`00b5af48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5af20.md#insn-00b5af48) · [`00b5af50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5af20.md#insn-00b5af50)

~~~diff
- 00b5acb4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:80:8"]]
- 00b5acb4 ["LOAD", "register:4098:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b5af38 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:300:8"]]
+ 00b5af38 ["LOAD", "register:4098:8", ["const:1b1:8", "tmp:0:8"]]
- 00b5acb4 bytes 134140f9
+ 00b5af38 bytes 138141f9
- 00b5acc4 ["INT_ADD", "register:40f0:8", ["const:b5acc4:8", "const:4:8"]]
- 00b5acc4 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b5af48 ["INT_ADD", "register:40f0:8", ["const:b5af48:8", "const:4:8"]]
+ 00b5af48 ["CALL", null, ["callee:00c5bd30:8"]]
- 00b5acc4 bytes 77030494
+ 00b5af48 bytes 7a030494
- 00b5accc ["INT_ADD", "tmp:0:8", ["register:40b8:8", "const:7f0:8"]]
- 00b5accc ["LOAD", "register:40b8:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b5af50 ["INT_ADD", "tmp:0:8", ["register:40b8:8", "const:a80:8"]]
+ 00b5af50 ["LOAD", "register:40b8:8", ["const:1b1:8", "tmp:0:8"]]
- 00b5accc bytes f7fa43f9
+ 00b5af50 bytes f74245f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b8de99ef9de53b159a171134550fec2e"></a>

### [`00b5ad34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5a/00b5ad34.md) → [`00b5afb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5afb8.md) _ZN8firebase10app_common15LibraryRegistry15RegisterLibraryEPKcS3_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5c7a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c7a0.md) · 呼出先 12件 [`0046d908`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d908.md) [`00494128`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494128.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00c5ca30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ca30.md) · 呼出先 12件 [`0046d918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d918.md) [`00494138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494138.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.63% / 新版 99.63%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b5b224",
      "incomplete_value": false,
      "site": "00b5b234",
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
            "const:145:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5afa0",
      "incomplete_value": false,
      "site": "00b5afb0",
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
            "const:1d9:8"
          ]
        ]
      ]
    },
    "ordinal": 10,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b5b224",
      "PARAM",
      [
        "storage",
        "002bd1d9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b5b224",
      "PARAM",
      [
        "storage",
        "002bd145",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5afb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5a/00b5ad34.md#insn-00b5afb0) · [`00b5ad78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5a/00b5ad34.md#insn-00b5ad78) · [`00b5adb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5a/00b5ad34.md#insn-00b5adb4)
- 新版 [`00b5b234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5afb8.md#insn-00b5b234) · [`00b5affc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5afb8.md#insn-00b5affc) · [`00b5b038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5afb8.md#insn-00b5b038)

~~~diff
- 00b5afb0 ["INT_ADD", "register:40f0:8", ["const:b5afb0:8", "const:4:8"]]
- 00b5afb0 ["CALL", null, ["callee:00c5c110:8"]]
+ 00b5b234 ["INT_ADD", "register:40f0:8", ["const:b5b234:8", "const:4:8"]]
+ 00b5b234 ["CALL", null, ["callee:00c5c110:8"]]
- 00b5afb0 bytes b4030494
+ 00b5b234 bytes b7030494
- 00b5ad78 ["INT_ADD", "register:40f0:8", ["const:b5ad78:8", "const:4:8"]]
- 00b5ad78 ["CALL", null, ["callee:00c59310:8"]]
+ 00b5affc ["INT_ADD", "register:40f0:8", ["const:b5affc:8", "const:4:8"]]
+ 00b5affc ["CALL", null, ["callee:00c59310:8"]]
- 00b5ad78 bytes c2f80394
+ 00b5affc bytes c5f80394
- 00b5adb4 ["INT_ADD", "register:40f0:8", ["const:b5adb4:8", "const:4:8"]]
- 00b5adb4 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b5b038 ["INT_ADD", "register:40f0:8", ["const:b5b038:8", "const:4:8"]]
+ 00b5b038 ["CALL", null, ["callee:00c591c0:8"]]
- 00b5adb4 bytes 5ff80394
+ 00b5b038 bytes 62f80394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ffc613d454b57da8df32215d25be492b"></a>

### [`00b5b520`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5b/00b5b520.md) → [`00b5b7a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5b7a4.md) _ZN8firebase10app_common16RegisterSdkUsageEPv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5c7e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c7e0.md) · 呼出先 4件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5c850`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c850.md)
- 新版 呼出元 1件 [`00c5ca70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ca70.md) · 呼出先 4件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5cae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cae0.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition

命令の説明率　旧版 89.71% / 新版 89.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件

アドレスに依存する影響 `branch_value` 1件, `call_argument_candidate` 4件, `store_condition` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b5b7d4",
      "incomplete_value": true,
      "site": "00b5b7d4",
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
      "definition_site": "00b5b550",
      "incomplete_value": true,
      "site": "00b5b550",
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
    "new": {
      "definition_site": "00b5b7c0",
      "incomplete_value": true,
      "site": "00b5b7c4",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:300:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5b53c",
      "incomplete_value": true,
      "site": "00b5b540",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:80:8"
              ]
            ]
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
      "definition_site": "00b5b810",
      "incomplete_value": false,
      "site": "00b5b81c",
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
            "const:622:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5b58c",
      "incomplete_value": false,
      "site": "00b5b598",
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
            "const:6ad:8"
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
      "00b5b7b8",
      "READ",
      [
        "storage",
        "01127080",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5b7cc",
      "READ",
      [
        "storage",
        "00c9c7f0",
        null,
        "pointer"
      ]
    ],
    [
      "00b5b7d0",
      "READ",
      [
        "storage",
        "01127088",
        "_ZN8firebase10app_common15LibraryRegistry17library_registry_E",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b5b7b8",
      "READ",
      [
        "storage",
        "01127300",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5b7cc",
      "READ",
      [
        "storage",
        "00c9ca80",
        null,
        "pointer"
      ]
    ],
    [
      "00b5b7d0",
      "READ",
      [
        "storage",
        "01127308",
        "_ZN8firebase10app_common15LibraryRegistry17library_registry_E",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5b540`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5b/00b5b520.md#insn-00b5b540) · [`00b5b598`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5b/00b5b520.md#insn-00b5b598) · [`00b5b5b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5b/00b5b520.md#insn-00b5b5b4)
- 新版 [`00b5b7c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5b7a4.md#insn-00b5b7c4) · [`00b5b81c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5b7a4.md#insn-00b5b81c) · [`00b5b838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5b7a4.md#insn-00b5b838)

~~~diff
- 00b5b540 ["INT_ADD", "register:40f0:8", ["const:b5b540:8", "const:4:8"]]
- 00b5b540 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b5b7c4 ["INT_ADD", "register:40f0:8", ["const:b5b7c4:8", "const:4:8"]]
+ 00b5b7c4 ["CALL", null, ["callee:00c5bd30:8"]]
- 00b5b540 bytes 58010494
+ 00b5b7c4 bytes 5b010494
- 00b5b598 ["INT_ADD", "register:40f0:8", ["const:b5b598:8", "const:4:8"]]
- 00b5b598 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00b5b81c ["INT_ADD", "register:40f0:8", ["const:b5b81c:8", "const:4:8"]]
+ 00b5b81c ["CALL", null, ["callee:00c5cae0:8"]]
- 00b5b598 bytes ae040494
+ 00b5b81c bytes b1040494
- 00b5b5b4 ["INT_ADD", "register:40f0:8", ["const:b5b5b4:8", "const:4:8"]]
- 00b5b5b4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00b5b838 ["INT_ADD", "register:40f0:8", ["const:b5b838:8", "const:4:8"]]
+ 00b5b838 ["CALL", null, ["callee:00c5cae0:8"]]
- 00b5b5b4 bytes a7040494
+ 00b5b838 bytes aa040494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b4da5dbd3e9b57557dbaac81251b35ca"></a>

### [`00b5b630`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5b/00b5b630.md) → [`00b5b8b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5b8b4.md) _ZN8firebase10app_common12GetUserAgentEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5c780`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c780.md) · 呼出先 3件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md)
- 新版 呼出元 1件 [`00c5ca10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ca10.md) · 呼出先 3件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition

命令の説明率　旧版 90.62% / 新版 90.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `store_condition` 8件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b5b8dc",
      "incomplete_value": true,
      "site": "00b5b8dc",
      "value": [
        "INT_NOTEQUAL",
        "1",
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
      "definition_site": "00b5b658",
      "incomplete_value": true,
      "site": "00b5b658",
      "value": [
        "INT_NOTEQUAL",
        "1",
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
    "new": {
      "definition_site": "00b5b8c8",
      "incomplete_value": true,
      "site": "00b5b8cc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:300:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5b644",
      "incomplete_value": true,
      "site": "00b5b648",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:80:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "guard": [
      [
        "FALL_THROUGH",
        "00b5b658"
      ],
      [
        "FALL_THROUGH",
        "00b5b8dc"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00b5b8dc",
      "incomplete_value": true,
      "site": "00b5b8ec",
      "value": [
        "INT_NOTEQUAL",
        "1",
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
      "definition_site": "00b5b658",
      "incomplete_value": true,
      "site": "00b5b668",
      "value": [
        "INT_NOTEQUAL",
        "1",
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
      "00b5b8c4",
      "READ",
      [
        "storage",
        "01127080",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5b8d4",
      "READ",
      [
        "storage",
        "00c9c7f0",
        null,
        "pointer"
      ]
    ],
    [
      "00b5b8d8",
      "READ",
      [
        "storage",
        "01127088",
        "_ZN8firebase10app_common15LibraryRegistry17library_registry_E",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b5b8c4",
      "READ",
      [
        "storage",
        "01127300",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5b8d4",
      "READ",
      [
        "storage",
        "00c9ca80",
        null,
        "pointer"
      ]
    ],
    [
      "00b5b8d8",
      "READ",
      [
        "storage",
        "01127308",
        "_ZN8firebase10app_common15LibraryRegistry17library_registry_E",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5b648`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5b/00b5b630.md#insn-00b5b648) · [`00b5b640`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5b/00b5b630.md#insn-00b5b640) · [`00b5b650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5b/00b5b630.md#insn-00b5b650)
- 新版 [`00b5b8cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5b8b4.md#insn-00b5b8cc) · [`00b5b8c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5b8b4.md#insn-00b5b8c4) · [`00b5b8d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5b8b4.md#insn-00b5b8d4)

~~~diff
- 00b5b648 ["INT_ADD", "register:40f0:8", ["const:b5b648:8", "const:4:8"]]
- 00b5b648 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b5b8cc ["INT_ADD", "register:40f0:8", ["const:b5b8cc:8", "const:4:8"]]
+ 00b5b8cc ["CALL", null, ["callee:00c5bd30:8"]]
- 00b5b648 bytes 16010494
+ 00b5b8cc bytes 19010494
- 00b5b640 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:80:8"]]
- 00b5b640 ["LOAD", "register:4098:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b5b8c4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:300:8"]]
+ 00b5b8c4 ["LOAD", "register:4098:8", ["const:1b1:8", "tmp:0:8"]]
- 00b5b640 bytes 134140f9
+ 00b5b8c4 bytes 138141f9
- 00b5b650 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:7f0:8"]]
- 00b5b650 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b5b8d4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a80:8"]]
+ 00b5b8d4 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
- 00b5b650 bytes 94fa43f9
+ 00b5b8d4 bytes 944245f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8a1dba24c71b94a9de0036f3b03a109f"></a>

### [`00b5bb0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5b/00b5bb0c.md) → [`00b5bd90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5bd90.md) _ZN8firebase10app_common19FindAppLoggerByNameEPKc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 9件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 0件  · 呼出先 9件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition

命令の説明率　旧版 94.87% / 新版 94.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件

アドレスに依存する影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b5bdd4",
      "incomplete_value": true,
      "site": "00b5bdd4",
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
      "definition_site": "00b5bb50",
      "incomplete_value": true,
      "site": "00b5bb50",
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
      "definition_site": "00b5be70",
      "incomplete_value": true,
      "site": "00b5be74",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              "INT_ADD",
              [
                "live",
                "register:40a0:8"
              ]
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
      "definition_site": "00b5bbec",
      "incomplete_value": true,
      "site": "00b5bbf0",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              "INT_ADD",
              [
                "live",
                "register:40a0:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b5bdc4",
      "incomplete_value": true,
      "site": "00b5bdc8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:300:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5bb40",
      "incomplete_value": true,
      "site": "00b5bb44",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:80:8"
              ]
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
      "00b5bdc0",
      "READ",
      [
        "storage",
        "01127080",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5bdd0",
      "READ",
      [
        "storage",
        "01127098",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5be68",
      "READ",
      [
        "storage",
        "01127098",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b5bdc0",
      "READ",
      [
        "storage",
        "01127300",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5bdd0",
      "READ",
      [
        "storage",
        "01127318",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5be68",
      "READ",
      [
        "storage",
        "01127318",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5bb44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5b/00b5bb0c.md#insn-00b5bb44) · [`00b5bb3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5b/00b5bb0c.md#insn-00b5bb3c) · [`00b5bb4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5b/00b5bb0c.md#insn-00b5bb4c)
- 新版 [`00b5bdc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5bd90.md#insn-00b5bdc8) · [`00b5bdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5bd90.md#insn-00b5bdc0) · [`00b5bdd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5bd90.md#insn-00b5bdd0)

~~~diff
- 00b5bb44 ["INT_ADD", "register:40f0:8", ["const:b5bb44:8", "const:4:8"]]
- 00b5bb44 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b5bdc8 ["INT_ADD", "register:40f0:8", ["const:b5bdc8:8", "const:4:8"]]
+ 00b5bdc8 ["CALL", null, ["callee:00c5bd30:8"]]
- 00b5bb44 bytes d7ff0394
+ 00b5bdc8 bytes daff0394
- 00b5bb3c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:80:8"]]
- 00b5bb3c ["LOAD", "register:4098:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b5bdc0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:300:8"]]
+ 00b5bdc0 ["LOAD", "register:4098:8", ["const:1b1:8", "tmp:0:8"]]
- 00b5bb3c bytes 134140f9
+ 00b5bdc0 bytes 138141f9
- 00b5bb4c ["INT_ADD", "tmp:0:8", ["register:40d0:8", "const:98:8"]]
- 00b5bb4c ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b5bdd0 ["INT_ADD", "tmp:0:8", ["register:40d0:8", "const:318:8"]]
+ 00b5bdd0 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
- 00b5bb4c bytes 544f40f9
+ 00b5bdd0 bytes 548f41f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6b0b0448f7730a180ff80aaf58fa6c2d"></a>

### [`00b5c24c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c24c.md) → [`00b5c4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c4d0.md) _INIT_279

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00b5c29c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c29c.md) [`00c58ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ed0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c5bd20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd20.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00b5c520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c520.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5bfb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfb0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 85.00% / 新版 85.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

アドレスに依存する影響 `store_destination` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b5c514",
      "incomplete_value": false,
      "site": "00b5c514",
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
            "const:300:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5c290",
      "incomplete_value": false,
      "site": "00b5c290",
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
            "const:80:8"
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
      "definition_site": "00b5c4e4",
      "incomplete_value": true,
      "site": "00b5c4f4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:a20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5c260",
      "incomplete_value": true,
      "site": "00b5c270",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:790:8"
              ]
            ]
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
      "definition_site": "00b5c4e8",
      "incomplete_value": true,
      "site": "00b5c4f4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:a88:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5c264",
      "incomplete_value": true,
      "site": "00b5c270",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:7f8:8"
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
      "00b5c4e4",
      "READ",
      [
        "storage",
        "00c9c790",
        null,
        "pointer"
      ]
    ],
    [
      "00b5c4e4",
      "PARAM",
      [
        "storage",
        "00b5c29c",
        "_ZN8firebase6LoggerD1Ev",
        null
      ]
    ],
    [
      "00b5c4e8",
      "READ",
      [
        "storage",
        "00c9c7f8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b5c4e4",
      "READ",
      [
        "storage",
        "00c9ca20",
        null,
        "pointer"
      ]
    ],
    [
      "00b5c4e4",
      "PARAM",
      [
        "storage",
        "00b5c520",
        "_ZN8firebase6LoggerD1Ev",
        null
      ]
    ],
    [
      "00b5c4e8",
      "READ",
      [
        "storage",
        "00c9ca88",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5c270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c24c.md#insn-00b5c270) · [`00b5c290`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c24c.md#insn-00b5c290) · [`00b5c260`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c24c.md#insn-00b5c260)
- 新版 [`00b5c4f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c4d0.md#insn-00b5c4f4) · [`00b5c514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c4d0.md#insn-00b5c514) · [`00b5c4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c4d0.md#insn-00b5c4e4)

~~~diff
- 00b5c270 ["INT_ADD", "register:40f0:8", ["const:b5c270:8", "const:4:8"]]
- 00b5c270 ["CALL", null, ["callee:00c59160:8"]]
+ 00b5c4f4 ["INT_ADD", "register:40f0:8", ["const:b5c4f4:8", "const:4:8"]]
+ 00b5c4f4 ["CALL", null, ["callee:00c59160:8"]]
- 00b5c270 bytes 18f30394
+ 00b5c4f4 bytes 1bf30394
- 00b5c290 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:80:8"]]
- 00b5c290 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4098:8"]]
+ 00b5c514 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:300:8"]]
+ 00b5c514 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4098:8"]]
- 00b5c290 bytes 134100f9
+ 00b5c514 bytes 138101f9
- 00b5c260 ["INT_ADD", "tmp:0:8", ["register:4000:8", "const:790:8"]]
- 00b5c260 ["LOAD", "register:4000:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b5c4e4 ["INT_ADD", "tmp:0:8", ["register:4000:8", "const:a20:8"]]
+ 00b5c4e4 ["LOAD", "register:4000:8", ["const:1b1:8", "tmp:0:8"]]
- 00b5c260 bytes 00c843f9
+ 00b5c4e4 bytes 001045f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-894d675a002a44d0c9725e27df8c674a"></a>

### [`00b5c9d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c9d4.md) → [`00b5cc58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5cc58.md) _ZN8firebase8callback10InitializeEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5c870`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c870.md) · 呼出先 4件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bd20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd20.md)
- 新版 呼出元 1件 [`00c5cb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb00.md) · 呼出先 4件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfb0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 93.75% / 新版 93.75%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

アドレスに依存する影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b5ccb8",
      "incomplete_value": false,
      "site": "00b5ccb8",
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
            "const:330:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5ca34",
      "incomplete_value": false,
      "site": "00b5ca34",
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
            "const:b0:8"
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b5ccc0",
      "incomplete_value": true,
      "site": "00b5ccc0",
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
            "const:328:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5ca3c",
      "incomplete_value": true,
      "site": "00b5ca3c",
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
            "const:a8:8"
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
      "definition_site": "00b5cc70",
      "incomplete_value": true,
      "site": "00b5cc74",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:320:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5c9ec",
      "incomplete_value": true,
      "site": "00b5c9f0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:a0:8"
              ]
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
      "00b5cc6c",
      "READ",
      [
        "storage",
        "011270a0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5cc7c",
      "READ",
      [
        "storage",
        "011270a8",
        null,
        "undefined4"
      ]
    ],
    [
      "00b5ccb0",
      "READ",
      [
        "storage",
        "011270a8",
        null,
        "undefined4"
      ]
    ]
  ],
  "added": [
    [
      "00b5cc6c",
      "READ",
      [
        "storage",
        "01127320",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5cc7c",
      "READ",
      [
        "storage",
        "01127328",
        null,
        "undefined4"
      ]
    ],
    [
      "00b5ccb0",
      "READ",
      [
        "storage",
        "01127328",
        null,
        "undefined4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5c9f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c9d4.md#insn-00b5c9f0) · [`00b5ca34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c9d4.md#insn-00b5ca34) · [`00b5ca3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c9d4.md#insn-00b5ca3c)
- 新版 [`00b5cc74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5cc58.md#insn-00b5cc74) · [`00b5ccb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5cc58.md#insn-00b5ccb8) · [`00b5ccc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5cc58.md#insn-00b5ccc0)

~~~diff
- 00b5c9f0 ["INT_ADD", "register:40f0:8", ["const:b5c9f0:8", "const:4:8"]]
- 00b5c9f0 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b5cc74 ["INT_ADD", "register:40f0:8", ["const:b5cc74:8", "const:4:8"]]
+ 00b5cc74 ["CALL", null, ["callee:00c5bd30:8"]]
- 00b5c9f0 bytes 2cfc0394
+ 00b5cc74 bytes 2ffc0394
- 00b5ca34 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:b0:8"]]
- 00b5ca34 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40a0:8"]]
+ 00b5ccb8 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:330:8"]]
+ 00b5ccb8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40a0:8"]]
- 00b5ca34 bytes 345900f9
+ 00b5ccb8 bytes 349901f9
- 00b5ca3c ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:a8:8"]]
- 00b5ca3c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:4"]]
+ 00b5ccc0 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:328:8"]]
+ 00b5ccc0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:4"]]
- 00b5ca3c bytes a8aa00b9
+ 00b5ccc0 bytes a82a03b9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1644d1800725c0bfdba3c605422ae4b7"></a>

### [`00b5cbc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5cbc4.md) → [`00b5ce48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5ce48.md) FUN_00b5ce48

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 3件 [`00b5ca68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5ca68.md) [`00b5cf9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5cf9c.md) [`00b5d0c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5d0c8.md) · 呼出先 6件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5be80.md) [`00c5c1d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1d0.md)
- 新版 呼出元 3件 [`00b5ccec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5ccec.md) [`00b5d220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d220.md) [`00b5d34c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d34c.md) · 呼出先 6件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c110.md) [`00c5c460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c460.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 89.58% / 新版 89.58%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 3件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b5ce7c",
      "incomplete_value": true,
      "site": "00b5ce7c",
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
            "const:328:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5cbf8",
      "incomplete_value": true,
      "site": "00b5cbf8",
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
            "const:a8:8"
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
      "definition_site": "00b5ce9c",
      "incomplete_value": true,
      "site": "00b5ce9c",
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
            "const:328:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5cc18",
      "incomplete_value": true,
      "site": "00b5cc18",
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
            "const:a8:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b5ceb0",
      "incomplete_value": false,
      "site": "00b5ceb0",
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
            "const:330:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5cc2c",
      "incomplete_value": false,
      "site": "00b5cc2c",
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
            "const:b0:8"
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
      "00b5ce5c",
      "READ",
      [
        "storage",
        "011270a0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5ce70",
      "READ",
      [
        "storage",
        "011270a8",
        null,
        "undefined4"
      ]
    ],
    [
      "00b5ce7c",
      "WRITE",
      [
        "storage",
        "011270a8",
        null,
        "undefined4"
      ]
    ]
  ],
  "added": [
    [
      "00b5ce5c",
      "READ",
      [
        "storage",
        "01127320",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5ce70",
      "READ",
      [
        "storage",
        "01127328",
        null,
        "undefined4"
      ]
    ],
    [
      "00b5ce7c",
      "WRITE",
      [
        "storage",
        "01127328",
        null,
        "undefined4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5cbe4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5cbc4.md#insn-00b5cbe4) · [`00b5cbf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5cbc4.md#insn-00b5cbf8) · [`00b5cc08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5cbc4.md#insn-00b5cc08)
- 新版 [`00b5ce68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5ce48.md#insn-00b5ce68) · [`00b5ce7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5ce48.md#insn-00b5ce7c) · [`00b5ce8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5ce48.md#insn-00b5ce8c)

~~~diff
- 00b5cbe4 ["INT_ADD", "register:40f0:8", ["const:b5cbe4:8", "const:4:8"]]
- 00b5cbe4 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b5ce68 ["INT_ADD", "register:40f0:8", ["const:b5ce68:8", "const:4:8"]]
+ 00b5ce68 ["CALL", null, ["callee:00c5bd30:8"]]
- 00b5cbe4 bytes affb0394
+ 00b5ce68 bytes b2fb0394
- 00b5cbf8 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:a8:8"]]
- 00b5cbf8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4008:4"]]
+ 00b5ce7c ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:328:8"]]
+ 00b5ce7c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4008:4"]]
- 00b5cbf8 bytes a1aa00b9
+ 00b5ce7c bytes a12a03b9
- 00b5cc08 ["INT_ADD", "register:40f0:8", ["const:b5cc08:8", "const:4:8"]]
- 00b5cc08 ["CALL", null, ["callee:00c5c460:8"]]
+ 00b5ce8c ["INT_ADD", "register:40f0:8", ["const:b5ce8c:8", "const:4:8"]]
+ 00b5ce8c ["CALL", null, ["callee:00c5c460:8"]]
- 00b5cc08 bytes 72fd0394
+ 00b5ce8c bytes 75fd0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1935f681b1de99640e7bc0e862f418de"></a>

### [`00b5cc84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5cc84.md) → [`00b5cf08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5cf08.md) _ZN8firebase8callback11AddCallbackEPNS0_8CallbackE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5cb90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cb90.md) · 呼出先 5件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bd20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd20.md) [`00c5cbb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cbb0.md)
- 新版 呼出元 1件 [`00c5ce20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ce20.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfb0.md) [`00c5ce40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ce40.md)

変更の種類 call, call_argument_candidate, call_count, constant, operands_and_dependencies, operation_sequence, store_destination, unresolved_call_alignment

命令の説明率　旧版 84.78% / 新版 84.78%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_destination` 2件, `unresolved_call_alignment` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b5cf7c",
      "incomplete_value": true,
      "site": "00b5cf7c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40b8:8"
          ],
          [
            "leaf",
            "const:330:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5ccf8",
      "incomplete_value": true,
      "site": "00b5ccf8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40b8:8"
          ],
          [
            "leaf",
            "const:b0:8"
          ]
        ]
      ]
    },
    "ordinal": 11,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b5cf88",
      "incomplete_value": true,
      "site": "00b5cf88",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40c0:8"
          ],
          [
            "leaf",
            "const:328:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5cd04",
      "incomplete_value": true,
      "site": "00b5cd04",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40c0:8"
          ],
          [
            "leaf",
            "const:a8:8"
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
      "definition_site": "00b5cf28",
      "incomplete_value": true,
      "site": "00b5cf2c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:320:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5cca4",
      "incomplete_value": true,
      "site": "00b5cca8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:a0:8"
              ]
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
      "00b5cf20",
      "READ",
      [
        "storage",
        "011270a0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5cf30",
      "READ",
      [
        "storage",
        "011270a0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5cf40",
      "READ",
      [
        "storage",
        "011270a8",
        null,
        "undefined4"
      ]
    ]
  ],
  "added": [
    [
      "00b5cf20",
      "READ",
      [
        "storage",
        "01127320",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5cf30",
      "READ",
      [
        "storage",
        "01127320",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5cf40",
      "READ",
      [
        "storage",
        "01127328",
        null,
        "undefined4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5cca8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5cc84.md#insn-00b5cca8) · [`00b5ccb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5cc84.md#insn-00b5ccb4) · [`00b5ccf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5cc84.md#insn-00b5ccf8)
- 新版 [`00b5cf2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5cf08.md#insn-00b5cf2c) · [`00b5cf38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5cf08.md#insn-00b5cf38) · [`00b5cf7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5cf08.md#insn-00b5cf7c)

~~~diff
- 00b5cca8 ["INT_ADD", "register:40f0:8", ["const:b5cca8:8", "const:4:8"]]
- 00b5cca8 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b5cf2c ["INT_ADD", "register:40f0:8", ["const:b5cf2c:8", "const:4:8"]]
+ 00b5cf2c ["CALL", null, ["callee:00c5bd30:8"]]
- 00b5cca8 bytes 7efb0394
+ 00b5cf2c bytes 81fb0394
- 00b5ccb4 ["INT_ADD", "register:40f0:8", ["const:b5ccb4:8", "const:4:8"]]
- 00b5ccb4 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b5cf38 ["INT_ADD", "register:40f0:8", ["const:b5cf38:8", "const:4:8"]]
+ 00b5cf38 ["CALL", null, ["callee:00c5bd30:8"]]
- 00b5ccb4 bytes 7bfb0394
+ 00b5cf38 bytes 7efb0394
- 00b5ccf8 ["INT_ADD", "tmp:0:8", ["register:40b8:8", "const:b0:8"]]
- 00b5ccf8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40b0:8"]]
+ 00b5cf7c ["INT_ADD", "tmp:0:8", ["register:40b8:8", "const:330:8"]]
+ 00b5cf7c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40b0:8"]]
- 00b5ccf8 bytes f65a00f9
+ 00b5cf7c bytes f69a01f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5ab11c174c017758f3d903f83f9afc9a"></a>

### [`00b5cf9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5cf9c.md) → [`00b5d220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d220.md) _ZN8firebase8callback14RemoveCallbackEPv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`00b5cbc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5cbc4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bd20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd20.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00b5ce48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5ce48.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfb0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 85.33% / 新版 85.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_destination` 2件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b5d2a4",
      "incomplete_value": true,
      "site": "00b5d2a4",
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
            "const:330:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5d020",
      "incomplete_value": true,
      "site": "00b5d020",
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
            "const:b0:8"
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
      "definition_site": "00b5d2b0",
      "incomplete_value": true,
      "site": "00b5d2b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40c0:8"
          ],
          [
            "leaf",
            "const:328:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5d02c",
      "incomplete_value": true,
      "site": "00b5d02c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40c0:8"
          ],
          [
            "leaf",
            "const:a8:8"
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
      "definition_site": "00b5d244",
      "incomplete_value": true,
      "site": "00b5d248",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:320:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5cfc0",
      "incomplete_value": true,
      "site": "00b5cfc4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:a0:8"
              ]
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
      "00b5d23c",
      "READ",
      [
        "storage",
        "011270a0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5d250",
      "READ",
      [
        "storage",
        "011270a8",
        null,
        "undefined4"
      ]
    ],
    [
      "00b5d25c",
      "READ",
      [
        "storage",
        "011270a0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b5d23c",
      "READ",
      [
        "storage",
        "01127320",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5d250",
      "READ",
      [
        "storage",
        "01127328",
        null,
        "undefined4"
      ]
    ],
    [
      "00b5d25c",
      "READ",
      [
        "storage",
        "01127320",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5cfc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5cf9c.md#insn-00b5cfc4) · [`00b5cfe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5cf9c.md#insn-00b5cfe0) · [`00b5d020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5cf9c.md#insn-00b5d020)
- 新版 [`00b5d248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d220.md#insn-00b5d248) · [`00b5d264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d220.md#insn-00b5d264) · [`00b5d2a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d220.md#insn-00b5d2a4)

~~~diff
- 00b5cfc4 ["INT_ADD", "register:40f0:8", ["const:b5cfc4:8", "const:4:8"]]
- 00b5cfc4 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b5d248 ["INT_ADD", "register:40f0:8", ["const:b5d248:8", "const:4:8"]]
+ 00b5d248 ["CALL", null, ["callee:00c5bd30:8"]]
- 00b5cfc4 bytes b7fa0394
+ 00b5d248 bytes bafa0394
- 00b5cfe0 ["INT_ADD", "register:40f0:8", ["const:b5cfe0:8", "const:4:8"]]
- 00b5cfe0 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b5d264 ["INT_ADD", "register:40f0:8", ["const:b5d264:8", "const:4:8"]]
+ 00b5d264 ["CALL", null, ["callee:00c5bd30:8"]]
- 00b5cfe0 bytes b0fa0394
+ 00b5d264 bytes b3fa0394
- 00b5d020 ["INT_ADD", "tmp:0:8", ["register:40c8:8", "const:b0:8"]]
- 00b5d020 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40b0:8"]]
+ 00b5d2a4 ["INT_ADD", "tmp:0:8", ["register:40c8:8", "const:330:8"]]
+ 00b5d2a4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40b0:8"]]
- 00b5d020 bytes 365b00f9
+ 00b5d2a4 bytes 369b01f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0af7a69dd50d4d8cffd703a91ccb8c8c"></a>

### [`00b5d0c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5d0c8.md) → [`00b5d34c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d34c.md) _ZN8firebase8callback13PollCallbacksEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 7件 [`00b5cbc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5cbc4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c596c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c596c0.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00b5ce48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5ce48.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59950.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 84.75% / 新版 84.75%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_destination` 3件

アドレスに依存する影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b5d3c8",
      "incomplete_value": true,
      "site": "00b5d3c8",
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
            "const:330:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5d144",
      "incomplete_value": true,
      "site": "00b5d144",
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
            "const:b0:8"
          ]
        ]
      ]
    },
    "ordinal": 10,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b5d3d4",
      "incomplete_value": true,
      "site": "00b5d3d4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40b8:8"
          ],
          [
            "leaf",
            "const:328:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5d150",
      "incomplete_value": true,
      "site": "00b5d150",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40b8:8"
          ],
          [
            "leaf",
            "const:a8:8"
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
      "definition_site": "00b5d3f0",
      "incomplete_value": false,
      "site": "00b5d3f0",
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
            "const:340:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5d16c",
      "incomplete_value": false,
      "site": "00b5d16c",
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
            "const:c0:8"
          ]
        ]
      ]
    },
    "ordinal": 12,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b5d364",
      "READ",
      [
        "storage",
        "011270a0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5d374",
      "READ",
      [
        "storage",
        "011270a8",
        null,
        "undefined4"
      ]
    ],
    [
      "00b5d380",
      "READ",
      [
        "storage",
        "011270a0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b5d364",
      "READ",
      [
        "storage",
        "01127320",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5d374",
      "READ",
      [
        "storage",
        "01127328",
        null,
        "undefined4"
      ]
    ],
    [
      "00b5d380",
      "READ",
      [
        "storage",
        "01127320",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5d0e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5d0c8.md#insn-00b5d0e8) · [`00b5d104`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5d0c8.md#insn-00b5d104) · [`00b5d144`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5d0c8.md#insn-00b5d144)
- 新版 [`00b5d36c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d34c.md#insn-00b5d36c) · [`00b5d388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d34c.md#insn-00b5d388) · [`00b5d3c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d34c.md#insn-00b5d3c8)

~~~diff
- 00b5d0e8 ["INT_ADD", "register:40f0:8", ["const:b5d0e8:8", "const:4:8"]]
- 00b5d0e8 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b5d36c ["INT_ADD", "register:40f0:8", ["const:b5d36c:8", "const:4:8"]]
+ 00b5d36c ["CALL", null, ["callee:00c5bd30:8"]]
- 00b5d0e8 bytes 6efa0394
+ 00b5d36c bytes 71fa0394
- 00b5d104 ["INT_ADD", "register:40f0:8", ["const:b5d104:8", "const:4:8"]]
- 00b5d104 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b5d388 ["INT_ADD", "register:40f0:8", ["const:b5d388:8", "const:4:8"]]
+ 00b5d388 ["CALL", null, ["callee:00c5bd30:8"]]
- 00b5d104 bytes 67fa0394
+ 00b5d388 bytes 6afa0394
- 00b5d144 ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:b0:8"]]
- 00b5d144 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40a8:8"]]
+ 00b5d3c8 ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:330:8"]]
+ 00b5d3c8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40a8:8"]]
- 00b5d144 bytes d55a00f9
+ 00b5d3c8 bytes d59a01f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-04f967b5312c3d20db0749b301158703"></a>

### [`00b5d2ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5d2ec.md) → [`00b5d570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d570.md) _ZN8firebase8callback18CallbackDispatcherD2Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5cbe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cbe0.md) · 呼出先 6件 [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bb40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bb40.md)
- 新版 呼出元 1件 [`00c5ce70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ce70.md) · 呼出先 6件 [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bdd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdd0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.02% / 新版 99.02%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b5d59c",
      "incomplete_value": false,
      "site": "00b5d5a0",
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
            "const:148:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5d318",
      "incomplete_value": false,
      "site": "00b5d31c",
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
            "const:1d3:8"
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
      "00b5d59c",
      "PARAM",
      [
        "storage",
        "002ae1d3",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b5d59c",
      "PARAM",
      [
        "storage",
        "002ae148",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5d31c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5d2ec.md#insn-00b5d31c) · [`00b5d308`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5d2ec.md#insn-00b5d308) · [`00b5d318`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5d2ec.md#insn-00b5d318)
- 新版 [`00b5d5a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d570.md#insn-00b5d5a0) · [`00b5d58c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d570.md#insn-00b5d58c) · [`00b5d59c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d570.md#insn-00b5d59c)

~~~diff
- 00b5d31c ["INT_ADD", "register:40f0:8", ["const:b5d31c:8", "const:4:8"]]
- 00b5d31c ["CALL", null, ["callee:00c5c110:8"]]
+ 00b5d5a0 ["INT_ADD", "register:40f0:8", ["const:b5d5a0:8", "const:4:8"]]
+ 00b5d5a0 ["CALL", null, ["callee:00c5c110:8"]]
- 00b5d31c bytes d9fa0394
+ 00b5d5a0 bytes dcfa0394
- 00b5d308 ["INT_ADD", "register:40f0:8", ["const:b5d308:8", "const:4:8"]]
- 00b5d308 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b5d58c ["INT_ADD", "register:40f0:8", ["const:b5d58c:8", "const:4:8"]]
+ 00b5d58c ["CALL", null, ["callee:00c5bd30:8"]]
- 00b5d308 bytes e6f90394
+ 00b5d58c bytes e9f90394
- 00b5d318 ["COPY", "tmp:0:8", ["const:1d3:8"]]
- 00b5d318 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b5d318 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b5d318 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b5d59c ["COPY", "tmp:0:8", ["const:148:8"]]
+ 00b5d59c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b5d59c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b5d59c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b5d318 bytes 004c0791
+ 00b5d59c bytes 00200591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f37de5a70f19e0b755783d8d55e5c574"></a>

### [`00b5d484`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5d484.md) → [`00b5d708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d708.md) _ZNSt6__ndk120__shared_ptr_emplaceIN8firebase8callback13CallbackEntryENS_9allocatorIS3_EEED2Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c58f40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f40.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.32% / 新版 90.32%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b5d728",
      "incomplete_value": true,
      "site": "00b5d72c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b5d4a4",
      "incomplete_value": true,
      "site": "00b5d4a8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b5d720",
      "READ",
      [
        "storage",
        "00c9c828",
        null,
        "pointer"
      ]
    ],
    [
      "00b5d72c",
      "DATA",
      [
        "storage",
        "00c913b8",
        null,
        "undefined1[56]"
      ]
    ]
  ],
  "added": [
    [
      "00b5d720",
      "READ",
      [
        "storage",
        "00c9cab8",
        null,
        "pointer"
      ]
    ],
    [
      "00b5d72c",
      "DATA",
      [
        "storage",
        "00c91648",
        null,
        "undefined1[56]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5d49c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5d484.md#insn-00b5d49c) · [`00b5d4b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5d484.md#insn-00b5d4b0) · [`00b5d4c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5d484.md#insn-00b5d4c0)
- 新版 [`00b5d720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d708.md#insn-00b5d720) · [`00b5d734`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d708.md#insn-00b5d734) · [`00b5d744`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d708.md#insn-00b5d744)

~~~diff
- 00b5d49c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:828:8"]]
- 00b5d49c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b5d720 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:ab8:8"]]
+ 00b5d720 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b5d49c bytes 081544f9
+ 00b5d720 bytes 085d45f9
- 00b5d4b0 ["INT_ADD", "register:40f0:8", ["const:b5d4b0:8", "const:4:8"]]
- 00b5d4b0 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b5d734 ["INT_ADD", "register:40f0:8", ["const:b5d734:8", "const:4:8"]]
+ 00b5d734 ["CALL", null, ["callee:00c5bd30:8"]]
- 00b5d4b0 bytes 7cf90394
+ 00b5d734 bytes 7ff90394
- 00b5d4c0 ["INT_ADD", "register:40f0:8", ["const:b5d4c0:8", "const:4:8"]]
- 00b5d4c0 ["CALL", null, ["callee:00c5bd40:8"]]
+ 00b5d744 ["INT_ADD", "register:40f0:8", ["const:b5d744:8", "const:4:8"]]
+ 00b5d744 ["CALL", null, ["callee:00c5bd40:8"]]
- 00b5d4c0 bytes 7cf90394
+ 00b5d744 bytes 7ff90394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-43f6a27e0d2e1ef80baa9463d770827c"></a>

### [`00b5d5f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5d5f4.md) → [`00b5d878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d878.md) _ZN8firebase8callback16BlockingCallbackD2Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5cc20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cc20.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ceb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ceb0.md)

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
      "definition_site": "00b5d894",
      "incomplete_value": true,
      "site": "00b5d898",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b5d610",
      "incomplete_value": true,
      "site": "00b5d614",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b5d88c",
      "READ",
      [
        "storage",
        "00c9c820",
        null,
        "pointer"
      ]
    ],
    [
      "00b5d898",
      "DATA",
      [
        "storage",
        "00c91408",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "00b5d88c",
      "READ",
      [
        "storage",
        "00c9cab0",
        null,
        "pointer"
      ]
    ],
    [
      "00b5d898",
      "DATA",
      [
        "storage",
        "00c91698",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5d608`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5d5f4.md#insn-00b5d608) · [`00b5d61c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5d5f4.md#insn-00b5d61c)
- 新版 [`00b5d88c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d878.md#insn-00b5d88c) · [`00b5d8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d878.md#insn-00b5d8a0)

~~~diff
- 00b5d608 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:820:8"]]
- 00b5d608 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b5d88c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:ab0:8"]]
+ 00b5d88c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 00b5d608 bytes 291144f9
+ 00b5d88c bytes 295945f9
- 00b5d61c ["INT_ADD", "register:40f0:8", ["const:b5d61c:8", "const:4:8"]]
- 00b5d61c ["CALL", null, ["callee:00c5ceb0:8"]]
+ 00b5d8a0 ["INT_ADD", "register:40f0:8", ["const:b5d8a0:8", "const:4:8"]]
+ 00b5d8a0 ["CALL", null, ["callee:00c5ceb0:8"]]
- 00b5d61c bytes 81fd0394
+ 00b5d8a0 bytes 84fd0394
~~~


<a id="compare-9fe20ea23bb23f8d8a84980fc40c24b6"></a>

### [`00b5d770`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5d770.md) → [`00b5d9f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d9f4.md) _INIT_280

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c5bd20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5bfb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfb0.md)

変更の種類 constant, operands_and_dependencies, store_destination

命令の説明率　旧版 86.67% / 新版 86.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b5da20",
      "incomplete_value": true,
      "site": "00b5da20",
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
            "const:320:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5d79c",
      "incomplete_value": true,
      "site": "00b5d79c",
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
            "const:a0:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b5da24",
      "incomplete_value": false,
      "site": "00b5da24",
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
            "const:340:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5d7a0",
      "incomplete_value": false,
      "site": "00b5d7a0",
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
            "const:c0:8"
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
      "00b5da20",
      "WRITE",
      [
        "storage",
        "011270a0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5da24",
      "WRITE",
      [
        "storage",
        "011270c0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b5da20",
      "WRITE",
      [
        "storage",
        "01127320",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5da24",
      "WRITE",
      [
        "storage",
        "01127340",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5d79c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5d770.md#insn-00b5d79c) · [`00b5d7a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5d770.md#insn-00b5d7a0) · [`00b5d780`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5d770.md#insn-00b5d780)
- 新版 [`00b5da20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d9f4.md#insn-00b5da20) · [`00b5da24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d9f4.md#insn-00b5da24) · [`00b5da04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d9f4.md#insn-00b5da04)

~~~diff
- 00b5d79c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:a0:8"]]
- 00b5d79c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4098:8"]]
+ 00b5da20 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:320:8"]]
+ 00b5da20 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4098:8"]]
- 00b5d79c bytes 135100f9
+ 00b5da20 bytes 139101f9
- 00b5d7a0 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:c0:8"]]
- 00b5d7a0 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b5d7a0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b5da24 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:340:8"]]
+ 00b5da24 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b5da24 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b5d7a0 bytes 3f6100f9
+ 00b5da24 bytes 3fa101f9
- 00b5d780 ["INT_ADD", "register:40f0:8", ["const:b5d780:8", "const:4:8"]]
- 00b5d780 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b5da04 ["INT_ADD", "register:40f0:8", ["const:b5da04:8", "const:4:8"]]
+ 00b5da04 ["CALL", null, ["callee:00c591c0:8"]]
- 00b5d780 bytes eced0394
+ 00b5da04 bytes efed0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-27e2b83877428847ef084ba06b5b24fe"></a>

### [`00b5d984`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5d984.md) → [`00b5dc08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5dc08.md) _ZN8firebase15CleanupNotifier19UnregisterAllOwnersEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5cc50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cc50.md) · 呼出先 3件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5cc40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cc40.md)
- 新版 呼出元 1件 [`00c5cee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cee0.md) · 呼出先 3件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5ced0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ced0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 93.88% / 新版 93.88%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b5dc2c",
      "incomplete_value": true,
      "site": "00b5dc30",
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
      "definition_site": "00b5d9a8",
      "incomplete_value": true,
      "site": "00b5d9ac",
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
      "00b5dc20",
      "READ",
      [
        "storage",
        "00c9c838",
        null,
        "pointer"
      ]
    ],
    [
      "00b5dc28",
      "READ",
      [
        "storage",
        "011270c8",
        "_ZN8firebase15CleanupNotifier33cleanup_notifiers_by_owner_mutex_E",
        "undefined8"
      ]
    ],
    [
      "00b5dc44",
      "READ",
      [
        "storage",
        "00c9c830",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b5dc20",
      "READ",
      [
        "storage",
        "00c9cac8",
        null,
        "pointer"
      ]
    ],
    [
      "00b5dc28",
      "READ",
      [
        "storage",
        "01127348",
        "_ZN8firebase15CleanupNotifier33cleanup_notifiers_by_owner_mutex_E",
        "undefined8"
      ]
    ],
    [
      "00b5dc44",
      "READ",
      [
        "storage",
        "00c9cac0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5d9ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5d984.md#insn-00b5d9ac) · [`00b5d99c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5d984.md#insn-00b5d99c) · [`00b5d9c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5d984.md#insn-00b5d9c0)
- 新版 [`00b5dc30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5dc08.md#insn-00b5dc30) · [`00b5dc20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5dc08.md#insn-00b5dc20) · [`00b5dc44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5dc08.md#insn-00b5dc44)

~~~diff
- 00b5d9ac ["INT_ADD", "register:40f0:8", ["const:b5d9ac:8", "const:4:8"]]
- 00b5d9ac ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b5dc30 ["INT_ADD", "register:40f0:8", ["const:b5dc30:8", "const:4:8"]]
+ 00b5dc30 ["CALL", null, ["callee:00c5bd30:8"]]
- 00b5d9ac bytes 3df80394
+ 00b5dc30 bytes 40f80394
- 00b5d99c ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:838:8"]]
- 00b5d99c ["LOAD", "register:40b0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b5dc20 ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:ac8:8"]]
+ 00b5dc20 ["LOAD", "register:40b0:8", ["const:1b1:8", "tmp:0:8"]]
- 00b5d99c bytes d61e44f9
+ 00b5dc20 bytes d66645f9
- 00b5d9c0 ["INT_ADD", "tmp:0:8", ["register:40b8:8", "const:830:8"]]
- 00b5d9c0 ["LOAD", "register:40b8:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b5dc44 ["INT_ADD", "tmp:0:8", ["register:40b8:8", "const:ac0:8"]]
+ 00b5dc44 ["LOAD", "register:40b8:8", ["const:1b1:8", "tmp:0:8"]]
- 00b5d9c0 bytes f71a44f9
+ 00b5dc44 bytes f76245f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-18a69beb05958db242fc36632574be78"></a>

### [`00b5dc58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5dc58.md) → [`00b5dedc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5dedc.md) _ZN8firebase15CleanupNotifier15UnregisterOwnerEPS0_Pv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5cc40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cc40.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5ced0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ced0.md)

変更の種類 branch_value, constant, operands_and_dependencies

命令の説明率　旧版 87.10% / 新版 87.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b5df10",
      "incomplete_value": true,
      "site": "00b5df10",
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
      "definition_site": "00b5dc8c",
      "incomplete_value": true,
      "site": "00b5dc8c",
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
      "00b5deec",
      "READ",
      [
        "storage",
        "00c9c838",
        null,
        "pointer"
      ]
    ],
    [
      "00b5def4",
      "READ",
      [
        "storage",
        "011270c8",
        "_ZN8firebase15CleanupNotifier33cleanup_notifiers_by_owner_mutex_E",
        "undefined8"
      ]
    ],
    [
      "00b5df04",
      "READ",
      [
        "storage",
        "00c9c830",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b5deec",
      "READ",
      [
        "storage",
        "00c9cac8",
        null,
        "pointer"
      ]
    ],
    [
      "00b5def4",
      "READ",
      [
        "storage",
        "01127348",
        "_ZN8firebase15CleanupNotifier33cleanup_notifiers_by_owner_mutex_E",
        "undefined8"
      ]
    ],
    [
      "00b5df04",
      "READ",
      [
        "storage",
        "00c9cac0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5dc68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5dc58.md#insn-00b5dc68) · [`00b5dc78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5dc58.md#insn-00b5dc78) · [`00b5dc80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5dc58.md#insn-00b5dc80)
- 新版 [`00b5deec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5dedc.md#insn-00b5deec) · [`00b5defc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5dedc.md#insn-00b5defc) · [`00b5df04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5dedc.md#insn-00b5df04)

~~~diff
- 00b5dc68 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:838:8"]]
- 00b5dc68 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b5deec ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:ac8:8"]]
+ 00b5deec ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b5dc68 bytes 081d44f9
+ 00b5deec bytes 086545f9
- 00b5dc78 ["INT_ADD", "register:40f0:8", ["const:b5dc78:8", "const:4:8"]]
- 00b5dc78 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b5defc ["INT_ADD", "register:40f0:8", ["const:b5defc:8", "const:4:8"]]
+ 00b5defc ["CALL", null, ["callee:00c5bd30:8"]]
- 00b5dc78 bytes 8af70394
+ 00b5defc bytes 8df70394
- 00b5dc80 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:830:8"]]
- 00b5dc80 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b5df04 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:ac0:8"]]
+ 00b5df04 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b5dc80 bytes 081944f9
+ 00b5df04 bytes 086145f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f9ed3ff32d3884d8b6e201f46371e8d9"></a>

### [`00b5f9e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5f/00b5f9e0.md) → [`00b5fc64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5fc64.md) _ZN8firebase17FutureBackingDataD1Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5cd30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cd30.md) · 呼出先 10件 [`00b61f3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b61/00b61f3c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bb40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bb40.md)
- 新版 呼出元 1件 [`00c5cfc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cfc0.md) · 呼出先 10件 [`00b621c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b621c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bdd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdd0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.38% / 新版 99.38%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b5fcc0",
      "incomplete_value": false,
      "site": "00b5fcc4",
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
            "const:5a6:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5fa3c",
      "incomplete_value": false,
      "site": "00b5fa40",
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
            "const:631:8"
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
      "00b5fcc0",
      "PARAM",
      [
        "storage",
        "002b2631",
        null,
        "string"
      ]
    ],
    [
      "00b5fcf8",
      "READ",
      [
        "storage",
        "00c9c848",
        null,
        "pointer"
      ]
    ],
    [
      "00b5fd4c",
      "READ",
      [
        "storage",
        "011270d8",
        "_ZN8firebase26ReferenceCountedFutureImpl14kInvalidHandleE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b5fcc0",
      "PARAM",
      [
        "storage",
        "002b25a6",
        null,
        "string"
      ]
    ],
    [
      "00b5fcf8",
      "READ",
      [
        "storage",
        "00c9cad8",
        null,
        "pointer"
      ]
    ],
    [
      "00b5fd4c",
      "READ",
      [
        "storage",
        "01127358",
        "_ZN8firebase26ReferenceCountedFutureImpl14kInvalidHandleE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5fa40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5f/00b5f9e0.md#insn-00b5fa40) · [`00b5f9fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5f/00b5f9e0.md#insn-00b5f9fc) · [`00b5fa18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5f/00b5f9e0.md#insn-00b5fa18)
- 新版 [`00b5fcc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5fc64.md#insn-00b5fcc4) · [`00b5fc80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5fc64.md#insn-00b5fc80) · [`00b5fc9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5fc64.md#insn-00b5fc9c)

~~~diff
- 00b5fa40 ["INT_ADD", "register:40f0:8", ["const:b5fa40:8", "const:4:8"]]
- 00b5fa40 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b5fcc4 ["INT_ADD", "register:40f0:8", ["const:b5fcc4:8", "const:4:8"]]
+ 00b5fcc4 ["CALL", null, ["callee:00c5c330:8"]]
- 00b5fa40 bytes 98f10394
+ 00b5fcc4 bytes 9bf10394
- 00b5f9fc ["INT_ADD", "register:40f0:8", ["const:b5f9fc:8", "const:4:8"]]
- 00b5f9fc ["CALL", null, ["callee:00c5cfb0:8"]]
+ 00b5fc80 ["INT_ADD", "register:40f0:8", ["const:b5fc80:8", "const:4:8"]]
+ 00b5fc80 ["CALL", null, ["callee:00c5cfb0:8"]]
- 00b5f9fc bytes c9f40394
+ 00b5fc80 bytes ccf40394
- 00b5fa18 ["INT_ADD", "register:40f0:8", ["const:b5fa18:8", "const:4:8"]]
- 00b5fa18 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b5fc9c ["INT_ADD", "register:40f0:8", ["const:b5fc9c:8", "const:4:8"]]
+ 00b5fc9c ["CALL", null, ["callee:00c5c330:8"]]
- 00b5fa18 bytes a2f10394
+ 00b5fc9c bytes a5f10394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d8149347035e2e694d2e67446f294e69"></a>

### [`00b5fd60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5f/00b5fd60.md) → [`00b5ffe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5ffe4.md) _ZN8firebase26ReferenceCountedFutureImplD2Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00c5bcf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bcf0.md) [`00c5cd70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cd70.md) · 呼出先 11件 [`00b623b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b623b0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bb40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bb40.md)
- 新版 呼出元 2件 [`00c5bf80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf80.md) [`00c5d000`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d000.md) · 呼出先 11件 [`00b62634`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62634.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bdd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdd0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.62% / 新版 97.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b60010",
      "incomplete_value": true,
      "site": "00b60014",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b5fd8c",
      "incomplete_value": true,
      "site": "00b5fd90",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b60004",
      "READ",
      [
        "storage",
        "00c9c750",
        null,
        "pointer"
      ]
    ],
    [
      "00b60014",
      "DATA",
      [
        "storage",
        "00c91460",
        null,
        "undefined1[120]"
      ]
    ]
  ],
  "added": [
    [
      "00b60004",
      "READ",
      [
        "storage",
        "00c9c9e0",
        null,
        "pointer"
      ]
    ],
    [
      "00b60014",
      "DATA",
      [
        "storage",
        "00c916f0",
        null,
        "undefined1[120]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b5fd80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5f/00b5fd60.md#insn-00b5fd80) · [`00b5fda8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5f/00b5fd60.md#insn-00b5fda8) · [`00b5fdcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5f/00b5fd60.md#insn-00b5fdcc)
- 新版 [`00b60004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5ffe4.md#insn-00b60004) · [`00b6002c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5ffe4.md#insn-00b6002c) · [`00b60050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5f/00b5ffe4.md#insn-00b60050)

~~~diff
- 00b5fd80 ["INT_ADD", "tmp:0:8", ["register:4050:8", "const:750:8"]]
- 00b5fd80 ["LOAD", "register:4050:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b60004 ["INT_ADD", "tmp:0:8", ["register:4050:8", "const:9e0:8"]]
+ 00b60004 ["LOAD", "register:4050:8", ["const:1b1:8", "tmp:0:8"]]
- 00b5fd80 bytes 4aa943f9
+ 00b60004 bytes 4af144f9
- 00b5fda8 ["INT_ADD", "register:40f0:8", ["const:b5fda8:8", "const:4:8"]]
- 00b5fda8 ["CALL", null, ["callee:00c5bd40:8"]]
+ 00b6002c ["INT_ADD", "register:40f0:8", ["const:b6002c:8", "const:4:8"]]
+ 00b6002c ["CALL", null, ["callee:00c5bd40:8"]]
- 00b5fda8 bytes 42ef0394
+ 00b6002c bytes 45ef0394
- 00b5fdcc ["INT_ADD", "register:40f0:8", ["const:b5fdcc:8", "const:4:8"]]
- 00b5fdcc ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b60050 ["INT_ADD", "register:40f0:8", ["const:b60050:8", "const:4:8"]]
+ 00b60050 ["CALL", null, ["callee:00c5bd30:8"]]
- 00b5fdcc bytes 35ef0394
+ 00b60050 bytes 38ef0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-54bcadf498cd4b635ddd4ad7a6662dbe"></a>

### [`00b6057c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b60/00b6057c.md) → [`00b60800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60800.md) _ZN8firebase26ReferenceCountedFutureImpl14CompleteHandleERKNS_12FutureHandleE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5bf00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bf00.md) · 呼出先 3件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 1件 [`00c5c190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c190.md) · 呼出先 3件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.45% / 新版 95.45%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b60868",
      "incomplete_value": false,
      "site": "00b6086c",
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
            "const:d0b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b605e4",
      "incomplete_value": false,
      "site": "00b605e8",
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
            "const:d9f:8"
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
      "definition_site": "00b60880",
      "incomplete_value": false,
      "site": "00b60884",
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
            "const:53f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b605fc",
      "incomplete_value": false,
      "site": "00b60600",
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
            "const:5ca:8"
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
      "00b60868",
      "PARAM",
      [
        "storage",
        "002b7d9f",
        null,
        "string"
      ]
    ],
    [
      "00b60880",
      "PARAM",
      [
        "storage",
        "002b35ca",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b60868",
      "PARAM",
      [
        "storage",
        "002b7d0b",
        null,
        "string"
      ]
    ],
    [
      "00b60880",
      "PARAM",
      [
        "storage",
        "002b353f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b605e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b60/00b6057c.md#insn-00b605e8) · [`00b60600`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b60/00b6057c.md#insn-00b60600) · [`00b6059c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b60/00b6057c.md#insn-00b6059c)
- 新版 [`00b6086c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60800.md#insn-00b6086c) · [`00b60884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60800.md#insn-00b60884) · [`00b60820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60800.md#insn-00b60820)

~~~diff
- 00b605e8 ["INT_ADD", "register:40f0:8", ["const:b605e8:8", "const:4:8"]]
- 00b605e8 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b6086c ["INT_ADD", "register:40f0:8", ["const:b6086c:8", "const:4:8"]]
+ 00b6086c ["CALL", null, ["callee:00c5c330:8"]]
- 00b605e8 bytes aeee0394
+ 00b6086c bytes b1ee0394
- 00b60600 ["INT_ADD", "register:40f0:8", ["const:b60600:8", "const:4:8"]]
- 00b60600 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b60884 ["INT_ADD", "register:40f0:8", ["const:b60884:8", "const:4:8"]]
+ 00b60884 ["CALL", null, ["callee:00c5c330:8"]]
- 00b60600 bytes a8ee0394
+ 00b60884 bytes abee0394
- 00b6059c ["INT_ADD", "register:40f0:8", ["const:b6059c:8", "const:4:8"]]
- 00b6059c ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b60820 ["INT_ADD", "register:40f0:8", ["const:b60820:8", "const:4:8"]]
+ 00b60820 ["CALL", null, ["callee:00c5bd30:8"]]
- 00b6059c bytes 41ed0394
+ 00b60820 bytes 44ed0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bab0127c3c5772cc64a9dc3c6123854f"></a>

### [`00b606b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b60/00b606b0.md) → [`00b60934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60934.md) _ZN8firebase26ReferenceCountedFutureImpl27ReleaseMutexAndRunCallbacksERKNS_12FutureHandleE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5bf30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bf30.md) · 呼出先 10件 [`00b61f3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b61/00b61f3c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md)
- 新版 呼出元 1件 [`00c5c1c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c1c0.md) · 呼出先 10件 [`00b621c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b621c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.51% / 新版 99.51%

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
      "definition_site": "00b609c0",
      "incomplete_value": false,
      "site": "00b609c4",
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
            "const:d0b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b6073c",
      "incomplete_value": false,
      "site": "00b60740",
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
            "const:d9f:8"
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
      "definition_site": "00b60a24",
      "incomplete_value": false,
      "site": "00b60a30",
      "value": [
        "leaf",
        "const:b621c0:8"
      ]
    },
    "old": {
      "definition_site": "00b607a0",
      "incomplete_value": false,
      "site": "00b607ac",
      "value": [
        "leaf",
        "const:b61f3c:8"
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
      "00b609c0",
      "PARAM",
      [
        "storage",
        "002b7d9f",
        null,
        "string"
      ]
    ],
    [
      "00b60a24",
      "PARAM",
      [
        "storage",
        "00b61f3c",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b609c0",
      "PARAM",
      [
        "storage",
        "002b7d0b",
        null,
        "string"
      ]
    ],
    [
      "00b60a24",
      "PARAM",
      [
        "storage",
        "00b621c0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b60740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b60/00b606b0.md#insn-00b60740) · [`00b607ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b60/00b606b0.md#insn-00b607ac) · [`00b606f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b60/00b606b0.md#insn-00b606f0)
- 新版 [`00b609c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60934.md#insn-00b609c4) · [`00b60a30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60934.md#insn-00b60a30) · [`00b60974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b60/00b60934.md#insn-00b60974)

~~~diff
- 00b60740 ["INT_ADD", "register:40f0:8", ["const:b60740:8", "const:4:8"]]
- 00b60740 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b609c4 ["INT_ADD", "register:40f0:8", ["const:b609c4:8", "const:4:8"]]
+ 00b609c4 ["CALL", null, ["callee:00c5c330:8"]]
- 00b60740 bytes 58ee0394
+ 00b609c4 bytes 5bee0394
- 00b607ac ["INT_ADD", "register:40f0:8", ["const:b607ac:8", "const:4:8"]]
- 00b607ac ["CALL", null, ["callee:00c5bf30:8"]]
+ 00b60a30 ["INT_ADD", "register:40f0:8", ["const:b60a30:8", "const:4:8"]]
+ 00b60a30 ["CALL", null, ["callee:00c5bf30:8"]]
- 00b607ac bytes 3ded0394
+ 00b60a30 bytes 40ed0394
- 00b606f0 ["INT_ADD", "register:40f0:8", ["const:b606f0:8", "const:4:8"]]
- 00b606f0 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b60974 ["INT_ADD", "register:40f0:8", ["const:b60974:8", "const:4:8"]]
+ 00b60974 ["CALL", null, ["callee:00c5bd30:8"]]
- 00b606f0 bytes ecec0394
+ 00b60974 bytes efec0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ca322bf6c2fd0424c7c192cbc5cb84fc"></a>

### [`00b61314`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b61/00b61314.md) → [`00b61598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61598.md) _ZN8firebase26ReferenceCountedFutureImpl27AddCompletionCallbackLambdaERKNS_12FutureHandleENSt6__ndk18functionIFvRKNS_10FutureBaseEEEEb

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 7件 [`00b61524`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b61/00b61524.md) [`00b6155c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b61/00b6155c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00b617a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b617a8.md) [`00b617e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b617e0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.48% / 新版 98.48%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00b61630",
      "incomplete_value": false,
      "site": "00b61630",
      "value": [
        "leaf",
        "const:b617a8:8"
      ]
    },
    "old": {
      "definition_site": "00b613ac",
      "incomplete_value": false,
      "site": "00b613ac",
      "value": [
        "leaf",
        "const:b61524:8"
      ]
    },
    "ordinal": 12,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00b61638",
      "incomplete_value": false,
      "site": "00b61644",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:b61000:8"
          ],
          [
            "leaf",
            "const:7e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b613b4",
      "incomplete_value": false,
      "site": "00b613c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:b61000:8"
          ],
          [
            "leaf",
            "const:55c:8"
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
      "00b61630",
      "DATA",
      [
        "storage",
        "00b61524",
        null,
        null
      ]
    ],
    [
      "00b61644",
      "DATA",
      [
        "storage",
        "00b6155c",
        null,
        null
      ]
    ],
    [
      "00b61778",
      "DATA",
      [
        "storage",
        "00b6155c",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b61630",
      "DATA",
      [
        "storage",
        "00b617a8",
        null,
        null
      ]
    ],
    [
      "00b61644",
      "DATA",
      [
        "storage",
        "00b617e0",
        null,
        null
      ]
    ],
    [
      "00b61778",
      "DATA",
      [
        "storage",
        "00b617e0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b61344`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b61/00b61314.md#insn-00b61344) · [`00b61350`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b61/00b61314.md#insn-00b61350) · [`00b61374`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b61/00b61314.md#insn-00b61374)
- 新版 [`00b615c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61598.md#insn-00b615c8) · [`00b615d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61598.md#insn-00b615d4) · [`00b615f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61598.md#insn-00b615f8)

~~~diff
- 00b61344 ["INT_ADD", "register:40f0:8", ["const:b61344:8", "const:4:8"]]
- 00b61344 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b615c8 ["INT_ADD", "register:40f0:8", ["const:b615c8:8", "const:4:8"]]
+ 00b615c8 ["CALL", null, ["callee:00c591c0:8"]]
- 00b61344 bytes fbde0394
+ 00b615c8 bytes fede0394
- 00b61350 ["INT_ADD", "register:40f0:8", ["const:b61350:8", "const:4:8"]]
- 00b61350 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b615d4 ["INT_ADD", "register:40f0:8", ["const:b615d4:8", "const:4:8"]]
+ 00b615d4 ["CALL", null, ["callee:00c591c0:8"]]
- 00b61350 bytes f8de0394
+ 00b615d4 bytes fbde0394
- 00b61374 ["COPY", "register:0:8", ["register:4048:8"]]
- 00b61374 ["INT_ADD", "register:40f0:8", ["const:b61374:8", "const:4:8"]]
- 00b61374 ["CALLIND", null, ["register:0:8"]]
+ 00b615f8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00b615f8 ["INT_ADD", "register:40f0:8", ["const:b615f8:8", "const:4:8"]]
+ 00b615f8 ["CALLIND", null, ["register:0:8"]]
- 00b61374 bytes 20013fd6
+ 00b615f8 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-77a0d2305a25a22977bdd60dfcc4b33d"></a>

### [`00b617f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b61/00b617f8.md) → [`00b61a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61a7c.md) _ZN8firebase26ReferenceCountedFutureImpl14SetContextDataERKNS_12FutureHandleEPvPFvS4_E

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5cd40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cd40.md) · 呼出先 3件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 1件 [`00c5cfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cfd0.md) · 呼出先 3件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.92% / 新版 97.92%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b61b2c",
      "incomplete_value": false,
      "site": "00b61b30",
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
            "const:ad5:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b618a8",
      "incomplete_value": false,
      "site": "00b618ac",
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
            "const:b69:8"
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
      "00b61b2c",
      "PARAM",
      [
        "storage",
        "002b8b69",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b61b2c",
      "PARAM",
      [
        "storage",
        "002b8ad5",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b618ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b61/00b617f8.md#insn-00b618ac) · [`00b61824`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b61/00b617f8.md#insn-00b61824) · [`00b61830`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b61/00b617f8.md#insn-00b61830)
- 新版 [`00b61b30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61a7c.md#insn-00b61b30) · [`00b61aa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61a7c.md#insn-00b61aa8) · [`00b61ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b61/00b61a7c.md#insn-00b61ab4)

~~~diff
- 00b618ac ["INT_ADD", "register:40f0:8", ["const:b618ac:8", "const:4:8"]]
- 00b618ac ["CALL", null, ["callee:00c5c330:8"]]
+ 00b61b30 ["INT_ADD", "register:40f0:8", ["const:b61b30:8", "const:4:8"]]
+ 00b61b30 ["CALL", null, ["callee:00c5c330:8"]]
- 00b618ac bytes fde90394
+ 00b61b30 bytes 00ea0394
- 00b61824 ["INT_ADD", "register:40f0:8", ["const:b61824:8", "const:4:8"]]
- 00b61824 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b61aa8 ["INT_ADD", "register:40f0:8", ["const:b61aa8:8", "const:4:8"]]
+ 00b61aa8 ["CALL", null, ["callee:00c5bd30:8"]]
- 00b61824 bytes 9fe80394
+ 00b61aa8 bytes a2e80394
- 00b61830 ["INT_ADD", "register:40f0:8", ["const:b61830:8", "const:4:8"]]
- 00b61830 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b61ab4 ["INT_ADD", "register:40f0:8", ["const:b61ab4:8", "const:4:8"]]
+ 00b61ab4 ["CALL", null, ["callee:00c5bd30:8"]]
- 00b61830 bytes 9ce80394
+ 00b61ab4 bytes 9fe80394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-39aaa4f9e93ad6e65a4ae0e17ab0a1da"></a>

### [`00b62080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b62080.md) → [`00b62304`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62304.md) _ZN8firebase12FutureHandleC1EOS0_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5cd00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cd00.md) · 呼出先 3件 [`00b61f3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b61/00b61f3c.md) [`00c5bca0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bca0.md) [`00c5bcb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bcb0.md)
- 新版 呼出元 1件 [`00c5cf90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cf90.md) · 呼出先 3件 [`00b621c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b621c0.md) [`00c5bf30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf30.md) [`00c5bf40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf40.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.83% / 新版 95.83%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b6233c",
      "incomplete_value": false,
      "site": "00b62340",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:b62000:8"
          ],
          [
            "leaf",
            "const:1c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b620b8",
      "incomplete_value": false,
      "site": "00b620bc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:b61000:8"
          ],
          [
            "leaf",
            "const:f3c:8"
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
      "00b6233c",
      "PARAM",
      [
        "storage",
        "00b61f3c",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b6233c",
      "PARAM",
      [
        "storage",
        "00b621c0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b620bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b62080.md#insn-00b620bc) · [`00b620ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b62080.md#insn-00b620ac) · [`00b620b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b62080.md#insn-00b620b8)
- 新版 [`00b62340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62304.md#insn-00b62340) · [`00b62330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62304.md#insn-00b62330) · [`00b6233c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62304.md#insn-00b6233c)

~~~diff
- 00b620bc ["INT_ADD", "register:40f0:8", ["const:b620bc:8", "const:4:8"]]
- 00b620bc ["CALL", null, ["callee:00c5bf30:8"]]
+ 00b62340 ["INT_ADD", "register:40f0:8", ["const:b62340:8", "const:4:8"]]
+ 00b62340 ["CALL", null, ["callee:00c5bf30:8"]]
- 00b620bc bytes f9e60394
+ 00b62340 bytes fce60394
- 00b620ac ["COPY", "register:4010:8", ["const:b61000:8"]]
+ 00b62330 ["COPY", "register:4010:8", ["const:b62000:8"]]
- 00b620ac bytes e2fffff0
+ 00b62330 bytes 02000090
- 00b620b8 ["COPY", "tmp:0:8", ["const:f3c:8"]]
- 00b620b8 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
- 00b620b8 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
- 00b620b8 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
+ 00b6233c ["COPY", "tmp:0:8", ["const:1c0:8"]]
+ 00b6233c ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
+ 00b6233c ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
+ 00b6233c ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
- 00b620b8 bytes 42f03c91
+ 00b6233c bytes 42000791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-55335a293b7f8e6a248bda2b64da4136"></a>

### [`00b620e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b620e0.md) → [`00b62364`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62364.md) _ZN8firebase12FutureHandleaSEOS0_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5cd10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cd10.md) · 呼出先 3件 [`00b61f3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b61/00b61f3c.md) [`00c5bca0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bca0.md) [`00c5bcb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bcb0.md)
- 新版 呼出元 1件 [`00c5cfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cfa0.md) · 呼出先 3件 [`00b621c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b621c0.md) [`00c5bf30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf30.md) [`00c5bf40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf40.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.30% / 新版 97.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b623c8",
      "incomplete_value": false,
      "site": "00b623d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:b62000:8"
          ],
          [
            "leaf",
            "const:1c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b62144",
      "incomplete_value": false,
      "site": "00b6214c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:b61000:8"
          ],
          [
            "leaf",
            "const:f3c:8"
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
      "00b623c8",
      "PARAM",
      [
        "storage",
        "00b61f3c",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b623c8",
      "PARAM",
      [
        "storage",
        "00b621c0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b6214c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b620e0.md#insn-00b6214c) · [`00b62104`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b620e0.md#insn-00b62104) · [`00b62118`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b620e0.md#insn-00b62118)
- 新版 [`00b623d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62364.md#insn-00b623d0) · [`00b62388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62364.md#insn-00b62388) · [`00b6239c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62364.md#insn-00b6239c)

~~~diff
- 00b6214c ["INT_ADD", "register:40f0:8", ["const:b6214c:8", "const:4:8"]]
- 00b6214c ["CALL", null, ["callee:00c5bf30:8"]]
+ 00b623d0 ["INT_ADD", "register:40f0:8", ["const:b623d0:8", "const:4:8"]]
+ 00b623d0 ["CALL", null, ["callee:00c5bf30:8"]]
- 00b6214c bytes d5e60394
+ 00b623d0 bytes d8e60394
- 00b62104 ["INT_ADD", "register:40f0:8", ["const:b62104:8", "const:4:8"]]
- 00b62104 ["CALL", null, ["callee:00c5bf40:8"]]
+ 00b62388 ["INT_ADD", "register:40f0:8", ["const:b62388:8", "const:4:8"]]
+ 00b62388 ["CALL", null, ["callee:00c5bf40:8"]]
- 00b62104 bytes ebe60394
+ 00b62388 bytes eee60394
- 00b62118 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b62118 ["INT_ADD", "register:40f0:8", ["const:b62118:8", "const:4:8"]]
- 00b62118 ["CALLIND", null, ["register:0:8"]]
+ 00b6239c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b6239c ["INT_ADD", "register:40f0:8", ["const:b6239c:8", "const:4:8"]]
+ 00b6239c ["CALLIND", null, ["register:0:8"]]
- 00b62118 bytes 00013fd6
+ 00b6239c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-83880a3482b4fd854a38a8f0aad9fa33"></a>

### [`00b624c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b624c4.md) → [`00b62748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62748.md) _ZN8firebase17ModuleInitializerD1Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5bb30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bb30.md) [`00c5bcf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bcf0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdc0.md) [`00c5bf80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf80.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b62764",
      "incomplete_value": true,
      "site": "00b62768",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b624e0",
      "incomplete_value": true,
      "site": "00b624e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b6275c",
      "READ",
      [
        "storage",
        "00c9c888",
        null,
        "pointer"
      ]
    ],
    [
      "00b62768",
      "DATA",
      [
        "storage",
        "00c91578",
        null,
        "undefined1[32]"
      ]
    ]
  ],
  "added": [
    [
      "00b6275c",
      "READ",
      [
        "storage",
        "00c9cb18",
        null,
        "pointer"
      ]
    ],
    [
      "00b62768",
      "DATA",
      [
        "storage",
        "00c91808",
        null,
        "undefined1[32]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b624d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b624c4.md#insn-00b624d8) · [`00b624f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b624c4.md#insn-00b624f8) · [`00b62500`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b624c4.md#insn-00b62500)
- 新版 [`00b6275c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62748.md#insn-00b6275c) · [`00b6277c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62748.md#insn-00b6277c) · [`00b62784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62748.md#insn-00b62784)

~~~diff
- 00b624d8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:888:8"]]
- 00b624d8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b6275c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:b18:8"]]
+ 00b6275c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b624d8 bytes 084544f9
+ 00b6275c bytes 088d45f9
- 00b624f8 ["INT_ADD", "register:40f0:8", ["const:b624f8:8", "const:4:8"]]
- 00b624f8 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b6277c ["INT_ADD", "register:40f0:8", ["const:b6277c:8", "const:4:8"]]
+ 00b6277c ["CALL", null, ["callee:00c591e0:8"]]
- 00b624f8 bytes 96da0394
+ 00b6277c bytes 99da0394
- 00b62500 ["INT_ADD", "register:40f0:8", ["const:b62500:8", "const:4:8"]]
- 00b62500 ["CALL", null, ["callee:00c5bdc0:8"]]
+ 00b62784 ["INT_ADD", "register:40f0:8", ["const:b62784:8", "const:4:8"]]
+ 00b62784 ["CALL", null, ["callee:00c5bdc0:8"]]
- 00b62500 bytes 8ce50394
+ 00b62784 bytes 8fe50394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-14cf82dcab20948699ed97dad3ec56a5"></a>

### [`00b62584`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b62584.md) → [`00b62808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62808.md) _ZN8firebase17ModuleInitializer10InitializeEPNS_3AppEPvPFNS_10InitResultES2_S3_E

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md) [`00c5cdf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cdf0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5d080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d080.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.67% / 新版 97.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b62894",
      "incomplete_value": false,
      "site": "00b62898",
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
            "const:5c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b62610",
      "incomplete_value": false,
      "site": "00b62614",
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
            "const:653:8"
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
      "00b62894",
      "PARAM",
      [
        "storage",
        "002b2653",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b62894",
      "PARAM",
      [
        "storage",
        "002b25c8",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b62614`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b62584.md#insn-00b62614) · [`00b625e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b62584.md#insn-00b625e0) · [`00b62610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b62584.md#insn-00b62610)
- 新版 [`00b62898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62808.md#insn-00b62898) · [`00b62864`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62808.md#insn-00b62864) · [`00b62894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62808.md#insn-00b62894)

~~~diff
- 00b62614 ["INT_ADD", "register:40f0:8", ["const:b62614:8", "const:4:8"]]
- 00b62614 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b62898 ["INT_ADD", "register:40f0:8", ["const:b62898:8", "const:4:8"]]
+ 00b62898 ["CALL", null, ["callee:00c5c330:8"]]
- 00b62614 bytes a3e60394
+ 00b62898 bytes a6e60394
- 00b625e0 ["INT_ADD", "register:40f0:8", ["const:b625e0:8", "const:4:8"]]
- 00b625e0 ["CALL", null, ["callee:00c5d080:8"]]
+ 00b62864 ["INT_ADD", "register:40f0:8", ["const:b62864:8", "const:4:8"]]
+ 00b62864 ["CALL", null, ["callee:00c5d080:8"]]
- 00b625e0 bytes 04ea0394
+ 00b62864 bytes 07ea0394
- 00b62610 ["COPY", "tmp:0:8", ["const:653:8"]]
- 00b62610 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b62610 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b62610 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b62894 ["COPY", "tmp:0:8", ["const:5c8:8"]]
+ 00b62894 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b62894 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b62894 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b62610 bytes 004c1991
+ 00b62894 bytes 00201791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d699bcc2a26ac17cec78ef61f5acddfd"></a>

### [`00b62630`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b62630.md) → [`00b628b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b628b4.md) _ZN8firebase17ModuleInitializer10InitializeEPNS_3AppEPvPKPFNS_10InitResultES2_S3_Em

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5cdf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cdf0.md) · 呼出先 14件 [`00b627e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b627e4.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bb30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bb30.md)
- 新版 呼出元 1件 [`00c5d080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d080.md) · 呼出先 14件 [`00b62a68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62a68.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.17% / 新版 98.17%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b629d4",
      "incomplete_value": false,
      "site": "00b629d8",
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
            "const:5c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b62750",
      "incomplete_value": false,
      "site": "00b62754",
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
            "const:653:8"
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
      "definition_site": "00b629e4",
      "incomplete_value": false,
      "site": "00b629e8",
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
            "const:1a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b62760",
      "incomplete_value": false,
      "site": "00b62764",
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
            "const:234:8"
          ]
        ]
      ]
    },
    "ordinal": 10,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b629d4",
      "PARAM",
      [
        "storage",
        "002b2653",
        null,
        "string"
      ]
    ],
    [
      "00b629e4",
      "PARAM",
      [
        "storage",
        "002bd234",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b629d4",
      "PARAM",
      [
        "storage",
        "002b25c8",
        null,
        "string"
      ]
    ],
    [
      "00b629e4",
      "PARAM",
      [
        "storage",
        "002bd1a0",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b62754`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b62630.md#insn-00b62754) · [`00b62764`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b62630.md#insn-00b62764) · [`00b62684`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b62630.md#insn-00b62684)
- 新版 [`00b629d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b628b4.md#insn-00b629d8) · [`00b629e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b628b4.md#insn-00b629e8) · [`00b62908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b628b4.md#insn-00b62908)

~~~diff
- 00b62754 ["INT_ADD", "register:40f0:8", ["const:b62754:8", "const:4:8"]]
- 00b62754 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b629d8 ["INT_ADD", "register:40f0:8", ["const:b629d8:8", "const:4:8"]]
+ 00b629d8 ["CALL", null, ["callee:00c5c330:8"]]
- 00b62754 bytes 53e60394
+ 00b629d8 bytes 56e60394
- 00b62764 ["INT_ADD", "register:40f0:8", ["const:b62764:8", "const:4:8"]]
- 00b62764 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b629e8 ["INT_ADD", "register:40f0:8", ["const:b629e8:8", "const:4:8"]]
+ 00b629e8 ["CALL", null, ["callee:00c5c330:8"]]
- 00b62764 bytes 4fe60394
+ 00b629e8 bytes 52e60394
- 00b62684 ["INT_ADD", "register:40f0:8", ["const:b62684:8", "const:4:8"]]
- 00b62684 ["CALL", null, ["callee:00c5c130:8"]]
+ 00b62908 ["INT_ADD", "register:40f0:8", ["const:b62908:8", "const:4:8"]]
+ 00b62908 ["CALL", null, ["callee:00c5c130:8"]]
- 00b62684 bytes 07e60394
+ 00b62908 bytes 0ae60394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c488d9040295dbbce74403135ea8d340"></a>

### [`00b627e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b627e4.md) → [`00b62a68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62a68.md) FUN_00b62a68

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00b62630`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b62630.md) [`00b639a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b63/00b639a8.md) · 呼出先 15件 [`00b63984`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b63/00b63984.md) [`00b6399c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b63/00b6399c.md) [`00b639a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b63/00b639a8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 2件 [`00b628b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b628b4.md) [`00b63c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63c2c.md) · 呼出先 15件 [`00b63c08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63c08.md) [`00b63c20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63c20.md) [`00b63c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63c2c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.83% / 新版 96.83%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00b62b84",
      "incomplete_value": false,
      "site": "00b62b84",
      "value": [
        "leaf",
        "const:b63c2c:8"
      ]
    },
    "old": {
      "definition_site": "00b62900",
      "incomplete_value": false,
      "site": "00b62900",
      "value": [
        "leaf",
        "const:b639a8:8"
      ]
    },
    "ordinal": 8,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b62b40",
      "incomplete_value": false,
      "site": "00b62b44",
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
            "const:180:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b628bc",
      "incomplete_value": false,
      "site": "00b628c0",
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
            "const:20b:8"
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
      "definition_site": "00b62b9c",
      "incomplete_value": true,
      "site": "00b62bb4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b10:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b62918",
      "incomplete_value": true,
      "site": "00b62930",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:880:8"
              ]
            ]
          ]
        ]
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
      "00b62b40",
      "PARAM",
      [
        "storage",
        "002ae20b",
        null,
        "string"
      ]
    ],
    [
      "00b62b84",
      "DATA",
      [
        "storage",
        "00b639a8",
        null,
        null
      ]
    ],
    [
      "00b62b9c",
      "READ",
      [
        "storage",
        "00c9c880",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b62b40",
      "PARAM",
      [
        "storage",
        "002ae180",
        null,
        "string"
      ]
    ],
    [
      "00b62b84",
      "DATA",
      [
        "storage",
        "00b63c2c",
        null,
        null
      ]
    ],
    [
      "00b62b9c",
      "READ",
      [
        "storage",
        "00c9cb10",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b628c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b627e4.md#insn-00b628c0) · [`00b62930`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b627e4.md#insn-00b62930) · [`00b62824`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b627e4.md#insn-00b62824)
- 新版 [`00b62b44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62a68.md#insn-00b62b44) · [`00b62bb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62a68.md#insn-00b62bb4) · [`00b62aa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62a68.md#insn-00b62aa8)

~~~diff
- 00b628c0 ["INT_ADD", "register:40f0:8", ["const:b628c0:8", "const:4:8"]]
- 00b628c0 ["CALL", null, ["callee:00c5c110:8"]]
+ 00b62b44 ["INT_ADD", "register:40f0:8", ["const:b62b44:8", "const:4:8"]]
+ 00b62b44 ["CALL", null, ["callee:00c5c110:8"]]
- 00b628c0 bytes 70e50394
+ 00b62b44 bytes 73e50394
- 00b62930 ["COPY", "register:0:8", ["register:4048:8"]]
- 00b62930 ["INT_ADD", "register:40f0:8", ["const:b62930:8", "const:4:8"]]
- 00b62930 ["CALLIND", null, ["register:0:8"]]
+ 00b62bb4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00b62bb4 ["INT_ADD", "register:40f0:8", ["const:b62bb4:8", "const:4:8"]]
+ 00b62bb4 ["CALLIND", null, ["register:0:8"]]
- 00b62930 bytes 20013fd6
+ 00b62bb4 bytes 20013fd6
- 00b62824 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b62824 ["INT_ADD", "register:40f0:8", ["const:b62824:8", "const:4:8"]]
- 00b62824 ["CALLIND", null, ["register:0:8"]]
+ 00b62aa8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b62aa8 ["INT_ADD", "register:40f0:8", ["const:b62aa8:8", "const:4:8"]]
+ 00b62aa8 ["CALLIND", null, ["register:0:8"]]
- 00b62824 bytes 00013fd6
+ 00b62aa8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d881815bb5354338276e8844dc253c29"></a>

### [`00b62e30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b62e30.md) → [`00b630b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b630b4.md) _ZN8firebase11AppCallback16SetEnabledByNameEPKcb

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 10件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 0件  · 呼出先 10件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition

命令の説明率　旧版 94.79% / 新版 94.79%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b63108",
      "incomplete_value": true,
      "site": "00b63108",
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
      "definition_site": "00b62e84",
      "incomplete_value": true,
      "site": "00b62e84",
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
    "new": {
      "definition_site": "00b630f4",
      "incomplete_value": true,
      "site": "00b630f8",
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
      "definition_site": "00b62e70",
      "incomplete_value": true,
      "site": "00b62e74",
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
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b631c8",
      "incomplete_value": true,
      "site": "00b631d4",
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
            "const:369:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b62f44",
      "incomplete_value": true,
      "site": "00b62f50",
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
            "const:3f4:8"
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
      "00b630ec",
      "READ",
      [
        "storage",
        "00c9c860",
        null,
        "pointer"
      ]
    ],
    [
      "00b630f0",
      "READ",
      [
        "storage",
        "011270f0",
        "_ZN8firebase11AppCallback16callbacks_mutex_E",
        "undefined8"
      ]
    ],
    [
      "00b63100",
      "READ",
      [
        "storage",
        "00c9c858",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b630ec",
      "READ",
      [
        "storage",
        "00c9caf0",
        null,
        "pointer"
      ]
    ],
    [
      "00b630f0",
      "READ",
      [
        "storage",
        "01127370",
        "_ZN8firebase11AppCallback16callbacks_mutex_E",
        "undefined8"
      ]
    ],
    [
      "00b63100",
      "READ",
      [
        "storage",
        "00c9cae8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b62e74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b62e30.md#insn-00b62e74) · [`00b62f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b62e30.md#insn-00b62f50) · [`00b62f6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b62e30.md#insn-00b62f6c)
- 新版 [`00b630f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b630b4.md#insn-00b630f8) · [`00b631d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b630b4.md#insn-00b631d4) · [`00b631f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b630b4.md#insn-00b631f0)

~~~diff
- 00b62e74 ["INT_ADD", "register:40f0:8", ["const:b62e74:8", "const:4:8"]]
- 00b62e74 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b630f8 ["INT_ADD", "register:40f0:8", ["const:b630f8:8", "const:4:8"]]
+ 00b630f8 ["CALL", null, ["callee:00c5bd30:8"]]
- 00b62e74 bytes 0be30394
+ 00b630f8 bytes 0ee30394
- 00b62f50 ["INT_ADD", "register:40f0:8", ["const:b62f50:8", "const:4:8"]]
- 00b62f50 ["CALL", null, ["callee:00c5c460:8"]]
+ 00b631d4 ["INT_ADD", "register:40f0:8", ["const:b631d4:8", "const:4:8"]]
+ 00b631d4 ["CALL", null, ["callee:00c5c460:8"]]
- 00b62f50 bytes a0e40394
+ 00b631d4 bytes a3e40394
- 00b62f6c ["INT_ADD", "register:40f0:8", ["const:b62f6c:8", "const:4:8"]]
- 00b62f6c ["CALL", null, ["callee:00c5c460:8"]]
+ 00b631f0 ["INT_ADD", "register:40f0:8", ["const:b631f0:8", "const:4:8"]]
+ 00b631f0 ["CALL", null, ["callee:00c5c460:8"]]
- 00b62f6c bytes 99e40394
+ 00b631f0 bytes 9ce40394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7d2104db9b6f52b93d73bdd0de49acf4"></a>

### [`00b630d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b63/00b630d8.md) → [`00b6335c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b6335c.md) _ZN8firebase11AppCallback11AddCallbackEPS0_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5bc60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bc60.md) · 呼出先 11件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`00c5bef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bef0.md) · 呼出先 11件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition

命令の説明率　旧版 96.82% / 新版 96.82%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 2件, `store_condition` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b63398",
      "incomplete_value": true,
      "site": "00b63398",
      "value": [
        "INT_NOTEQUAL",
        "1",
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
      "definition_site": "00b63114",
      "incomplete_value": true,
      "site": "00b63114",
      "value": [
        "INT_NOTEQUAL",
        "1",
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
    "new": {
      "definition_site": "00b63468",
      "incomplete_value": false,
      "site": "00b6346c",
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
            "const:614:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b631e4",
      "incomplete_value": false,
      "site": "00b631e8",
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
            "const:733:8"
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
      "definition_site": "00b634b8",
      "incomplete_value": false,
      "site": "00b634bc",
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
            "const:65d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b63234",
      "incomplete_value": false,
      "site": "00b63238",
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
            "const:77c:8"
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
      "00b63390",
      "READ",
      [
        "storage",
        "00c9c858",
        null,
        "pointer"
      ]
    ],
    [
      "00b63394",
      "READ",
      [
        "storage",
        "011270e8",
        "_ZN8firebase11AppCallback10callbacks_E",
        "undefined8"
      ]
    ],
    [
      "00b633b8",
      "WRITE",
      [
        "storage",
        "011270e8",
        "_ZN8firebase11AppCallback10callbacks_E",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b63390",
      "READ",
      [
        "storage",
        "00c9cae8",
        null,
        "pointer"
      ]
    ],
    [
      "00b63394",
      "READ",
      [
        "storage",
        "01127368",
        "_ZN8firebase11AppCallback10callbacks_E",
        "undefined8"
      ]
    ],
    [
      "00b633b8",
      "WRITE",
      [
        "storage",
        "01127368",
        "_ZN8firebase11AppCallback10callbacks_E",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b631e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b63/00b630d8.md#insn-00b631e8) · [`00b63238`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b63/00b630d8.md#insn-00b63238) · [`00b6310c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b63/00b630d8.md#insn-00b6310c)
- 新版 [`00b6346c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b6335c.md#insn-00b6346c) · [`00b634bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b6335c.md#insn-00b634bc) · [`00b63390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b6335c.md#insn-00b63390)

~~~diff
- 00b631e8 ["INT_ADD", "register:40f0:8", ["const:b631e8:8", "const:4:8"]]
- 00b631e8 ["CALL", null, ["callee:00c5c110:8"]]
+ 00b6346c ["INT_ADD", "register:40f0:8", ["const:b6346c:8", "const:4:8"]]
+ 00b6346c ["CALL", null, ["callee:00c5c110:8"]]
- 00b631e8 bytes 26e30394
+ 00b6346c bytes 29e30394
- 00b63238 ["INT_ADD", "register:40f0:8", ["const:b63238:8", "const:4:8"]]
- 00b63238 ["CALL", null, ["callee:00c5c460:8"]]
+ 00b634bc ["INT_ADD", "register:40f0:8", ["const:b634bc:8", "const:4:8"]]
+ 00b634bc ["CALL", null, ["callee:00c5c460:8"]]
- 00b63238 bytes e6e30394
+ 00b634bc bytes e9e30394
- 00b6310c ["INT_ADD", "tmp:0:8", ["register:40c8:8", "const:858:8"]]
- 00b6310c ["LOAD", "register:40c8:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b63390 ["INT_ADD", "tmp:0:8", ["register:40c8:8", "const:ae8:8"]]
+ 00b63390 ["LOAD", "register:40c8:8", ["const:1b1:8", "tmp:0:8"]]
- 00b6310c bytes 392f44f9
+ 00b63390 bytes 397745f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8bde3915301eabfa783af20086a4545a"></a>

### [`00b63840`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b63/00b63840.md) → [`00b63ac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63ac4.md) _ZN8firebase19CreateApiIdentifierEPKcPv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5ce00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5ce00.md) · 呼出先 2件 [`00b638e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b63/00b638e0.md) [`00c59690`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59690.md)
- 新版 呼出元 1件 [`00c5d090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d090.md) · 呼出先 2件 [`00b63b64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63b64.md) [`00c59920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59920.md)

変更の種類 constant, operands_and_dependencies, store_destination

命令の説明率　旧版 97.50% / 新版 97.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b63b10",
      "incomplete_value": true,
      "site": "00b63b10",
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
            "const:388:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b6388c",
      "incomplete_value": true,
      "site": "00b6388c",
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
            "const:108:8"
          ]
        ]
      ]
    },
    "ordinal": 10,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b63ae0",
      "READ",
      [
        "storage",
        "01127108",
        null,
        "undefined4"
      ]
    ],
    [
      "00b63b10",
      "WRITE",
      [
        "storage",
        "01127108",
        null,
        "undefined4"
      ]
    ]
  ],
  "added": [
    [
      "00b63ae0",
      "READ",
      [
        "storage",
        "01127388",
        null,
        "undefined4"
      ]
    ],
    [
      "00b63b10",
      "WRITE",
      [
        "storage",
        "01127388",
        null,
        "undefined4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b6388c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b63/00b63840.md#insn-00b6388c) · [`00b6385c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b63/00b63840.md#insn-00b6385c) · [`00b63890`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b63/00b63840.md#insn-00b63890)
- 新版 [`00b63b10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63ac4.md#insn-00b63b10) · [`00b63ae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63ac4.md#insn-00b63ae0) · [`00b63b14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63ac4.md#insn-00b63b14)

~~~diff
- 00b6388c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:108:8"]]
- 00b6388c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:4"]]
+ 00b63b10 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:388:8"]]
+ 00b63b10 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:4"]]
- 00b6388c bytes 090901b9
+ 00b63b10 bytes 098903b9
- 00b6385c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:108:8"]]
- 00b6385c ["LOAD", "tmp:1:4", ["const:1b1:8", "tmp:0:8"]]
- 00b6385c ["INT_ZEXT", "register:40b0:8", ["tmp:1:4"]]
+ 00b63ae0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:388:8"]]
+ 00b63ae0 ["LOAD", "tmp:1:4", ["const:1b1:8", "tmp:0:8"]]
+ 00b63ae0 ["INT_ZEXT", "register:40b0:8", ["tmp:1:4"]]
- 00b6385c bytes 160941b9
+ 00b63ae0 bytes 168943b9
- 00b63890 ["INT_ADD", "register:40f0:8", ["const:b63890:8", "const:4:8"]]
- 00b63890 ["CALL", null, ["callee:00b63b64:8"]]
+ 00b63b14 ["INT_ADD", "register:40f0:8", ["const:b63b14:8", "const:4:8"]]
+ 00b63b14 ["CALL", null, ["callee:00b63b64:8"]]
- 00b63890 bytes 14000094
+ 00b63b14 bytes 14000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c7b0a006baa321a8b552200dd3fa85b2"></a>

### [`00b639a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b63/00b639a8.md) → [`00b63c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63c2c.md) FUN_00b63c2c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00b627e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b627e4.md) · 呼出先 12件 [`00b627e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b627e4.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bb30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bb30.md)
- 新版 呼出元 1件 [`00b62a68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62a68.md) · 呼出先 12件 [`00b62a68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62a68.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.53% / 新版 97.53%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b63cbc",
      "incomplete_value": false,
      "site": "00b63cc0",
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
            "const:1b1:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b63a38",
      "incomplete_value": false,
      "site": "00b63a3c",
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
            "const:23c:8"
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
      "definition_site": "00b63cf0",
      "incomplete_value": false,
      "site": "00b63cf4",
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
            "const:37f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b63a6c",
      "incomplete_value": false,
      "site": "00b63a70",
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
            "const:40a:8"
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
      "00b63cbc",
      "PARAM",
      [
        "storage",
        "002ae23c",
        null,
        "string"
      ]
    ],
    [
      "00b63cf0",
      "PARAM",
      [
        "storage",
        "002af40a",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b63cbc",
      "PARAM",
      [
        "storage",
        "002ae1b1",
        null,
        "string"
      ]
    ],
    [
      "00b63cf0",
      "PARAM",
      [
        "storage",
        "002af37f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b63a3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b63/00b639a8.md#insn-00b63a3c) · [`00b63a70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b63/00b639a8.md#insn-00b63a70) · [`00b639d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b63/00b639a8.md#insn-00b639d4)
- 新版 [`00b63cc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63c2c.md#insn-00b63cc0) · [`00b63cf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63c2c.md#insn-00b63cf4) · [`00b63c58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b63/00b63c2c.md#insn-00b63c58)

~~~diff
- 00b63a3c ["INT_ADD", "register:40f0:8", ["const:b63a3c:8", "const:4:8"]]
- 00b63a3c ["CALL", null, ["callee:00c5c310:8"]]
+ 00b63cc0 ["INT_ADD", "register:40f0:8", ["const:b63cc0:8", "const:4:8"]]
+ 00b63cc0 ["CALL", null, ["callee:00c5c310:8"]]
- 00b63a3c bytes 91e10394
+ 00b63cc0 bytes 94e10394
- 00b63a70 ["INT_ADD", "register:40f0:8", ["const:b63a70:8", "const:4:8"]]
- 00b63a70 ["CALL", null, ["callee:00c5bfd0:8"]]
+ 00b63cf4 ["INT_ADD", "register:40f0:8", ["const:b63cf4:8", "const:4:8"]]
+ 00b63cf4 ["CALL", null, ["callee:00c5bfd0:8"]]
- 00b63a70 bytes b4e00394
+ 00b63cf4 bytes b7e00394
- 00b639d4 ["INT_ADD", "register:40f0:8", ["const:b639d4:8", "const:4:8"]]
- 00b639d4 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b63c58 ["INT_ADD", "register:40f0:8", ["const:b63c58:8", "const:4:8"]]
+ 00b63c58 ["CALL", null, ["callee:00c5bd30:8"]]
- 00b639d4 bytes 33e00394
+ 00b63c58 bytes 36e00394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-33a7cc1395475bb9d87d20f2660350e7"></a>

### [`00b63fd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b63/00b63fd0.md) → [`00b64254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b64254.md) _ZN8firebase7VariantaSERKS0_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5b990`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b990.md) · 呼出先 11件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5b8d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b8d0.md) [`00c5bd40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd40.md) [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 1件 [`00c5bc20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bc20.md) · 呼出先 11件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 87.08% / 新版 87.08%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 17件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b642c8",
      "incomplete_value": false,
      "site": "00b642cc",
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
            "const:1e1:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b64044",
      "incomplete_value": false,
      "site": "00b64048",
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
            "const:26c:8"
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
      "definition_site": "00b642e4",
      "incomplete_value": false,
      "site": "00b642f0",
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
            "const:3a7:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b64060",
      "incomplete_value": false,
      "site": "00b6406c",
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
            "const:432:8"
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
      "definition_site": "00b642e8",
      "incomplete_value": true,
      "site": "00b642f0",
      "value": [
        "LOAD",
        "8",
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
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b64064",
      "incomplete_value": true,
      "site": "00b6406c",
      "value": [
        "LOAD",
        "8",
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
              "INT_LEFT"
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
      "00b642ac",
      "DATA",
      [
        "storage",
        "0030bc89",
        "switchD_00b64030::switchdataD_0030bc89",
        "byte"
      ]
    ],
    [
      "00b642c8",
      "PARAM",
      [
        "storage",
        "002ae26c",
        null,
        "string"
      ]
    ],
    [
      "00b642d8",
      "READ",
      [
        "storage",
        "00c9c890",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b642ac",
      "DATA",
      [
        "storage",
        "0030bc89",
        "switchD_00b642b4::switchdataD_0030bc89",
        "byte"
      ]
    ],
    [
      "00b642c8",
      "PARAM",
      [
        "storage",
        "002ae1e1",
        null,
        "string"
      ]
    ],
    [
      "00b642d8",
      "READ",
      [
        "storage",
        "00c9cb20",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b64048`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b63/00b63fd0.md#insn-00b64048) · [`00b6406c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b63/00b63fd0.md#insn-00b6406c) · [`00b640c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b63/00b63fd0.md#insn-00b640c0)
- 新版 [`00b642cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b64254.md#insn-00b642cc) · [`00b642f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b64254.md#insn-00b642f0) · [`00b64344`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b64254.md#insn-00b64344)

~~~diff
- 00b64048 ["INT_ADD", "register:40f0:8", ["const:b64048:8", "const:4:8"]]
- 00b64048 ["CALL", null, ["callee:00c5bfd0:8"]]
+ 00b642cc ["INT_ADD", "register:40f0:8", ["const:b642cc:8", "const:4:8"]]
+ 00b642cc ["CALL", null, ["callee:00c5bfd0:8"]]
- 00b64048 bytes 3edf0394
+ 00b642cc bytes 41df0394
- 00b6406c ["INT_ADD", "register:40f0:8", ["const:b6406c:8", "const:4:8"]]
- 00b6406c ["CALL", null, ["callee:00c5c330:8"]]
+ 00b642f0 ["INT_ADD", "register:40f0:8", ["const:b642f0:8", "const:4:8"]]
+ 00b642f0 ["CALL", null, ["callee:00c5c330:8"]]
- 00b6406c bytes 0de00394
+ 00b642f0 bytes 10e00394
- 00b640c0 ["INT_ADD", "register:40f0:8", ["const:b640c0:8", "const:4:8"]]
- 00b640c0 ["CALL", null, ["callee:00c5bfd0:8"]]
+ 00b64344 ["INT_ADD", "register:40f0:8", ["const:b64344:8", "const:4:8"]]
+ 00b64344 ["CALL", null, ["callee:00c5bfd0:8"]]
- 00b640c0 bytes 20df0394
+ 00b64344 bytes 23df0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4bebb20ce1022f6e94d7485485a7342c"></a>

### [`00b64314`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b64/00b64314.md) → [`00b64598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b64598.md) _ZN8firebase7Variant5ClearENS0_4TypeE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 2件 [`00b64314`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b64/00b64314.md) [`00c5b8d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b8d0.md) · 呼出先 6件 [`00b64314`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b64/00b64314.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md) [`00c5cec0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cec0.md)
- 新版 呼出元 2件 [`00b64598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b64598.md) [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md) · 呼出先 6件 [`00b64598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b64598.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5d150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d150.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.86% / 新版 98.86%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00b647f4",
      "incomplete_value": false,
      "site": "00b647f8",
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
      "definition_site": "00b64570",
      "incomplete_value": false,
      "site": "00b64574",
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
    "ordinal": 36,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b645d0",
      "DATA",
      [
        "storage",
        "0030bc94",
        "switchD_00b64354::switchdataD_0030bc94",
        "byte"
      ]
    ],
    [
      "00b64790",
      "DATA",
      [
        "storage",
        "0030bc9f",
        "switchD_00b64514::switchdataD_0030bc9f",
        "byte"
      ]
    ],
    [
      "00b647f8",
      "DATA",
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
      "00b645d0",
      "DATA",
      [
        "storage",
        "0030bc94",
        "switchD_00b645d8::switchdataD_0030bc94",
        "byte"
      ]
    ],
    [
      "00b64790",
      "DATA",
      [
        "storage",
        "0030bc9f",
        "switchD_00b64798::switchdataD_0030bc9f",
        "byte"
      ]
    ],
    [
      "00b647f8",
      "DATA",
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

- 旧版 [`00b64348`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b64/00b64314.md#insn-00b64348) · [`00b643d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b64/00b64314.md#insn-00b643d0) · [`00b64400`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b64/00b64314.md#insn-00b64400)
- 新版 [`00b645cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b64598.md#insn-00b645cc) · [`00b64654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b64598.md#insn-00b64654) · [`00b64684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b64598.md#insn-00b64684)

~~~diff
- 00b64348 ["COPY", "register:4050:8", ["const:b64358:8"]]
+ 00b645cc ["COPY", "register:4050:8", ["const:b645dc:8"]]
- 00b64348 bytes 8a000010
+ 00b645cc bytes 8a000010
- 00b643d0 ["INT_ADD", "register:40f0:8", ["const:b643d0:8", "const:4:8"]]
- 00b643d0 ["CALL", null, ["local:b0:8"]]
+ 00b64654 ["INT_ADD", "register:40f0:8", ["const:b64654:8", "const:4:8"]]
+ 00b64654 ["CALL", null, ["local:b0:8"]]
- 00b643d0 bytes d1ffff97
+ 00b64654 bytes d1ffff97
- 00b64400 ["INT_ADD", "register:40f0:8", ["const:b64400:8", "const:4:8"]]
- 00b64400 ["CALL", null, ["callee:00c5d150:8"]]
+ 00b64684 ["INT_ADD", "register:40f0:8", ["const:b64684:8", "const:4:8"]]
+ 00b64684 ["CALL", null, ["callee:00c5d150:8"]]
- 00b64400 bytes b0e20394
+ 00b64684 bytes b3e20394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ac3b1299c28efd5ac2b51d923a543434"></a>

### [`00b646d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b64/00b646d0.md) → [`00b64954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b64954.md) _ZN8firebase7Variant16set_mutable_blobEPKvm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5ce70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5ce70.md) · 呼出先 5件 [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5b8d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b8d0.md) [`00c5bd40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd40.md) [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md) [`00c5cef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cef0.md)
- 新版 呼出元 1件 [`00c5d100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d100.md) · 呼出先 5件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5d180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d180.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 86.49% / 新版 86.49%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b649b0",
      "incomplete_value": false,
      "site": "00b649b4",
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
            "const:e2f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b6472c",
      "incomplete_value": false,
      "site": "00b64730",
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
            "const:ed2:8"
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
      "definition_site": "00b649c8",
      "incomplete_value": false,
      "site": "00b649d0",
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
            "const:199:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b64744",
      "incomplete_value": false,
      "site": "00b6474c",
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
            "const:2b1:8"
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
      "definition_site": "00b649cc",
      "incomplete_value": true,
      "site": "00b649d0",
      "value": [
        "LOAD",
        "8",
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
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b64748",
      "incomplete_value": true,
      "site": "00b6474c",
      "value": [
        "LOAD",
        "8",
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
              "INT_LEFT"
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
      "00b649b0",
      "PARAM",
      [
        "storage",
        "002bbed2",
        null,
        "string"
      ]
    ],
    [
      "00b649c0",
      "READ",
      [
        "storage",
        "00c9c890",
        null,
        "pointer"
      ]
    ],
    [
      "00b649c8",
      "PARAM",
      [
        "storage",
        "002a72b1",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b649b0",
      "PARAM",
      [
        "storage",
        "002bbe2f",
        null,
        "string"
      ]
    ],
    [
      "00b649c0",
      "READ",
      [
        "storage",
        "00c9cb20",
        null,
        "pointer"
      ]
    ],
    [
      "00b649c8",
      "PARAM",
      [
        "storage",
        "002a7199",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b64730`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b64/00b646d0.md#insn-00b64730) · [`00b6474c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b64/00b646d0.md#insn-00b6474c) · [`00b646f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b64/00b646d0.md#insn-00b646f0)
- 新版 [`00b649b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b64954.md#insn-00b649b4) · [`00b649d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b64954.md#insn-00b649d0) · [`00b64974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b64954.md#insn-00b64974)

~~~diff
- 00b64730 ["INT_ADD", "register:40f0:8", ["const:b64730:8", "const:4:8"]]
- 00b64730 ["CALL", null, ["callee:00c5bfd0:8"]]
+ 00b649b4 ["INT_ADD", "register:40f0:8", ["const:b649b4:8", "const:4:8"]]
+ 00b649b4 ["CALL", null, ["callee:00c5bfd0:8"]]
- 00b64730 bytes 84dd0394
+ 00b649b4 bytes 87dd0394
- 00b6474c ["INT_ADD", "register:40f0:8", ["const:b6474c:8", "const:4:8"]]
- 00b6474c ["CALL", null, ["callee:00c5c330:8"]]
+ 00b649d0 ["INT_ADD", "register:40f0:8", ["const:b649d0:8", "const:4:8"]]
+ 00b649d0 ["CALL", null, ["callee:00c5c330:8"]]
- 00b6474c bytes 55de0394
+ 00b649d0 bytes 58de0394
- 00b646f0 ["INT_ADD", "register:40f0:8", ["const:b646f0:8", "const:4:8"]]
- 00b646f0 ["CALL", null, ["callee:00c5d180:8"]]
+ 00b64974 ["INT_ADD", "register:40f0:8", ["const:b64974:8", "const:4:8"]]
+ 00b64974 ["CALL", null, ["callee:00c5d180:8"]]
- 00b646f0 bytes 00e20394
+ 00b64974 bytes 03e20394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-856debfd146972c9e20d2a3500c56768"></a>

### [`00b64764`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b64/00b64764.md) → [`00b649e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b649e8.md) _ZN8firebase7VariantaSEOS0_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5b8e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b8e0.md) · 呼出先 3件 [`00c5b8d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b8d0.md) [`00c5bd40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd40.md) [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 1件 [`00c5bb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb70.md) · 呼出先 3件 [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 92.86% / 新版 92.86%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b64a94",
      "incomplete_value": false,
      "site": "00b64a98",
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
            "const:e2f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b64810",
      "incomplete_value": false,
      "site": "00b64814",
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
            "const:ed2:8"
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
      "definition_site": "00b64aac",
      "incomplete_value": false,
      "site": "00b64ab4",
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
            "const:199:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b64828",
      "incomplete_value": false,
      "site": "00b64830",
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
            "const:2b1:8"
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
      "definition_site": "00b64ab0",
      "incomplete_value": true,
      "site": "00b64ab4",
      "value": [
        "LOAD",
        "8",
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
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b6482c",
      "incomplete_value": true,
      "site": "00b64830",
      "value": [
        "LOAD",
        "8",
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
              "INT_LEFT"
            ]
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
      "00b64a3c",
      "DATA",
      [
        "storage",
        "0030bcaa",
        "switchD_00b647c0::switchdataD_0030bcaa",
        "byte"
      ]
    ],
    [
      "00b64a94",
      "PARAM",
      [
        "storage",
        "002bbed2",
        null,
        "string"
      ]
    ],
    [
      "00b64aa4",
      "READ",
      [
        "storage",
        "00c9c890",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b64a3c",
      "DATA",
      [
        "storage",
        "0030bcaa",
        "switchD_00b64a44::switchdataD_0030bcaa",
        "byte"
      ]
    ],
    [
      "00b64a94",
      "PARAM",
      [
        "storage",
        "002bbe2f",
        null,
        "string"
      ]
    ],
    [
      "00b64aa4",
      "READ",
      [
        "storage",
        "00c9cb20",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b64814`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b64/00b64764.md#insn-00b64814) · [`00b64830`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b64/00b64764.md#insn-00b64830) · [`00b6478c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b64/00b64764.md#insn-00b6478c)
- 新版 [`00b64a98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b649e8.md#insn-00b64a98) · [`00b64ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b649e8.md#insn-00b64ab4) · [`00b64a10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b649e8.md#insn-00b64a10)

~~~diff
- 00b64814 ["INT_ADD", "register:40f0:8", ["const:b64814:8", "const:4:8"]]
- 00b64814 ["CALL", null, ["callee:00c5bfd0:8"]]
+ 00b64a98 ["INT_ADD", "register:40f0:8", ["const:b64a98:8", "const:4:8"]]
+ 00b64a98 ["CALL", null, ["callee:00c5bfd0:8"]]
- 00b64814 bytes 4bdd0394
+ 00b64a98 bytes 4edd0394
- 00b64830 ["INT_ADD", "register:40f0:8", ["const:b64830:8", "const:4:8"]]
- 00b64830 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b64ab4 ["INT_ADD", "register:40f0:8", ["const:b64ab4:8", "const:4:8"]]
+ 00b64ab4 ["CALL", null, ["callee:00c5c330:8"]]
- 00b64830 bytes 1cde0394
+ 00b64ab4 bytes 1fde0394
- 00b6478c ["INT_ADD", "register:40f0:8", ["const:b6478c:8", "const:4:8"]]
- 00b6478c ["CALL", null, ["callee:00c5bb60:8"]]
+ 00b64a10 ["INT_ADD", "register:40f0:8", ["const:b64a10:8", "const:4:8"]]
+ 00b64a10 ["CALL", null, ["callee:00c5bb60:8"]]
- 00b6478c bytes 51dc0394
+ 00b64a10 bytes 54dc0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9192860490217a217a82edb121f260e1"></a>

### [`00b6487c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b64/00b6487c.md) → [`00b64b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b64b00.md) _ZNK8firebase7VarianteqERKS0_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 2件 [`00b6487c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b64/00b6487c.md) [`00c5ce90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5ce90.md) · 呼出先 5件 [`00b6487c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b64/00b6487c.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md) [`00c5bd40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd40.md) [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md) [`00c5c8f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c8f0.md)
- 新版 呼出元 2件 [`00b64b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b64b00.md) [`00c5d120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d120.md) · 呼出先 5件 [`00b64b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b64b00.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5cb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb80.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 87.18% / 新版 87.18%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 28件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b64c08",
      "incomplete_value": false,
      "site": "00b64c0c",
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
            "const:e2f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b64984",
      "incomplete_value": false,
      "site": "00b64988",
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
            "const:ed2:8"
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
      "definition_site": "00b64c18",
      "incomplete_value": false,
      "site": "00b64c20",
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
            "const:199:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b64994",
      "incomplete_value": false,
      "site": "00b6499c",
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
            "const:2b1:8"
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
      "definition_site": "00b64c3c",
      "incomplete_value": false,
      "site": "00b64c40",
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
            "const:e2f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b649b8",
      "incomplete_value": false,
      "site": "00b649bc",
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
            "const:ed2:8"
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
      "00b64b98",
      "DATA",
      [
        "storage",
        "0030bcb5",
        "switchD_00b64920::switchdataD_0030bcb5",
        "byte"
      ]
    ],
    [
      "00b64bf4",
      "READ",
      [
        "storage",
        "00c9c890",
        null,
        "pointer"
      ]
    ],
    [
      "00b64c08",
      "PARAM",
      [
        "storage",
        "002bbed2",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b64b98",
      "DATA",
      [
        "storage",
        "0030bcb5",
        "switchD_00b64ba4::switchdataD_0030bcb5",
        "byte"
      ]
    ],
    [
      "00b64bf4",
      "READ",
      [
        "storage",
        "00c9cb20",
        null,
        "pointer"
      ]
    ],
    [
      "00b64c08",
      "PARAM",
      [
        "storage",
        "002bbe2f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b64988`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b64/00b6487c.md#insn-00b64988) · [`00b6499c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b64/00b6487c.md#insn-00b6499c) · [`00b649b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b64/00b6487c.md#insn-00b649b8)
- 新版 [`00b64c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b64b00.md#insn-00b64c0c) · [`00b64c20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b64b00.md#insn-00b64c20) · [`00b64c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b64/00b64b00.md#insn-00b64c3c)

~~~diff
- 00b64988 ["INT_ADD", "register:40f0:8", ["const:b64988:8", "const:4:8"]]
- 00b64988 ["CALL", null, ["callee:00c5bfd0:8"]]
+ 00b64c0c ["INT_ADD", "register:40f0:8", ["const:b64c0c:8", "const:4:8"]]
+ 00b64c0c ["CALL", null, ["callee:00c5bfd0:8"]]
- 00b64988 bytes eedc0394
+ 00b64c0c bytes f1dc0394
- 00b6499c ["INT_ADD", "register:40f0:8", ["const:b6499c:8", "const:4:8"]]
- 00b6499c ["CALL", null, ["callee:00c5c330:8"]]
+ 00b64c20 ["INT_ADD", "register:40f0:8", ["const:b64c20:8", "const:4:8"]]
+ 00b64c20 ["CALL", null, ["callee:00c5c330:8"]]
- 00b6499c bytes c1dd0394
+ 00b64c20 bytes c4dd0394
- 00b649b8 ["COPY", "tmp:0:8", ["const:ed2:8"]]
- 00b649b8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b649b8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b649b8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b64c3c ["COPY", "tmp:0:8", ["const:e2f:8"]]
+ 00b64c3c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b64c3c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b64c3c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b649b8 bytes 00483b91
+ 00b64c3c bytes 00bc3891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-834c467702bc249c3f7094d6c588c72d"></a>

### [`00b64df8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b64/00b64df8.md) → [`00b6507c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b6507c.md) _ZNK8firebase7VariantltERKS0_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5c640`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c640.md) · 呼出先 5件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md) [`00c5bd40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd40.md) [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md) [`00c5c8f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c8f0.md) [`00c5ce90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5ce90.md)
- 新版 呼出元 1件 [`00c5c8d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8d0.md) · 呼出先 5件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5cb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb80.md) [`00c5d120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d120.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 89.98% / 新版 89.98%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 38件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b65240",
      "incomplete_value": false,
      "site": "00b65248",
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
            "const:195:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b64fbc",
      "incomplete_value": false,
      "site": "00b64fc4",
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
            "const:2ad:8"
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
      "definition_site": "00b65274",
      "incomplete_value": false,
      "site": "00b6527c",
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
            "const:195:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b64ff0",
      "incomplete_value": false,
      "site": "00b64ff8",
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
            "const:2ad:8"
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
      "definition_site": "00b652b0",
      "incomplete_value": false,
      "site": "00b652b8",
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
            "const:195:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b6502c",
      "incomplete_value": false,
      "site": "00b65034",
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
            "const:2ad:8"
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
      "00b650a0",
      "READ",
      [
        "storage",
        "00c9c890",
        null,
        "pointer"
      ]
    ],
    [
      "00b65150",
      "DATA",
      [
        "storage",
        "0030bcc2",
        "switchD_00b64ed4::switchdataD_0030bcc2",
        "ushort"
      ]
    ],
    [
      "00b6516c",
      "PARAM",
      [
        "storage",
        "002ae26c",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b650a0",
      "READ",
      [
        "storage",
        "00c9cb20",
        null,
        "pointer"
      ]
    ],
    [
      "00b65150",
      "DATA",
      [
        "storage",
        "0030bcc2",
        "switchD_00b65158::switchdataD_0030bcc2",
        "ushort"
      ]
    ],
    [
      "00b6516c",
      "PARAM",
      [
        "storage",
        "002ae1e1",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b64fc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b64/00b64df8.md#insn-00b64fc4) · [`00b64fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b64/00b64df8.md#insn-00b64fe0) · [`00b64ff8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b64/00b64df8.md#insn-00b64ff8)
- 新版 [`00b65248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b6507c.md#insn-00b65248) · [`00b65264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b6507c.md#insn-00b65264) · [`00b6527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b6507c.md#insn-00b6527c)

~~~diff
- 00b64fc4 ["INT_ADD", "register:40f0:8", ["const:b64fc4:8", "const:4:8"]]
- 00b64fc4 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b65248 ["INT_ADD", "register:40f0:8", ["const:b65248:8", "const:4:8"]]
+ 00b65248 ["CALL", null, ["callee:00c5c330:8"]]
- 00b64fc4 bytes 37dc0394
+ 00b65248 bytes 3adc0394
- 00b64fe0 ["INT_ADD", "register:40f0:8", ["const:b64fe0:8", "const:4:8"]]
- 00b64fe0 ["CALL", null, ["callee:00c5bfd0:8"]]
+ 00b65264 ["INT_ADD", "register:40f0:8", ["const:b65264:8", "const:4:8"]]
+ 00b65264 ["CALL", null, ["callee:00c5bfd0:8"]]
- 00b64fe0 bytes 58db0394
+ 00b65264 bytes 5bdb0394
- 00b64ff8 ["INT_ADD", "register:40f0:8", ["const:b64ff8:8", "const:4:8"]]
- 00b64ff8 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b6527c ["INT_ADD", "register:40f0:8", ["const:b6527c:8", "const:4:8"]]
+ 00b6527c ["CALL", null, ["callee:00c5c330:8"]]
- 00b64ff8 bytes 2adc0394
+ 00b6527c bytes 2ddc0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ab3247f260c9d884c8ee86b6640161ef"></a>

### [`00b65664`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b65/00b65664.md) → [`00b658e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b658e8.md) _ZNK8firebase7Variant14assert_is_typeENS0_4TypeE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5bba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bba0.md) · 呼出先 2件 [`00c5bd40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd40.md) [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 1件 [`00c5be30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5be30.md) · 呼出先 2件 [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b65914",
      "incomplete_value": false,
      "site": "00b6591c",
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
            "const:1e1:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b65690",
      "incomplete_value": false,
      "site": "00b65698",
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
            "const:26c:8"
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
      "00b65914",
      "PARAM",
      [
        "storage",
        "002ae26c",
        null,
        "string"
      ]
    ],
    [
      "00b65928",
      "READ",
      [
        "storage",
        "00c9c890",
        null,
        "pointer"
      ]
    ],
    [
      "00b65934",
      "PARAM",
      [
        "storage",
        "002af432",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b65914",
      "PARAM",
      [
        "storage",
        "002ae1e1",
        null,
        "string"
      ]
    ],
    [
      "00b65928",
      "READ",
      [
        "storage",
        "00c9cb20",
        null,
        "pointer"
      ]
    ],
    [
      "00b65934",
      "PARAM",
      [
        "storage",
        "002af3a7",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b65698`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b65/00b65664.md#insn-00b65698) · [`00b65690`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b65/00b65664.md#insn-00b65690) · [`00b656a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b65/00b65664.md#insn-00b656a4)
- 新版 [`00b6591c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b658e8.md#insn-00b6591c) · [`00b65914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b658e8.md#insn-00b65914) · [`00b65928`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b658e8.md#insn-00b65928)

~~~diff
- 00b65698 ["INT_ADD", "register:40f0:8", ["const:b65698:8", "const:4:8"]]
- 00b65698 ["CALL", null, ["callee:00c5bfd0:8"]]
+ 00b6591c ["INT_ADD", "register:40f0:8", ["const:b6591c:8", "const:4:8"]]
+ 00b6591c ["CALL", null, ["callee:00c5bfd0:8"]]
- 00b65698 bytes aad90394
+ 00b6591c bytes add90394
- 00b65690 ["COPY", "tmp:0:8", ["const:26c:8"]]
- 00b65690 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b65690 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b65690 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b65914 ["COPY", "tmp:0:8", ["const:1e1:8"]]
+ 00b65914 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b65914 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b65914 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b65690 bytes 00b00991
+ 00b65914 bytes 00840791
- 00b656a4 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:890:8"]]
- 00b656a4 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b65928 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:b20:8"]]
+ 00b65928 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 00b656a4 bytes 294944f9
+ 00b65928 bytes 299145f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b079bb286b378befcf05737bcf917f24"></a>

### [`00b656c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b65/00b656c4.md) → [`00b65948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b65948.md) _ZNK8firebase7Variant18assert_is_not_typeENS0_4TypeE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bd40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd40.md) [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 90.48% / 新版 90.48%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b65970",
      "incomplete_value": false,
      "site": "00b65978",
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
            "const:1e1:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b656ec",
      "incomplete_value": false,
      "site": "00b656f4",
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
            "const:26c:8"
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
      "00b65970",
      "PARAM",
      [
        "storage",
        "002ae26c",
        null,
        "string"
      ]
    ],
    [
      "00b65980",
      "READ",
      [
        "storage",
        "00c9c890",
        null,
        "pointer"
      ]
    ],
    [
      "00b6598c",
      "PARAM",
      [
        "storage",
        "002a96b6",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b65970",
      "PARAM",
      [
        "storage",
        "002ae1e1",
        null,
        "string"
      ]
    ],
    [
      "00b65980",
      "READ",
      [
        "storage",
        "00c9cb20",
        null,
        "pointer"
      ]
    ],
    [
      "00b6598c",
      "PARAM",
      [
        "storage",
        "002a962b",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b656f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b65/00b656c4.md#insn-00b656f4) · [`00b656ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b65/00b656c4.md#insn-00b656ec) · [`00b656fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b65/00b656c4.md#insn-00b656fc)
- 新版 [`00b65978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b65948.md#insn-00b65978) · [`00b65970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b65948.md#insn-00b65970) · [`00b65980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b65948.md#insn-00b65980)

~~~diff
- 00b656f4 ["INT_ADD", "register:40f0:8", ["const:b656f4:8", "const:4:8"]]
- 00b656f4 ["CALL", null, ["callee:00c5bfd0:8"]]
+ 00b65978 ["INT_ADD", "register:40f0:8", ["const:b65978:8", "const:4:8"]]
+ 00b65978 ["CALL", null, ["callee:00c5bfd0:8"]]
- 00b656f4 bytes 93d90394
+ 00b65978 bytes 96d90394
- 00b656ec ["COPY", "tmp:0:8", ["const:26c:8"]]
- 00b656ec ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b656ec ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b656ec ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b65970 ["COPY", "tmp:0:8", ["const:1e1:8"]]
+ 00b65970 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b65970 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b65970 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b656ec bytes 00b00991
+ 00b65970 bytes 00840791
- 00b656fc ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:890:8"]]
- 00b656fc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b65980 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:b20:8"]]
+ 00b65980 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b656fc bytes 084944f9
+ 00b65980 bytes 089145f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-de1e9ef9f89fe6c892cf27767f1060ee"></a>

### [`00b65784`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b65/00b65784.md) → [`00b65a08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b65a08.md) _ZNK8firebase7Variant14assert_is_blobEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5c630`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c630.md) · 呼出先 2件 [`00c5bd40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd40.md) [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 1件 [`00c5c8c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8c0.md) · 呼出先 2件 [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 78.26% / 新版 78.26%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b65a38",
      "incomplete_value": false,
      "site": "00b65a3c",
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
            "const:e2f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b657b4",
      "incomplete_value": false,
      "site": "00b657b8",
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
            "const:ed2:8"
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
      "00b65a38",
      "PARAM",
      [
        "storage",
        "002bbed2",
        null,
        "string"
      ]
    ],
    [
      "00b65a48",
      "READ",
      [
        "storage",
        "00c9c890",
        null,
        "pointer"
      ]
    ],
    [
      "00b65a54",
      "PARAM",
      [
        "storage",
        "002a72b1",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b65a38",
      "PARAM",
      [
        "storage",
        "002bbe2f",
        null,
        "string"
      ]
    ],
    [
      "00b65a48",
      "READ",
      [
        "storage",
        "00c9cb20",
        null,
        "pointer"
      ]
    ],
    [
      "00b65a54",
      "PARAM",
      [
        "storage",
        "002a7199",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b657b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b65/00b65784.md#insn-00b657b8) · [`00b657b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b65/00b65784.md#insn-00b657b4) · [`00b657c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b65/00b65784.md#insn-00b657c4)
- 新版 [`00b65a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b65a08.md#insn-00b65a3c) · [`00b65a38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b65a08.md#insn-00b65a38) · [`00b65a48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b65a08.md#insn-00b65a48)

~~~diff
- 00b657b8 ["INT_ADD", "register:40f0:8", ["const:b657b8:8", "const:4:8"]]
- 00b657b8 ["CALL", null, ["callee:00c5bfd0:8"]]
+ 00b65a3c ["INT_ADD", "register:40f0:8", ["const:b65a3c:8", "const:4:8"]]
+ 00b65a3c ["CALL", null, ["callee:00c5bfd0:8"]]
- 00b657b8 bytes 62d90394
+ 00b65a3c bytes 65d90394
- 00b657b4 ["COPY", "tmp:0:8", ["const:ed2:8"]]
- 00b657b4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b657b4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b657b4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b65a38 ["COPY", "tmp:0:8", ["const:e2f:8"]]
+ 00b65a38 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b65a38 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b65a38 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b657b4 bytes 00483b91
+ 00b65a38 bytes 00bc3891
- 00b657c4 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:890:8"]]
- 00b657c4 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b65a48 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:b20:8"]]
+ 00b65a48 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 00b657c4 bytes 294944f9
+ 00b65a48 bytes 299145f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4b381354ff810cae152698d1e838f810"></a>

### [`00b657e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b65/00b657e0.md) → [`00b65a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b65a64.md) _ZNK8firebase7Variant8AsStringEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5bbb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bbb0.md) · 呼出先 10件 [`00b65984`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b65/00b65984.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md)
- 新版 呼出元 1件 [`00c5be40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5be40.md) · 呼出先 10件 [`00b65c08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b65c08.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.19% / 新版 96.19%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b65af4",
      "incomplete_value": false,
      "site": "00b65afc",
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
            "const:fd:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b65870",
      "incomplete_value": false,
      "site": "00b65878",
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
            "const:188:8"
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 4
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b65b28",
      "incomplete_value": false,
      "site": "00b65b30",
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
            "const:65d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b658a4",
      "incomplete_value": false,
      "site": "00b658ac",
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
            "const:6e8:8"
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
      "00b65aa8",
      "DATA",
      [
        "storage",
        "0030bcd8",
        "switchD_00b65830::switchdataD_0030bcd8",
        "byte"
      ]
    ],
    [
      "00b65af4",
      "PARAM",
      [
        "storage",
        "002ad188",
        null,
        null
      ]
    ],
    [
      "00b65b28",
      "PARAM",
      [
        "storage",
        "002a96e8",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b65aa8",
      "DATA",
      [
        "storage",
        "0030bcd8",
        "switchD_00b65ab4::switchdataD_0030bcd8",
        "byte"
      ]
    ],
    [
      "00b65af4",
      "PARAM",
      [
        "storage",
        "002ad0fd",
        null,
        null
      ]
    ],
    [
      "00b65b28",
      "PARAM",
      [
        "storage",
        "002a965d",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b65878`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b65/00b657e0.md#insn-00b65878) · [`00b658ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b65/00b657e0.md#insn-00b658ac) · [`00b65820`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b65/00b657e0.md#insn-00b65820)
- 新版 [`00b65afc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b65a64.md#insn-00b65afc) · [`00b65b30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b65a64.md#insn-00b65b30) · [`00b65aa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b65a64.md#insn-00b65aa4)

~~~diff
- 00b65878 ["INT_ADD", "register:40f0:8", ["const:b65878:8", "const:4:8"]]
- 00b65878 ["CALL", null, ["callee:00b65c08:8"]]
+ 00b65afc ["INT_ADD", "register:40f0:8", ["const:b65afc:8", "const:4:8"]]
+ 00b65afc ["CALL", null, ["callee:00b65c08:8"]]
- 00b65878 bytes 43000094
+ 00b65afc bytes 43000094
- 00b658ac ["INT_ADD", "register:40f0:8", ["const:b658ac:8", "const:4:8"]]
- 00b658ac ["CALL", null, ["callee:00b65c08:8"]]
+ 00b65b30 ["INT_ADD", "register:40f0:8", ["const:b65b30:8", "const:4:8"]]
+ 00b65b30 ["CALL", null, ["callee:00b65c08:8"]]
- 00b658ac bytes 36000094
+ 00b65b30 bytes 36000094
- 00b65820 ["COPY", "register:4050:8", ["const:b65834:8"]]
+ 00b65aa4 ["COPY", "register:4050:8", ["const:b65ab8:8"]]
- 00b65820 bytes aa000010
+ 00b65aa4 bytes aa000010
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f76db78d3adc5692e4daf092548cec75"></a>

### [`00b65c08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b65/00b65c08.md) → [`00b65e8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b65e8c.md) _ZNK8firebase7Variant6AsBoolEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5b8d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b8d0.md) [`00c5ce90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5ce90.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md) [`00c5d120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d120.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.69% / 新版 98.69%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00b65fb4",
      "incomplete_value": false,
      "site": "00b65fc0",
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
      "definition_site": "00b65d30",
      "incomplete_value": false,
      "site": "00b65d3c",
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
      "00b65fc0",
      "DATA",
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
      "00b65fc0",
      "DATA",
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

- 旧版 [`00b65c3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b65/00b65c08.md#insn-00b65c3c) · [`00b65c50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b65/00b65c08.md#insn-00b65c50) · [`00b65c60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b65/00b65c08.md#insn-00b65c60)
- 新版 [`00b65ec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b65e8c.md#insn-00b65ec0) · [`00b65ed4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b65e8c.md#insn-00b65ed4) · [`00b65ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b65/00b65e8c.md#insn-00b65ee4)

~~~diff
- 00b65c3c ["INT_ADD", "register:40f0:8", ["const:b65c3c:8", "const:4:8"]]
- 00b65c3c ["CALL", null, ["callee:00c5d120:8"]]
+ 00b65ec0 ["INT_ADD", "register:40f0:8", ["const:b65ec0:8", "const:4:8"]]
+ 00b65ec0 ["CALL", null, ["callee:00c5d120:8"]]
- 00b65c3c bytes 95dc0394
+ 00b65ec0 bytes 98dc0394
- 00b65c50 ["INT_ADD", "register:40f0:8", ["const:b65c50:8", "const:4:8"]]
- 00b65c50 ["CALL", null, ["callee:00c5bb60:8"]]
+ 00b65ed4 ["INT_ADD", "register:40f0:8", ["const:b65ed4:8", "const:4:8"]]
+ 00b65ed4 ["CALL", null, ["callee:00c5bb60:8"]]
- 00b65c50 bytes 20d70394
+ 00b65ed4 bytes 23d70394
- 00b65c60 ["INT_ADD", "register:40f0:8", ["const:b65c60:8", "const:4:8"]]
- 00b65c60 ["CALL", null, ["callee:00c5d120:8"]]
+ 00b65ee4 ["INT_ADD", "register:40f0:8", ["const:b65ee4:8", "const:4:8"]]
+ 00b65ee4 ["CALL", null, ["callee:00c5d120:8"]]
- 00b65c60 bytes 8cdc0394
+ 00b65ee4 bytes 8fdc0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c5341fbe40e7f26d61b13b601da30912"></a>

### [`00b65e6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b65/00b65e6c.md) → [`00b660f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b660f0.md) _ZN8firebase7Variant8TypeNameENS0_4TypeE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5c090`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c090.md) · 呼出先 1件 [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 1件 [`00c5c320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c320.md) · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate, store_destination

命令の説明率　旧版 92.00% / 新版 92.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b6611c",
      "incomplete_value": true,
      "site": "00b6611c",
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
            "const:38c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b65e98",
      "incomplete_value": true,
      "site": "00b65e98",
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
            "const:10c:8"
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
      "definition_site": "00b66134",
      "incomplete_value": false,
      "site": "00b66138",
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
            "const:663:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b65eb0",
      "incomplete_value": false,
      "site": "00b65eb4",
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
            "const:6ee:8"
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
      "definition_site": "00b66148",
      "incomplete_value": true,
      "site": "00b66150",
      "value": [
        "LOAD",
        "8",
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
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b65ec4",
      "incomplete_value": true,
      "site": "00b65ecc",
      "value": [
        "LOAD",
        "8",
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
      "00b66100",
      "READ",
      [
        "storage",
        "0112710c",
        null,
        "undefined1"
      ]
    ],
    [
      "00b6611c",
      "WRITE",
      [
        "storage",
        "0112710c",
        null,
        "undefined1"
      ]
    ],
    [
      "00b66134",
      "PARAM",
      [
        "storage",
        "002a96ee",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b66100",
      "READ",
      [
        "storage",
        "0112738c",
        null,
        "undefined1"
      ]
    ],
    [
      "00b6611c",
      "WRITE",
      [
        "storage",
        "0112738c",
        null,
        "undefined1"
      ]
    ],
    [
      "00b66134",
      "PARAM",
      [
        "storage",
        "002a9663",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b65e98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b65/00b65e6c.md#insn-00b65e98) · [`00b65eb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b65/00b65e6c.md#insn-00b65eb4) · [`00b65e7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b65/00b65e6c.md#insn-00b65e7c)
- 新版 [`00b6611c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b660f0.md#insn-00b6611c) · [`00b66138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b660f0.md#insn-00b66138) · [`00b66100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b660f0.md#insn-00b66100)

~~~diff
- 00b65e98 ["COPY", "tmp:0:4", ["register:4040:4"]]
- 00b65e98 ["INT_ADD", "tmp:1:8", ["register:4048:8", "const:10c:8"]]
- 00b65e98 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b6611c ["COPY", "tmp:0:4", ["register:4040:4"]]
+ 00b6611c ["INT_ADD", "tmp:1:8", ["register:4048:8", "const:38c:8"]]
+ 00b6611c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b65e98 bytes 28310439
+ 00b6611c bytes 28310e39
- 00b65eb4 ["INT_ADD", "register:40f0:8", ["const:b65eb4:8", "const:4:8"]]
- 00b65eb4 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b66138 ["INT_ADD", "register:40f0:8", ["const:b66138:8", "const:4:8"]]
+ 00b66138 ["CALL", null, ["callee:00c5c330:8"]]
- 00b65eb4 bytes 7bd80394
+ 00b66138 bytes 7ed80394
- 00b65e7c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:10c:8"]]
- 00b65e7c ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00b65e7c ["INT_ZEXT", "register:4050:8", ["tmp:1:1"]]
+ 00b66100 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:38c:8"]]
+ 00b66100 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00b66100 ["INT_ZEXT", "register:4050:8", ["tmp:1:1"]]
- 00b65e7c bytes 2a314439
+ 00b66100 bytes 2a314e39
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-306c69ba93b8338bf455fd31925df03d"></a>

### [`00b664e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b664e4.md) → [`00b66768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66768.md) _ZN8firebase5MutexC1ENS0_4ModeE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00c5bd10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd10.md) [`00c5bd20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd20.md) · 呼出先 6件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md) [`00c5cf20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cf20.md) [`00c5cf30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cf30.md) [`00c5cf40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cf40.md)
- 新版 呼出元 2件 [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5bfb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfb0.md) · 呼出先 6件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5d1b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1b0.md) [`00c5d1c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1c0.md) [`00c5d1d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1d0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 91.49% / 新版 91.49%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b667a0",
      "incomplete_value": false,
      "site": "00b667a4",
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
            "const:101:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b6651c",
      "incomplete_value": false,
      "site": "00b66520",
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
            "const:18c:8"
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
      "definition_site": "00b667c0",
      "incomplete_value": false,
      "site": "00b667c4",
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
            "const:101:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b6653c",
      "incomplete_value": false,
      "site": "00b66540",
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
            "const:18c:8"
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
      "definition_site": "00b667dc",
      "incomplete_value": false,
      "site": "00b667e0",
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
            "const:101:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66558",
      "incomplete_value": false,
      "site": "00b6655c",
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
            "const:18c:8"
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
      "00b667a0",
      "PARAM",
      [
        "storage",
        "002ad18c",
        null,
        "string"
      ]
    ],
    [
      "00b667c0",
      "PARAM",
      [
        "storage",
        "002ad18c",
        null,
        "string"
      ]
    ],
    [
      "00b667dc",
      "PARAM",
      [
        "storage",
        "002ad18c",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b667a0",
      "PARAM",
      [
        "storage",
        "002ad101",
        null,
        "string"
      ]
    ],
    [
      "00b667c0",
      "PARAM",
      [
        "storage",
        "002ad101",
        null,
        "string"
      ]
    ],
    [
      "00b667dc",
      "PARAM",
      [
        "storage",
        "002ad101",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b66520`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b664e4.md#insn-00b66520) · [`00b66540`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b664e4.md#insn-00b66540) · [`00b6655c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b664e4.md#insn-00b6655c)
- 新版 [`00b667a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66768.md#insn-00b667a4) · [`00b667c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66768.md#insn-00b667c4) · [`00b667e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66768.md#insn-00b667e0)

~~~diff
- 00b66520 ["INT_ADD", "register:40f0:8", ["const:b66520:8", "const:4:8"]]
- 00b66520 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b667a4 ["INT_ADD", "register:40f0:8", ["const:b667a4:8", "const:4:8"]]
+ 00b667a4 ["CALL", null, ["callee:00c5c330:8"]]
- 00b66520 bytes e0d60394
+ 00b667a4 bytes e3d60394
- 00b66540 ["INT_ADD", "register:40f0:8", ["const:b66540:8", "const:4:8"]]
- 00b66540 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b667c4 ["INT_ADD", "register:40f0:8", ["const:b667c4:8", "const:4:8"]]
+ 00b667c4 ["CALL", null, ["callee:00c5c330:8"]]
- 00b66540 bytes d8d60394
+ 00b667c4 bytes dbd60394
- 00b6655c ["INT_ADD", "register:40f0:8", ["const:b6655c:8", "const:4:8"]]
- 00b6655c ["CALL", null, ["callee:00c5c330:8"]]
+ 00b667e0 ["INT_ADD", "register:40f0:8", ["const:b667e0:8", "const:4:8"]]
+ 00b667e0 ["CALL", null, ["callee:00c5c330:8"]]
- 00b6655c bytes d1d60394
+ 00b667e0 bytes d4d60394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-30b990932ff8c6aa3a97660dc28c4d46"></a>

### [`00b66620`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66620.md) → [`00b668a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b668a4.md) _ZN8firebase3app19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEENS_4util16Clas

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
      "definition_site": "00b668d0",
      "incomplete_value": true,
      "site": "00b668d0",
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
            "const:390:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b6664c",
      "incomplete_value": true,
      "site": "00b6664c",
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
            "const:110:8"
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
      "definition_site": "00b668b8",
      "incomplete_value": true,
      "site": "00b668b8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b66634",
      "incomplete_value": true,
      "site": "00b66634",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b668c4",
      "incomplete_value": false,
      "site": "00b668c8",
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
            "const:c9b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66640",
      "incomplete_value": false,
      "site": "00b66644",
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
            "const:dba:8"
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
      "00b668b4",
      "READ",
      [
        "storage",
        "01127110",
        null,
        "undefined8"
      ]
    ],
    [
      "00b668c4",
      "PARAM",
      [
        "storage",
        "002b6dba",
        null,
        "string"
      ]
    ],
    [
      "00b668d0",
      "WRITE",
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
      "00b668b4",
      "READ",
      [
        "storage",
        "01127390",
        null,
        "undefined8"
      ]
    ],
    [
      "00b668c4",
      "PARAM",
      [
        "storage",
        "002b6c9b",
        null,
        "string"
      ]
    ],
    [
      "00b668d0",
      "WRITE",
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

- 旧版 [`00b66644`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66620.md#insn-00b66644) · [`00b6664c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66620.md#insn-00b6664c) · [`00b66630`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66620.md#insn-00b66630)
- 新版 [`00b668c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b668a4.md#insn-00b668c8) · [`00b668d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b668a4.md#insn-00b668d0) · [`00b668b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b668a4.md#insn-00b668b4)

~~~diff
- 00b66644 ["INT_ADD", "register:40f0:8", ["const:b66644:8", "const:4:8"]]
- 00b66644 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b668c8 ["INT_ADD", "register:40f0:8", ["const:b668c8:8", "const:4:8"]]
+ 00b668c8 ["CALL", null, ["callee:00c5c240:8"]]
- 00b66644 bytes 5bd60394
+ 00b668c8 bytes 5ed60394
- 00b6664c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:110:8"]]
- 00b6664c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b668d0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:390:8"]]
+ 00b668d0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b6664c bytes 608a00f9
+ 00b668d0 bytes 60ca01f9
- 00b66630 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:110:8"]]
- 00b66630 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b668b4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:390:8"]]
+ 00b668b4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b66630 bytes 688a40f9
+ 00b668b4 bytes 68ca41f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-74b43a79a34108008e7dfea82164511e"></a>

### [`00b66660`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66660.md) → [`00b668e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b668e4.md) _ZN8firebase3app19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEE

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
      "definition_site": "00b66910",
      "incomplete_value": true,
      "site": "00b66910",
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
            "const:390:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b6668c",
      "incomplete_value": true,
      "site": "00b6668c",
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
            "const:110:8"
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
      "definition_site": "00b668f8",
      "incomplete_value": true,
      "site": "00b668f8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b66674",
      "incomplete_value": true,
      "site": "00b66674",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b66900",
      "incomplete_value": false,
      "site": "00b66908",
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
            "const:c9b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b6667c",
      "incomplete_value": false,
      "site": "00b66684",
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
            "const:dba:8"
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
      "00b668f4",
      "READ",
      [
        "storage",
        "01127110",
        null,
        "undefined8"
      ]
    ],
    [
      "00b66900",
      "PARAM",
      [
        "storage",
        "002b6dba",
        null,
        "string"
      ]
    ],
    [
      "00b66910",
      "WRITE",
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
      "00b668f4",
      "READ",
      [
        "storage",
        "01127390",
        null,
        "undefined8"
      ]
    ],
    [
      "00b66900",
      "PARAM",
      [
        "storage",
        "002b6c9b",
        null,
        "string"
      ]
    ],
    [
      "00b66910",
      "WRITE",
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

- 旧版 [`00b66684`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66660.md#insn-00b66684) · [`00b6668c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66660.md#insn-00b6668c) · [`00b66670`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66660.md#insn-00b66670)
- 新版 [`00b66908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b668e4.md#insn-00b66908) · [`00b66910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b668e4.md#insn-00b66910) · [`00b668f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b668e4.md#insn-00b668f4)

~~~diff
- 00b66684 ["INT_ADD", "register:40f0:8", ["const:b66684:8", "const:4:8"]]
- 00b66684 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b66908 ["INT_ADD", "register:40f0:8", ["const:b66908:8", "const:4:8"]]
+ 00b66908 ["CALL", null, ["callee:00c5c240:8"]]
- 00b66684 bytes 4bd60394
+ 00b66908 bytes 4ed60394
- 00b6668c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:110:8"]]
- 00b6668c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b66910 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:390:8"]]
+ 00b66910 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b6668c bytes 608a00f9
+ 00b66910 bytes 60ca01f9
- 00b66670 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:110:8"]]
- 00b66670 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b668f4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:390:8"]]
+ 00b668f4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b66670 bytes 688a40f9
+ 00b668f4 bytes 68ca41f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0099be36871fed55f39233c0df2a9c27"></a>

### [`00b666a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b666a0.md) → [`00b66924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66924.md) _ZN8firebase3app10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00b66954",
      "incomplete_value": true,
      "site": "00b66954",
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
            "const:390:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b666d0",
      "incomplete_value": true,
      "site": "00b666d0",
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
            "const:110:8"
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
      "definition_site": "00b66938",
      "incomplete_value": true,
      "site": "00b66938",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b666b4",
      "incomplete_value": true,
      "site": "00b666b4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b66944",
      "incomplete_value": false,
      "site": "00b6694c",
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
            "const:c9b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b666c0",
      "incomplete_value": false,
      "site": "00b666c8",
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
            "const:dba:8"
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
      "00b66934",
      "READ",
      [
        "storage",
        "01127110",
        null,
        "undefined8"
      ]
    ],
    [
      "00b66944",
      "PARAM",
      [
        "storage",
        "002b6dba",
        null,
        "string"
      ]
    ],
    [
      "00b66954",
      "WRITE",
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
      "00b66934",
      "READ",
      [
        "storage",
        "01127390",
        null,
        "undefined8"
      ]
    ],
    [
      "00b66944",
      "PARAM",
      [
        "storage",
        "002b6c9b",
        null,
        "string"
      ]
    ],
    [
      "00b66954",
      "WRITE",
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

- 旧版 [`00b666c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b666a0.md#insn-00b666c8) · [`00b666d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b666a0.md#insn-00b666d0) · [`00b666b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b666a0.md#insn-00b666b0)
- 新版 [`00b6694c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66924.md#insn-00b6694c) · [`00b66954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66924.md#insn-00b66954) · [`00b66934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66924.md#insn-00b66934)

~~~diff
- 00b666c8 ["INT_ADD", "register:40f0:8", ["const:b666c8:8", "const:4:8"]]
- 00b666c8 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b6694c ["INT_ADD", "register:40f0:8", ["const:b6694c:8", "const:4:8"]]
+ 00b6694c ["CALL", null, ["callee:00c5c240:8"]]
- 00b666c8 bytes 3ad60394
+ 00b6694c bytes 3dd60394
- 00b666d0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:110:8"]]
- 00b666d0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b66954 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:390:8"]]
+ 00b66954 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b666d0 bytes 608a00f9
+ 00b66954 bytes 60ca01f9
- 00b666b0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:110:8"]]
- 00b666b0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b66934 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:390:8"]]
+ 00b66934 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b666b0 bytes 688a40f9
+ 00b66934 bytes 68ca41f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cbf83c9e0bbb36199bfd013c131adcd4"></a>

### [`00b666e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b666e4.md) → [`00b66968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66968.md) _ZN8firebase3app10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00b66998",
      "incomplete_value": true,
      "site": "00b66998",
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
            "const:390:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66714",
      "incomplete_value": true,
      "site": "00b66714",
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
            "const:110:8"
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
      "definition_site": "00b6697c",
      "incomplete_value": true,
      "site": "00b6697c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b666f8",
      "incomplete_value": true,
      "site": "00b666f8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b66984",
      "incomplete_value": true,
      "site": "00b66990",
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
            "const:c9b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66700",
      "incomplete_value": true,
      "site": "00b6670c",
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
            "const:dba:8"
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
      "00b66978",
      "READ",
      [
        "storage",
        "01127110",
        null,
        "undefined8"
      ]
    ],
    [
      "00b66984",
      "PARAM",
      [
        "storage",
        "002b6dba",
        null,
        "string"
      ]
    ],
    [
      "00b66998",
      "WRITE",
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
      "00b66978",
      "READ",
      [
        "storage",
        "01127390",
        null,
        "undefined8"
      ]
    ],
    [
      "00b66984",
      "PARAM",
      [
        "storage",
        "002b6c9b",
        null,
        "string"
      ]
    ],
    [
      "00b66998",
      "WRITE",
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

- 旧版 [`00b6670c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b666e4.md#insn-00b6670c) · [`00b66714`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b666e4.md#insn-00b66714) · [`00b666f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b666e4.md#insn-00b666f4)
- 新版 [`00b66990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66968.md#insn-00b66990) · [`00b66998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66968.md#insn-00b66998) · [`00b66978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66968.md#insn-00b66978)

~~~diff
- 00b6670c ["INT_ADD", "register:40f0:8", ["const:b6670c:8", "const:4:8"]]
- 00b6670c ["CALL", null, ["callee:00c5c240:8"]]
+ 00b66990 ["INT_ADD", "register:40f0:8", ["const:b66990:8", "const:4:8"]]
+ 00b66990 ["CALL", null, ["callee:00c5c240:8"]]
- 00b6670c bytes 29d60394
+ 00b66990 bytes 2cd60394
- 00b66714 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:110:8"]]
- 00b66714 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b66998 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:390:8"]]
+ 00b66998 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b66714 bytes 608a00f9
+ 00b66998 bytes 60ca01f9
- 00b666f4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:110:8"]]
- 00b666f4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b66978 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:390:8"]]
+ 00b66978 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b666f4 bytes 688a40f9
+ 00b66978 bytes 68ca41f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aa40a6297a0309b628a55ab2b020cff0"></a>

### [`00b66734`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66734.md) → [`00b669b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b669b8.md) _ZN8firebase3app15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 88.89% / 新版 88.89%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b66a10",
      "incomplete_value": true,
      "site": "00b66a10",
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
      "definition_site": "00b6678c",
      "incomplete_value": true,
      "site": "00b6678c",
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
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b669ec",
      "incomplete_value": true,
      "site": "00b669f8",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:390:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66768",
      "incomplete_value": true,
      "site": "00b66774",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:110:8"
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
      "00b669cc",
      "READ",
      [
        "storage",
        "01127118",
        null,
        "undefined1"
      ]
    ],
    [
      "00b669ec",
      "READ",
      [
        "storage",
        "01127110",
        null,
        "undefined8"
      ]
    ],
    [
      "00b66a10",
      "WRITE",
      [
        "storage",
        "01127118",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b669cc",
      "READ",
      [
        "storage",
        "01127398",
        null,
        "undefined1"
      ]
    ],
    [
      "00b669ec",
      "READ",
      [
        "storage",
        "01127390",
        null,
        "undefined8"
      ]
    ],
    [
      "00b66a10",
      "WRITE",
      [
        "storage",
        "01127398",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b66774`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66734.md#insn-00b66774) · [`00b6678c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66734.md#insn-00b6678c) · [`00b66748`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66734.md#insn-00b66748)
- 新版 [`00b669f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b669b8.md#insn-00b669f8) · [`00b66a10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b669b8.md#insn-00b66a10) · [`00b669cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b669b8.md#insn-00b669cc)

~~~diff
- 00b66774 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b66774 ["INT_ADD", "register:40f0:8", ["const:b66774:8", "const:4:8"]]
- 00b66774 ["CALLIND", null, ["register:0:8"]]
+ 00b669f8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b669f8 ["INT_ADD", "register:40f0:8", ["const:b669f8:8", "const:4:8"]]
+ 00b669f8 ["CALLIND", null, ["register:0:8"]]
- 00b66774 bytes 00013fd6
+ 00b669f8 bytes 00013fd6
- 00b6678c ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b6678c ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:118:8"]]
- 00b6678c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b66a10 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b66a10 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:398:8"]]
+ 00b66a10 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b6678c bytes a0620439
+ 00b66a10 bytes a0620e39
- 00b66748 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:118:8"]]
- 00b66748 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00b66748 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00b669cc ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:398:8"]]
+ 00b669cc ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00b669cc ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00b66748 bytes a8624439
+ 00b669cc bytes a8624e39
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-176f67627e5aef5247fb3fbee471ff52"></a>

### [`00b667a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b667a0.md) → [`00b66a24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66a24.md) _ZN8firebase3app12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 82.14% / 新版 82.14%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_destination` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b66a60",
      "incomplete_value": true,
      "site": "00b66a60",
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
      "definition_site": "00b667dc",
      "incomplete_value": true,
      "site": "00b667dc",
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
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b66a80",
      "incomplete_value": true,
      "site": "00b66a80",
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
      "definition_site": "00b667fc",
      "incomplete_value": true,
      "site": "00b667fc",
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
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b66a3c",
      "incomplete_value": true,
      "site": "00b66a3c",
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
      "definition_site": "00b667b8",
      "incomplete_value": true,
      "site": "00b667b8",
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
      "00b66a38",
      "READ",
      [
        "storage",
        "01127110",
        null,
        "undefined8"
      ]
    ],
    [
      "00b66a44",
      "READ",
      [
        "storage",
        "01127118",
        null,
        "undefined1"
      ]
    ],
    [
      "00b66a60",
      "WRITE",
      [
        "storage",
        "01127118",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b66a38",
      "READ",
      [
        "storage",
        "01127390",
        null,
        "undefined8"
      ]
    ],
    [
      "00b66a44",
      "READ",
      [
        "storage",
        "01127398",
        null,
        "undefined1"
      ]
    ],
    [
      "00b66a60",
      "WRITE",
      [
        "storage",
        "01127398",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b667dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b667a0.md#insn-00b667dc) · [`00b667f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b667a0.md#insn-00b667f8) · [`00b667fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b667a0.md#insn-00b667fc)
- 新版 [`00b66a60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66a24.md#insn-00b66a60) · [`00b66a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66a24.md#insn-00b66a7c) · [`00b66a80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66a24.md#insn-00b66a80)

~~~diff
- 00b667dc ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b667dc ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b667dc ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:118:8"]]
- 00b667dc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b66a60 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b66a60 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b66a60 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:398:8"]]
+ 00b66a60 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b667dc bytes bf620439
+ 00b66a60 bytes bf620e39
- 00b667f8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b667f8 ["INT_ADD", "register:40f0:8", ["const:b667f8:8", "const:4:8"]]
- 00b667f8 ["CALLIND", null, ["register:0:8"]]
+ 00b66a7c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b66a7c ["INT_ADD", "register:40f0:8", ["const:b66a7c:8", "const:4:8"]]
+ 00b66a7c ["CALLIND", null, ["register:0:8"]]
- 00b667f8 bytes 00013fd6
+ 00b66a7c bytes 00013fd6
- 00b667fc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:110:8"]]
- 00b667fc ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b667fc ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b66a80 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:390:8"]]
+ 00b66a80 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b66a80 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b667fc bytes 9f8a00f9
+ 00b66a80 bytes 9fca01f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d0273c4e254af2075009db00fa276d00"></a>

### [`00b66810`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66810.md) → [`00b66a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66a94.md) _ZN8firebase3app14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b66ad4",
      "incomplete_value": true,
      "site": "00b66ad4",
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
      "definition_site": "00b66850",
      "incomplete_value": true,
      "site": "00b66850",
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
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b66ab0",
      "incomplete_value": true,
      "site": "00b66ab0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b6682c",
      "incomplete_value": true,
      "site": "00b6682c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b66ab8",
      "incomplete_value": false,
      "site": "00b66acc",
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
            "const:c9b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66834",
      "incomplete_value": false,
      "site": "00b66848",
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
            "const:dba:8"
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
      "00b66aa8",
      "READ",
      [
        "storage",
        "01127110",
        null,
        "undefined8"
      ]
    ],
    [
      "00b66ab8",
      "PARAM",
      [
        "storage",
        "002b6dba",
        null,
        "string"
      ]
    ],
    [
      "00b66ad4",
      "WRITE",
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
      "00b66aa8",
      "READ",
      [
        "storage",
        "01127390",
        null,
        "undefined8"
      ]
    ],
    [
      "00b66ab8",
      "PARAM",
      [
        "storage",
        "002b6c9b",
        null,
        "string"
      ]
    ],
    [
      "00b66ad4",
      "WRITE",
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

- 旧版 [`00b66848`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66810.md#insn-00b66848) · [`00b66850`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66810.md#insn-00b66850) · [`00b66824`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66810.md#insn-00b66824)
- 新版 [`00b66acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66a94.md#insn-00b66acc) · [`00b66ad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66a94.md#insn-00b66ad4) · [`00b66aa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66a94.md#insn-00b66aa8)

~~~diff
- 00b66848 ["INT_ADD", "register:40f0:8", ["const:b66848:8", "const:4:8"]]
- 00b66848 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b66acc ["INT_ADD", "register:40f0:8", ["const:b66acc:8", "const:4:8"]]
+ 00b66acc ["CALL", null, ["callee:00c5c240:8"]]
- 00b66848 bytes dad50394
+ 00b66acc bytes ddd50394
- 00b66850 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:110:8"]]
- 00b66850 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b66ad4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:390:8"]]
+ 00b66ad4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b66850 bytes 808a00f9
+ 00b66ad4 bytes 80ca01f9
- 00b66824 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:110:8"]]
- 00b66824 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b66aa8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:390:8"]]
+ 00b66aa8 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b66824 bytes 818a40f9
+ 00b66aa8 bytes 81ca41f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-15b07af0cd84e90236eb37afa9b5e24d"></a>

### [`00b66880`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66880.md) → [`00b66b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66b04.md) _ZN8firebase3app11GetMethodIdENS0_6MethodE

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
      "definition_site": "00b66b20",
      "incomplete_value": false,
      "site": "00b66b24",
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
      "definition_site": "00b6689c",
      "incomplete_value": false,
      "site": "00b668a0",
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
      "definition_site": "00b66b30",
      "incomplete_value": true,
      "site": "00b66b3c",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "00b668ac",
      "incomplete_value": true,
      "site": "00b668b8",
      "value": [
        "LOAD",
        "8",
        [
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
      "00b66b20",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00b66b30",
      "DATA",
      [
        "storage",
        "01127120",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b66b20",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b66b30",
      "DATA",
      [
        "storage",
        "011273a0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b668a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66880.md#insn-00b668a0) · [`00b6689c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66880.md#insn-00b6689c) · [`00b668a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66880.md#insn-00b668a8)
- 新版 [`00b66b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66b04.md#insn-00b66b24) · [`00b66b20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66b04.md#insn-00b66b20) · [`00b66b2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66b04.md#insn-00b66b2c)

~~~diff
- 00b668a0 ["INT_ADD", "register:40f0:8", ["const:b668a0:8", "const:4:8"]]
- 00b668a0 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b66b24 ["INT_ADD", "register:40f0:8", ["const:b66b24:8", "const:4:8"]]
+ 00b66b24 ["CALL", null, ["callee:00c5c330:8"]]
- 00b668a0 bytes 00d60394
+ 00b66b24 bytes 03d60394
- 00b6689c ["COPY", "tmp:0:8", ["const:463:8"]]
- 00b6689c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b6689c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b6689c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b66b20 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00b66b20 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b66b20 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b66b20 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b6689c bytes 008c1191
+ 00b66b20 bytes 00600f91
- 00b668a8 ["COPY", "tmp:0:8", ["const:120:8"]]
- 00b668a8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b668a8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b668a8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b66b2c ["COPY", "tmp:0:8", ["const:3a0:8"]]
+ 00b66b2c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b66b2c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b66b2c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b668a8 bytes 08810491
+ 00b66b2c bytes 08810e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-29c4907ccc750aaf377be30d761a31e1"></a>

### [`00b668bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b668bc.md) → [`00b66b40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66b40.md) _ZN8firebase3app13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b66b80",
      "incomplete_value": true,
      "site": "00b66b80",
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
      "definition_site": "00b668fc",
      "incomplete_value": true,
      "site": "00b668fc",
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
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b66b5c",
      "incomplete_value": true,
      "site": "00b66b5c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b668d8",
      "incomplete_value": true,
      "site": "00b668d8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b66b64",
      "incomplete_value": false,
      "site": "00b66b78",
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
            "const:c9b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b668e0",
      "incomplete_value": false,
      "site": "00b668f4",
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
            "const:dba:8"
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
      "00b66b54",
      "READ",
      [
        "storage",
        "01127110",
        null,
        "undefined8"
      ]
    ],
    [
      "00b66b64",
      "PARAM",
      [
        "storage",
        "002b6dba",
        null,
        "string"
      ]
    ],
    [
      "00b66b80",
      "WRITE",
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
      "00b66b54",
      "READ",
      [
        "storage",
        "01127390",
        null,
        "undefined8"
      ]
    ],
    [
      "00b66b64",
      "PARAM",
      [
        "storage",
        "002b6c9b",
        null,
        "string"
      ]
    ],
    [
      "00b66b80",
      "WRITE",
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

- 旧版 [`00b668f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b668bc.md#insn-00b668f4) · [`00b668fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b668bc.md#insn-00b668fc) · [`00b668d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b668bc.md#insn-00b668d0)
- 新版 [`00b66b78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66b40.md#insn-00b66b78) · [`00b66b80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66b40.md#insn-00b66b80) · [`00b66b54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66b40.md#insn-00b66b54)

~~~diff
- 00b668f4 ["INT_ADD", "register:40f0:8", ["const:b668f4:8", "const:4:8"]]
- 00b668f4 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b66b78 ["INT_ADD", "register:40f0:8", ["const:b66b78:8", "const:4:8"]]
+ 00b66b78 ["CALL", null, ["callee:00c5c240:8"]]
- 00b668f4 bytes afd50394
+ 00b66b78 bytes b2d50394
- 00b668fc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:110:8"]]
- 00b668fc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b66b80 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:390:8"]]
+ 00b66b80 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b668fc bytes 808a00f9
+ 00b66b80 bytes 80ca01f9
- 00b668d0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:110:8"]]
- 00b668d0 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b66b54 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:390:8"]]
+ 00b66b54 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b668d0 bytes 818a40f9
+ 00b66b54 bytes 81ca41f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dec177179e775652c42d6e28d4125f50"></a>

### [`00b6692c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b6692c.md) → [`00b66bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66bb0.md) _ZN8firebase3app10GetFieldIdENS0_5FieldE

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
      "definition_site": "00b66bcc",
      "incomplete_value": false,
      "site": "00b66bd0",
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
      "definition_site": "00b66948",
      "incomplete_value": false,
      "site": "00b6694c",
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
      "definition_site": "00b66bdc",
      "incomplete_value": true,
      "site": "00b66be8",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "00b66958",
      "incomplete_value": true,
      "site": "00b66964",
      "value": [
        "LOAD",
        "8",
        [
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
      "00b66bcc",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00b66bdc",
      "DATA",
      [
        "storage",
        "01127168",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b66bcc",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b66bdc",
      "DATA",
      [
        "storage",
        "011273e8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b6694c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b6692c.md#insn-00b6694c) · [`00b66948`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b6692c.md#insn-00b66948) · [`00b66954`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b6692c.md#insn-00b66954)
- 新版 [`00b66bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66bb0.md#insn-00b66bd0) · [`00b66bcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66bb0.md#insn-00b66bcc) · [`00b66bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66bb0.md#insn-00b66bd8)

~~~diff
- 00b6694c ["INT_ADD", "register:40f0:8", ["const:b6694c:8", "const:4:8"]]
- 00b6694c ["CALL", null, ["callee:00c5c330:8"]]
+ 00b66bd0 ["INT_ADD", "register:40f0:8", ["const:b66bd0:8", "const:4:8"]]
+ 00b66bd0 ["CALL", null, ["callee:00c5c330:8"]]
- 00b6694c bytes d5d50394
+ 00b66bd0 bytes d8d50394
- 00b66948 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00b66948 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b66948 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b66948 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b66bcc ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00b66bcc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b66bcc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b66bcc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b66948 bytes 00681891
+ 00b66bcc bytes 003c1691
- 00b66954 ["COPY", "tmp:0:8", ["const:168:8"]]
- 00b66954 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b66954 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b66954 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b66bd8 ["COPY", "tmp:0:8", ["const:3e8:8"]]
+ 00b66bd8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b66bd8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b66bd8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b66954 bytes 08a10591
+ 00b66bd8 bytes 08a10f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-38911e167bc438a6b171517fddf47ca9"></a>

### [`00b66968`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66968.md) → [`00b66bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66bec.md) _ZN8firebase15options_builder19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEEN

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
      "definition_site": "00b66c18",
      "incomplete_value": true,
      "site": "00b66c18",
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
            "const:3f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66994",
      "incomplete_value": true,
      "site": "00b66994",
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
            "const:170:8"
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
      "definition_site": "00b66c00",
      "incomplete_value": true,
      "site": "00b66c00",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b6697c",
      "incomplete_value": true,
      "site": "00b6697c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b66c0c",
      "incomplete_value": false,
      "site": "00b66c10",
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
            "const:a49:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66988",
      "incomplete_value": false,
      "site": "00b6698c",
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
            "const:ad4:8"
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
      "00b66bfc",
      "READ",
      [
        "storage",
        "01127170",
        null,
        "undefined8"
      ]
    ],
    [
      "00b66c0c",
      "PARAM",
      [
        "storage",
        "002a2ad4",
        null,
        "string"
      ]
    ],
    [
      "00b66c18",
      "WRITE",
      [
        "storage",
        "01127170",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b66bfc",
      "READ",
      [
        "storage",
        "011273f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b66c0c",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ],
    [
      "00b66c18",
      "WRITE",
      [
        "storage",
        "011273f0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b6698c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66968.md#insn-00b6698c) · [`00b66994`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66968.md#insn-00b66994) · [`00b66978`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66968.md#insn-00b66978)
- 新版 [`00b66c10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66bec.md#insn-00b66c10) · [`00b66c18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66bec.md#insn-00b66c18) · [`00b66bfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66bec.md#insn-00b66bfc)

~~~diff
- 00b6698c ["INT_ADD", "register:40f0:8", ["const:b6698c:8", "const:4:8"]]
- 00b6698c ["CALL", null, ["callee:00c5c240:8"]]
+ 00b66c10 ["INT_ADD", "register:40f0:8", ["const:b66c10:8", "const:4:8"]]
+ 00b66c10 ["CALL", null, ["callee:00c5c240:8"]]
- 00b6698c bytes 89d50394
+ 00b66c10 bytes 8cd50394
- 00b66994 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:170:8"]]
- 00b66994 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b66c18 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:3f0:8"]]
+ 00b66c18 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b66994 bytes 60ba00f9
+ 00b66c18 bytes 60fa01f9
- 00b66978 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:170:8"]]
- 00b66978 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b66bfc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:3f0:8"]]
+ 00b66bfc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b66978 bytes 68ba40f9
+ 00b66bfc bytes 68fa41f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b1f665790e2369178647242fc8fc8b55"></a>

### [`00b669a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b669a8.md) → [`00b66c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66c2c.md) _ZN8firebase15options_builder19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEE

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
      "definition_site": "00b66c58",
      "incomplete_value": true,
      "site": "00b66c58",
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
            "const:3f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b669d4",
      "incomplete_value": true,
      "site": "00b669d4",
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
            "const:170:8"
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
      "definition_site": "00b66c40",
      "incomplete_value": true,
      "site": "00b66c40",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b669bc",
      "incomplete_value": true,
      "site": "00b669bc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b66c48",
      "incomplete_value": false,
      "site": "00b66c50",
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
            "const:a49:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b669c4",
      "incomplete_value": false,
      "site": "00b669cc",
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
            "const:ad4:8"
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
      "00b66c3c",
      "READ",
      [
        "storage",
        "01127170",
        null,
        "undefined8"
      ]
    ],
    [
      "00b66c48",
      "PARAM",
      [
        "storage",
        "002a2ad4",
        null,
        "string"
      ]
    ],
    [
      "00b66c58",
      "WRITE",
      [
        "storage",
        "01127170",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b66c3c",
      "READ",
      [
        "storage",
        "011273f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b66c48",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ],
    [
      "00b66c58",
      "WRITE",
      [
        "storage",
        "011273f0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b669cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b669a8.md#insn-00b669cc) · [`00b669d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b669a8.md#insn-00b669d4) · [`00b669b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b669a8.md#insn-00b669b8)
- 新版 [`00b66c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66c2c.md#insn-00b66c50) · [`00b66c58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66c2c.md#insn-00b66c58) · [`00b66c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66c2c.md#insn-00b66c3c)

~~~diff
- 00b669cc ["INT_ADD", "register:40f0:8", ["const:b669cc:8", "const:4:8"]]
- 00b669cc ["CALL", null, ["callee:00c5c240:8"]]
+ 00b66c50 ["INT_ADD", "register:40f0:8", ["const:b66c50:8", "const:4:8"]]
+ 00b66c50 ["CALL", null, ["callee:00c5c240:8"]]
- 00b669cc bytes 79d50394
+ 00b66c50 bytes 7cd50394
- 00b669d4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:170:8"]]
- 00b669d4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b66c58 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:3f0:8"]]
+ 00b66c58 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b669d4 bytes 60ba00f9
+ 00b66c58 bytes 60fa01f9
- 00b669b8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:170:8"]]
- 00b669b8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b66c3c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:3f0:8"]]
+ 00b66c3c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b669b8 bytes 68ba40f9
+ 00b66c3c bytes 68fa41f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-62a9d7d25b1af4535da8c8b05e832846"></a>

### [`00b669e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b669e8.md) → [`00b66c6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66c6c.md) _ZN8firebase15options_builder10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00b66c9c",
      "incomplete_value": true,
      "site": "00b66c9c",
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
            "const:3f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66a18",
      "incomplete_value": true,
      "site": "00b66a18",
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
            "const:170:8"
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
      "definition_site": "00b66c80",
      "incomplete_value": true,
      "site": "00b66c80",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b669fc",
      "incomplete_value": true,
      "site": "00b669fc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b66c8c",
      "incomplete_value": false,
      "site": "00b66c94",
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
            "const:a49:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66a08",
      "incomplete_value": false,
      "site": "00b66a10",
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
            "const:ad4:8"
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
      "00b66c7c",
      "READ",
      [
        "storage",
        "01127170",
        null,
        "undefined8"
      ]
    ],
    [
      "00b66c8c",
      "PARAM",
      [
        "storage",
        "002a2ad4",
        null,
        "string"
      ]
    ],
    [
      "00b66c9c",
      "WRITE",
      [
        "storage",
        "01127170",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b66c7c",
      "READ",
      [
        "storage",
        "011273f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b66c8c",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ],
    [
      "00b66c9c",
      "WRITE",
      [
        "storage",
        "011273f0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b66a10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b669e8.md#insn-00b66a10) · [`00b66a18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b669e8.md#insn-00b66a18) · [`00b669f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b669e8.md#insn-00b669f8)
- 新版 [`00b66c94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66c6c.md#insn-00b66c94) · [`00b66c9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66c6c.md#insn-00b66c9c) · [`00b66c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66c6c.md#insn-00b66c7c)

~~~diff
- 00b66a10 ["INT_ADD", "register:40f0:8", ["const:b66a10:8", "const:4:8"]]
- 00b66a10 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b66c94 ["INT_ADD", "register:40f0:8", ["const:b66c94:8", "const:4:8"]]
+ 00b66c94 ["CALL", null, ["callee:00c5c240:8"]]
- 00b66a10 bytes 68d50394
+ 00b66c94 bytes 6bd50394
- 00b66a18 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:170:8"]]
- 00b66a18 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b66c9c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:3f0:8"]]
+ 00b66c9c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b66a18 bytes 60ba00f9
+ 00b66c9c bytes 60fa01f9
- 00b669f8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:170:8"]]
- 00b669f8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b66c7c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:3f0:8"]]
+ 00b66c7c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b669f8 bytes 68ba40f9
+ 00b66c7c bytes 68fa41f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a175a2537a919de8acab16b37f899dd6"></a>

### [`00b66a2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66a2c.md) → [`00b66cb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66cb0.md) _ZN8firebase15options_builder10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00b66ce0",
      "incomplete_value": true,
      "site": "00b66ce0",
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
            "const:3f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66a5c",
      "incomplete_value": true,
      "site": "00b66a5c",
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
            "const:170:8"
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
      "definition_site": "00b66cc4",
      "incomplete_value": true,
      "site": "00b66cc4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b66a40",
      "incomplete_value": true,
      "site": "00b66a40",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b66ccc",
      "incomplete_value": false,
      "site": "00b66cd8",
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
            "const:a49:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66a48",
      "incomplete_value": false,
      "site": "00b66a54",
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
            "const:ad4:8"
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
      "00b66cc0",
      "READ",
      [
        "storage",
        "01127170",
        null,
        "undefined8"
      ]
    ],
    [
      "00b66ccc",
      "PARAM",
      [
        "storage",
        "002a2ad4",
        null,
        "string"
      ]
    ],
    [
      "00b66ce0",
      "WRITE",
      [
        "storage",
        "01127170",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b66cc0",
      "READ",
      [
        "storage",
        "011273f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b66ccc",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ],
    [
      "00b66ce0",
      "WRITE",
      [
        "storage",
        "011273f0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b66a54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66a2c.md#insn-00b66a54) · [`00b66a5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66a2c.md#insn-00b66a5c) · [`00b66a3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66a2c.md#insn-00b66a3c)
- 新版 [`00b66cd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66cb0.md#insn-00b66cd8) · [`00b66ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66cb0.md#insn-00b66ce0) · [`00b66cc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66cb0.md#insn-00b66cc0)

~~~diff
- 00b66a54 ["INT_ADD", "register:40f0:8", ["const:b66a54:8", "const:4:8"]]
- 00b66a54 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b66cd8 ["INT_ADD", "register:40f0:8", ["const:b66cd8:8", "const:4:8"]]
+ 00b66cd8 ["CALL", null, ["callee:00c5c240:8"]]
- 00b66a54 bytes 57d50394
+ 00b66cd8 bytes 5ad50394
- 00b66a5c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:170:8"]]
- 00b66a5c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b66ce0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:3f0:8"]]
+ 00b66ce0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b66a5c bytes 60ba00f9
+ 00b66ce0 bytes 60fa01f9
- 00b66a3c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:170:8"]]
- 00b66a3c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b66cc0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:3f0:8"]]
+ 00b66cc0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b66a3c bytes 68ba40f9
+ 00b66cc0 bytes 68fa41f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f8fd3fc727ff1c3511037e56ebabd360"></a>

### [`00b66a7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66a7c.md) → [`00b66d00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66d00.md) _ZN8firebase15options_builder15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00b66d58",
      "incomplete_value": true,
      "site": "00b66d58",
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
            "const:3f8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66ad4",
      "incomplete_value": true,
      "site": "00b66ad4",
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
            "const:178:8"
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
      "definition_site": "00b66d34",
      "incomplete_value": true,
      "site": "00b66d40",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:3f0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66ab0",
      "incomplete_value": true,
      "site": "00b66abc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:170:8"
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
      "00b66d14",
      "READ",
      [
        "storage",
        "01127178",
        null,
        "undefined1"
      ]
    ],
    [
      "00b66d34",
      "READ",
      [
        "storage",
        "01127170",
        null,
        "undefined8"
      ]
    ],
    [
      "00b66d58",
      "WRITE",
      [
        "storage",
        "01127178",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b66d14",
      "READ",
      [
        "storage",
        "011273f8",
        null,
        "undefined1"
      ]
    ],
    [
      "00b66d34",
      "READ",
      [
        "storage",
        "011273f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b66d58",
      "WRITE",
      [
        "storage",
        "011273f8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b66abc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66a7c.md#insn-00b66abc) · [`00b66ad4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66a7c.md#insn-00b66ad4) · [`00b66a90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66a7c.md#insn-00b66a90)
- 新版 [`00b66d40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66d00.md#insn-00b66d40) · [`00b66d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66d00.md#insn-00b66d58) · [`00b66d14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66d00.md#insn-00b66d14)

~~~diff
- 00b66abc ["COPY", "register:0:8", ["register:4040:8"]]
- 00b66abc ["INT_ADD", "register:40f0:8", ["const:b66abc:8", "const:4:8"]]
- 00b66abc ["CALLIND", null, ["register:0:8"]]
+ 00b66d40 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b66d40 ["INT_ADD", "register:40f0:8", ["const:b66d40:8", "const:4:8"]]
+ 00b66d40 ["CALLIND", null, ["register:0:8"]]
- 00b66abc bytes 00013fd6
+ 00b66d40 bytes 00013fd6
- 00b66ad4 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b66ad4 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:178:8"]]
- 00b66ad4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b66d58 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b66d58 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:3f8:8"]]
+ 00b66d58 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b66ad4 bytes a0e20539
+ 00b66d58 bytes a0e20f39
- 00b66a90 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:178:8"]]
- 00b66a90 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00b66a90 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00b66d14 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:3f8:8"]]
+ 00b66d14 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00b66d14 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00b66a90 bytes a8e24539
+ 00b66d14 bytes a8e24f39
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-93de3decaea278ce68c9fdddf25406cf"></a>

### [`00b66ae8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66ae8.md) → [`00b66d6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66d6c.md) _ZN8firebase15options_builder12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00b66da8",
      "incomplete_value": true,
      "site": "00b66da8",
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
            "const:3f8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66b24",
      "incomplete_value": true,
      "site": "00b66b24",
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
            "const:178:8"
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
      "definition_site": "00b66dc8",
      "incomplete_value": true,
      "site": "00b66dc8",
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
            "const:3f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66b44",
      "incomplete_value": true,
      "site": "00b66b44",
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
            "const:170:8"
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
      "definition_site": "00b66d84",
      "incomplete_value": true,
      "site": "00b66d84",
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
      "definition_site": "00b66b00",
      "incomplete_value": true,
      "site": "00b66b00",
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
      "00b66d80",
      "READ",
      [
        "storage",
        "01127170",
        null,
        "undefined8"
      ]
    ],
    [
      "00b66d8c",
      "READ",
      [
        "storage",
        "01127178",
        null,
        "undefined1"
      ]
    ],
    [
      "00b66da8",
      "WRITE",
      [
        "storage",
        "01127178",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b66d80",
      "READ",
      [
        "storage",
        "011273f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b66d8c",
      "READ",
      [
        "storage",
        "011273f8",
        null,
        "undefined1"
      ]
    ],
    [
      "00b66da8",
      "WRITE",
      [
        "storage",
        "011273f8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b66b24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66ae8.md#insn-00b66b24) · [`00b66b40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66ae8.md#insn-00b66b40) · [`00b66b44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66ae8.md#insn-00b66b44)
- 新版 [`00b66da8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66d6c.md#insn-00b66da8) · [`00b66dc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66d6c.md#insn-00b66dc4) · [`00b66dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66d6c.md#insn-00b66dc8)

~~~diff
- 00b66b24 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b66b24 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b66b24 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:178:8"]]
- 00b66b24 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b66da8 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b66da8 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b66da8 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:3f8:8"]]
+ 00b66da8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b66b24 bytes bfe20539
+ 00b66da8 bytes bfe20f39
- 00b66b40 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b66b40 ["INT_ADD", "register:40f0:8", ["const:b66b40:8", "const:4:8"]]
- 00b66b40 ["CALLIND", null, ["register:0:8"]]
+ 00b66dc4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b66dc4 ["INT_ADD", "register:40f0:8", ["const:b66dc4:8", "const:4:8"]]
+ 00b66dc4 ["CALLIND", null, ["register:0:8"]]
- 00b66b40 bytes 00013fd6
+ 00b66dc4 bytes 00013fd6
- 00b66b44 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:170:8"]]
- 00b66b44 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b66b44 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b66dc8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:3f0:8"]]
+ 00b66dc8 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b66dc8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b66b44 bytes 9fba00f9
+ 00b66dc8 bytes 9ffa01f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2dea78d47e969615628587b725177833"></a>

### [`00b66b58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66b58.md) → [`00b66ddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66ddc.md) _ZN8firebase15options_builder14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b66e1c",
      "incomplete_value": true,
      "site": "00b66e1c",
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
            "const:3f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66b98",
      "incomplete_value": true,
      "site": "00b66b98",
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
            "const:170:8"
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
      "definition_site": "00b66df8",
      "incomplete_value": true,
      "site": "00b66df8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b66b74",
      "incomplete_value": true,
      "site": "00b66b74",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b66e00",
      "incomplete_value": false,
      "site": "00b66e14",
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
            "const:a49:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66b7c",
      "incomplete_value": false,
      "site": "00b66b90",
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
            "const:ad4:8"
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
      "00b66df0",
      "READ",
      [
        "storage",
        "01127170",
        null,
        "undefined8"
      ]
    ],
    [
      "00b66e00",
      "PARAM",
      [
        "storage",
        "002a2ad4",
        null,
        "string"
      ]
    ],
    [
      "00b66e1c",
      "WRITE",
      [
        "storage",
        "01127170",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b66df0",
      "READ",
      [
        "storage",
        "011273f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b66e00",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ],
    [
      "00b66e1c",
      "WRITE",
      [
        "storage",
        "011273f0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b66b90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66b58.md#insn-00b66b90) · [`00b66b98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66b58.md#insn-00b66b98) · [`00b66b6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66b58.md#insn-00b66b6c)
- 新版 [`00b66e14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66ddc.md#insn-00b66e14) · [`00b66e1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66ddc.md#insn-00b66e1c) · [`00b66df0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66ddc.md#insn-00b66df0)

~~~diff
- 00b66b90 ["INT_ADD", "register:40f0:8", ["const:b66b90:8", "const:4:8"]]
- 00b66b90 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b66e14 ["INT_ADD", "register:40f0:8", ["const:b66e14:8", "const:4:8"]]
+ 00b66e14 ["CALL", null, ["callee:00c5c240:8"]]
- 00b66b90 bytes 08d50394
+ 00b66e14 bytes 0bd50394
- 00b66b98 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:170:8"]]
- 00b66b98 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b66e1c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:3f0:8"]]
+ 00b66e1c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b66b98 bytes 80ba00f9
+ 00b66e1c bytes 80fa01f9
- 00b66b6c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:170:8"]]
- 00b66b6c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b66df0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:3f0:8"]]
+ 00b66df0 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b66b6c bytes 81ba40f9
+ 00b66df0 bytes 81fa41f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-15ae5fd850b316abee7b46914355a77f"></a>

### [`00b66bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66bc8.md) → [`00b66e4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66e4c.md) _ZN8firebase15options_builder11GetMethodIdENS0_6MethodE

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
      "definition_site": "00b66e68",
      "incomplete_value": false,
      "site": "00b66e6c",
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
      "definition_site": "00b66be4",
      "incomplete_value": false,
      "site": "00b66be8",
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
      "definition_site": "00b66e78",
      "incomplete_value": true,
      "site": "00b66e84",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "00b66bf4",
      "incomplete_value": true,
      "site": "00b66c00",
      "value": [
        "LOAD",
        "8",
        [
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
      "00b66e68",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00b66e78",
      "DATA",
      [
        "storage",
        "01127180",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b66e68",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b66e78",
      "DATA",
      [
        "storage",
        "01127400",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b66be8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66bc8.md#insn-00b66be8) · [`00b66be4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66bc8.md#insn-00b66be4) · [`00b66bf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66bc8.md#insn-00b66bf0)
- 新版 [`00b66e6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66e4c.md#insn-00b66e6c) · [`00b66e68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66e4c.md#insn-00b66e68) · [`00b66e74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66e4c.md#insn-00b66e74)

~~~diff
- 00b66be8 ["INT_ADD", "register:40f0:8", ["const:b66be8:8", "const:4:8"]]
- 00b66be8 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b66e6c ["INT_ADD", "register:40f0:8", ["const:b66e6c:8", "const:4:8"]]
+ 00b66e6c ["CALL", null, ["callee:00c5c330:8"]]
- 00b66be8 bytes 2ed50394
+ 00b66e6c bytes 31d50394
- 00b66be4 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00b66be4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b66be4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b66be4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b66e68 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00b66e68 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b66e68 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b66e68 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b66be4 bytes 008c1191
+ 00b66e68 bytes 00600f91
- 00b66bf0 ["COPY", "tmp:0:8", ["const:180:8"]]
- 00b66bf0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b66bf0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b66bf0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b66e74 ["COPY", "tmp:0:8", ["const:400:8"]]
+ 00b66e74 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b66e74 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b66e74 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b66bf0 bytes 08010691
+ 00b66e74 bytes 08011091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-63633f34da4c5468e0e3b8c0165cb898"></a>

### [`00b66c04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66c04.md) → [`00b66e88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66e88.md) _ZN8firebase15options_builder13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bf90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bf90.md) [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 78.57% / 新版 78.57%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `store_condition` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b66ec8",
      "incomplete_value": true,
      "site": "00b66ec8",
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
            "const:3f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66c44",
      "incomplete_value": true,
      "site": "00b66c44",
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
            "const:170:8"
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
      "definition_site": "00b66ea4",
      "incomplete_value": true,
      "site": "00b66ea4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b66c20",
      "incomplete_value": true,
      "site": "00b66c20",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00b66c20"
      ],
      [
        "FALL_THROUGH",
        "00b66ea4"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00b66ea4",
      "incomplete_value": true,
      "site": "00b66ec8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b66c20",
      "incomplete_value": true,
      "site": "00b66c44",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b66e9c",
      "READ",
      [
        "storage",
        "01127170",
        null,
        "undefined8"
      ]
    ],
    [
      "00b66eac",
      "PARAM",
      [
        "storage",
        "002a2ad4",
        null,
        "string"
      ]
    ],
    [
      "00b66ec8",
      "WRITE",
      [
        "storage",
        "01127170",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b66e9c",
      "READ",
      [
        "storage",
        "011273f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b66eac",
      "PARAM",
      [
        "storage",
        "002a2a49",
        null,
        "string"
      ]
    ],
    [
      "00b66ec8",
      "WRITE",
      [
        "storage",
        "011273f0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b66c44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66c04.md#insn-00b66c44) · [`00b66c18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66c04.md#insn-00b66c18) · [`00b66c28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66c04.md#insn-00b66c28)
- 新版 [`00b66ec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66e88.md#insn-00b66ec8) · [`00b66e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66e88.md#insn-00b66e9c) · [`00b66eac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66e88.md#insn-00b66eac)

~~~diff
- 00b66c44 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:170:8"]]
- 00b66c44 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b66ec8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:3f0:8"]]
+ 00b66ec8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b66c44 bytes 80ba00f9
+ 00b66ec8 bytes 80fa01f9
- 00b66c18 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:170:8"]]
- 00b66c18 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b66e9c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:3f0:8"]]
+ 00b66e9c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b66c18 bytes 81ba40f9
+ 00b66e9c bytes 81fa41f9
- 00b66c28 ["COPY", "tmp:0:8", ["const:ad4:8"]]
- 00b66c28 ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
- 00b66c28 ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
- 00b66c28 ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
+ 00b66eac ["COPY", "tmp:0:8", ["const:a49:8"]]
+ 00b66eac ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
+ 00b66eac ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
+ 00b66eac ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
- 00b66c28 bytes 63502b91
+ 00b66eac bytes 63242991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-42cb1960ffa166a0209a20eaab873569"></a>

### [`00b66c74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66c74.md) → [`00b66ef8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66ef8.md) _ZN8firebase15options_builder10GetFieldIdENS0_5FieldE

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
      "definition_site": "00b66f14",
      "incomplete_value": false,
      "site": "00b66f18",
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
      "definition_site": "00b66c90",
      "incomplete_value": false,
      "site": "00b66c94",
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
      "00b66f14",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00b66f24",
      "DATA",
      [
        "storage",
        "011271c0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b66f14",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b66f24",
      "DATA",
      [
        "storage",
        "01127440",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b66c94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66c74.md#insn-00b66c94) · [`00b66c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66c74.md#insn-00b66c90) · [`00b66c9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66c74.md#insn-00b66c9c)
- 新版 [`00b66f18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66ef8.md#insn-00b66f18) · [`00b66f14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66ef8.md#insn-00b66f14) · [`00b66f20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66ef8.md#insn-00b66f20)

~~~diff
- 00b66c94 ["INT_ADD", "register:40f0:8", ["const:b66c94:8", "const:4:8"]]
- 00b66c94 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b66f18 ["INT_ADD", "register:40f0:8", ["const:b66f18:8", "const:4:8"]]
+ 00b66f18 ["CALL", null, ["callee:00c5c330:8"]]
- 00b66c94 bytes 03d50394
+ 00b66f18 bytes 06d50394
- 00b66c90 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00b66c90 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b66c90 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b66c90 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b66f14 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00b66f14 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b66f14 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b66f14 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b66c90 bytes 00681891
+ 00b66f14 bytes 003c1691
- 00b66c9c ["COPY", "tmp:0:8", ["const:1c0:8"]]
- 00b66c9c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b66c9c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b66c9c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b66f20 ["COPY", "tmp:0:8", ["const:440:8"]]
+ 00b66f20 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b66f20 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b66f20 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b66c9c bytes 08010791
+ 00b66f20 bytes 08011191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e725bb24719e6b02f21227e90c3ad7cf"></a>

### [`00b66cb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66cb0.md) → [`00b66f34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66f34.md) _ZN8firebase7options19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEENS_4util16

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
      "definition_site": "00b66f60",
      "incomplete_value": true,
      "site": "00b66f60",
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
            "const:448:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66cdc",
      "incomplete_value": true,
      "site": "00b66cdc",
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
            "const:1c8:8"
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
      "definition_site": "00b66f48",
      "incomplete_value": true,
      "site": "00b66f48",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b66cc4",
      "incomplete_value": true,
      "site": "00b66cc4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b66f54",
      "incomplete_value": false,
      "site": "00b66f58",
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
            "const:95b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66cd0",
      "incomplete_value": false,
      "site": "00b66cd4",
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
            "const:a7a:8"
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
      "00b66f44",
      "READ",
      [
        "storage",
        "011271c8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b66f54",
      "PARAM",
      [
        "storage",
        "002b5a7a",
        null,
        "string"
      ]
    ],
    [
      "00b66f60",
      "WRITE",
      [
        "storage",
        "011271c8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b66f44",
      "READ",
      [
        "storage",
        "01127448",
        null,
        "undefined8"
      ]
    ],
    [
      "00b66f54",
      "PARAM",
      [
        "storage",
        "002b595b",
        null,
        "string"
      ]
    ],
    [
      "00b66f60",
      "WRITE",
      [
        "storage",
        "01127448",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b66cd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66cb0.md#insn-00b66cd4) · [`00b66cdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66cb0.md#insn-00b66cdc) · [`00b66cc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66cb0.md#insn-00b66cc0)
- 新版 [`00b66f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66f34.md#insn-00b66f58) · [`00b66f60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66f34.md#insn-00b66f60) · [`00b66f44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66f34.md#insn-00b66f44)

~~~diff
- 00b66cd4 ["INT_ADD", "register:40f0:8", ["const:b66cd4:8", "const:4:8"]]
- 00b66cd4 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b66f58 ["INT_ADD", "register:40f0:8", ["const:b66f58:8", "const:4:8"]]
+ 00b66f58 ["CALL", null, ["callee:00c5c240:8"]]
- 00b66cd4 bytes b7d40394
+ 00b66f58 bytes bad40394
- 00b66cdc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:1c8:8"]]
- 00b66cdc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b66f60 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:448:8"]]
+ 00b66f60 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b66cdc bytes 60e600f9
+ 00b66f60 bytes 602602f9
- 00b66cc0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:1c8:8"]]
- 00b66cc0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b66f44 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:448:8"]]
+ 00b66f44 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b66cc0 bytes 68e640f9
+ 00b66f44 bytes 682642f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7f9a59a451192fb2cddfb29c80a92d9c"></a>

### [`00b66cf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66cf0.md) → [`00b66f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66f74.md) _ZN8firebase7options19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEE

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
      "definition_site": "00b66fa0",
      "incomplete_value": true,
      "site": "00b66fa0",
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
            "const:448:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66d1c",
      "incomplete_value": true,
      "site": "00b66d1c",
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
            "const:1c8:8"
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
      "definition_site": "00b66f88",
      "incomplete_value": true,
      "site": "00b66f88",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b66d04",
      "incomplete_value": true,
      "site": "00b66d04",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b66f90",
      "incomplete_value": false,
      "site": "00b66f98",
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
            "const:95b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66d0c",
      "incomplete_value": false,
      "site": "00b66d14",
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
            "const:a7a:8"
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
      "00b66f84",
      "READ",
      [
        "storage",
        "011271c8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b66f90",
      "PARAM",
      [
        "storage",
        "002b5a7a",
        null,
        "string"
      ]
    ],
    [
      "00b66fa0",
      "WRITE",
      [
        "storage",
        "011271c8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b66f84",
      "READ",
      [
        "storage",
        "01127448",
        null,
        "undefined8"
      ]
    ],
    [
      "00b66f90",
      "PARAM",
      [
        "storage",
        "002b595b",
        null,
        "string"
      ]
    ],
    [
      "00b66fa0",
      "WRITE",
      [
        "storage",
        "01127448",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b66d14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66cf0.md#insn-00b66d14) · [`00b66d1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66cf0.md#insn-00b66d1c) · [`00b66d00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66cf0.md#insn-00b66d00)
- 新版 [`00b66f98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66f74.md#insn-00b66f98) · [`00b66fa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66f74.md#insn-00b66fa0) · [`00b66f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66f74.md#insn-00b66f84)

~~~diff
- 00b66d14 ["INT_ADD", "register:40f0:8", ["const:b66d14:8", "const:4:8"]]
- 00b66d14 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b66f98 ["INT_ADD", "register:40f0:8", ["const:b66f98:8", "const:4:8"]]
+ 00b66f98 ["CALL", null, ["callee:00c5c240:8"]]
- 00b66d14 bytes a7d40394
+ 00b66f98 bytes aad40394
- 00b66d1c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:1c8:8"]]
- 00b66d1c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b66fa0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:448:8"]]
+ 00b66fa0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b66d1c bytes 60e600f9
+ 00b66fa0 bytes 602602f9
- 00b66d00 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:1c8:8"]]
- 00b66d00 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b66f84 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:448:8"]]
+ 00b66f84 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b66d00 bytes 68e640f9
+ 00b66f84 bytes 682642f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c49fff1152a5ac90e6ab69e6712c37d1"></a>

### [`00b66d30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66d30.md) → [`00b66fb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66fb4.md) _ZN8firebase7options10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00b66fe4",
      "incomplete_value": true,
      "site": "00b66fe4",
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
            "const:448:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66d60",
      "incomplete_value": true,
      "site": "00b66d60",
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
            "const:1c8:8"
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
      "definition_site": "00b66fc8",
      "incomplete_value": true,
      "site": "00b66fc8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b66d44",
      "incomplete_value": true,
      "site": "00b66d44",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b66fd4",
      "incomplete_value": false,
      "site": "00b66fdc",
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
            "const:95b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66d50",
      "incomplete_value": false,
      "site": "00b66d58",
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
            "const:a7a:8"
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
      "00b66fc4",
      "READ",
      [
        "storage",
        "011271c8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b66fd4",
      "PARAM",
      [
        "storage",
        "002b5a7a",
        null,
        "string"
      ]
    ],
    [
      "00b66fe4",
      "WRITE",
      [
        "storage",
        "011271c8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b66fc4",
      "READ",
      [
        "storage",
        "01127448",
        null,
        "undefined8"
      ]
    ],
    [
      "00b66fd4",
      "PARAM",
      [
        "storage",
        "002b595b",
        null,
        "string"
      ]
    ],
    [
      "00b66fe4",
      "WRITE",
      [
        "storage",
        "01127448",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b66d58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66d30.md#insn-00b66d58) · [`00b66d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66d30.md#insn-00b66d60) · [`00b66d40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66d30.md#insn-00b66d40)
- 新版 [`00b66fdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66fb4.md#insn-00b66fdc) · [`00b66fe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66fb4.md#insn-00b66fe4) · [`00b66fc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66fb4.md#insn-00b66fc4)

~~~diff
- 00b66d58 ["INT_ADD", "register:40f0:8", ["const:b66d58:8", "const:4:8"]]
- 00b66d58 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b66fdc ["INT_ADD", "register:40f0:8", ["const:b66fdc:8", "const:4:8"]]
+ 00b66fdc ["CALL", null, ["callee:00c5c240:8"]]
- 00b66d58 bytes 96d40394
+ 00b66fdc bytes 99d40394
- 00b66d60 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:1c8:8"]]
- 00b66d60 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b66fe4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:448:8"]]
+ 00b66fe4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b66d60 bytes 60e600f9
+ 00b66fe4 bytes 602602f9
- 00b66d40 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:1c8:8"]]
- 00b66d40 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b66fc4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:448:8"]]
+ 00b66fc4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b66d40 bytes 68e640f9
+ 00b66fc4 bytes 682642f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-64f04678f690572af069fd2f8019ee81"></a>

### [`00b66d74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66d74.md) → [`00b66ff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66ff8.md) _ZN8firebase7options10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00b67028",
      "incomplete_value": true,
      "site": "00b67028",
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
            "const:448:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66da4",
      "incomplete_value": true,
      "site": "00b66da4",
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
            "const:1c8:8"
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
    "old": {
      "definition_site": "00b66d88",
      "incomplete_value": true,
      "site": "00b66d88",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b67014",
      "incomplete_value": false,
      "site": "00b67020",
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
            "const:95b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66d90",
      "incomplete_value": false,
      "site": "00b66d9c",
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
            "const:a7a:8"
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
      "00b67008",
      "READ",
      [
        "storage",
        "011271c8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b67014",
      "PARAM",
      [
        "storage",
        "002b5a7a",
        null,
        "string"
      ]
    ],
    [
      "00b67028",
      "WRITE",
      [
        "storage",
        "011271c8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b67008",
      "READ",
      [
        "storage",
        "01127448",
        null,
        "undefined8"
      ]
    ],
    [
      "00b67014",
      "PARAM",
      [
        "storage",
        "002b595b",
        null,
        "string"
      ]
    ],
    [
      "00b67028",
      "WRITE",
      [
        "storage",
        "01127448",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b66d9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66d74.md#insn-00b66d9c) · [`00b66da4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66d74.md#insn-00b66da4) · [`00b66d84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66d74.md#insn-00b66d84)
- 新版 [`00b67020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66ff8.md#insn-00b67020) · [`00b67028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66ff8.md#insn-00b67028) · [`00b67008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66ff8.md#insn-00b67008)

~~~diff
- 00b66d9c ["INT_ADD", "register:40f0:8", ["const:b66d9c:8", "const:4:8"]]
- 00b66d9c ["CALL", null, ["callee:00c5c240:8"]]
+ 00b67020 ["INT_ADD", "register:40f0:8", ["const:b67020:8", "const:4:8"]]
+ 00b67020 ["CALL", null, ["callee:00c5c240:8"]]
- 00b66d9c bytes 85d40394
+ 00b67020 bytes 88d40394
- 00b66da4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:1c8:8"]]
- 00b66da4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b67028 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:448:8"]]
+ 00b67028 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b66da4 bytes 60e600f9
+ 00b67028 bytes 602602f9
- 00b66d84 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:1c8:8"]]
- 00b66d84 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b67008 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:448:8"]]
+ 00b67008 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b66d84 bytes 68e640f9
+ 00b67008 bytes 682642f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1df56afe305a6c8e853340820247cc82"></a>

### [`00b66dc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66dc4.md) → [`00b67048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67048.md) _ZN8firebase7options15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00b670a0",
      "incomplete_value": true,
      "site": "00b670a0",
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
            "const:450:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66e1c",
      "incomplete_value": true,
      "site": "00b66e1c",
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
            "const:1d0:8"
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
      "definition_site": "00b6707c",
      "incomplete_value": true,
      "site": "00b67088",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00b66df8",
      "incomplete_value": true,
      "site": "00b66e04",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "00b6705c",
      "READ",
      [
        "storage",
        "011271d0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b6707c",
      "READ",
      [
        "storage",
        "011271c8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b670a0",
      "WRITE",
      [
        "storage",
        "011271d0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b6705c",
      "READ",
      [
        "storage",
        "01127450",
        null,
        "undefined1"
      ]
    ],
    [
      "00b6707c",
      "READ",
      [
        "storage",
        "01127448",
        null,
        "undefined8"
      ]
    ],
    [
      "00b670a0",
      "WRITE",
      [
        "storage",
        "01127450",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b66e04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66dc4.md#insn-00b66e04) · [`00b66e1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66dc4.md#insn-00b66e1c) · [`00b66dd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66dc4.md#insn-00b66dd8)
- 新版 [`00b67088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67048.md#insn-00b67088) · [`00b670a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67048.md#insn-00b670a0) · [`00b6705c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67048.md#insn-00b6705c)

~~~diff
- 00b66e04 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b66e04 ["INT_ADD", "register:40f0:8", ["const:b66e04:8", "const:4:8"]]
- 00b66e04 ["CALLIND", null, ["register:0:8"]]
+ 00b67088 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b67088 ["INT_ADD", "register:40f0:8", ["const:b67088:8", "const:4:8"]]
+ 00b67088 ["CALLIND", null, ["register:0:8"]]
- 00b66e04 bytes 00013fd6
+ 00b67088 bytes 00013fd6
- 00b66e1c ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b66e1c ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:1d0:8"]]
- 00b66e1c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b670a0 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b670a0 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:450:8"]]
+ 00b670a0 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b66e1c bytes a0420739
+ 00b670a0 bytes a0421139
- 00b66dd8 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:1d0:8"]]
- 00b66dd8 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00b66dd8 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00b6705c ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:450:8"]]
+ 00b6705c ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00b6705c ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00b66dd8 bytes a8424739
+ 00b6705c bytes a8425139
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7d6cb63504056329ab55d1bde2f810cb"></a>

### [`00b66e30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66e30.md) → [`00b670b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b670b4.md) _ZN8firebase7options12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00b670f0",
      "incomplete_value": true,
      "site": "00b670f0",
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
            "const:450:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66e6c",
      "incomplete_value": true,
      "site": "00b66e6c",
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
            "const:1d0:8"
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
      "definition_site": "00b67110",
      "incomplete_value": true,
      "site": "00b67110",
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
            "const:448:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66e8c",
      "incomplete_value": true,
      "site": "00b66e8c",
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
            "const:1c8:8"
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
      "definition_site": "00b670cc",
      "incomplete_value": true,
      "site": "00b670cc",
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
      "definition_site": "00b66e48",
      "incomplete_value": true,
      "site": "00b66e48",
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
      "00b670c8",
      "READ",
      [
        "storage",
        "011271c8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b670d4",
      "READ",
      [
        "storage",
        "011271d0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b670f0",
      "WRITE",
      [
        "storage",
        "011271d0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b670c8",
      "READ",
      [
        "storage",
        "01127448",
        null,
        "undefined8"
      ]
    ],
    [
      "00b670d4",
      "READ",
      [
        "storage",
        "01127450",
        null,
        "undefined1"
      ]
    ],
    [
      "00b670f0",
      "WRITE",
      [
        "storage",
        "01127450",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b66e6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66e30.md#insn-00b66e6c) · [`00b66e88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66e30.md#insn-00b66e88) · [`00b66e8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66e30.md#insn-00b66e8c)
- 新版 [`00b670f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b670b4.md#insn-00b670f0) · [`00b6710c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b670b4.md#insn-00b6710c) · [`00b67110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b670b4.md#insn-00b67110)

~~~diff
- 00b66e6c ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b66e6c ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b66e6c ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:1d0:8"]]
- 00b66e6c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b670f0 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b670f0 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b670f0 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:450:8"]]
+ 00b670f0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b66e6c bytes bf420739
+ 00b670f0 bytes bf421139
- 00b66e88 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b66e88 ["INT_ADD", "register:40f0:8", ["const:b66e88:8", "const:4:8"]]
- 00b66e88 ["CALLIND", null, ["register:0:8"]]
+ 00b6710c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b6710c ["INT_ADD", "register:40f0:8", ["const:b6710c:8", "const:4:8"]]
+ 00b6710c ["CALLIND", null, ["register:0:8"]]
- 00b66e88 bytes 00013fd6
+ 00b6710c bytes 00013fd6
- 00b66e8c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:1c8:8"]]
- 00b66e8c ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b66e8c ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b67110 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:448:8"]]
+ 00b67110 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b67110 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b66e8c bytes 9fe600f9
+ 00b67110 bytes 9f2602f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-daa6cc81c4b68d9c90ca761abd397bad"></a>

### [`00b66ea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66ea0.md) → [`00b67124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67124.md) _ZN8firebase7options14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b67164",
      "incomplete_value": true,
      "site": "00b67164",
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
            "const:448:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66ee0",
      "incomplete_value": true,
      "site": "00b66ee0",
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
            "const:1c8:8"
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
      "definition_site": "00b67140",
      "incomplete_value": true,
      "site": "00b67140",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b66ebc",
      "incomplete_value": true,
      "site": "00b66ebc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b67148",
      "incomplete_value": false,
      "site": "00b6715c",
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
            "const:95b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66ec4",
      "incomplete_value": false,
      "site": "00b66ed8",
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
            "const:a7a:8"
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
      "00b67138",
      "READ",
      [
        "storage",
        "011271c8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b67148",
      "PARAM",
      [
        "storage",
        "002b5a7a",
        null,
        "string"
      ]
    ],
    [
      "00b67164",
      "WRITE",
      [
        "storage",
        "011271c8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b67138",
      "READ",
      [
        "storage",
        "01127448",
        null,
        "undefined8"
      ]
    ],
    [
      "00b67148",
      "PARAM",
      [
        "storage",
        "002b595b",
        null,
        "string"
      ]
    ],
    [
      "00b67164",
      "WRITE",
      [
        "storage",
        "01127448",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b66ed8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66ea0.md#insn-00b66ed8) · [`00b66ee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66ea0.md#insn-00b66ee0) · [`00b66eb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66ea0.md#insn-00b66eb4)
- 新版 [`00b6715c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67124.md#insn-00b6715c) · [`00b67164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67124.md#insn-00b67164) · [`00b67138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67124.md#insn-00b67138)

~~~diff
- 00b66ed8 ["INT_ADD", "register:40f0:8", ["const:b66ed8:8", "const:4:8"]]
- 00b66ed8 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b6715c ["INT_ADD", "register:40f0:8", ["const:b6715c:8", "const:4:8"]]
+ 00b6715c ["CALL", null, ["callee:00c5c240:8"]]
- 00b66ed8 bytes 36d40394
+ 00b6715c bytes 39d40394
- 00b66ee0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:1c8:8"]]
- 00b66ee0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b67164 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:448:8"]]
+ 00b67164 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b66ee0 bytes 80e600f9
+ 00b67164 bytes 802602f9
- 00b66eb4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:1c8:8"]]
- 00b66eb4 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b67138 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:448:8"]]
+ 00b67138 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b66eb4 bytes 81e640f9
+ 00b67138 bytes 812642f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f8b9fc0ddeb6c3aa088ebe9667dac934"></a>

### [`00b66f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66f10.md) → [`00b67194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67194.md) _ZN8firebase7options11GetMethodIdENS0_6MethodE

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
      "definition_site": "00b671b0",
      "incomplete_value": false,
      "site": "00b671b4",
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
      "definition_site": "00b66f2c",
      "incomplete_value": false,
      "site": "00b66f30",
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
      "definition_site": "00b671c0",
      "incomplete_value": true,
      "site": "00b671cc",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "00b66f3c",
      "incomplete_value": true,
      "site": "00b66f48",
      "value": [
        "LOAD",
        "8",
        [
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
      "00b671b0",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00b671c0",
      "DATA",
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
      "00b671b0",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b671c0",
      "DATA",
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

- 旧版 [`00b66f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66f10.md#insn-00b66f30) · [`00b66f2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66f10.md#insn-00b66f2c) · [`00b66f38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66f10.md#insn-00b66f38)
- 新版 [`00b671b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67194.md#insn-00b671b4) · [`00b671b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67194.md#insn-00b671b0) · [`00b671bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b67194.md#insn-00b671bc)

~~~diff
- 00b66f30 ["INT_ADD", "register:40f0:8", ["const:b66f30:8", "const:4:8"]]
- 00b66f30 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b671b4 ["INT_ADD", "register:40f0:8", ["const:b671b4:8", "const:4:8"]]
+ 00b671b4 ["CALL", null, ["callee:00c5c330:8"]]
- 00b66f30 bytes 5cd40394
+ 00b671b4 bytes 5fd40394
- 00b66f2c ["COPY", "tmp:0:8", ["const:463:8"]]
- 00b66f2c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b66f2c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b66f2c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b671b0 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00b671b0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b671b0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b671b0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b66f2c bytes 008c1191
+ 00b671b0 bytes 00600f91
- 00b66f38 ["COPY", "tmp:0:8", ["const:1d8:8"]]
- 00b66f38 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b66f38 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b66f38 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b671bc ["COPY", "tmp:0:8", ["const:458:8"]]
+ 00b671bc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b671bc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b671bc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b66f38 bytes 08610791
+ 00b671bc bytes 08611191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d21c1f7ab77997b87b325702ed52faef"></a>

### [`00b66f4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66f4c.md) → [`00b671d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b671d0.md) _ZN8firebase7options13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b67210",
      "incomplete_value": true,
      "site": "00b67210",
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
            "const:448:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66f8c",
      "incomplete_value": true,
      "site": "00b66f8c",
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
            "const:1c8:8"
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
      "definition_site": "00b671ec",
      "incomplete_value": true,
      "site": "00b671ec",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b66f68",
      "incomplete_value": true,
      "site": "00b66f68",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b671f4",
      "incomplete_value": false,
      "site": "00b67208",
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
            "const:95b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b66f70",
      "incomplete_value": false,
      "site": "00b66f84",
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
            "const:a7a:8"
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
      "00b671e4",
      "READ",
      [
        "storage",
        "011271c8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b671f4",
      "PARAM",
      [
        "storage",
        "002b5a7a",
        null,
        "string"
      ]
    ],
    [
      "00b67210",
      "WRITE",
      [
        "storage",
        "011271c8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b671e4",
      "READ",
      [
        "storage",
        "01127448",
        null,
        "undefined8"
      ]
    ],
    [
      "00b671f4",
      "PARAM",
      [
        "storage",
        "002b595b",
        null,
        "string"
      ]
    ],
    [
      "00b67210",
      "WRITE",
      [
        "storage",
        "01127448",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b66f84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66f4c.md#insn-00b66f84) · [`00b66f8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66f4c.md#insn-00b66f8c) · [`00b66f60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b66f4c.md#insn-00b66f60)
- 新版 [`00b67208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b671d0.md#insn-00b67208) · [`00b67210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b671d0.md#insn-00b67210) · [`00b671e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b67/00b671d0.md#insn-00b671e4)

~~~diff
- 00b66f84 ["INT_ADD", "register:40f0:8", ["const:b66f84:8", "const:4:8"]]
- 00b66f84 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b67208 ["INT_ADD", "register:40f0:8", ["const:b67208:8", "const:4:8"]]
+ 00b67208 ["CALL", null, ["callee:00c5c240:8"]]
- 00b66f84 bytes 0bd40394
+ 00b67208 bytes 0ed40394
- 00b66f8c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:1c8:8"]]
- 00b66f8c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b67210 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:448:8"]]
+ 00b67210 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b66f8c bytes 80e600f9
+ 00b67210 bytes 802602f9
- 00b66f60 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:1c8:8"]]
- 00b66f60 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b671e4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:448:8"]]
+ 00b671e4 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b66f60 bytes 81e640f9
+ 00b671e4 bytes 812642f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

