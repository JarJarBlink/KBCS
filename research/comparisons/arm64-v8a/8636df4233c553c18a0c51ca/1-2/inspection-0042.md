# v16.0.3 → v16.0.4 · 要調査の変更候補 (42)

[一覧の目次](README.md)

<a id="compare-2859c7cf1eef2c82c1ef49c6eae21c0f"></a>

### [`00bf16bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf16bc.md) → [`00bf1940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1940.md) _ZNSt6__ndk18__sp_mut4lockEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c740.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf16cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf16bc.md#insn-00bf16cc)
- 新版 [`00bf1950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1940.md#insn-00bf1950)

~~~diff
- 00bf16cc ["INT_ADD", "register:40f0:8", ["const:bf16cc:8", "const:4:8"]]
- 00bf16cc ["CALL", null, ["callee:00c5c9d0:8"]]
+ 00bf1950 ["INT_ADD", "register:40f0:8", ["const:bf1950:8", "const:4:8"]]
+ 00bf1950 ["CALL", null, ["callee:00c5c9d0:8"]]
- 00bf16cc bytes 1dac0194
+ 00bf1950 bytes 20ac0194
~~~


<a id="compare-798e3005d3bffff41bfb85b77679d7d9"></a>

### [`00bf16e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf16e0.md) → [`00bf1964`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1964.md) _ZNSt6__ndk18__sp_mut6unlockEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c750.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf16f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf16e0.md#insn-00bf16f0)
- 新版 [`00bf1974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1964.md#insn-00bf1974)

~~~diff
- 00bf16f0 ["INT_ADD", "register:40f0:8", ["const:bf16f0:8", "const:4:8"]]
- 00bf16f0 ["CALL", null, ["callee:00c5c9e0:8"]]
+ 00bf1974 ["INT_ADD", "register:40f0:8", ["const:bf1974:8", "const:4:8"]]
+ 00bf1974 ["CALL", null, ["callee:00c5c9e0:8"]]
- 00bf16f0 bytes 18ac0194
+ 00bf1974 bytes 1bac0194
~~~


<a id="compare-44567aebf1f99ca794050132a4805e2f"></a>

### [`00bf1704`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf1704.md) → [`00bf1988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1988.md) _ZNSt6__ndk112__get_sp_mutEPKv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00bf19d4",
      "incomplete_value": true,
      "site": "00bf19d8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca5a18:8"
          ],
          [
            "INT_LEFT",
            "8",
            [
              "INT_AND",
              [
                "leaf",
                "const:3:4"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bf1750",
      "incomplete_value": true,
      "site": "00bf1754",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca5788:8"
          ],
          [
            "INT_LEFT",
            "8",
            [
              "INT_AND",
              [
                "leaf",
                "const:3:4"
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


#### 変更候補の命令位置

- 旧版 [`00bf1744`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf1704.md#insn-00bf1744)
- 新版 [`00bf19c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1988.md#insn-00bf19c8)

~~~diff
- 00bf1744 ["COPY", "register:4048:8", ["const:ca5788:8"]]
+ 00bf19c8 ["COPY", "register:4048:8", ["const:ca5a18:8"]]
- 00bf1744 bytes 29025a10
+ 00bf19c8 bytes 89025a10
~~~


<a id="compare-8aacbecb6091b04142422a605173dfc9"></a>

### [`00bf1934`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf1934.md) → [`00bf1bb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1bb8.md) _ZNSt11logic_erroraSERKS_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c54fc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54fc0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf195c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf1934.md#insn-00bf195c) · [`00bf1968`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf1934.md#insn-00bf1968) · [`00bf1978`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf1934.md#insn-00bf1978)
- 新版 [`00bf1be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1bb8.md#insn-00bf1be0) · [`00bf1bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1bb8.md#insn-00bf1bec) · [`00bf1bfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1bb8.md#insn-00bf1bfc)

~~~diff
- 00bf195c ["INT_ADD", "register:40f0:8", ["const:bf195c:8", "const:4:8"]]
- 00bf195c ["CALL", null, ["callee:00c54fc0:8"]]
+ 00bf1be0 ["INT_ADD", "register:40f0:8", ["const:bf1be0:8", "const:4:8"]]
+ 00bf1be0 ["CALL", null, ["callee:00c54fc0:8"]]
- 00bf195c bytes f58c0194
+ 00bf1be0 bytes f88c0194
- 00bf1968 ["INT_ADD", "register:40f0:8", ["const:bf1968:8", "const:4:8"]]
- 00bf1968 ["CALL", null, ["callee:00c54fc0:8"]]
+ 00bf1bec ["INT_ADD", "register:40f0:8", ["const:bf1bec:8", "const:4:8"]]
+ 00bf1bec ["CALL", null, ["callee:00c54fc0:8"]]
- 00bf1968 bytes f28c0194
+ 00bf1bec bytes f58c0194
- 00bf1978 ["INT_ADD", "register:40f0:8", ["const:bf1978:8", "const:4:8"]]
- 00bf1978 ["CALL", null, ["callee:00c591e0:8"]]
+ 00bf1bfc ["INT_ADD", "register:40f0:8", ["const:bf1bfc:8", "const:4:8"]]
+ 00bf1bfc ["CALL", null, ["callee:00c591e0:8"]]
- 00bf1978 bytes 769d0194
+ 00bf1bfc bytes 799d0194
~~~


<a id="compare-f68a7560100f7c6a935bcb36d74571e4"></a>

### [`00bf1ae4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf1ae4.md) → [`00bf1d68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1d68.md) _ZNSt13runtime_erroraSERKS_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c54fc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54fc0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf1b0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf1ae4.md#insn-00bf1b0c) · [`00bf1b18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf1ae4.md#insn-00bf1b18) · [`00bf1b28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf1ae4.md#insn-00bf1b28)
- 新版 [`00bf1d90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1d68.md#insn-00bf1d90) · [`00bf1d9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1d68.md#insn-00bf1d9c) · [`00bf1dac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1d68.md#insn-00bf1dac)

~~~diff
- 00bf1b0c ["INT_ADD", "register:40f0:8", ["const:bf1b0c:8", "const:4:8"]]
- 00bf1b0c ["CALL", null, ["callee:00c54fc0:8"]]
+ 00bf1d90 ["INT_ADD", "register:40f0:8", ["const:bf1d90:8", "const:4:8"]]
+ 00bf1d90 ["CALL", null, ["callee:00c54fc0:8"]]
- 00bf1b0c bytes 898c0194
+ 00bf1d90 bytes 8c8c0194
- 00bf1b18 ["INT_ADD", "register:40f0:8", ["const:bf1b18:8", "const:4:8"]]
- 00bf1b18 ["CALL", null, ["callee:00c54fc0:8"]]
+ 00bf1d9c ["INT_ADD", "register:40f0:8", ["const:bf1d9c:8", "const:4:8"]]
+ 00bf1d9c ["CALL", null, ["callee:00c54fc0:8"]]
- 00bf1b18 bytes 868c0194
+ 00bf1d9c bytes 898c0194
- 00bf1b28 ["INT_ADD", "register:40f0:8", ["const:bf1b28:8", "const:4:8"]]
- 00bf1b28 ["CALL", null, ["callee:00c591e0:8"]]
+ 00bf1dac ["INT_ADD", "register:40f0:8", ["const:bf1dac:8", "const:4:8"]]
+ 00bf1dac ["CALL", null, ["callee:00c591e0:8"]]
- 00bf1b28 bytes 0a9d0194
+ 00bf1dac bytes 0d9d0194
~~~


<a id="compare-c924688e789f9f7182bcdc4d079a505c"></a>

### [`00bf1b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf1b94.md) → [`00bf1e18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1e18.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE7replaceEmmPKcm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59110`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59110.md) · 呼出先 3件 [`00442c7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c7c.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c5c140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c140.md)
- 新版 呼出元 1件 [`00c593a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593a0.md) · 呼出先 3件 [`00442c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442c8c.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c5c3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf1c34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf1b94.md#insn-00bf1c34) · [`00bf1c80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf1b94.md#insn-00bf1c80) · [`00bf1c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf1b94.md#insn-00bf1c90)
- 新版 [`00bf1eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1e18.md#insn-00bf1eb8) · [`00bf1f04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1e18.md#insn-00bf1f04) · [`00bf1f14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1e18.md#insn-00bf1f14)

~~~diff
- 00bf1c34 ["INT_ADD", "register:40f0:8", ["const:bf1c34:8", "const:4:8"]]
- 00bf1c34 ["CALL", null, ["callee:00c5c3d0:8"]]
+ 00bf1eb8 ["INT_ADD", "register:40f0:8", ["const:bf1eb8:8", "const:4:8"]]
+ 00bf1eb8 ["CALL", null, ["callee:00c5c3d0:8"]]
- 00bf1c34 bytes 43a90194
+ 00bf1eb8 bytes 46a90194
- 00bf1c80 ["INT_ADD", "register:40f0:8", ["const:bf1c80:8", "const:4:8"]]
- 00bf1c80 ["CALL", null, ["callee:00c59270:8"]]
+ 00bf1f04 ["INT_ADD", "register:40f0:8", ["const:bf1f04:8", "const:4:8"]]
+ 00bf1f04 ["CALL", null, ["callee:00c59270:8"]]
- 00bf1c80 bytes d89c0194
+ 00bf1f04 bytes db9c0194
- 00bf1c90 ["INT_ADD", "register:40f0:8", ["const:bf1c90:8", "const:4:8"]]
- 00bf1c90 ["CALL", null, ["callee:00c59270:8"]]
+ 00bf1f14 ["INT_ADD", "register:40f0:8", ["const:bf1f14:8", "const:4:8"]]
+ 00bf1f14 ["CALL", null, ["callee:00c59270:8"]]
- 00bf1c90 bytes d49c0194
+ 00bf1f14 bytes d79c0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fd6d710931d788269aef8058e1e31eeb"></a>

### [`00bf1e20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf1e20.md) → [`00bf20a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf20a4.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6__initEPKcmm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf1e7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf1e20.md#insn-00bf1e7c) · [`00bf1ea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf1e20.md#insn-00bf1ea0) · [`00bf1ec0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf1e20.md#insn-00bf1ec0)
- 新版 [`00bf2100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf20a4.md#insn-00bf2100) · [`00bf2124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf20a4.md#insn-00bf2124) · [`00bf2144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf20a4.md#insn-00bf2144)

~~~diff
- 00bf1e7c ["INT_ADD", "register:40f0:8", ["const:bf1e7c:8", "const:4:8"]]
- 00bf1e7c ["CALL", null, ["callee:00c591c0:8"]]
+ 00bf2100 ["INT_ADD", "register:40f0:8", ["const:bf2100:8", "const:4:8"]]
+ 00bf2100 ["CALL", null, ["callee:00c591c0:8"]]
- 00bf1e7c bytes 2d9c0194
+ 00bf2100 bytes 309c0194
- 00bf1ea0 ["INT_ADD", "register:40f0:8", ["const:bf1ea0:8", "const:4:8"]]
- 00bf1ea0 ["CALL", null, ["callee:00c59270:8"]]
+ 00bf2124 ["INT_ADD", "register:40f0:8", ["const:bf2124:8", "const:4:8"]]
+ 00bf2124 ["CALL", null, ["callee:00c59270:8"]]
- 00bf1ea0 bytes 509c0194
+ 00bf2124 bytes 539c0194
- 00bf1ec0 ["INT_ADD", "register:40f0:8", ["const:bf1ec0:8", "const:4:8"]]
- 00bf1ec0 ["CALL", null, ["callee:0043bad4:8"]]
+ 00bf2144 ["INT_ADD", "register:40f0:8", ["const:bf2144:8", "const:4:8"]]
+ 00bf2144 ["CALL", null, ["callee:0043bad4:8"]]
- 00bf1ec0 bytes 0127e197
+ 00bf2144 bytes 6426e197
~~~


<a id="compare-3f3579c24a1a9f181b5f97ed05088651"></a>

### [`00bf1ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf1ef0.md) → [`00bf2174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2174.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE7replaceEmmPKc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59120.md) · 呼出先 2件 [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md) [`00c59110`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59110.md)
- 新版 呼出元 1件 [`00c593b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593b0.md) · 呼出先 2件 [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c593a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf1f18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf1ef0.md#insn-00bf1f18)
- 新版 [`00bf219c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2174.md#insn-00bf219c)

~~~diff
- 00bf1f18 ["INT_ADD", "register:40f0:8", ["const:bf1f18:8", "const:4:8"]]
- 00bf1f18 ["CALL", null, ["callee:00c59310:8"]]
+ 00bf219c ["INT_ADD", "register:40f0:8", ["const:bf219c:8", "const:4:8"]]
+ 00bf219c ["CALL", null, ["callee:00c59310:8"]]
- 00bf1f18 bytes 5a9c0194
+ 00bf219c bytes 5d9c0194
~~~


<a id="compare-4598c16017634d3284660b36309b159a"></a>

### [`00bf1f70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf1f70.md) → [`00bf21f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf21f4.md) _ZNKSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE16find_last_not_ofEPKcmm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59070.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59300.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf1fcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf1f70.md#insn-00bf1fcc)
- 新版 [`00bf2250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf21f4.md#insn-00bf2250)

~~~diff
- 00bf1fcc ["INT_ADD", "register:40f0:8", ["const:bf1fcc:8", "const:4:8"]]
- 00bf1fcc ["CALL", null, ["callee:00c59300:8"]]
+ 00bf2250 ["INT_ADD", "register:40f0:8", ["const:bf2250:8", "const:4:8"]]
+ 00bf2250 ["CALL", null, ["callee:00c59300:8"]]
- 00bf1fcc bytes 299c0194
+ 00bf2250 bytes 2c9c0194
~~~


<a id="compare-7598ba30df703522e22287a8a1bdcbe3"></a>

### [`00bf2008`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf2008.md) → [`00bf228c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf228c.md) _ZNKSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE17find_first_not_ofEPKcmm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59070.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59300.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf205c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf2008.md#insn-00bf205c)
- 新版 [`00bf22e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf228c.md#insn-00bf22e0)

~~~diff
- 00bf205c ["INT_ADD", "register:40f0:8", ["const:bf205c:8", "const:4:8"]]
- 00bf205c ["CALL", null, ["callee:00c59300:8"]]
+ 00bf22e0 ["INT_ADD", "register:40f0:8", ["const:bf22e0:8", "const:4:8"]]
+ 00bf22e0 ["CALL", null, ["callee:00c59300:8"]]
- 00bf205c bytes 059c0194
+ 00bf22e0 bytes 089c0194
~~~


<a id="compare-67ace75ec6d6a52e6a557f8b880879d5"></a>

### [`00bf2094`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf2094.md) → [`00bf2318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2318.md) FUN_00bf2318

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00bf235c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf235c.md) · 呼出先 4件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`00bf25e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf25e0.md) · 呼出先 4件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf2140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf2094.md#insn-00bf2140) · [`00bf2158`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf2094.md#insn-00bf2158) · [`00bf2178`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf2094.md#insn-00bf2178)
- 新版 [`00bf23c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2318.md#insn-00bf23c4) · [`00bf23dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2318.md#insn-00bf23dc) · [`00bf23fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2318.md#insn-00bf23fc)

~~~diff
- 00bf2140 ["INT_ADD", "register:40f0:8", ["const:bf2140:8", "const:4:8"]]
- 00bf2140 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bf23c4 ["INT_ADD", "register:40f0:8", ["const:bf23c4:8", "const:4:8"]]
+ 00bf23c4 ["CALL", null, ["callee:00c591c0:8"]]
- 00bf2140 bytes 7c9b0194
+ 00bf23c4 bytes 7f9b0194
- 00bf2158 ["INT_ADD", "register:40f0:8", ["const:bf2158:8", "const:4:8"]]
- 00bf2158 ["CALL", null, ["callee:00c59270:8"]]
+ 00bf23dc ["INT_ADD", "register:40f0:8", ["const:bf23dc:8", "const:4:8"]]
+ 00bf23dc ["CALL", null, ["callee:00c59270:8"]]
- 00bf2158 bytes a29b0194
+ 00bf23dc bytes a59b0194
- 00bf2178 ["INT_ADD", "register:40f0:8", ["const:bf2178:8", "const:4:8"]]
- 00bf2178 ["CALL", null, ["callee:00c59270:8"]]
+ 00bf23fc ["INT_ADD", "register:40f0:8", ["const:bf23fc:8", "const:4:8"]]
+ 00bf23fc ["CALL", null, ["callee:00c59270:8"]]
- 00bf2178 bytes 9a9b0194
+ 00bf23fc bytes 9d9b0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-121401732c02603d42ab6fd70adf1c25"></a>

### [`00bf21fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf21fc.md) → [`00bf2480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2480.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6__initEPKcm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf2258`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf21fc.md#insn-00bf2258) · [`00bf2278`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf21fc.md#insn-00bf2278) · [`00bf2298`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf21fc.md#insn-00bf2298)
- 新版 [`00bf24dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2480.md#insn-00bf24dc) · [`00bf24fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2480.md#insn-00bf24fc) · [`00bf251c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2480.md#insn-00bf251c)

~~~diff
- 00bf2258 ["INT_ADD", "register:40f0:8", ["const:bf2258:8", "const:4:8"]]
- 00bf2258 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bf24dc ["INT_ADD", "register:40f0:8", ["const:bf24dc:8", "const:4:8"]]
+ 00bf24dc ["CALL", null, ["callee:00c591c0:8"]]
- 00bf2258 bytes 369b0194
+ 00bf24dc bytes 399b0194
- 00bf2278 ["INT_ADD", "register:40f0:8", ["const:bf2278:8", "const:4:8"]]
- 00bf2278 ["CALL", null, ["callee:00c59270:8"]]
+ 00bf24fc ["INT_ADD", "register:40f0:8", ["const:bf24fc:8", "const:4:8"]]
+ 00bf24fc ["CALL", null, ["callee:00c59270:8"]]
- 00bf2278 bytes 5a9b0194
+ 00bf24fc bytes 5d9b0194
- 00bf2298 ["INT_ADD", "register:40f0:8", ["const:bf2298:8", "const:4:8"]]
- 00bf2298 ["CALL", null, ["callee:0043bad4:8"]]
+ 00bf251c ["INT_ADD", "register:40f0:8", ["const:bf251c:8", "const:4:8"]]
+ 00bf251c ["CALL", null, ["callee:0043bad4:8"]]
- 00bf2298 bytes 0b26e197
+ 00bf251c bytes 6e25e197
~~~


<a id="compare-403e0c6bd9f770a5d340f1b86ec5d971"></a>

### [`00bf229c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf229c.md) → [`00bf2520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2520.md) _ZNKSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE2atEm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00442c7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c7c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00442c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442c8c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf22dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf229c.md#insn-00bf22dc)
- 新版 [`00bf2560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2520.md#insn-00bf2560)

~~~diff
- 00bf22dc ["INT_ADD", "register:40f0:8", ["const:bf22dc:8", "const:4:8"]]
- 00bf22dc ["CALL", null, ["callee:00442c8c:8"]]
+ 00bf2560 ["INT_ADD", "register:40f0:8", ["const:bf2560:8", "const:4:8"]]
+ 00bf2560 ["CALL", null, ["callee:00442c8c:8"]]
- 00bf22dc bytes 6842e197
+ 00bf2560 bytes cb41e197
~~~


<a id="compare-2beed5948a6c66dc2fb1c0419bb62e8a"></a>

### [`00bf235c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf235c.md) → [`00bf25e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf25e0.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE7replaceEmmmc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00442c7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c7c.md) [`00bf2094`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf2094.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00442c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442c8c.md) [`00bf2318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2318.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf23f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf235c.md#insn-00bf23f4) · [`00bf242c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf235c.md#insn-00bf242c) · [`00bf2440`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf235c.md#insn-00bf2440)
- 新版 [`00bf2678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf25e0.md#insn-00bf2678) · [`00bf26b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf25e0.md#insn-00bf26b0) · [`00bf26c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf25e0.md#insn-00bf26c4)

~~~diff
- 00bf23f4 ["INT_ADD", "register:40f0:8", ["const:bf23f4:8", "const:4:8"]]
- 00bf23f4 ["CALL", null, ["callee:00bf2318:8"]]
+ 00bf2678 ["INT_ADD", "register:40f0:8", ["const:bf2678:8", "const:4:8"]]
+ 00bf2678 ["CALL", null, ["callee:00bf2318:8"]]
- 00bf23f4 bytes 28ffff97
+ 00bf2678 bytes 28ffff97
- 00bf242c ["INT_ADD", "register:40f0:8", ["const:bf242c:8", "const:4:8"]]
- 00bf242c ["CALL", null, ["callee:00c59270:8"]]
+ 00bf26b0 ["INT_ADD", "register:40f0:8", ["const:bf26b0:8", "const:4:8"]]
+ 00bf26b0 ["CALL", null, ["callee:00c59270:8"]]
- 00bf242c bytes ed9a0194
+ 00bf26b0 bytes f09a0194
- 00bf2440 ["INT_ADD", "register:40f0:8", ["const:bf2440:8", "const:4:8"]]
- 00bf2440 ["CALL", null, ["callee:00c593c0:8"]]
+ 00bf26c4 ["INT_ADD", "register:40f0:8", ["const:bf26c4:8", "const:4:8"]]
+ 00bf26c4 ["CALL", null, ["callee:00c593c0:8"]]
- 00bf2440 bytes 3c9b0194
+ 00bf26c4 bytes 3f9b0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-68d23c7520ad5245593658d384370283"></a>

### [`00bf2490`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf2490.md) → [`00bf2714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2714.md) FUN_00bf2714

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00bf25dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf25dc.md) [`00bf3028`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3028.md) · 呼出先 5件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 2件 [`00bf2860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2860.md) [`00bf32ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf32ac.md) · 呼出先 5件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf2540`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf2490.md#insn-00bf2540) · [`00bf2580`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf2490.md#insn-00bf2580) · [`00bf2590`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf2490.md#insn-00bf2590)
- 新版 [`00bf27c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2714.md#insn-00bf27c4) · [`00bf2804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2714.md#insn-00bf2804) · [`00bf2814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2714.md#insn-00bf2814)

~~~diff
- 00bf2540 ["INT_ADD", "register:40f0:8", ["const:bf2540:8", "const:4:8"]]
- 00bf2540 ["CALL", null, ["callee:00c59270:8"]]
+ 00bf27c4 ["INT_ADD", "register:40f0:8", ["const:bf27c4:8", "const:4:8"]]
+ 00bf27c4 ["CALL", null, ["callee:00c59270:8"]]
- 00bf2540 bytes a89a0194
+ 00bf27c4 bytes ab9a0194
- 00bf2580 ["INT_ADD", "register:40f0:8", ["const:bf2580:8", "const:4:8"]]
- 00bf2580 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bf2804 ["INT_ADD", "register:40f0:8", ["const:bf2804:8", "const:4:8"]]
+ 00bf2804 ["CALL", null, ["callee:00c591c0:8"]]
- 00bf2580 bytes 6c9a0194
+ 00bf2804 bytes 6f9a0194
- 00bf2590 ["INT_ADD", "register:40f0:8", ["const:bf2590:8", "const:4:8"]]
- 00bf2590 ["CALL", null, ["callee:00c59330:8"]]
+ 00bf2814 ["INT_ADD", "register:40f0:8", ["const:bf2814:8", "const:4:8"]]
+ 00bf2814 ["CALL", null, ["callee:00c59330:8"]]
- 00bf2590 bytes c49a0194
+ 00bf2814 bytes c79a0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-91a7dfa089a4b66232b4cafb351e1f87"></a>

### [`00bf25dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf25dc.md) → [`00bf2860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2860.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignERKS5_mm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00442c7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c7c.md) [`00bf2490`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf2490.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00442c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442c8c.md) [`00bf2714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2714.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf2628`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf25dc.md#insn-00bf2628)
- 新版 [`00bf28ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2860.md#insn-00bf28ac)

~~~diff
- 00bf2628 ["INT_ADD", "register:40f0:8", ["const:bf2628:8", "const:4:8"]]
- 00bf2628 ["CALL", null, ["callee:00442c8c:8"]]
+ 00bf28ac ["INT_ADD", "register:40f0:8", ["const:bf28ac:8", "const:4:8"]]
+ 00bf28ac ["CALL", null, ["callee:00442c8c:8"]]
- 00bf2628 bytes 9541e197
+ 00bf28ac bytes f840e197
~~~


<a id="compare-4682e663ccc154d65d20e69088a1bc01"></a>

### [`00bf262c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf262c.md) → [`00bf28b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf28b0.md) _ZNKSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE4copyEPcmm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00442c7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c7c.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00442c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442c8c.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf2680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf262c.md#insn-00bf2680) · [`00bf2698`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf262c.md#insn-00bf2698)
- 新版 [`00bf2904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf28b0.md#insn-00bf2904) · [`00bf291c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf28b0.md#insn-00bf291c)

~~~diff
- 00bf2680 ["INT_ADD", "register:40f0:8", ["const:bf2680:8", "const:4:8"]]
- 00bf2680 ["CALL", null, ["callee:00c59270:8"]]
+ 00bf2904 ["INT_ADD", "register:40f0:8", ["const:bf2904:8", "const:4:8"]]
+ 00bf2904 ["CALL", null, ["callee:00c59270:8"]]
- 00bf2680 bytes 589a0194
+ 00bf2904 bytes 5b9a0194
- 00bf2698 ["INT_ADD", "register:40f0:8", ["const:bf2698:8", "const:4:8"]]
- 00bf2698 ["CALL", null, ["callee:00442c8c:8"]]
+ 00bf291c ["INT_ADD", "register:40f0:8", ["const:bf291c:8", "const:4:8"]]
+ 00bf291c ["CALL", null, ["callee:00442c8c:8"]]
- 00bf2698 bytes 7941e197
+ 00bf291c bytes dc40e197
~~~


<a id="compare-d4d41f47b635f274079e571aa14ab011"></a>

### [`00bf269c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf269c.md) → [`00bf2920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2920.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC1ERKS5_mmRKS4_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00442c7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c7c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00442c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442c8c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf2728`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf269c.md#insn-00bf2728) · [`00bf2748`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf269c.md#insn-00bf2748) · [`00bf276c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf269c.md#insn-00bf276c)
- 新版 [`00bf29ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2920.md#insn-00bf29ac) · [`00bf29cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2920.md#insn-00bf29cc) · [`00bf29f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2920.md#insn-00bf29f0)

~~~diff
- 00bf2728 ["INT_ADD", "register:40f0:8", ["const:bf2728:8", "const:4:8"]]
- 00bf2728 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bf29ac ["INT_ADD", "register:40f0:8", ["const:bf29ac:8", "const:4:8"]]
+ 00bf29ac ["CALL", null, ["callee:00c591c0:8"]]
- 00bf2728 bytes 029a0194
+ 00bf29ac bytes 059a0194
- 00bf2748 ["INT_ADD", "register:40f0:8", ["const:bf2748:8", "const:4:8"]]
- 00bf2748 ["CALL", null, ["callee:00c59270:8"]]
+ 00bf29cc ["INT_ADD", "register:40f0:8", ["const:bf29cc:8", "const:4:8"]]
+ 00bf29cc ["CALL", null, ["callee:00c59270:8"]]
- 00bf2748 bytes 269a0194
+ 00bf29cc bytes 299a0194
- 00bf276c ["INT_ADD", "register:40f0:8", ["const:bf276c:8", "const:4:8"]]
- 00bf276c ["CALL", null, ["callee:00442c8c:8"]]
+ 00bf29f0 ["INT_ADD", "register:40f0:8", ["const:bf29f0:8", "const:4:8"]]
+ 00bf29f0 ["CALL", null, ["callee:00442c8c:8"]]
- 00bf276c bytes 4441e197
+ 00bf29f0 bytes a740e197
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4666f9d38f66c1928adb4f6bdad941b7"></a>

### [`00bf2778`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf2778.md) → [`00bf29fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf29fc.md) _ZNKSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE4findEcm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59670`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59670.md) · 呼出先 1件 [`00c59070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59070.md)
- 新版 呼出元 1件 [`00c59900`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59900.md) · 呼出先 1件 [`00c59300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59300.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf27c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf2778.md#insn-00bf27c0)
- 新版 [`00bf2a44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf29fc.md#insn-00bf2a44)

~~~diff
- 00bf27c0 ["INT_ADD", "register:40f0:8", ["const:bf27c0:8", "const:4:8"]]
- 00bf27c0 ["CALL", null, ["callee:00c59300:8"]]
+ 00bf2a44 ["INT_ADD", "register:40f0:8", ["const:bf2a44:8", "const:4:8"]]
+ 00bf2a44 ["CALL", null, ["callee:00c59300:8"]]
- 00bf27c0 bytes 2c9a0194
+ 00bf2a44 bytes 2f9a0194
~~~


<a id="compare-ceac7c6f604df7ecb43d902637028df0"></a>

### [`00bf27e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf27e8.md) → [`00bf2a6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2a6c.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6__initEmc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf2844`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf27e8.md#insn-00bf2844) · [`00bf2864`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf27e8.md#insn-00bf2864) · [`00bf2884`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf27e8.md#insn-00bf2884)
- 新版 [`00bf2ac8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2a6c.md#insn-00bf2ac8) · [`00bf2ae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2a6c.md#insn-00bf2ae8) · [`00bf2b08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2a6c.md#insn-00bf2b08)

~~~diff
- 00bf2844 ["INT_ADD", "register:40f0:8", ["const:bf2844:8", "const:4:8"]]
- 00bf2844 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bf2ac8 ["INT_ADD", "register:40f0:8", ["const:bf2ac8:8", "const:4:8"]]
+ 00bf2ac8 ["CALL", null, ["callee:00c591c0:8"]]
- 00bf2844 bytes bb990194
+ 00bf2ac8 bytes be990194
- 00bf2864 ["INT_ADD", "register:40f0:8", ["const:bf2864:8", "const:4:8"]]
- 00bf2864 ["CALL", null, ["callee:00c593c0:8"]]
+ 00bf2ae8 ["INT_ADD", "register:40f0:8", ["const:bf2ae8:8", "const:4:8"]]
+ 00bf2ae8 ["CALL", null, ["callee:00c593c0:8"]]
- 00bf2864 bytes 339a0194
+ 00bf2ae8 bytes 369a0194
- 00bf2884 ["INT_ADD", "register:40f0:8", ["const:bf2884:8", "const:4:8"]]
- 00bf2884 ["CALL", null, ["callee:0043bad4:8"]]
+ 00bf2b08 ["INT_ADD", "register:40f0:8", ["const:bf2b08:8", "const:4:8"]]
+ 00bf2b08 ["CALL", null, ["callee:0043bad4:8"]]
- 00bf2884 bytes 9024e197
+ 00bf2b08 bytes f323e197
~~~


<a id="compare-30160a7e7b912109a54e1ead4576954c"></a>

### [`00bf2888`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf2888.md) → [`00bf2b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2b0c.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59000.md) · 呼出先 2件 [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md) [`00c5a070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a070.md)
- 新版 呼出元 1件 [`00c59290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59290.md) · 呼出先 2件 [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c5a300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a300.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf28ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf2888.md#insn-00bf28ac)
- 新版 [`00bf2b30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2b0c.md#insn-00bf2b30)

~~~diff
- 00bf28ac ["INT_ADD", "register:40f0:8", ["const:bf28ac:8", "const:4:8"]]
- 00bf28ac ["CALL", null, ["callee:00c59310:8"]]
+ 00bf2b30 ["INT_ADD", "register:40f0:8", ["const:bf2b30:8", "const:4:8"]]
+ 00bf2b30 ["CALL", null, ["callee:00c59310:8"]]
- 00bf28ac bytes f5990194
+ 00bf2b30 bytes f8990194
~~~


<a id="compare-ed5f62ea1c191d60746606ab53e60a4d"></a>

### [`00bf28d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf28d4.md) → [`00bf2b58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2b58.md) _ZNKSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE12find_last_ofEPKcmm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59070.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59300.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf2930`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf28d4.md#insn-00bf2930)
- 新版 [`00bf2bb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2b58.md#insn-00bf2bb4)

~~~diff
- 00bf2930 ["INT_ADD", "register:40f0:8", ["const:bf2930:8", "const:4:8"]]
- 00bf2930 ["CALL", null, ["callee:00c59300:8"]]
+ 00bf2bb4 ["INT_ADD", "register:40f0:8", ["const:bf2bb4:8", "const:4:8"]]
+ 00bf2bb4 ["CALL", null, ["callee:00c59300:8"]]
- 00bf2930 bytes d0990194
+ 00bf2bb4 bytes d3990194
~~~


<a id="compare-60147e76e8474406a4e52ed35b72ac6b"></a>

### [`00bf295c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf295c.md) → [`00bf2be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2be0.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c596a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c596a0.md) · 呼出先 4件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`00c59930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59930.md) · 呼出先 4件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf2a28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf295c.md#insn-00bf2a28) · [`00bf2a38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf295c.md#insn-00bf2a38) · [`00bf2a48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf295c.md#insn-00bf2a48)
- 新版 [`00bf2cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2be0.md#insn-00bf2cac) · [`00bf2cbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2be0.md#insn-00bf2cbc) · [`00bf2ccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2be0.md#insn-00bf2ccc)

~~~diff
- 00bf2a28 ["INT_ADD", "register:40f0:8", ["const:bf2a28:8", "const:4:8"]]
- 00bf2a28 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bf2cac ["INT_ADD", "register:40f0:8", ["const:bf2cac:8", "const:4:8"]]
+ 00bf2cac ["CALL", null, ["callee:00c591c0:8"]]
- 00bf2a28 bytes 42990194
+ 00bf2cac bytes 45990194
- 00bf2a38 ["INT_ADD", "register:40f0:8", ["const:bf2a38:8", "const:4:8"]]
- 00bf2a38 ["CALL", null, ["callee:00c59270:8"]]
+ 00bf2cbc ["INT_ADD", "register:40f0:8", ["const:bf2cbc:8", "const:4:8"]]
+ 00bf2cbc ["CALL", null, ["callee:00c59270:8"]]
- 00bf2a38 bytes 6a990194
+ 00bf2cbc bytes 6d990194
- 00bf2a48 ["INT_ADD", "register:40f0:8", ["const:bf2a48:8", "const:4:8"]]
- 00bf2a48 ["CALL", null, ["callee:00c591e0:8"]]
+ 00bf2ccc ["INT_ADD", "register:40f0:8", ["const:bf2ccc:8", "const:4:8"]]
+ 00bf2ccc ["CALL", null, ["callee:00c591e0:8"]]
- 00bf2a48 bytes 42990194
+ 00bf2ccc bytes 45990194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b6269c61bde2e60d67a00218d1abcfea"></a>

### [`00bf2ae0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf2ae0.md) → [`00bf2d64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2d64.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEmc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5b780`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b780.md) · 呼出先 4件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md)
- 新版 呼出元 1件 [`00c5ba10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5ba10.md) · 呼出先 4件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf2bbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf2ae0.md#insn-00bf2bbc) · [`00bf2bcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf2ae0.md#insn-00bf2bcc) · [`00bf2be8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf2ae0.md#insn-00bf2be8)
- 新版 [`00bf2e40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2d64.md#insn-00bf2e40) · [`00bf2e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2d64.md#insn-00bf2e50) · [`00bf2e6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2d64.md#insn-00bf2e6c)

~~~diff
- 00bf2bbc ["INT_ADD", "register:40f0:8", ["const:bf2bbc:8", "const:4:8"]]
- 00bf2bbc ["CALL", null, ["callee:00c591c0:8"]]
+ 00bf2e40 ["INT_ADD", "register:40f0:8", ["const:bf2e40:8", "const:4:8"]]
+ 00bf2e40 ["CALL", null, ["callee:00c591c0:8"]]
- 00bf2bbc bytes dd980194
+ 00bf2e40 bytes e0980194
- 00bf2bcc ["INT_ADD", "register:40f0:8", ["const:bf2bcc:8", "const:4:8"]]
- 00bf2bcc ["CALL", null, ["callee:00c591e0:8"]]
+ 00bf2e50 ["INT_ADD", "register:40f0:8", ["const:bf2e50:8", "const:4:8"]]
+ 00bf2e50 ["CALL", null, ["callee:00c591e0:8"]]
- 00bf2bcc bytes e1980194
+ 00bf2e50 bytes e4980194
- 00bf2be8 ["INT_ADD", "register:40f0:8", ["const:bf2be8:8", "const:4:8"]]
- 00bf2be8 ["CALL", null, ["callee:00c593c0:8"]]
+ 00bf2e6c ["INT_ADD", "register:40f0:8", ["const:bf2e6c:8", "const:4:8"]]
+ 00bf2e6c ["CALL", null, ["callee:00c593c0:8"]]
- 00bf2be8 bytes 52990194
+ 00bf2e6c bytes 55990194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0c83dd8232d625c7efc731d5913d8bd4"></a>

### [`00bf2c24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf2c24.md) → [`00bf2ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2ea8.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5a9d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a9d0.md) · 呼出先 2件 [`00442c7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c7c.md) [`00bf2c9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf2c9c.md)
- 新版 呼出元 1件 [`00c5ac60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ac60.md) · 呼出先 2件 [`00442c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442c8c.md) [`00bf2f20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2f20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf2c5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf2c24.md#insn-00bf2c5c) · [`00bf2c98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf2c24.md#insn-00bf2c98)
- 新版 [`00bf2ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2ea8.md#insn-00bf2ee0) · [`00bf2f1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2ea8.md#insn-00bf2f1c)

~~~diff
- 00bf2c5c ["INT_ADD", "register:40f0:8", ["const:bf2c5c:8", "const:4:8"]]
- 00bf2c5c ["CALL", null, ["callee:00bf2f20:8"]]
+ 00bf2ee0 ["INT_ADD", "register:40f0:8", ["const:bf2ee0:8", "const:4:8"]]
+ 00bf2ee0 ["CALL", null, ["callee:00bf2f20:8"]]
- 00bf2c5c bytes 10000094
+ 00bf2ee0 bytes 10000094
- 00bf2c98 ["INT_ADD", "register:40f0:8", ["const:bf2c98:8", "const:4:8"]]
- 00bf2c98 ["CALL", null, ["callee:00442c8c:8"]]
+ 00bf2f1c ["INT_ADD", "register:40f0:8", ["const:bf2f1c:8", "const:4:8"]]
+ 00bf2f1c ["CALL", null, ["callee:00442c8c:8"]]
- 00bf2c98 bytes f93fe197
+ 00bf2f1c bytes 5c3fe197
~~~


<a id="compare-dd37f255e36a29c56b7e64dc72650196"></a>

### [`00bf2c9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf2c9c.md) → [`00bf2f20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2f20.md) FUN_00bf2f20

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00bf2c24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf2c24.md) [`00c37148`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c37148.md) · 呼出先 1件 [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 2件 [`00bf2ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2ea8.md) [`00c373cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c373cc.md) · 呼出先 1件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf2cf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf2c9c.md#insn-00bf2cf4)
- 新版 [`00bf2f78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2f20.md#insn-00bf2f78)

~~~diff
- 00bf2cf4 ["INT_ADD", "register:40f0:8", ["const:bf2cf4:8", "const:4:8"]]
- 00bf2cf4 ["CALL", null, ["callee:00c59270:8"]]
+ 00bf2f78 ["INT_ADD", "register:40f0:8", ["const:bf2f78:8", "const:4:8"]]
+ 00bf2f78 ["CALL", null, ["callee:00c59270:8"]]
- 00bf2cf4 bytes bb980194
+ 00bf2f78 bytes be980194
~~~


<a id="compare-a184a68a49bdae7c4f4688ca653db7c0"></a>

### [`00bf2d30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf2d30.md) → [`00bf2fb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2fb4.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendERKS5_mm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00442c7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c7c.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c5c140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c140.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00442c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442c8c.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c5c3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf2dcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf2d30.md#insn-00bf2dcc) · [`00bf2df4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf2d30.md#insn-00bf2df4) · [`00bf2e34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf2d30.md#insn-00bf2e34)
- 新版 [`00bf3050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2fb4.md#insn-00bf3050) · [`00bf3078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2fb4.md#insn-00bf3078) · [`00bf30b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2fb4.md#insn-00bf30b8)

~~~diff
- 00bf2dcc ["INT_ADD", "register:40f0:8", ["const:bf2dcc:8", "const:4:8"]]
- 00bf2dcc ["CALL", null, ["callee:00c5c3d0:8"]]
+ 00bf3050 ["INT_ADD", "register:40f0:8", ["const:bf3050:8", "const:4:8"]]
+ 00bf3050 ["CALL", null, ["callee:00c5c3d0:8"]]
- 00bf2dcc bytes dda40194
+ 00bf3050 bytes e0a40194
- 00bf2df4 ["INT_ADD", "register:40f0:8", ["const:bf2df4:8", "const:4:8"]]
- 00bf2df4 ["CALL", null, ["callee:00c59270:8"]]
+ 00bf3078 ["INT_ADD", "register:40f0:8", ["const:bf3078:8", "const:4:8"]]
+ 00bf3078 ["CALL", null, ["callee:00c59270:8"]]
- 00bf2df4 bytes 7b980194
+ 00bf3078 bytes 7e980194
- 00bf2e34 ["INT_ADD", "register:40f0:8", ["const:bf2e34:8", "const:4:8"]]
- 00bf2e34 ["CALL", null, ["callee:00442c8c:8"]]
+ 00bf30b8 ["INT_ADD", "register:40f0:8", ["const:bf30b8:8", "const:4:8"]]
+ 00bf30b8 ["CALL", null, ["callee:00442c8c:8"]]
- 00bf2e34 bytes 923fe197
+ 00bf30b8 bytes f53ee197
~~~


<a id="compare-61c700efe89dbfb713d2243e9b4e7357"></a>

### [`00bf2e38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf2e38.md) → [`00bf30bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf30bc.md) _ZNKSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE7compareEPKc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00442c7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c7c.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00442c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442c8c.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf2e54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf2e38.md#insn-00bf2e54) · [`00bf2e90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf2e38.md#insn-00bf2e90) · [`00bf2eb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf2e38.md#insn-00bf2eb0)
- 新版 [`00bf30d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf30bc.md#insn-00bf30d8) · [`00bf3114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf30bc.md#insn-00bf3114) · [`00bf3134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf30bc.md#insn-00bf3134)

~~~diff
- 00bf2e54 ["INT_ADD", "register:40f0:8", ["const:bf2e54:8", "const:4:8"]]
- 00bf2e54 ["CALL", null, ["callee:00c59310:8"]]
+ 00bf30d8 ["INT_ADD", "register:40f0:8", ["const:bf30d8:8", "const:4:8"]]
+ 00bf30d8 ["CALL", null, ["callee:00c59310:8"]]
- 00bf2e54 bytes 8b980194
+ 00bf30d8 bytes 8e980194
- 00bf2e90 ["INT_ADD", "register:40f0:8", ["const:bf2e90:8", "const:4:8"]]
- 00bf2e90 ["CALL", null, ["callee:00c59380:8"]]
+ 00bf3114 ["INT_ADD", "register:40f0:8", ["const:bf3114:8", "const:4:8"]]
+ 00bf3114 ["CALL", null, ["callee:00c59380:8"]]
- 00bf2e90 bytes 98980194
+ 00bf3114 bytes 9b980194
- 00bf2eb0 ["INT_ADD", "register:40f0:8", ["const:bf2eb0:8", "const:4:8"]]
- 00bf2eb0 ["CALL", null, ["callee:00442c8c:8"]]
+ 00bf3134 ["INT_ADD", "register:40f0:8", ["const:bf3134:8", "const:4:8"]]
+ 00bf3134 ["CALL", null, ["callee:00442c8c:8"]]
- 00bf2eb0 bytes 733fe197
+ 00bf3134 bytes d63ee197
~~~


<a id="compare-bd7fa8d70de03617509e49b9d97a17db"></a>

### [`00bf2eb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf2eb8.md) → [`00bf313c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf313c.md) _ZNKSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE7compareEmmPKcm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00442c7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c7c.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00442c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442c8c.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf2f18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf2eb8.md#insn-00bf2f18) · [`00bf2f34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf2eb8.md#insn-00bf2f34)
- 新版 [`00bf319c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf313c.md#insn-00bf319c) · [`00bf31b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf313c.md#insn-00bf31b8)

~~~diff
- 00bf2f18 ["INT_ADD", "register:40f0:8", ["const:bf2f18:8", "const:4:8"]]
- 00bf2f18 ["CALL", null, ["callee:00c59380:8"]]
+ 00bf319c ["INT_ADD", "register:40f0:8", ["const:bf319c:8", "const:4:8"]]
+ 00bf319c ["CALL", null, ["callee:00c59380:8"]]
- 00bf2f18 bytes 76980194
+ 00bf319c bytes 79980194
- 00bf2f34 ["INT_ADD", "register:40f0:8", ["const:bf2f34:8", "const:4:8"]]
- 00bf2f34 ["CALL", null, ["callee:00442c8c:8"]]
+ 00bf31b8 ["INT_ADD", "register:40f0:8", ["const:bf31b8:8", "const:4:8"]]
+ 00bf31b8 ["CALL", null, ["callee:00442c8c:8"]]
- 00bf2f34 bytes 523fe197
+ 00bf31b8 bytes b53ee197
~~~


<a id="compare-3c3311c0f7c18cad3c380bf4563c68ef"></a>

### [`00bf2f38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf2f38.md) → [`00bf31bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf31bc.md) _ZNKSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE7compareEmmPKc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00442c7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c7c.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00442c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442c8c.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf2f60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf2f38.md#insn-00bf2f60) · [`00bf2fb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf2f38.md#insn-00bf2fb4) · [`00bf2fd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf2f38.md#insn-00bf2fd8)
- 新版 [`00bf31e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf31bc.md#insn-00bf31e4) · [`00bf3238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf31bc.md#insn-00bf3238) · [`00bf325c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf31bc.md#insn-00bf325c)

~~~diff
- 00bf2f60 ["INT_ADD", "register:40f0:8", ["const:bf2f60:8", "const:4:8"]]
- 00bf2f60 ["CALL", null, ["callee:00c59310:8"]]
+ 00bf31e4 ["INT_ADD", "register:40f0:8", ["const:bf31e4:8", "const:4:8"]]
+ 00bf31e4 ["CALL", null, ["callee:00c59310:8"]]
- 00bf2f60 bytes 48980194
+ 00bf31e4 bytes 4b980194
- 00bf2fb4 ["INT_ADD", "register:40f0:8", ["const:bf2fb4:8", "const:4:8"]]
- 00bf2fb4 ["CALL", null, ["callee:00c59380:8"]]
+ 00bf3238 ["INT_ADD", "register:40f0:8", ["const:bf3238:8", "const:4:8"]]
+ 00bf3238 ["CALL", null, ["callee:00c59380:8"]]
- 00bf2fb4 bytes 4f980194
+ 00bf3238 bytes 52980194
- 00bf2fd8 ["INT_ADD", "register:40f0:8", ["const:bf2fd8:8", "const:4:8"]]
- 00bf2fd8 ["CALL", null, ["callee:00442c8c:8"]]
+ 00bf325c ["INT_ADD", "register:40f0:8", ["const:bf325c:8", "const:4:8"]]
+ 00bf325c ["CALL", null, ["callee:00442c8c:8"]]
- 00bf2fd8 bytes 293fe197
+ 00bf325c bytes 8c3ee197
~~~


<a id="compare-7f9042ad4ca9e3de6d271776faddd3ab"></a>

### [`00bf2fdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf2fdc.md) → [`00bf3260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3260.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE2atEm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00442c7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c7c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00442c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442c8c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf301c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf2fdc.md#insn-00bf301c)
- 新版 [`00bf32a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3260.md#insn-00bf32a0)

~~~diff
- 00bf301c ["INT_ADD", "register:40f0:8", ["const:bf301c:8", "const:4:8"]]
- 00bf301c ["CALL", null, ["callee:00442c8c:8"]]
+ 00bf32a0 ["INT_ADD", "register:40f0:8", ["const:bf32a0:8", "const:4:8"]]
+ 00bf32a0 ["CALL", null, ["callee:00442c8c:8"]]
- 00bf301c bytes 183fe197
+ 00bf32a0 bytes 7b3ee197
~~~


<a id="compare-940a0d5ec7f95d6e1b6c9bb9dee0e72e"></a>

### [`00bf3028`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3028.md) → [`00bf32ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf32ac.md) FUN_00bf32ac

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 8件 [`00bf3020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3020.md) [`00c2d2b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2d/00c2d2b8.md) [`00c2d6b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2d/00c2d6b4.md) [`00c31b00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c31/00c31b00.md) [`00c33b14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c33/00c33b14.md) · 呼出先 2件 [`00bf2490`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf2/00bf2490.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md)
- 新版 呼出元 8件 [`00bf32a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf32a4.md) [`00c2d53c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d53c.md) [`00c2d938`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d938.md) [`00c31d84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c31/00c31d84.md) [`00c33d98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c33/00c33d98.md) · 呼出先 2件 [`00bf2714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf2/00bf2714.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf3044`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3028.md#insn-00bf3044)
- 新版 [`00bf32c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf32ac.md#insn-00bf32c8)

~~~diff
- 00bf3044 ["INT_ADD", "register:40f0:8", ["const:bf3044:8", "const:4:8"]]
- 00bf3044 ["CALL", null, ["callee:00c59310:8"]]
+ 00bf32c8 ["INT_ADD", "register:40f0:8", ["const:bf32c8:8", "const:4:8"]]
+ 00bf32c8 ["CALL", null, ["callee:00c59310:8"]]
- 00bf3044 bytes 0f980194
+ 00bf32c8 bytes 12980194
~~~


<a id="compare-41afb8537eba22c4450ae3ff1c1a1eae"></a>

### [`00bf3064`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3064.md) → [`00bf32e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf32e8.md) _ZNKSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE4findEPKcmm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59070.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c59300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59300.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf3104`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3064.md#insn-00bf3104) · [`00bf3118`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3064.md#insn-00bf3118)
- 新版 [`00bf3388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf32e8.md#insn-00bf3388) · [`00bf339c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf32e8.md#insn-00bf339c)

~~~diff
- 00bf3104 ["INT_ADD", "register:40f0:8", ["const:bf3104:8", "const:4:8"]]
- 00bf3104 ["CALL", null, ["callee:00c59300:8"]]
+ 00bf3388 ["INT_ADD", "register:40f0:8", ["const:bf3388:8", "const:4:8"]]
+ 00bf3388 ["CALL", null, ["callee:00c59300:8"]]
- 00bf3104 bytes db970194
+ 00bf3388 bytes de970194
- 00bf3118 ["INT_ADD", "register:40f0:8", ["const:bf3118:8", "const:4:8"]]
- 00bf3118 ["CALL", null, ["callee:00c59380:8"]]
+ 00bf339c ["INT_ADD", "register:40f0:8", ["const:bf339c:8", "const:4:8"]]
+ 00bf339c ["CALL", null, ["callee:00c59380:8"]]
- 00bf3118 bytes f6970194
+ 00bf339c bytes f9970194
~~~


<a id="compare-8d559fb844b7f8a2f3bdaebf571ca065"></a>

### [`00bf3238`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3238.md) → [`00bf34bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf34bc.md) FUN_00bf34bc

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00bf31e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf31e4.md) [`00c06210`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c06/00c06210.md) · 呼出先 4件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 2件 [`00bf3468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3468.md) [`00c06494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06494.md) · 呼出先 4件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf3278`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3238.md#insn-00bf3278) · [`00bf32a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3238.md#insn-00bf32a4) · [`00bf32b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3238.md#insn-00bf32b4)
- 新版 [`00bf34fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf34bc.md#insn-00bf34fc) · [`00bf3528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf34bc.md#insn-00bf3528) · [`00bf3538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf34bc.md#insn-00bf3538)

~~~diff
- 00bf3278 ["INT_ADD", "register:40f0:8", ["const:bf3278:8", "const:4:8"]]
- 00bf3278 ["CALL", null, ["callee:00c59270:8"]]
+ 00bf34fc ["INT_ADD", "register:40f0:8", ["const:bf34fc:8", "const:4:8"]]
+ 00bf34fc ["CALL", null, ["callee:00c59270:8"]]
- 00bf3278 bytes 5a970194
+ 00bf34fc bytes 5d970194
- 00bf32a4 ["INT_ADD", "register:40f0:8", ["const:bf32a4:8", "const:4:8"]]
- 00bf32a4 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bf3528 ["INT_ADD", "register:40f0:8", ["const:bf3528:8", "const:4:8"]]
+ 00bf3528 ["CALL", null, ["callee:00c591c0:8"]]
- 00bf32a4 bytes 23970194
+ 00bf3528 bytes 26970194
- 00bf32b4 ["INT_ADD", "register:40f0:8", ["const:bf32b4:8", "const:4:8"]]
- 00bf32b4 ["CALL", null, ["callee:00c59330:8"]]
+ 00bf3538 ["INT_ADD", "register:40f0:8", ["const:bf3538:8", "const:4:8"]]
+ 00bf3538 ["CALL", null, ["callee:00c59330:8"]]
- 00bf32b4 bytes 7b970194
+ 00bf3538 bytes 7e970194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9c1663c45e9a96b5870ada0cac6420e6"></a>

### [`00bf32ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf32ec.md) → [`00bf3570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3570.md) FUN_00bf3570

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00bf31e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf31e4.md) [`00c06210`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c06/00c06210.md) · 呼出先 5件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 2件 [`00bf3468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3468.md) [`00c06494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06494.md) · 呼出先 5件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf3330`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf32ec.md#insn-00bf3330) · [`00bf33b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf32ec.md#insn-00bf33b8) · [`00bf33d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf32ec.md#insn-00bf33d0)
- 新版 [`00bf35b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3570.md#insn-00bf35b4) · [`00bf363c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3570.md#insn-00bf363c) · [`00bf3654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3570.md#insn-00bf3654)

~~~diff
- 00bf3330 ["INT_ADD", "register:40f0:8", ["const:bf3330:8", "const:4:8"]]
- 00bf3330 ["CALL", null, ["callee:00c59270:8"]]
+ 00bf35b4 ["INT_ADD", "register:40f0:8", ["const:bf35b4:8", "const:4:8"]]
+ 00bf35b4 ["CALL", null, ["callee:00c59270:8"]]
- 00bf3330 bytes 2c970194
+ 00bf35b4 bytes 2f970194
- 00bf33b8 ["INT_ADD", "register:40f0:8", ["const:bf33b8:8", "const:4:8"]]
- 00bf33b8 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bf363c ["INT_ADD", "register:40f0:8", ["const:bf363c:8", "const:4:8"]]
+ 00bf363c ["CALL", null, ["callee:00c591c0:8"]]
- 00bf33b8 bytes de960194
+ 00bf363c bytes e1960194
- 00bf33d0 ["INT_ADD", "register:40f0:8", ["const:bf33d0:8", "const:4:8"]]
- 00bf33d0 ["CALL", null, ["callee:00c59330:8"]]
+ 00bf3654 ["INT_ADD", "register:40f0:8", ["const:bf3654:8", "const:4:8"]]
+ 00bf3654 ["CALL", null, ["callee:00c59330:8"]]
- 00bf33d0 bytes 34970194
+ 00bf3654 bytes 37970194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c47535233cb6db2d7cc1a545b435b5df"></a>

### [`00bf3410`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3410.md) → [`00bf3694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3694.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59010.md) · 呼出先 3件 [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md) [`00c5c140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c140.md)
- 新版 呼出元 1件 [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md) · 呼出先 3件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c5c3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf3434`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3410.md#insn-00bf3434) · [`00bf3490`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3410.md#insn-00bf3490) · [`00bf34b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3410.md#insn-00bf34b4)
- 新版 [`00bf36b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3694.md#insn-00bf36b8) · [`00bf3714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3694.md#insn-00bf3714) · [`00bf3738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3694.md#insn-00bf3738)

~~~diff
- 00bf3434 ["INT_ADD", "register:40f0:8", ["const:bf3434:8", "const:4:8"]]
- 00bf3434 ["CALL", null, ["callee:00c59310:8"]]
+ 00bf36b8 ["INT_ADD", "register:40f0:8", ["const:bf36b8:8", "const:4:8"]]
+ 00bf36b8 ["CALL", null, ["callee:00c59310:8"]]
- 00bf3434 bytes 13970194
+ 00bf36b8 bytes 16970194
- 00bf3490 ["INT_ADD", "register:40f0:8", ["const:bf3490:8", "const:4:8"]]
- 00bf3490 ["CALL", null, ["callee:00c5c3d0:8"]]
+ 00bf3714 ["INT_ADD", "register:40f0:8", ["const:bf3714:8", "const:4:8"]]
+ 00bf3714 ["CALL", null, ["callee:00c5c3d0:8"]]
- 00bf3490 bytes 2ca30194
+ 00bf3714 bytes 2fa30194
- 00bf34b4 ["INT_ADD", "register:40f0:8", ["const:bf34b4:8", "const:4:8"]]
- 00bf34b4 ["CALL", null, ["callee:00c59270:8"]]
+ 00bf3738 ["INT_ADD", "register:40f0:8", ["const:bf3738:8", "const:4:8"]]
+ 00bf3738 ["CALL", null, ["callee:00c59270:8"]]
- 00bf34b4 bytes cb960194
+ 00bf3738 bytes ce960194
~~~


<a id="compare-918e3fc202ca84e2964930a35862c2ae"></a>

### [`00bf34f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf34f4.md) → [`00bf3778`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3778.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE7replaceEmmRKS5_mm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00442c7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c7c.md) [`00c59110`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59110.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00442c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442c8c.md) [`00c593a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf3540`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf34f4.md#insn-00bf3540)
- 新版 [`00bf37c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3778.md#insn-00bf37c4)

~~~diff
- 00bf3540 ["INT_ADD", "register:40f0:8", ["const:bf3540:8", "const:4:8"]]
- 00bf3540 ["CALL", null, ["callee:00442c8c:8"]]
+ 00bf37c4 ["INT_ADD", "register:40f0:8", ["const:bf37c4:8", "const:4:8"]]
+ 00bf37c4 ["CALL", null, ["callee:00442c8c:8"]]
- 00bf3540 bytes cf3de197
+ 00bf37c4 bytes 323de197
~~~


<a id="compare-968addfce55093a4bf84d1f349bc1a4f"></a>

### [`00bf3544`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3544.md) → [`00bf37c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf37c8.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertENS_11__wrap_iterIPKcEEc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf3608`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3544.md#insn-00bf3608) · [`00bf3634`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3544.md#insn-00bf3634) · [`00bf3654`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3544.md#insn-00bf3654)
- 新版 [`00bf388c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf37c8.md#insn-00bf388c) · [`00bf38b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf37c8.md#insn-00bf38b8) · [`00bf38d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf37c8.md#insn-00bf38d8)

~~~diff
- 00bf3608 ["INT_ADD", "register:40f0:8", ["const:bf3608:8", "const:4:8"]]
- 00bf3608 ["CALL", null, ["callee:00c59270:8"]]
+ 00bf388c ["INT_ADD", "register:40f0:8", ["const:bf388c:8", "const:4:8"]]
+ 00bf388c ["CALL", null, ["callee:00c59270:8"]]
- 00bf3608 bytes 76960194
+ 00bf388c bytes 79960194
- 00bf3634 ["INT_ADD", "register:40f0:8", ["const:bf3634:8", "const:4:8"]]
- 00bf3634 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bf38b8 ["INT_ADD", "register:40f0:8", ["const:bf38b8:8", "const:4:8"]]
+ 00bf38b8 ["CALL", null, ["callee:00c591c0:8"]]
- 00bf3634 bytes 3f960194
+ 00bf38b8 bytes 42960194
- 00bf3654 ["INT_ADD", "register:40f0:8", ["const:bf3654:8", "const:4:8"]]
- 00bf3654 ["CALL", null, ["callee:00c591e0:8"]]
+ 00bf38d8 ["INT_ADD", "register:40f0:8", ["const:bf38d8:8", "const:4:8"]]
+ 00bf38d8 ["CALL", null, ["callee:00c591e0:8"]]
- 00bf3654 bytes 3f960194
+ 00bf38d8 bytes 42960194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-89e1d9307878a77ad3dcd4986a8b799e"></a>

### [`00bf3740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3740.md) → [`00bf39c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf39c4.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmRKS5_mm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00442c7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c7c.md) [`00c5a070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a070.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00442c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442c8c.md) [`00c5a300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a300.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf378c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3740.md#insn-00bf378c)
- 新版 [`00bf3a10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf39c4.md#insn-00bf3a10)

~~~diff
- 00bf378c ["INT_ADD", "register:40f0:8", ["const:bf378c:8", "const:4:8"]]
- 00bf378c ["CALL", null, ["callee:00442c8c:8"]]
+ 00bf3a10 ["INT_ADD", "register:40f0:8", ["const:bf3a10:8", "const:4:8"]]
+ 00bf3a10 ["CALL", null, ["callee:00442c8c:8"]]
- 00bf378c bytes 3c3de197
+ 00bf3a10 bytes 9f3ce197
~~~


<a id="compare-66ef5b2ae42da7cd666be331cd288826"></a>

### [`00bf3790`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3790.md) → [`00bf3a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3a14.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE7replaceEmmPKwm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5f080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f080.md) · 呼出先 3件 [`00bf3968`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3968.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c5f090`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f090.md)
- 新版 呼出元 1件 [`00c5f310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f310.md) · 呼出先 3件 [`00bf3bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3bec.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c5f320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f320.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf3830`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3790.md#insn-00bf3830) · [`00bf3880`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3790.md#insn-00bf3880) · [`00bf3890`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3790.md#insn-00bf3890)
- 新版 [`00bf3ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3a14.md#insn-00bf3ab4) · [`00bf3b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3a14.md#insn-00bf3b04) · [`00bf3b14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3a14.md#insn-00bf3b14)

~~~diff
- 00bf3830 ["INT_ADD", "register:40f0:8", ["const:bf3830:8", "const:4:8"]]
- 00bf3830 ["CALL", null, ["callee:00c5f320:8"]]
+ 00bf3ab4 ["INT_ADD", "register:40f0:8", ["const:bf3ab4:8", "const:4:8"]]
+ 00bf3ab4 ["CALL", null, ["callee:00c5f320:8"]]
- 00bf3830 bytes 18ae0194
+ 00bf3ab4 bytes 1bae0194
- 00bf3880 ["INT_ADD", "register:40f0:8", ["const:bf3880:8", "const:4:8"]]
- 00bf3880 ["CALL", null, ["callee:00c59270:8"]]
+ 00bf3b04 ["INT_ADD", "register:40f0:8", ["const:bf3b04:8", "const:4:8"]]
+ 00bf3b04 ["CALL", null, ["callee:00c59270:8"]]
- 00bf3880 bytes d8950194
+ 00bf3b04 bytes db950194
- 00bf3890 ["INT_ADD", "register:40f0:8", ["const:bf3890:8", "const:4:8"]]
- 00bf3890 ["CALL", null, ["callee:00c59270:8"]]
+ 00bf3b14 ["INT_ADD", "register:40f0:8", ["const:bf3b14:8", "const:4:8"]]
+ 00bf3b14 ["CALL", null, ["callee:00c59270:8"]]
- 00bf3890 bytes d4950194
+ 00bf3b14 bytes d7950194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ebfe17a5f9bf0e0e9130934e41bdd8f5"></a>

### [`00bf3980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3980.md) → [`00bf3c04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3c04.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE21__grow_by_and_replaceEmmmmmmPKw

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5f090`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f090.md) · 呼出先 6件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`006d7aa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d7/006d7aa8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`00c5f320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f320.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`006d7ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7ab4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf3a4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3980.md#insn-00bf3a4c) · [`00bf3a68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3980.md#insn-00bf3a68) · [`00bf3a7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3980.md#insn-00bf3a7c)
- 新版 [`00bf3cd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3c04.md#insn-00bf3cd0) · [`00bf3cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3c04.md#insn-00bf3cec) · [`00bf3d00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3c04.md#insn-00bf3d00)

~~~diff
- 00bf3a4c ["INT_ADD", "register:40f0:8", ["const:bf3a4c:8", "const:4:8"]]
- 00bf3a4c ["CALL", null, ["callee:00c591c0:8"]]
+ 00bf3cd0 ["INT_ADD", "register:40f0:8", ["const:bf3cd0:8", "const:4:8"]]
+ 00bf3cd0 ["CALL", null, ["callee:00c591c0:8"]]
- 00bf3a4c bytes 39950194
+ 00bf3cd0 bytes 3c950194
- 00bf3a68 ["INT_ADD", "register:40f0:8", ["const:bf3a68:8", "const:4:8"]]
- 00bf3a68 ["CALL", null, ["callee:00c59270:8"]]
+ 00bf3cec ["INT_ADD", "register:40f0:8", ["const:bf3cec:8", "const:4:8"]]
+ 00bf3cec ["CALL", null, ["callee:00c59270:8"]]
- 00bf3a68 bytes 5e950194
+ 00bf3cec bytes 61950194
- 00bf3a7c ["INT_ADD", "register:40f0:8", ["const:bf3a7c:8", "const:4:8"]]
- 00bf3a7c ["CALL", null, ["callee:00c59330:8"]]
+ 00bf3d00 ["INT_ADD", "register:40f0:8", ["const:bf3d00:8", "const:4:8"]]
+ 00bf3d00 ["CALL", null, ["callee:00c59330:8"]]
- 00bf3a7c bytes 89950194
+ 00bf3d00 bytes 8c950194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4ec4cc69579018651422926f0f87283c"></a>

### [`00bf3bc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3bc4.md) → [`00bf3e48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3e48.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE6__initEPKwmm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`006d7aa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d7/006d7aa8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`006d7ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7ab4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf3c08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3bc4.md#insn-00bf3c08) · [`00bf3c50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3bc4.md#insn-00bf3c50) · [`00bf3c74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3bc4.md#insn-00bf3c74)
- 新版 [`00bf3e8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3e48.md#insn-00bf3e8c) · [`00bf3ed4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3e48.md#insn-00bf3ed4) · [`00bf3ef8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3e48.md#insn-00bf3ef8)

~~~diff
- 00bf3c08 ["INT_ADD", "register:40f0:8", ["const:bf3c08:8", "const:4:8"]]
- 00bf3c08 ["CALL", null, ["callee:00c59270:8"]]
+ 00bf3e8c ["INT_ADD", "register:40f0:8", ["const:bf3e8c:8", "const:4:8"]]
+ 00bf3e8c ["CALL", null, ["callee:00c59270:8"]]
- 00bf3c08 bytes f6940194
+ 00bf3e8c bytes f9940194
- 00bf3c50 ["INT_ADD", "register:40f0:8", ["const:bf3c50:8", "const:4:8"]]
- 00bf3c50 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bf3ed4 ["INT_ADD", "register:40f0:8", ["const:bf3ed4:8", "const:4:8"]]
+ 00bf3ed4 ["CALL", null, ["callee:00c591c0:8"]]
- 00bf3c50 bytes b8940194
+ 00bf3ed4 bytes bb940194
- 00bf3c74 ["INT_ADD", "register:40f0:8", ["const:bf3c74:8", "const:4:8"]]
- 00bf3c74 ["CALL", null, ["callee:006d7ab4:8"]]
+ 00bf3ef8 ["INT_ADD", "register:40f0:8", ["const:bf3ef8:8", "const:4:8"]]
+ 00bf3ef8 ["CALL", null, ["callee:006d7ab4:8"]]
- 00bf3c74 bytes 8d8feb97
+ 00bf3ef8 bytes ef8eeb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-524bd85258a486b0b82dd6c2cbe8cc39"></a>

### [`00bf3ca8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3ca8.md) → [`00bf3f2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3f2c.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE7replaceEmmPKw

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5f080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f080.md) [`00c5f0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f0a0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5f310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f310.md) [`00c5f330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf3cd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3ca8.md#insn-00bf3cd0)
- 新版 [`00bf3f54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3f2c.md#insn-00bf3f54)

~~~diff
- 00bf3cd0 ["INT_ADD", "register:40f0:8", ["const:bf3cd0:8", "const:4:8"]]
- 00bf3cd0 ["CALL", null, ["callee:00c5f330:8"]]
+ 00bf3f54 ["INT_ADD", "register:40f0:8", ["const:bf3f54:8", "const:4:8"]]
+ 00bf3f54 ["CALL", null, ["callee:00c5f330:8"]]
- 00bf3cd0 bytes f4ac0194
+ 00bf3f54 bytes f7ac0194
~~~


<a id="compare-5dc0377f06345219a39891e6b7509883"></a>

### [`00bf3d28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3d28.md) → [`00bf3fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3fac.md) _ZNKSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE16find_last_not_ofEPKwmm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c594f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c594f0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59780.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf3d8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3d28.md#insn-00bf3d8c)
- 新版 [`00bf4010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3fac.md#insn-00bf4010)

~~~diff
- 00bf3d8c ["INT_ADD", "register:40f0:8", ["const:bf3d8c:8", "const:4:8"]]
- 00bf3d8c ["CALL", null, ["callee:00c59780:8"]]
+ 00bf4010 ["INT_ADD", "register:40f0:8", ["const:bf4010:8", "const:4:8"]]
+ 00bf4010 ["CALL", null, ["callee:00c59780:8"]]
- 00bf3d8c bytes d9950194
+ 00bf4010 bytes dc950194
~~~


<a id="compare-77489d1dbe47c8182fc302beae025a42"></a>

### [`00bf3dd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3dd0.md) → [`00bf4054`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4054.md) _ZNKSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE17find_first_not_ofEPKwmm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c594f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c594f0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59780.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf3e30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3dd0.md#insn-00bf3e30)
- 新版 [`00bf40b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4054.md#insn-00bf40b4)

~~~diff
- 00bf3e30 ["INT_ADD", "register:40f0:8", ["const:bf3e30:8", "const:4:8"]]
- 00bf3e30 ["CALL", null, ["callee:00c59780:8"]]
+ 00bf40b4 ["INT_ADD", "register:40f0:8", ["const:bf40b4:8", "const:4:8"]]
+ 00bf40b4 ["CALL", null, ["callee:00c59780:8"]]
- 00bf3e30 bytes b0950194
+ 00bf40b4 bytes b3950194
~~~


<a id="compare-e8cd6beecfc4984460e2aa56790d3919"></a>

### [`00bf3e6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3e6c.md) → [`00bf40f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf40f0.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE6insertEmmw

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5f0b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f0b0.md) · 呼出先 3件 [`00bf3968`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3968.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c5b940`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b940.md)
- 新版 呼出元 1件 [`00c5f340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f340.md) · 呼出先 3件 [`00bf3bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3bec.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c5bbd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bbd0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf3ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3e6c.md#insn-00bf3ef0) · [`00bf3f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3e6c.md#insn-00bf3f30) · [`00bf3fc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3e6c.md#insn-00bf3fc0)
- 新版 [`00bf4174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf40f0.md#insn-00bf4174) · [`00bf41b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf40f0.md#insn-00bf41b4) · [`00bf4244`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf40f0.md#insn-00bf4244)

~~~diff
- 00bf3ef0 ["INT_ADD", "register:40f0:8", ["const:bf3ef0:8", "const:4:8"]]
- 00bf3ef0 ["CALL", null, ["callee:00c5bbd0:8"]]
+ 00bf4174 ["INT_ADD", "register:40f0:8", ["const:bf4174:8", "const:4:8"]]
+ 00bf4174 ["CALL", null, ["callee:00c5bbd0:8"]]
- 00bf3ef0 bytes 949e0194
+ 00bf4174 bytes 979e0194
- 00bf3f30 ["INT_ADD", "register:40f0:8", ["const:bf3f30:8", "const:4:8"]]
- 00bf3f30 ["CALL", null, ["callee:00c59270:8"]]
+ 00bf41b4 ["INT_ADD", "register:40f0:8", ["const:bf41b4:8", "const:4:8"]]
+ 00bf41b4 ["CALL", null, ["callee:00c59270:8"]]
- 00bf3f30 bytes 2c940194
+ 00bf41b4 bytes 2f940194
- 00bf3fc0 ["INT_ADD", "register:40f0:8", ["const:bf3fc0:8", "const:4:8"]]
- 00bf3fc0 ["CALL", null, ["callee:00bf3bec:8"]]
+ 00bf4244 ["INT_ADD", "register:40f0:8", ["const:bf4244:8", "const:4:8"]]
+ 00bf4244 ["CALL", null, ["callee:00bf3bec:8"]]
- 00bf3fc0 bytes 6afeff97
+ 00bf4244 bytes 6afeff97
~~~


<a id="compare-072dc9105c2f1811e2efafe3b23fc1fa"></a>

### [`00bf3ff8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3ff8.md) → [`00bf427c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf427c.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE6__initEPKwm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`006d7aa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d7/006d7aa8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`006d7ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7ab4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf4064`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3ff8.md#insn-00bf4064) · [`00bf4084`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3ff8.md#insn-00bf4084) · [`00bf40a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3ff8.md#insn-00bf40a4)
- 新版 [`00bf42e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf427c.md#insn-00bf42e8) · [`00bf4308`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf427c.md#insn-00bf4308) · [`00bf4328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf427c.md#insn-00bf4328)

~~~diff
- 00bf4064 ["INT_ADD", "register:40f0:8", ["const:bf4064:8", "const:4:8"]]
- 00bf4064 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bf42e8 ["INT_ADD", "register:40f0:8", ["const:bf42e8:8", "const:4:8"]]
+ 00bf42e8 ["CALL", null, ["callee:00c591c0:8"]]
- 00bf4064 bytes b3930194
+ 00bf42e8 bytes b6930194
- 00bf4084 ["INT_ADD", "register:40f0:8", ["const:bf4084:8", "const:4:8"]]
- 00bf4084 ["CALL", null, ["callee:00c59270:8"]]
+ 00bf4308 ["INT_ADD", "register:40f0:8", ["const:bf4308:8", "const:4:8"]]
+ 00bf4308 ["CALL", null, ["callee:00c59270:8"]]
- 00bf4084 bytes d7930194
+ 00bf4308 bytes da930194
- 00bf40a4 ["INT_ADD", "register:40f0:8", ["const:bf40a4:8", "const:4:8"]]
- 00bf40a4 ["CALL", null, ["callee:006d7ab4:8"]]
+ 00bf4328 ["INT_ADD", "register:40f0:8", ["const:bf4328:8", "const:4:8"]]
+ 00bf4328 ["CALL", null, ["callee:006d7ab4:8"]]
- 00bf40a4 bytes 818eeb97
+ 00bf4328 bytes e38deb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a9e0d46c6434acccc4388a581f8d50ec"></a>

### [`00bf40ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf40ac.md) → [`00bf4330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4330.md) _ZNKSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE2atEm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00bf3968`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3968.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00bf3bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3bec.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf40f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf40ac.md#insn-00bf40f0)
- 新版 [`00bf4374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4330.md#insn-00bf4374)

~~~diff
- 00bf40f0 ["INT_ADD", "register:40f0:8", ["const:bf40f0:8", "const:4:8"]]
- 00bf40f0 ["CALL", null, ["callee:00bf3bec:8"]]
+ 00bf4374 ["INT_ADD", "register:40f0:8", ["const:bf4374:8", "const:4:8"]]
+ 00bf4374 ["CALL", null, ["callee:00bf3bec:8"]]
- 00bf40f0 bytes 1efeff97
+ 00bf4374 bytes 1efeff97
~~~


<a id="compare-5016e7cfe2535a3932dc77269243fdaf"></a>

### [`00bf40f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf40f4.md) → [`00bf4378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4378.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE6insertEmPKwm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5f0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f0c0.md) · 呼出先 3件 [`00bf3968`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3968.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c5f090`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f090.md)
- 新版 呼出元 1件 [`00c5f350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f350.md) · 呼出先 3件 [`00bf3bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3bec.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c5f320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f320.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf4178`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf40f4.md#insn-00bf4178) · [`00bf41c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf40f4.md#insn-00bf41c0) · [`00bf41d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf40f4.md#insn-00bf41d0)
- 新版 [`00bf43fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4378.md#insn-00bf43fc) · [`00bf4444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4378.md#insn-00bf4444) · [`00bf4454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4378.md#insn-00bf4454)

~~~diff
- 00bf4178 ["INT_ADD", "register:40f0:8", ["const:bf4178:8", "const:4:8"]]
- 00bf4178 ["CALL", null, ["callee:00c5f320:8"]]
+ 00bf43fc ["INT_ADD", "register:40f0:8", ["const:bf43fc:8", "const:4:8"]]
+ 00bf43fc ["CALL", null, ["callee:00c5f320:8"]]
- 00bf4178 bytes c6ab0194
+ 00bf43fc bytes c9ab0194
- 00bf41c0 ["INT_ADD", "register:40f0:8", ["const:bf41c0:8", "const:4:8"]]
- 00bf41c0 ["CALL", null, ["callee:00c59270:8"]]
+ 00bf4444 ["INT_ADD", "register:40f0:8", ["const:bf4444:8", "const:4:8"]]
+ 00bf4444 ["CALL", null, ["callee:00c59270:8"]]
- 00bf41c0 bytes 88930194
+ 00bf4444 bytes 8b930194
- 00bf41d0 ["INT_ADD", "register:40f0:8", ["const:bf41d0:8", "const:4:8"]]
- 00bf41d0 ["CALL", null, ["callee:00c59270:8"]]
+ 00bf4454 ["INT_ADD", "register:40f0:8", ["const:bf4454:8", "const:4:8"]]
+ 00bf4454 ["CALL", null, ["callee:00c59270:8"]]
- 00bf41d0 bytes 84930194
+ 00bf4454 bytes 87930194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2ac009501f3ddaf02b93ee1d6864157e"></a>

### [`00bf42a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf42a0.md) → [`00bf4524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4524.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE7replaceEmmmw

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00bf3968`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3968.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c5b940`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b940.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00bf3bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3bec.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c5bbd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bbd0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf4334`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf42a0.md#insn-00bf4334) · [`00bf4388`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf42a0.md#insn-00bf4388) · [`00bf4424`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf42a0.md#insn-00bf4424)
- 新版 [`00bf45b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4524.md#insn-00bf45b8) · [`00bf460c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4524.md#insn-00bf460c) · [`00bf46a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4524.md#insn-00bf46a8)

~~~diff
- 00bf4334 ["INT_ADD", "register:40f0:8", ["const:bf4334:8", "const:4:8"]]
- 00bf4334 ["CALL", null, ["callee:00c5bbd0:8"]]
+ 00bf45b8 ["INT_ADD", "register:40f0:8", ["const:bf45b8:8", "const:4:8"]]
+ 00bf45b8 ["CALL", null, ["callee:00c5bbd0:8"]]
- 00bf4334 bytes 839d0194
+ 00bf45b8 bytes 869d0194
- 00bf4388 ["INT_ADD", "register:40f0:8", ["const:bf4388:8", "const:4:8"]]
- 00bf4388 ["CALL", null, ["callee:00c59270:8"]]
+ 00bf460c ["INT_ADD", "register:40f0:8", ["const:bf460c:8", "const:4:8"]]
+ 00bf460c ["CALL", null, ["callee:00c59270:8"]]
- 00bf4388 bytes 16930194
+ 00bf460c bytes 19930194
- 00bf4424 ["INT_ADD", "register:40f0:8", ["const:bf4424:8", "const:4:8"]]
- 00bf4424 ["CALL", null, ["callee:00bf3bec:8"]]
+ 00bf46a8 ["INT_ADD", "register:40f0:8", ["const:bf46a8:8", "const:4:8"]]
+ 00bf46a8 ["CALL", null, ["callee:00bf3bec:8"]]
- 00bf4424 bytes 51fdff97
+ 00bf46a8 bytes 51fdff97
~~~


<a id="compare-6f9fcbb07e702925cc64e4d81e93a704"></a>

### [`00bf4430`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf4430.md) → [`00bf46b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf46b4.md) FUN_00bf46b4

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 5件 [`00bf4428`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf4428.md) [`00bf47b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf47b0.md) [`00bf5484`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf5484.md) [`00c2e024`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2e/00c2e024.md) [`00c2eab8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2e/00c2eab8.md) · 呼出先 2件 [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c5f090`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f090.md)
- 新版 呼出元 5件 [`00bf46ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf46ac.md) [`00bf4a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4a34.md) [`00bf5708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5708.md) [`00c2e2a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2e/00c2e2a8.md) [`00c2ed3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2e/00c2ed3c.md) · 呼出先 2件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c5f320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f320.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf4498`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf4430.md#insn-00bf4498) · [`00bf44c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf4430.md#insn-00bf44c0)
- 新版 [`00bf471c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf46b4.md#insn-00bf471c) · [`00bf4744`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf46b4.md#insn-00bf4744)

~~~diff
- 00bf4498 ["INT_ADD", "register:40f0:8", ["const:bf4498:8", "const:4:8"]]
- 00bf4498 ["CALL", null, ["callee:00c5f320:8"]]
+ 00bf471c ["INT_ADD", "register:40f0:8", ["const:bf471c:8", "const:4:8"]]
+ 00bf471c ["CALL", null, ["callee:00c5f320:8"]]
- 00bf4498 bytes feaa0194
+ 00bf471c bytes 01ab0194
- 00bf44c0 ["INT_ADD", "register:40f0:8", ["const:bf44c0:8", "const:4:8"]]
- 00bf44c0 ["CALL", null, ["callee:00c59270:8"]]
+ 00bf4744 ["INT_ADD", "register:40f0:8", ["const:bf4744:8", "const:4:8"]]
+ 00bf4744 ["CALL", null, ["callee:00c59270:8"]]
- 00bf44c0 bytes c8920194
+ 00bf4744 bytes cb920194
~~~


<a id="compare-325864a379bcca2f180264de77edc5c9"></a>

### [`00bf44f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf44f8.md) → [`00bf477c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf477c.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE7reserveEm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`006d7aa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d7/006d7aa8.md) [`00bf4594`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf4594.md)
- 新版 呼出元 0件  · 呼出先 2件 [`006d7ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7ab4.md) [`00bf4818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4818.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf4590`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf44f8.md#insn-00bf4590)
- 新版 [`00bf4814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf477c.md#insn-00bf4814)

~~~diff
- 00bf4590 ["INT_ADD", "register:40f0:8", ["const:bf4590:8", "const:4:8"]]
- 00bf4590 ["CALL", null, ["callee:006d7ab4:8"]]
+ 00bf4814 ["INT_ADD", "register:40f0:8", ["const:bf4814:8", "const:4:8"]]
+ 00bf4814 ["CALL", null, ["callee:006d7ab4:8"]]
- 00bf4590 bytes 468deb97
+ 00bf4814 bytes a88ceb97
~~~


<a id="compare-b5cfc41d32e33d3bb34d418cba34a169"></a>

### [`00bf4594`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf4594.md) → [`00bf4818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4818.md) FUN_00bf4818

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00bf44f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf44f8.md) · 呼出先 4件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`00bf477c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf477c.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf4604`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf4594.md#insn-00bf4604) · [`00bf4630`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf4594.md#insn-00bf4630) · [`00bf4654`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf4594.md#insn-00bf4654)
- 新版 [`00bf4888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4818.md#insn-00bf4888) · [`00bf48b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4818.md#insn-00bf48b4) · [`00bf48d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4818.md#insn-00bf48d8)

~~~diff
- 00bf4604 ["INT_ADD", "register:40f0:8", ["const:bf4604:8", "const:4:8"]]
- 00bf4604 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bf4888 ["INT_ADD", "register:40f0:8", ["const:bf4888:8", "const:4:8"]]
+ 00bf4888 ["CALL", null, ["callee:00c591c0:8"]]
- 00bf4604 bytes 4b920194
+ 00bf4888 bytes 4e920194
- 00bf4630 ["INT_ADD", "register:40f0:8", ["const:bf4630:8", "const:4:8"]]
- 00bf4630 ["CALL", null, ["callee:00c59270:8"]]
+ 00bf48b4 ["INT_ADD", "register:40f0:8", ["const:bf48b4:8", "const:4:8"]]
+ 00bf48b4 ["CALL", null, ["callee:00c59270:8"]]
- 00bf4630 bytes 6c920194
+ 00bf48b4 bytes 6f920194
- 00bf4654 ["INT_ADD", "register:40f0:8", ["const:bf4654:8", "const:4:8"]]
- 00bf4654 ["CALL", null, ["callee:00c591e0:8"]]
+ 00bf48d8 ["INT_ADD", "register:40f0:8", ["const:bf48d8:8", "const:4:8"]]
+ 00bf48d8 ["CALL", null, ["callee:00c591e0:8"]]
- 00bf4654 bytes 3f920194
+ 00bf48d8 bytes 42920194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-66efc17ff9020cce84f1e07004e60905"></a>

### [`00bf46d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf46d8.md) → [`00bf495c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf495c.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE6appendEPKwm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5b950`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b950.md) · 呼出先 2件 [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c5f090`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f090.md)
- 新版 呼出元 1件 [`00c5bbe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bbe0.md) · 呼出先 2件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c5f320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f320.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf474c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf46d8.md#insn-00bf474c) · [`00bf4774`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf46d8.md#insn-00bf4774)
- 新版 [`00bf49d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf495c.md#insn-00bf49d0) · [`00bf49f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf495c.md#insn-00bf49f8)

~~~diff
- 00bf474c ["INT_ADD", "register:40f0:8", ["const:bf474c:8", "const:4:8"]]
- 00bf474c ["CALL", null, ["callee:00c5f320:8"]]
+ 00bf49d0 ["INT_ADD", "register:40f0:8", ["const:bf49d0:8", "const:4:8"]]
+ 00bf49d0 ["CALL", null, ["callee:00c5f320:8"]]
- 00bf474c bytes 51aa0194
+ 00bf49d0 bytes 54aa0194
- 00bf4774 ["INT_ADD", "register:40f0:8", ["const:bf4774:8", "const:4:8"]]
- 00bf4774 ["CALL", null, ["callee:00c59270:8"]]
+ 00bf49f8 ["INT_ADD", "register:40f0:8", ["const:bf49f8:8", "const:4:8"]]
+ 00bf49f8 ["CALL", null, ["callee:00c59270:8"]]
- 00bf4774 bytes 1b920194
+ 00bf49f8 bytes 1e920194
~~~


<a id="compare-aa6dccb426dcb44145a59b3f03303020"></a>

### [`00bf47b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf47b0.md) → [`00bf4a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4a34.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE6assignERKS5_mm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00bf3968`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3968.md) [`00bf4430`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf4430.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00bf3bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3bec.md) [`00bf46b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf46b4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf4800`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf47b0.md#insn-00bf4800)
- 新版 [`00bf4a84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4a34.md#insn-00bf4a84)

~~~diff
- 00bf4800 ["INT_ADD", "register:40f0:8", ["const:bf4800:8", "const:4:8"]]
- 00bf4800 ["CALL", null, ["callee:00bf3bec:8"]]
+ 00bf4a84 ["INT_ADD", "register:40f0:8", ["const:bf4a84:8", "const:4:8"]]
+ 00bf4a84 ["CALL", null, ["callee:00bf3bec:8"]]
- 00bf4800 bytes 5afcff97
+ 00bf4a84 bytes 5afcff97
~~~


<a id="compare-abb74690bb349a97b830c6eaca30092b"></a>

### [`00bf4804`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf4804.md) → [`00bf4a88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4a88.md) _ZNKSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE4copyEPwmm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00bf3968`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3968.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00bf3bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3bec.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf485c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf4804.md#insn-00bf485c) · [`00bf4874`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf4804.md#insn-00bf4874)
- 新版 [`00bf4ae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4a88.md#insn-00bf4ae0) · [`00bf4af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4a88.md#insn-00bf4af8)

~~~diff
- 00bf485c ["INT_ADD", "register:40f0:8", ["const:bf485c:8", "const:4:8"]]
- 00bf485c ["CALL", null, ["callee:00c59270:8"]]
+ 00bf4ae0 ["INT_ADD", "register:40f0:8", ["const:bf4ae0:8", "const:4:8"]]
+ 00bf4ae0 ["CALL", null, ["callee:00c59270:8"]]
- 00bf485c bytes e1910194
+ 00bf4ae0 bytes e4910194
- 00bf4874 ["INT_ADD", "register:40f0:8", ["const:bf4874:8", "const:4:8"]]
- 00bf4874 ["CALL", null, ["callee:00bf3bec:8"]]
+ 00bf4af8 ["INT_ADD", "register:40f0:8", ["const:bf4af8:8", "const:4:8"]]
+ 00bf4af8 ["CALL", null, ["callee:00bf3bec:8"]]
- 00bf4874 bytes 3dfcff97
+ 00bf4af8 bytes 3dfcff97
~~~


<a id="compare-64157f063ec39f8090b365f6c8998415"></a>

### [`00bf4878`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf4878.md) → [`00bf4afc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4afc.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEEC2ERKS5_mmRKS4_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5b9b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b9b0.md) · 呼出先 5件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`006d7aa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d7/006d7aa8.md) [`00bf3968`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3968.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`00c5bc40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bc40.md) · 呼出先 5件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`006d7ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7ab4.md) [`00bf3bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3bec.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf4918`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf4878.md#insn-00bf4918) · [`00bf4938`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf4878.md#insn-00bf4938) · [`00bf495c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf4878.md#insn-00bf495c)
- 新版 [`00bf4b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4afc.md#insn-00bf4b9c) · [`00bf4bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4afc.md#insn-00bf4bbc) · [`00bf4be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4afc.md#insn-00bf4be0)

~~~diff
- 00bf4918 ["INT_ADD", "register:40f0:8", ["const:bf4918:8", "const:4:8"]]
- 00bf4918 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bf4b9c ["INT_ADD", "register:40f0:8", ["const:bf4b9c:8", "const:4:8"]]
+ 00bf4b9c ["CALL", null, ["callee:00c591c0:8"]]
- 00bf4918 bytes 86910194
+ 00bf4b9c bytes 89910194
- 00bf4938 ["INT_ADD", "register:40f0:8", ["const:bf4938:8", "const:4:8"]]
- 00bf4938 ["CALL", null, ["callee:00c59270:8"]]
+ 00bf4bbc ["INT_ADD", "register:40f0:8", ["const:bf4bbc:8", "const:4:8"]]
+ 00bf4bbc ["CALL", null, ["callee:00c59270:8"]]
- 00bf4938 bytes aa910194
+ 00bf4bbc bytes ad910194
- 00bf495c ["INT_ADD", "register:40f0:8", ["const:bf495c:8", "const:4:8"]]
- 00bf495c ["CALL", null, ["callee:00bf3bec:8"]]
+ 00bf4be0 ["INT_ADD", "register:40f0:8", ["const:bf4be0:8", "const:4:8"]]
+ 00bf4be0 ["CALL", null, ["callee:00bf3bec:8"]]
- 00bf495c bytes 03fcff97
+ 00bf4be0 bytes 03fcff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ad65b21c87f6a20394d2bd96cd20a6a8"></a>

### [`00bf496c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf496c.md) → [`00bf4bf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4bf0.md) _ZNKSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE4findEwm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c594f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c594f0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59780.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf49b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf496c.md#insn-00bf49b4)
- 新版 [`00bf4c38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4bf0.md#insn-00bf4c38)

~~~diff
- 00bf49b4 ["INT_ADD", "register:40f0:8", ["const:bf49b4:8", "const:4:8"]]
- 00bf49b4 ["CALL", null, ["callee:00c59780:8"]]
+ 00bf4c38 ["INT_ADD", "register:40f0:8", ["const:bf4c38:8", "const:4:8"]]
+ 00bf4c38 ["CALL", null, ["callee:00c59780:8"]]
- 00bf49b4 bytes cf920194
+ 00bf4c38 bytes d2920194
~~~


<a id="compare-4c60a07062f109893aba0d20a52db7d8"></a>

### [`00bf49e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf49e0.md) → [`00bf4c64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4c64.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE6__initEmw

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`006d7aa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d7/006d7aa8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`006d7ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7ab4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf4a4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf49e0.md#insn-00bf4a4c) · [`00bf4ac8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf49e0.md#insn-00bf4ac8) · [`00bf4acc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf49e0.md#insn-00bf4acc)
- 新版 [`00bf4cd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4c64.md#insn-00bf4cd0) · [`00bf4d4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4c64.md#insn-00bf4d4c) · [`00bf4d50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4c64.md#insn-00bf4d50)

~~~diff
- 00bf4a4c ["INT_ADD", "register:40f0:8", ["const:bf4a4c:8", "const:4:8"]]
- 00bf4a4c ["CALL", null, ["callee:00c591c0:8"]]
+ 00bf4cd0 ["INT_ADD", "register:40f0:8", ["const:bf4cd0:8", "const:4:8"]]
+ 00bf4cd0 ["CALL", null, ["callee:00c591c0:8"]]
- 00bf4a4c bytes 39910194
+ 00bf4cd0 bytes 3c910194
- 00bf4ac8 ["INT_ADD", "register:40f0:8", ["const:bf4ac8:8", "const:4:8"]]
- 00bf4ac8 ["CALL", null, ["callee:006d7ab4:8"]]
+ 00bf4d4c ["INT_ADD", "register:40f0:8", ["const:bf4d4c:8", "const:4:8"]]
+ 00bf4d4c ["CALL", null, ["callee:006d7ab4:8"]]
- 00bf4ac8 bytes f88beb97
+ 00bf4d4c bytes 5a8beb97
- 00bf4acc ["INT_ADD", "register:40f0:8", ["const:bf4acc:8", "const:4:8"]]
- 00bf4acc ["CALL", null, ["callee:00441230:8"]]
+ 00bf4d50 ["INT_ADD", "register:40f0:8", ["const:bf4d50:8", "const:4:8"]]
+ 00bf4d50 ["CALL", null, ["callee:00441230:8"]]
- 00bf4acc bytes d531e197
+ 00bf4d50 bytes 3831e197
~~~


<a id="compare-f75785bb98766b2d0e63359b9c7c1450"></a>

### [`00bf4ad0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf4ad0.md) → [`00bf4d54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4d54.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE6insertEmPKw

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5f0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f0a0.md) [`00c5f0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f0c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5f330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f330.md) [`00c5f350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f350.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf4af4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf4ad0.md#insn-00bf4af4)
- 新版 [`00bf4d78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4d54.md#insn-00bf4d78)

~~~diff
- 00bf4af4 ["INT_ADD", "register:40f0:8", ["const:bf4af4:8", "const:4:8"]]
- 00bf4af4 ["CALL", null, ["callee:00c5f330:8"]]
+ 00bf4d78 ["INT_ADD", "register:40f0:8", ["const:bf4d78:8", "const:4:8"]]
+ 00bf4d78 ["CALL", null, ["callee:00c5f330:8"]]
- 00bf4af4 bytes 6ba90194
+ 00bf4d78 bytes 6ea90194
~~~


<a id="compare-ad1a31f6d349521942c56c2a10e6e892"></a>

### [`00bf4b1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf4b1c.md) → [`00bf4da0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4da0.md) _ZNKSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE12find_last_ofEPKwmm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c594f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c594f0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59780.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf4b84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf4b1c.md#insn-00bf4b84)
- 新版 [`00bf4e08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4da0.md#insn-00bf4e08)

~~~diff
- 00bf4b84 ["INT_ADD", "register:40f0:8", ["const:bf4b84:8", "const:4:8"]]
- 00bf4b84 ["CALL", null, ["callee:00c59780:8"]]
+ 00bf4e08 ["INT_ADD", "register:40f0:8", ["const:bf4e08:8", "const:4:8"]]
+ 00bf4e08 ["CALL", null, ["callee:00c59780:8"]]
- 00bf4b84 bytes 5b920194
+ 00bf4e08 bytes 5e920194
~~~


<a id="compare-d8fe07ebe0d37c0f877b90e5c21ffdb8"></a>

### [`00bf4bb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf4bb8.md) → [`00bf4e3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4e3c.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE9__grow_byEmmmmmm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5b940`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b940.md) · 呼出先 5件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`006d7aa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d7/006d7aa8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`00c5bbd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bbd0.md) · 呼出先 5件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`006d7ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7ab4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf4c6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf4bb8.md#insn-00bf4c6c) · [`00bf4c88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf4bb8.md#insn-00bf4c88) · [`00bf4cac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf4bb8.md#insn-00bf4cac)
- 新版 [`00bf4ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4e3c.md#insn-00bf4ef0) · [`00bf4f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4e3c.md#insn-00bf4f0c) · [`00bf4f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4e3c.md#insn-00bf4f30)

~~~diff
- 00bf4c6c ["INT_ADD", "register:40f0:8", ["const:bf4c6c:8", "const:4:8"]]
- 00bf4c6c ["CALL", null, ["callee:00c591c0:8"]]
+ 00bf4ef0 ["INT_ADD", "register:40f0:8", ["const:bf4ef0:8", "const:4:8"]]
+ 00bf4ef0 ["CALL", null, ["callee:00c591c0:8"]]
- 00bf4c6c bytes b1900194
+ 00bf4ef0 bytes b4900194
- 00bf4c88 ["INT_ADD", "register:40f0:8", ["const:bf4c88:8", "const:4:8"]]
- 00bf4c88 ["CALL", null, ["callee:00c59270:8"]]
+ 00bf4f0c ["INT_ADD", "register:40f0:8", ["const:bf4f0c:8", "const:4:8"]]
+ 00bf4f0c ["CALL", null, ["callee:00c59270:8"]]
- 00bf4c88 bytes d6900194
+ 00bf4f0c bytes d9900194
- 00bf4cac ["INT_ADD", "register:40f0:8", ["const:bf4cac:8", "const:4:8"]]
- 00bf4cac ["CALL", null, ["callee:00c59270:8"]]
+ 00bf4f30 ["INT_ADD", "register:40f0:8", ["const:bf4f30:8", "const:4:8"]]
+ 00bf4f30 ["CALL", null, ["callee:00c59270:8"]]
- 00bf4cac bytes cd900194
+ 00bf4f30 bytes d0900194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5b62b176adc49ace4fa808daaf06f278"></a>

### [`00bf4cf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf4cf8.md) → [`00bf4f7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4f7c.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE9push_backEw

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5f0d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f0d0.md) · 呼出先 1件 [`00c5b940`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b940.md)
- 新版 呼出元 1件 [`00c5f360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f360.md) · 呼出先 1件 [`00c5bbd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bbd0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf4d5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf4cf8.md#insn-00bf4d5c)
- 新版 [`00bf4fe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf4f7c.md#insn-00bf4fe0)

~~~diff
- 00bf4d5c ["INT_ADD", "register:40f0:8", ["const:bf4d5c:8", "const:4:8"]]
- 00bf4d5c ["CALL", null, ["callee:00c5bbd0:8"]]
+ 00bf4fe0 ["INT_ADD", "register:40f0:8", ["const:bf4fe0:8", "const:4:8"]]
+ 00bf4fe0 ["CALL", null, ["callee:00c5bbd0:8"]]
- 00bf4d5c bytes f99a0194
+ 00bf4fe0 bytes fc9a0194
~~~


<a id="compare-13a6d4f36ac154aa82fa4b8fe0b3314e"></a>

### [`00bf4da0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf4da0.md) → [`00bf5024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5024.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE6appendEmw

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5b940`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b940.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5bbd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bbd0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf4e18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf4da0.md#insn-00bf4e18)
- 新版 [`00bf509c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5024.md#insn-00bf509c)

~~~diff
- 00bf4e18 ["INT_ADD", "register:40f0:8", ["const:bf4e18:8", "const:4:8"]]
- 00bf4e18 ["CALL", null, ["callee:00c5bbd0:8"]]
+ 00bf509c ["INT_ADD", "register:40f0:8", ["const:bf509c:8", "const:4:8"]]
+ 00bf509c ["CALL", null, ["callee:00c5bbd0:8"]]
- 00bf4e18 bytes ca9a0194
+ 00bf509c bytes cd9a0194
~~~


<a id="compare-91dc0f890c4866afd323349465a0b3ba"></a>

### [`00bf4f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf4f20.md) → [`00bf51a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf51a4.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE6assignEmw

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5b940`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b940.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5bbd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bbd0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf4f84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf4f20.md#insn-00bf4f84)
- 新版 [`00bf5208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf51a4.md#insn-00bf5208)

~~~diff
- 00bf4f84 ["INT_ADD", "register:40f0:8", ["const:bf4f84:8", "const:4:8"]]
- 00bf4f84 ["CALL", null, ["callee:00c5bbd0:8"]]
+ 00bf5208 ["INT_ADD", "register:40f0:8", ["const:bf5208:8", "const:4:8"]]
+ 00bf5208 ["CALL", null, ["callee:00c5bbd0:8"]]
- 00bf4f84 bytes 6f9a0194
+ 00bf5208 bytes 729a0194
~~~


<a id="compare-fb1c6be540104cdc76bd8866145bbea8"></a>

### [`00bf5038`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf5038.md) → [`00bf52bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf52bc.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE5eraseEmm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00bf3968`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3968.md) [`00bf50b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf50b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00bf3bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3bec.md) [`00bf5334`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5334.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf5070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf5038.md#insn-00bf5070) · [`00bf50ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf5038.md#insn-00bf50ac)
- 新版 [`00bf52f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf52bc.md#insn-00bf52f4) · [`00bf5330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf52bc.md#insn-00bf5330)

~~~diff
- 00bf5070 ["INT_ADD", "register:40f0:8", ["const:bf5070:8", "const:4:8"]]
- 00bf5070 ["CALL", null, ["callee:00bf5334:8"]]
+ 00bf52f4 ["INT_ADD", "register:40f0:8", ["const:bf52f4:8", "const:4:8"]]
+ 00bf52f4 ["CALL", null, ["callee:00bf5334:8"]]
- 00bf5070 bytes 10000094
+ 00bf52f4 bytes 10000094
- 00bf50ac ["INT_ADD", "register:40f0:8", ["const:bf50ac:8", "const:4:8"]]
- 00bf50ac ["CALL", null, ["callee:00bf3bec:8"]]
+ 00bf5330 ["INT_ADD", "register:40f0:8", ["const:bf5330:8", "const:4:8"]]
+ 00bf5330 ["CALL", null, ["callee:00bf3bec:8"]]
- 00bf50ac bytes 2ffaff97
+ 00bf5330 bytes 2ffaff97
~~~


<a id="compare-2fa8c1ffcc7fd0435ec0978894443cce"></a>

### [`00bf50b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf50b0.md) → [`00bf5334`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5334.md) FUN_00bf5334

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00bf5038`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf5038.md) [`00c371a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c371a0.md) · 呼出先 1件 [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 2件 [`00bf52bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf52bc.md) [`00c37424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37424.md) · 呼出先 1件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf5110`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf50b0.md#insn-00bf5110)
- 新版 [`00bf5394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5334.md#insn-00bf5394)

~~~diff
- 00bf5110 ["INT_ADD", "register:40f0:8", ["const:bf5110:8", "const:4:8"]]
- 00bf5110 ["CALL", null, ["callee:00c59270:8"]]
+ 00bf5394 ["INT_ADD", "register:40f0:8", ["const:bf5394:8", "const:4:8"]]
+ 00bf5394 ["CALL", null, ["callee:00c59270:8"]]
- 00bf5110 bytes b48f0194
+ 00bf5394 bytes b78f0194
~~~


<a id="compare-e6364d28b85312539e2ad0b7b55fe26b"></a>

### [`00bf514c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf514c.md) → [`00bf53d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf53d0.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE6appendERKS5_mm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00bf3968`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3968.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c5f090`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f090.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00bf3bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3bec.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c5f320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f320.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf51e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf514c.md#insn-00bf51e8) · [`00bf5214`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf514c.md#insn-00bf5214) · [`00bf5254`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf514c.md#insn-00bf5254)
- 新版 [`00bf546c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf53d0.md#insn-00bf546c) · [`00bf5498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf53d0.md#insn-00bf5498) · [`00bf54d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf53d0.md#insn-00bf54d8)

~~~diff
- 00bf51e8 ["INT_ADD", "register:40f0:8", ["const:bf51e8:8", "const:4:8"]]
- 00bf51e8 ["CALL", null, ["callee:00c5f320:8"]]
+ 00bf546c ["INT_ADD", "register:40f0:8", ["const:bf546c:8", "const:4:8"]]
+ 00bf546c ["CALL", null, ["callee:00c5f320:8"]]
- 00bf51e8 bytes aaa70194
+ 00bf546c bytes ada70194
- 00bf5214 ["INT_ADD", "register:40f0:8", ["const:bf5214:8", "const:4:8"]]
- 00bf5214 ["CALL", null, ["callee:00c59270:8"]]
+ 00bf5498 ["INT_ADD", "register:40f0:8", ["const:bf5498:8", "const:4:8"]]
+ 00bf5498 ["CALL", null, ["callee:00c59270:8"]]
- 00bf5214 bytes 738f0194
+ 00bf5498 bytes 768f0194
- 00bf5254 ["INT_ADD", "register:40f0:8", ["const:bf5254:8", "const:4:8"]]
- 00bf5254 ["CALL", null, ["callee:00bf3bec:8"]]
+ 00bf54d8 ["INT_ADD", "register:40f0:8", ["const:bf54d8:8", "const:4:8"]]
+ 00bf54d8 ["CALL", null, ["callee:00bf3bec:8"]]
- 00bf5254 bytes c5f9ff97
+ 00bf54d8 bytes c5f9ff97
~~~


<a id="compare-16dfc2e46d2930b8334f65ea4f6ee77a"></a>

### [`00bf5258`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf5258.md) → [`00bf54dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf54dc.md) _ZNKSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE7compareEPKw

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00bf3968`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3968.md) [`00c5f0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f0a0.md) [`00c5f0e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f0e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00bf3bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3bec.md) [`00c5f330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f330.md) [`00c5f370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f370.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf5278`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf5258.md#insn-00bf5278) · [`00bf52bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf5258.md#insn-00bf52bc) · [`00bf52e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf5258.md#insn-00bf52e8)
- 新版 [`00bf54fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf54dc.md#insn-00bf54fc) · [`00bf5540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf54dc.md#insn-00bf5540) · [`00bf556c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf54dc.md#insn-00bf556c)

~~~diff
- 00bf5278 ["INT_ADD", "register:40f0:8", ["const:bf5278:8", "const:4:8"]]
- 00bf5278 ["CALL", null, ["callee:00c5f330:8"]]
+ 00bf54fc ["INT_ADD", "register:40f0:8", ["const:bf54fc:8", "const:4:8"]]
+ 00bf54fc ["CALL", null, ["callee:00c5f330:8"]]
- 00bf5278 bytes 8aa70194
+ 00bf54fc bytes 8da70194
- 00bf52bc ["INT_ADD", "register:40f0:8", ["const:bf52bc:8", "const:4:8"]]
- 00bf52bc ["CALL", null, ["callee:00c5f370:8"]]
+ 00bf5540 ["INT_ADD", "register:40f0:8", ["const:bf5540:8", "const:4:8"]]
+ 00bf5540 ["CALL", null, ["callee:00c5f370:8"]]
- 00bf52bc bytes 89a70194
+ 00bf5540 bytes 8ca70194
- 00bf52e8 ["INT_ADD", "register:40f0:8", ["const:bf52e8:8", "const:4:8"]]
- 00bf52e8 ["CALL", null, ["callee:00bf3bec:8"]]
+ 00bf556c ["INT_ADD", "register:40f0:8", ["const:bf556c:8", "const:4:8"]]
+ 00bf556c ["CALL", null, ["callee:00bf3bec:8"]]
- 00bf52e8 bytes a0f9ff97
+ 00bf556c bytes a0f9ff97
~~~


<a id="compare-e6c9729179fdf52b89921812e2815911"></a>

### [`00bf52f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf52f0.md) → [`00bf5574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5574.md) _ZNKSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE7compareEmmPKwm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00bf3968`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3968.md) [`00c5f0e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f0e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00bf3bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3bec.md) [`00c5f370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f370.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf5354`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf52f0.md#insn-00bf5354) · [`00bf5378`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf52f0.md#insn-00bf5378)
- 新版 [`00bf55d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5574.md#insn-00bf55d8) · [`00bf55fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5574.md#insn-00bf55fc)

~~~diff
- 00bf5354 ["INT_ADD", "register:40f0:8", ["const:bf5354:8", "const:4:8"]]
- 00bf5354 ["CALL", null, ["callee:00c5f370:8"]]
+ 00bf55d8 ["INT_ADD", "register:40f0:8", ["const:bf55d8:8", "const:4:8"]]
+ 00bf55d8 ["CALL", null, ["callee:00c5f370:8"]]
- 00bf5354 bytes 63a70194
+ 00bf55d8 bytes 66a70194
- 00bf5378 ["INT_ADD", "register:40f0:8", ["const:bf5378:8", "const:4:8"]]
- 00bf5378 ["CALL", null, ["callee:00bf3bec:8"]]
+ 00bf55fc ["INT_ADD", "register:40f0:8", ["const:bf55fc:8", "const:4:8"]]
+ 00bf55fc ["CALL", null, ["callee:00bf3bec:8"]]
- 00bf5378 bytes 7cf9ff97
+ 00bf55fc bytes 7cf9ff97
~~~


<a id="compare-af632af166b2160ea3f5f6afa5e82416"></a>

### [`00bf537c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf537c.md) → [`00bf5600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5600.md) _ZNKSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE7compareEmmPKw

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00bf3968`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3968.md) [`00c5f0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f0a0.md) [`00c5f0e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f0e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00bf3bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3bec.md) [`00c5f330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f330.md) [`00c5f370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f370.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf53a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf537c.md#insn-00bf53a8) · [`00bf5400`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf537c.md#insn-00bf5400) · [`00bf5430`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf537c.md#insn-00bf5430)
- 新版 [`00bf562c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5600.md#insn-00bf562c) · [`00bf5684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5600.md#insn-00bf5684) · [`00bf56b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5600.md#insn-00bf56b4)

~~~diff
- 00bf53a8 ["INT_ADD", "register:40f0:8", ["const:bf53a8:8", "const:4:8"]]
- 00bf53a8 ["CALL", null, ["callee:00c5f330:8"]]
+ 00bf562c ["INT_ADD", "register:40f0:8", ["const:bf562c:8", "const:4:8"]]
+ 00bf562c ["CALL", null, ["callee:00c5f330:8"]]
- 00bf53a8 bytes 3ea70194
+ 00bf562c bytes 41a70194
- 00bf5400 ["INT_ADD", "register:40f0:8", ["const:bf5400:8", "const:4:8"]]
- 00bf5400 ["CALL", null, ["callee:00c5f370:8"]]
+ 00bf5684 ["INT_ADD", "register:40f0:8", ["const:bf5684:8", "const:4:8"]]
+ 00bf5684 ["CALL", null, ["callee:00c5f370:8"]]
- 00bf5400 bytes 38a70194
+ 00bf5684 bytes 3ba70194
- 00bf5430 ["INT_ADD", "register:40f0:8", ["const:bf5430:8", "const:4:8"]]
- 00bf5430 ["CALL", null, ["callee:00bf3bec:8"]]
+ 00bf56b4 ["INT_ADD", "register:40f0:8", ["const:bf56b4:8", "const:4:8"]]
+ 00bf56b4 ["CALL", null, ["callee:00bf3bec:8"]]
- 00bf5430 bytes 4ef9ff97
+ 00bf56b4 bytes 4ef9ff97
~~~


<a id="compare-fef6f9b25b6ac94e01e49f71004ee3eb"></a>

### [`00bf5434`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf5434.md) → [`00bf56b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf56b8.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE2atEm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00bf3968`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3968.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00bf3bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3bec.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf5478`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf5434.md#insn-00bf5478)
- 新版 [`00bf56fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf56b8.md#insn-00bf56fc)

~~~diff
- 00bf5478 ["INT_ADD", "register:40f0:8", ["const:bf5478:8", "const:4:8"]]
- 00bf5478 ["CALL", null, ["callee:00bf3bec:8"]]
+ 00bf56fc ["INT_ADD", "register:40f0:8", ["const:bf56fc:8", "const:4:8"]]
+ 00bf56fc ["CALL", null, ["callee:00bf3bec:8"]]
- 00bf5478 bytes 3cf9ff97
+ 00bf56fc bytes 3cf9ff97
~~~


<a id="compare-15213f9b4e4433753854e7de6af0f6c4"></a>

### [`00bf5484`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf5484.md) → [`00bf5708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5708.md) FUN_00bf5708

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00bf547c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf547c.md) · 呼出先 2件 [`00bf4430`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf4/00bf4430.md) [`00c5f0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f0a0.md)
- 新版 呼出元 1件 [`00bf5700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5700.md) · 呼出先 2件 [`00bf46b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf46b4.md) [`00c5f330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf54a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf5484.md#insn-00bf54a0)
- 新版 [`00bf5724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5708.md#insn-00bf5724)

~~~diff
- 00bf54a0 ["INT_ADD", "register:40f0:8", ["const:bf54a0:8", "const:4:8"]]
- 00bf54a0 ["CALL", null, ["callee:00c5f330:8"]]
+ 00bf5724 ["INT_ADD", "register:40f0:8", ["const:bf5724:8", "const:4:8"]]
+ 00bf5724 ["CALL", null, ["callee:00c5f330:8"]]
- 00bf54a0 bytes 00a70194
+ 00bf5724 bytes 03a70194
~~~


<a id="compare-1253694da2bc865202ab5b6a20ed207a"></a>

### [`00bf54c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf54c0.md) → [`00bf5744`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5744.md) _ZNKSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE4findEPKwmm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c594f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c594f0.md) [`00c5f0e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f0e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c59780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59780.md) [`00c5f370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f370.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf556c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf54c0.md#insn-00bf556c) · [`00bf5580`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf54c0.md#insn-00bf5580)
- 新版 [`00bf57f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5744.md#insn-00bf57f0) · [`00bf5804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5744.md#insn-00bf5804)

~~~diff
- 00bf556c ["INT_ADD", "register:40f0:8", ["const:bf556c:8", "const:4:8"]]
- 00bf556c ["CALL", null, ["callee:00c59780:8"]]
+ 00bf57f0 ["INT_ADD", "register:40f0:8", ["const:bf57f0:8", "const:4:8"]]
+ 00bf57f0 ["CALL", null, ["callee:00c59780:8"]]
- 00bf556c bytes e18f0194
+ 00bf57f0 bytes e48f0194
- 00bf5580 ["INT_ADD", "register:40f0:8", ["const:bf5580:8", "const:4:8"]]
- 00bf5580 ["CALL", null, ["callee:00c5f370:8"]]
+ 00bf5804 ["INT_ADD", "register:40f0:8", ["const:bf5804:8", "const:4:8"]]
+ 00bf5804 ["CALL", null, ["callee:00c5f370:8"]]
- 00bf5580 bytes d8a60194
+ 00bf5804 bytes dba60194
~~~


<a id="compare-008bb0cfa6f80f3490c17bc27c887dde"></a>

### [`00bf56b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf56b0.md) → [`00bf5934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5934.md) FUN_00bf5934

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00bf5658`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf5658.md) · 呼出先 5件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`006d7aa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d7/006d7aa8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`00bf58dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf58dc.md) · 呼出先 5件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`006d7ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7ab4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf56f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf56b0.md#insn-00bf56f0) · [`00bf5738`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf56b0.md#insn-00bf5738) · [`00bf5748`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf56b0.md#insn-00bf5748)
- 新版 [`00bf5974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5934.md#insn-00bf5974) · [`00bf59bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5934.md#insn-00bf59bc) · [`00bf59cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5934.md#insn-00bf59cc)

~~~diff
- 00bf56f0 ["INT_ADD", "register:40f0:8", ["const:bf56f0:8", "const:4:8"]]
- 00bf56f0 ["CALL", null, ["callee:00c59270:8"]]
+ 00bf5974 ["INT_ADD", "register:40f0:8", ["const:bf5974:8", "const:4:8"]]
+ 00bf5974 ["CALL", null, ["callee:00c59270:8"]]
- 00bf56f0 bytes 3c8e0194
+ 00bf5974 bytes 3f8e0194
- 00bf5738 ["INT_ADD", "register:40f0:8", ["const:bf5738:8", "const:4:8"]]
- 00bf5738 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bf59bc ["INT_ADD", "register:40f0:8", ["const:bf59bc:8", "const:4:8"]]
+ 00bf59bc ["CALL", null, ["callee:00c591c0:8"]]
- 00bf5738 bytes fe8d0194
+ 00bf59bc bytes 018e0194
- 00bf5748 ["INT_ADD", "register:40f0:8", ["const:bf5748:8", "const:4:8"]]
- 00bf5748 ["CALL", null, ["callee:00c59330:8"]]
+ 00bf59cc ["INT_ADD", "register:40f0:8", ["const:bf59cc:8", "const:4:8"]]
+ 00bf59cc ["CALL", null, ["callee:00c59330:8"]]
- 00bf5748 bytes 568e0194
+ 00bf59cc bytes 598e0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-34b24e0ef341289a159c5e73d5b0d69f"></a>

### [`00bf5784`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf5784.md) → [`00bf5a08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5a08.md) FUN_00bf5a08

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00bf5658`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf5658.md) · 呼出先 2件 [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c5f090`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f090.md)
- 新版 呼出元 1件 [`00bf58dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf58dc.md) · 呼出先 2件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c5f320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f320.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf57cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf5784.md#insn-00bf57cc) · [`00bf57f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf5784.md#insn-00bf57f8)
- 新版 [`00bf5a50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5a08.md#insn-00bf5a50) · [`00bf5a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5a08.md#insn-00bf5a7c)

~~~diff
- 00bf57cc ["INT_ADD", "register:40f0:8", ["const:bf57cc:8", "const:4:8"]]
- 00bf57cc ["CALL", null, ["callee:00c59270:8"]]
+ 00bf5a50 ["INT_ADD", "register:40f0:8", ["const:bf5a50:8", "const:4:8"]]
+ 00bf5a50 ["CALL", null, ["callee:00c59270:8"]]
- 00bf57cc bytes 058e0194
+ 00bf5a50 bytes 088e0194
- 00bf57f8 ["INT_ADD", "register:40f0:8", ["const:bf57f8:8", "const:4:8"]]
- 00bf57f8 ["CALL", null, ["callee:00c5f320:8"]]
+ 00bf5a7c ["INT_ADD", "register:40f0:8", ["const:bf5a7c:8", "const:4:8"]]
+ 00bf5a7c ["CALL", null, ["callee:00c5f320:8"]]
- 00bf57f8 bytes 26a60194
+ 00bf5a7c bytes 29a60194
~~~


<a id="compare-703e8f85645d2b0777274d8992b7c5be"></a>

### [`00bf5814`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf5814.md) → [`00bf5a98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5a98.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE6appendEPKw

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c5f090`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f090.md) [`00c5f0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f0a0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c5f320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f320.md) [`00c5f330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf5838`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf5814.md#insn-00bf5838) · [`00bf5894`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf5814.md#insn-00bf5894) · [`00bf58bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf5814.md#insn-00bf58bc)
- 新版 [`00bf5abc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5a98.md#insn-00bf5abc) · [`00bf5b18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5a98.md#insn-00bf5b18) · [`00bf5b40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5a98.md#insn-00bf5b40)

~~~diff
- 00bf5838 ["INT_ADD", "register:40f0:8", ["const:bf5838:8", "const:4:8"]]
- 00bf5838 ["CALL", null, ["callee:00c5f330:8"]]
+ 00bf5abc ["INT_ADD", "register:40f0:8", ["const:bf5abc:8", "const:4:8"]]
+ 00bf5abc ["CALL", null, ["callee:00c5f330:8"]]
- 00bf5838 bytes 1aa60194
+ 00bf5abc bytes 1da60194
- 00bf5894 ["INT_ADD", "register:40f0:8", ["const:bf5894:8", "const:4:8"]]
- 00bf5894 ["CALL", null, ["callee:00c5f320:8"]]
+ 00bf5b18 ["INT_ADD", "register:40f0:8", ["const:bf5b18:8", "const:4:8"]]
+ 00bf5b18 ["CALL", null, ["callee:00c5f320:8"]]
- 00bf5894 bytes ffa50194
+ 00bf5b18 bytes 02a60194
- 00bf58bc ["INT_ADD", "register:40f0:8", ["const:bf58bc:8", "const:4:8"]]
- 00bf58bc ["CALL", null, ["callee:00c59270:8"]]
+ 00bf5b40 ["INT_ADD", "register:40f0:8", ["const:bf5b40:8", "const:4:8"]]
+ 00bf5b40 ["CALL", null, ["callee:00c59270:8"]]
- 00bf58bc bytes c98d0194
+ 00bf5b40 bytes cc8d0194
~~~


<a id="compare-2c228d680aecaea9a05acf4a5e9265aa"></a>

### [`00bf58fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf58fc.md) → [`00bf5b80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5b80.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE7replaceEmmRKS5_mm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00bf3968`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3968.md) [`00c5f080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f080.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00bf3bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3bec.md) [`00c5f310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f310.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf5948`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf58fc.md#insn-00bf5948)
- 新版 [`00bf5bcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5b80.md#insn-00bf5bcc)

~~~diff
- 00bf5948 ["INT_ADD", "register:40f0:8", ["const:bf5948:8", "const:4:8"]]
- 00bf5948 ["CALL", null, ["callee:00bf3bec:8"]]
+ 00bf5bcc ["INT_ADD", "register:40f0:8", ["const:bf5bcc:8", "const:4:8"]]
+ 00bf5bcc ["CALL", null, ["callee:00bf3bec:8"]]
- 00bf5948 bytes 08f8ff97
+ 00bf5bcc bytes 08f8ff97
~~~


<a id="compare-5bfe29a4c7d73c0a4ee72462ddf277a9"></a>

### [`00bf594c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf594c.md) → [`00bf5bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5bd0.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE6insertENS_11__wrap_iterIPKwEEw

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c5b940`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b940.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c5bbd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bbd0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf59cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf594c.md#insn-00bf59cc) · [`00bf59fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf594c.md#insn-00bf59fc)
- 新版 [`00bf5c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5bd0.md#insn-00bf5c50) · [`00bf5c80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5bd0.md#insn-00bf5c80)

~~~diff
- 00bf59cc ["INT_ADD", "register:40f0:8", ["const:bf59cc:8", "const:4:8"]]
- 00bf59cc ["CALL", null, ["callee:00c5bbd0:8"]]
+ 00bf5c50 ["INT_ADD", "register:40f0:8", ["const:bf5c50:8", "const:4:8"]]
+ 00bf5c50 ["CALL", null, ["callee:00c5bbd0:8"]]
- 00bf59cc bytes dd970194
+ 00bf5c50 bytes e0970194
- 00bf59fc ["INT_ADD", "register:40f0:8", ["const:bf59fc:8", "const:4:8"]]
- 00bf59fc ["CALL", null, ["callee:00c59270:8"]]
+ 00bf5c80 ["INT_ADD", "register:40f0:8", ["const:bf5c80:8", "const:4:8"]]
+ 00bf5c80 ["CALL", null, ["callee:00c59270:8"]]
- 00bf59fc bytes 798d0194
+ 00bf5c80 bytes 7c8d0194
~~~


<a id="compare-b72afd6200a7ce383bad4e6fd52a4ca2"></a>

### [`00bf5a50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf5a50.md) → [`00bf5cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5cd4.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE6resizeEmw

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5b930`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b930.md) · 呼出先 1件 [`00c5b940`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b940.md)
- 新版 呼出元 1件 [`00c5bbc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bbc0.md) · 呼出先 1件 [`00c5bbd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bbd0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf5ad4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf5a50.md#insn-00bf5ad4)
- 新版 [`00bf5d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5cd4.md#insn-00bf5d58)

~~~diff
- 00bf5ad4 ["INT_ADD", "register:40f0:8", ["const:bf5ad4:8", "const:4:8"]]
- 00bf5ad4 ["CALL", null, ["callee:00c5bbd0:8"]]
+ 00bf5d58 ["INT_ADD", "register:40f0:8", ["const:bf5d58:8", "const:4:8"]]
+ 00bf5d58 ["CALL", null, ["callee:00c5bbd0:8"]]
- 00bf5ad4 bytes 9b970194
+ 00bf5d58 bytes 9e970194
~~~


<a id="compare-bc1591d3558e8ec9a5c1e829ca569e46"></a>

### [`00bf5bb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf5bb0.md) → [`00bf5e34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5e34.md) _ZNSt6__ndk112basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEE6insertEmRKS5_mm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00bf3968`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3968.md) [`00c5f0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f0c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00bf3bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3bec.md) [`00c5f350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f350.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf5bfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf5/00bf5bb0.md#insn-00bf5bfc)
- 新版 [`00bf5e80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf5/00bf5e34.md#insn-00bf5e80)

~~~diff
- 00bf5bfc ["INT_ADD", "register:40f0:8", ["const:bf5bfc:8", "const:4:8"]]
- 00bf5bfc ["CALL", null, ["callee:00bf3bec:8"]]
+ 00bf5e80 ["INT_ADD", "register:40f0:8", ["const:bf5e80:8", "const:4:8"]]
+ 00bf5e80 ["CALL", null, ["callee:00bf3bec:8"]]
- 00bf5bfc bytes 5bf7ff97
+ 00bf5e80 bytes 5bf7ff97
~~~


<a id="compare-74d086d034443fd4a7581518be7f37ed"></a>

### [`00bf71f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf7/00bf71f8.md) → [`00bf747c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf747c.md) _ZNSt6__ndk19to_stringEi

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c58ff0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ff0.md) · 呼出先 4件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00bf92e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf92e8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`00c59280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59280.md) · 呼出先 4件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00bf956c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf956c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf7280`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf7/00bf71f8.md#insn-00bf7280) · [`00bf72c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf7/00bf71f8.md#insn-00bf72c8) · [`00bf72f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf7/00bf71f8.md#insn-00bf72f4)
- 新版 [`00bf7504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf747c.md#insn-00bf7504) · [`00bf754c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf747c.md#insn-00bf754c) · [`00bf7578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf747c.md#insn-00bf7578)

~~~diff
- 00bf7280 ["INT_ADD", "register:40f0:8", ["const:bf7280:8", "const:4:8"]]
- 00bf7280 ["CALL", null, ["callee:00bf956c:8"]]
+ 00bf7504 ["INT_ADD", "register:40f0:8", ["const:bf7504:8", "const:4:8"]]
+ 00bf7504 ["CALL", null, ["callee:00bf956c:8"]]
- 00bf7280 bytes 1a080094
+ 00bf7504 bytes 1a080094
- 00bf72c8 ["INT_ADD", "register:40f0:8", ["const:bf72c8:8", "const:4:8"]]
- 00bf72c8 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bf754c ["INT_ADD", "register:40f0:8", ["const:bf754c:8", "const:4:8"]]
+ 00bf754c ["CALL", null, ["callee:00c591c0:8"]]
- 00bf72c8 bytes 1a870194
+ 00bf754c bytes 1d870194
- 00bf72f4 ["INT_ADD", "register:40f0:8", ["const:bf72f4:8", "const:4:8"]]
- 00bf72f4 ["CALL", null, ["callee:00c59330:8"]]
+ 00bf7578 ["INT_ADD", "register:40f0:8", ["const:bf7578:8", "const:4:8"]]
+ 00bf7578 ["CALL", null, ["callee:00c59330:8"]]
- 00bf72f4 bytes 6b870194
+ 00bf7578 bytes 6e870194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4ed5ad2cefc28c6add897e1f8d85a2b5"></a>

### [`00bf7320`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf7/00bf7320.md) → [`00bf75a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf75a4.md) _ZNSt6__ndk19to_stringEl

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59270.md) · 呼出先 4件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00bf92e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf92e8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`00c59500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59500.md) · 呼出先 4件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00bf956c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf956c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf73b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf7/00bf7320.md#insn-00bf73b4) · [`00bf73f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf7/00bf7320.md#insn-00bf73f0) · [`00bf74e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf7/00bf7320.md#insn-00bf74e4)
- 新版 [`00bf7638`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf75a4.md#insn-00bf7638) · [`00bf7674`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf75a4.md#insn-00bf7674) · [`00bf7768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf75a4.md#insn-00bf7768)

~~~diff
- 00bf73b4 ["INT_ADD", "register:40f0:8", ["const:bf73b4:8", "const:4:8"]]
- 00bf73b4 ["CALL", null, ["callee:00bf956c:8"]]
+ 00bf7638 ["INT_ADD", "register:40f0:8", ["const:bf7638:8", "const:4:8"]]
+ 00bf7638 ["CALL", null, ["callee:00bf956c:8"]]
- 00bf73b4 bytes cd070094
+ 00bf7638 bytes cd070094
- 00bf73f0 ["INT_ADD", "register:40f0:8", ["const:bf73f0:8", "const:4:8"]]
- 00bf73f0 ["CALL", null, ["callee:00bf956c:8"]]
+ 00bf7674 ["INT_ADD", "register:40f0:8", ["const:bf7674:8", "const:4:8"]]
+ 00bf7674 ["CALL", null, ["callee:00bf956c:8"]]
- 00bf73f0 bytes be070094
+ 00bf7674 bytes be070094
- 00bf74e4 ["INT_ADD", "register:40f0:8", ["const:bf74e4:8", "const:4:8"]]
- 00bf74e4 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bf7768 ["INT_ADD", "register:40f0:8", ["const:bf7768:8", "const:4:8"]]
+ 00bf7768 ["CALL", null, ["callee:00c591c0:8"]]
- 00bf74e4 bytes 93860194
+ 00bf7768 bytes 96860194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-57502cb1f478485be03c10773bf4d54e"></a>

### [`00bf753c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf7/00bf753c.md) → [`00bf77c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf77c0.md) _ZNSt6__ndk19to_stringEx

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5bbe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bbe0.md) · 呼出先 4件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00bf92e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf92e8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`00c5be70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5be70.md) · 呼出先 4件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00bf956c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf956c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf75d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf7/00bf753c.md#insn-00bf75d0) · [`00bf760c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf7/00bf753c.md#insn-00bf760c) · [`00bf7700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf7/00bf753c.md#insn-00bf7700)
- 新版 [`00bf7854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf77c0.md#insn-00bf7854) · [`00bf7890`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf77c0.md#insn-00bf7890) · [`00bf7984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf77c0.md#insn-00bf7984)

~~~diff
- 00bf75d0 ["INT_ADD", "register:40f0:8", ["const:bf75d0:8", "const:4:8"]]
- 00bf75d0 ["CALL", null, ["callee:00bf956c:8"]]
+ 00bf7854 ["INT_ADD", "register:40f0:8", ["const:bf7854:8", "const:4:8"]]
+ 00bf7854 ["CALL", null, ["callee:00bf956c:8"]]
- 00bf75d0 bytes 46070094
+ 00bf7854 bytes 46070094
- 00bf760c ["INT_ADD", "register:40f0:8", ["const:bf760c:8", "const:4:8"]]
- 00bf760c ["CALL", null, ["callee:00bf956c:8"]]
+ 00bf7890 ["INT_ADD", "register:40f0:8", ["const:bf7890:8", "const:4:8"]]
+ 00bf7890 ["CALL", null, ["callee:00bf956c:8"]]
- 00bf760c bytes 37070094
+ 00bf7890 bytes 37070094
- 00bf7700 ["INT_ADD", "register:40f0:8", ["const:bf7700:8", "const:4:8"]]
- 00bf7700 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bf7984 ["INT_ADD", "register:40f0:8", ["const:bf7984:8", "const:4:8"]]
+ 00bf7984 ["CALL", null, ["callee:00c591c0:8"]]
- 00bf7700 bytes 0c860194
+ 00bf7984 bytes 0f860194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4578b08aed4b30be59bde6f2d131088c"></a>

### [`00bf7758`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf7/00bf7758.md) → [`00bf79dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf79dc.md) _ZNSt6__ndk19to_stringEj

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59830`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59830.md) · 呼出先 4件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00bf92e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf92e8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`00c59ac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59ac0.md) · 呼出先 4件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00bf956c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf956c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf7780`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf7/00bf7758.md#insn-00bf7780) · [`00bf77c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf7/00bf7758.md#insn-00bf77c4) · [`00bf77f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf7/00bf7758.md#insn-00bf77f0)
- 新版 [`00bf7a04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf79dc.md#insn-00bf7a04) · [`00bf7a48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf79dc.md#insn-00bf7a48) · [`00bf7a74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf79dc.md#insn-00bf7a74)

~~~diff
- 00bf7780 ["INT_ADD", "register:40f0:8", ["const:bf7780:8", "const:4:8"]]
- 00bf7780 ["CALL", null, ["callee:00bf956c:8"]]
+ 00bf7a04 ["INT_ADD", "register:40f0:8", ["const:bf7a04:8", "const:4:8"]]
+ 00bf7a04 ["CALL", null, ["callee:00bf956c:8"]]
- 00bf7780 bytes da060094
+ 00bf7a04 bytes da060094
- 00bf77c4 ["INT_ADD", "register:40f0:8", ["const:bf77c4:8", "const:4:8"]]
- 00bf77c4 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bf7a48 ["INT_ADD", "register:40f0:8", ["const:bf7a48:8", "const:4:8"]]
+ 00bf7a48 ["CALL", null, ["callee:00c591c0:8"]]
- 00bf77c4 bytes db850194
+ 00bf7a48 bytes de850194
- 00bf77f0 ["INT_ADD", "register:40f0:8", ["const:bf77f0:8", "const:4:8"]]
- 00bf77f0 ["CALL", null, ["callee:00c59330:8"]]
+ 00bf7a74 ["INT_ADD", "register:40f0:8", ["const:bf7a74:8", "const:4:8"]]
+ 00bf7a74 ["CALL", null, ["callee:00c59330:8"]]
- 00bf77f0 bytes 2c860194
+ 00bf7a74 bytes 2f860194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4a084ac78d90f28c5daf011e5bfb4784"></a>

### [`00bf781c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf7/00bf781c.md) → [`00bf7aa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf7aa0.md) _ZNSt6__ndk19to_stringEm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59200`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59200.md) · 呼出先 4件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00bf92e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf92e8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`00c59490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59490.md) · 呼出先 4件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00bf956c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf956c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf784c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf7/00bf781c.md#insn-00bf784c) · [`00bf788c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf7/00bf781c.md#insn-00bf788c) · [`00bf798c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf7/00bf781c.md#insn-00bf798c)
- 新版 [`00bf7ad0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf7aa0.md#insn-00bf7ad0) · [`00bf7b10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf7aa0.md#insn-00bf7b10) · [`00bf7c10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf7aa0.md#insn-00bf7c10)

~~~diff
- 00bf784c ["INT_ADD", "register:40f0:8", ["const:bf784c:8", "const:4:8"]]
- 00bf784c ["CALL", null, ["callee:00bf956c:8"]]
+ 00bf7ad0 ["INT_ADD", "register:40f0:8", ["const:bf7ad0:8", "const:4:8"]]
+ 00bf7ad0 ["CALL", null, ["callee:00bf956c:8"]]
- 00bf784c bytes a7060094
+ 00bf7ad0 bytes a7060094
- 00bf788c ["INT_ADD", "register:40f0:8", ["const:bf788c:8", "const:4:8"]]
- 00bf788c ["CALL", null, ["callee:00bf956c:8"]]
+ 00bf7b10 ["INT_ADD", "register:40f0:8", ["const:bf7b10:8", "const:4:8"]]
+ 00bf7b10 ["CALL", null, ["callee:00bf956c:8"]]
- 00bf788c bytes 97060094
+ 00bf7b10 bytes 97060094
- 00bf798c ["INT_ADD", "register:40f0:8", ["const:bf798c:8", "const:4:8"]]
- 00bf798c ["CALL", null, ["callee:00c591c0:8"]]
+ 00bf7c10 ["INT_ADD", "register:40f0:8", ["const:bf7c10:8", "const:4:8"]]
+ 00bf7c10 ["CALL", null, ["callee:00c591c0:8"]]
- 00bf798c bytes 69850194
+ 00bf7c10 bytes 6c850194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b8248eeffd84adc934294a2a9495f135"></a>

### [`00bf79e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf7/00bf79e4.md) → [`00bf7c68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf7c68.md) _ZNSt6__ndk19to_stringEy

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00bf92e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf92e8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00bf956c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf956c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf7a14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf7/00bf79e4.md#insn-00bf7a14) · [`00bf7a54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf7/00bf79e4.md#insn-00bf7a54) · [`00bf7b54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf7/00bf79e4.md#insn-00bf7b54)
- 新版 [`00bf7c98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf7c68.md#insn-00bf7c98) · [`00bf7cd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf7c68.md#insn-00bf7cd8) · [`00bf7dd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf7c68.md#insn-00bf7dd8)

~~~diff
- 00bf7a14 ["INT_ADD", "register:40f0:8", ["const:bf7a14:8", "const:4:8"]]
- 00bf7a14 ["CALL", null, ["callee:00bf956c:8"]]
+ 00bf7c98 ["INT_ADD", "register:40f0:8", ["const:bf7c98:8", "const:4:8"]]
+ 00bf7c98 ["CALL", null, ["callee:00bf956c:8"]]
- 00bf7a14 bytes 35060094
+ 00bf7c98 bytes 35060094
- 00bf7a54 ["INT_ADD", "register:40f0:8", ["const:bf7a54:8", "const:4:8"]]
- 00bf7a54 ["CALL", null, ["callee:00bf956c:8"]]
+ 00bf7cd8 ["INT_ADD", "register:40f0:8", ["const:bf7cd8:8", "const:4:8"]]
+ 00bf7cd8 ["CALL", null, ["callee:00bf956c:8"]]
- 00bf7a54 bytes 25060094
+ 00bf7cd8 bytes 25060094
- 00bf7b54 ["INT_ADD", "register:40f0:8", ["const:bf7b54:8", "const:4:8"]]
- 00bf7b54 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bf7dd8 ["INT_ADD", "register:40f0:8", ["const:bf7dd8:8", "const:4:8"]]
+ 00bf7dd8 ["CALL", null, ["callee:00c591c0:8"]]
- 00bf7b54 bytes f7840194
+ 00bf7dd8 bytes fa840194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-84230aade0a0c4d6a106cbe7d7ee0664"></a>

### [`00bf7bac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf7/00bf7bac.md) → [`00bf7e30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf7e30.md) _ZNSt6__ndk110to_wstringEi

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`006d7aa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d7/006d7aa8.md) [`00bf92e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf92e8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`006d7ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7ab4.md) [`00bf956c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf956c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf7c34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf7/00bf7bac.md#insn-00bf7c34) · [`00bf7c8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf7/00bf7bac.md#insn-00bf7c8c) · [`00bf7d7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf7/00bf7bac.md#insn-00bf7d7c)
- 新版 [`00bf7eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf7e30.md#insn-00bf7eb8) · [`00bf7f10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf7e30.md#insn-00bf7f10) · [`00bf8000`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf7/00bf7e30.md#insn-00bf8000)

~~~diff
- 00bf7c34 ["INT_ADD", "register:40f0:8", ["const:bf7c34:8", "const:4:8"]]
- 00bf7c34 ["CALL", null, ["callee:00bf956c:8"]]
+ 00bf7eb8 ["INT_ADD", "register:40f0:8", ["const:bf7eb8:8", "const:4:8"]]
+ 00bf7eb8 ["CALL", null, ["callee:00bf956c:8"]]
- 00bf7c34 bytes ad050094
+ 00bf7eb8 bytes ad050094
- 00bf7c8c ["INT_ADD", "register:40f0:8", ["const:bf7c8c:8", "const:4:8"]]
- 00bf7c8c ["CALL", null, ["callee:00c591c0:8"]]
+ 00bf7f10 ["INT_ADD", "register:40f0:8", ["const:bf7f10:8", "const:4:8"]]
+ 00bf7f10 ["CALL", null, ["callee:00c591c0:8"]]
- 00bf7c8c bytes a9840194
+ 00bf7f10 bytes ac840194
- 00bf7d7c ["INT_ADD", "register:40f0:8", ["const:bf7d7c:8", "const:4:8"]]
- 00bf7d7c ["CALL", null, ["callee:006d7ab4:8"]]
+ 00bf8000 ["INT_ADD", "register:40f0:8", ["const:bf8000:8", "const:4:8"]]
+ 00bf8000 ["CALL", null, ["callee:006d7ab4:8"]]
- 00bf7d7c bytes 4b7feb97
+ 00bf8000 bytes ad7eeb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8656102d006f0efa4e5b82715156fa13"></a>

### [`00bf7d84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf7/00bf7d84.md) → [`00bf8008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf8/00bf8008.md) _ZNSt6__ndk110to_wstringEl

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`006d7aa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d7/006d7aa8.md) [`00bf92e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf92e8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`006d7ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7ab4.md) [`00bf956c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf956c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf7e18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf7/00bf7d84.md#insn-00bf7e18) · [`00bf7e54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf7/00bf7d84.md#insn-00bf7e54) · [`00bf7f58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf7/00bf7d84.md#insn-00bf7f58)
- 新版 [`00bf809c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf8/00bf8008.md#insn-00bf809c) · [`00bf80d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf8/00bf8008.md#insn-00bf80d8) · [`00bf81dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf8/00bf8008.md#insn-00bf81dc)

~~~diff
- 00bf7e18 ["INT_ADD", "register:40f0:8", ["const:bf7e18:8", "const:4:8"]]
- 00bf7e18 ["CALL", null, ["callee:00bf956c:8"]]
+ 00bf809c ["INT_ADD", "register:40f0:8", ["const:bf809c:8", "const:4:8"]]
+ 00bf809c ["CALL", null, ["callee:00bf956c:8"]]
- 00bf7e18 bytes 34050094
+ 00bf809c bytes 34050094
- 00bf7e54 ["INT_ADD", "register:40f0:8", ["const:bf7e54:8", "const:4:8"]]
- 00bf7e54 ["CALL", null, ["callee:00bf956c:8"]]
+ 00bf80d8 ["INT_ADD", "register:40f0:8", ["const:bf80d8:8", "const:4:8"]]
+ 00bf80d8 ["CALL", null, ["callee:00bf956c:8"]]
- 00bf7e54 bytes 25050094
+ 00bf80d8 bytes 25050094
- 00bf7f58 ["INT_ADD", "register:40f0:8", ["const:bf7f58:8", "const:4:8"]]
- 00bf7f58 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bf81dc ["INT_ADD", "register:40f0:8", ["const:bf81dc:8", "const:4:8"]]
+ 00bf81dc ["CALL", null, ["callee:00c591c0:8"]]
- 00bf7f58 bytes f6830194
+ 00bf81dc bytes f9830194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e76e6deab446f8b987c8bc41270faf62"></a>

### [`00bf8050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf8/00bf8050.md) → [`00bf82d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf8/00bf82d4.md) _ZNSt6__ndk110to_wstringEx

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`006d7aa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d7/006d7aa8.md) [`00bf92e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf92e8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`006d7ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7ab4.md) [`00bf956c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf956c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf80e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf8/00bf8050.md#insn-00bf80e4) · [`00bf8120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf8/00bf8050.md#insn-00bf8120) · [`00bf8224`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf8/00bf8050.md#insn-00bf8224)
- 新版 [`00bf8368`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf8/00bf82d4.md#insn-00bf8368) · [`00bf83a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf8/00bf82d4.md#insn-00bf83a4) · [`00bf84a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf8/00bf82d4.md#insn-00bf84a8)

~~~diff
- 00bf80e4 ["INT_ADD", "register:40f0:8", ["const:bf80e4:8", "const:4:8"]]
- 00bf80e4 ["CALL", null, ["callee:00bf956c:8"]]
+ 00bf8368 ["INT_ADD", "register:40f0:8", ["const:bf8368:8", "const:4:8"]]
+ 00bf8368 ["CALL", null, ["callee:00bf956c:8"]]
- 00bf80e4 bytes 81040094
+ 00bf8368 bytes 81040094
- 00bf8120 ["INT_ADD", "register:40f0:8", ["const:bf8120:8", "const:4:8"]]
- 00bf8120 ["CALL", null, ["callee:00bf956c:8"]]
+ 00bf83a4 ["INT_ADD", "register:40f0:8", ["const:bf83a4:8", "const:4:8"]]
+ 00bf83a4 ["CALL", null, ["callee:00bf956c:8"]]
- 00bf8120 bytes 72040094
+ 00bf83a4 bytes 72040094
- 00bf8224 ["INT_ADD", "register:40f0:8", ["const:bf8224:8", "const:4:8"]]
- 00bf8224 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bf84a8 ["INT_ADD", "register:40f0:8", ["const:bf84a8:8", "const:4:8"]]
+ 00bf84a8 ["CALL", null, ["callee:00c591c0:8"]]
- 00bf8224 bytes 43830194
+ 00bf84a8 bytes 46830194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-97535a705a88daa34217b4633bd29ecc"></a>

### [`00bf831c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf8/00bf831c.md) → [`00bf85a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf8/00bf85a0.md) _ZNSt6__ndk110to_wstringEj

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`006d7aa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d7/006d7aa8.md) [`00bf92e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf92e8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`006d7ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7ab4.md) [`00bf956c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf956c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf8344`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf8/00bf831c.md#insn-00bf8344) · [`00bf8398`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf8/00bf831c.md#insn-00bf8398) · [`00bf8488`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf8/00bf831c.md#insn-00bf8488)
- 新版 [`00bf85c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf8/00bf85a0.md#insn-00bf85c8) · [`00bf861c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf8/00bf85a0.md#insn-00bf861c) · [`00bf870c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf8/00bf85a0.md#insn-00bf870c)

~~~diff
- 00bf8344 ["INT_ADD", "register:40f0:8", ["const:bf8344:8", "const:4:8"]]
- 00bf8344 ["CALL", null, ["callee:00bf956c:8"]]
+ 00bf85c8 ["INT_ADD", "register:40f0:8", ["const:bf85c8:8", "const:4:8"]]
+ 00bf85c8 ["CALL", null, ["callee:00bf956c:8"]]
- 00bf8344 bytes e9030094
+ 00bf85c8 bytes e9030094
- 00bf8398 ["INT_ADD", "register:40f0:8", ["const:bf8398:8", "const:4:8"]]
- 00bf8398 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bf861c ["INT_ADD", "register:40f0:8", ["const:bf861c:8", "const:4:8"]]
+ 00bf861c ["CALL", null, ["callee:00c591c0:8"]]
- 00bf8398 bytes e6820194
+ 00bf861c bytes e9820194
- 00bf8488 ["INT_ADD", "register:40f0:8", ["const:bf8488:8", "const:4:8"]]
- 00bf8488 ["CALL", null, ["callee:006d7ab4:8"]]
+ 00bf870c ["INT_ADD", "register:40f0:8", ["const:bf870c:8", "const:4:8"]]
+ 00bf870c ["CALL", null, ["callee:006d7ab4:8"]]
- 00bf8488 bytes 887deb97
+ 00bf870c bytes ea7ceb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5cdca24545eb13edd5cd47d95181a225"></a>

### [`00bf8490`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf8/00bf8490.md) → [`00bf8714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf8/00bf8714.md) _ZNSt6__ndk110to_wstringEm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`006d7aa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d7/006d7aa8.md) [`00bf92e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf92e8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`006d7ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7ab4.md) [`00bf956c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf956c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf84c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf8/00bf8490.md#insn-00bf84c0) · [`00bf8500`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf8/00bf8490.md#insn-00bf8500) · [`00bf8610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf8/00bf8490.md#insn-00bf8610)
- 新版 [`00bf8744`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf8/00bf8714.md#insn-00bf8744) · [`00bf8784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf8/00bf8714.md#insn-00bf8784) · [`00bf8894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf8/00bf8714.md#insn-00bf8894)

~~~diff
- 00bf84c0 ["INT_ADD", "register:40f0:8", ["const:bf84c0:8", "const:4:8"]]
- 00bf84c0 ["CALL", null, ["callee:00bf956c:8"]]
+ 00bf8744 ["INT_ADD", "register:40f0:8", ["const:bf8744:8", "const:4:8"]]
+ 00bf8744 ["CALL", null, ["callee:00bf956c:8"]]
- 00bf84c0 bytes 8a030094
+ 00bf8744 bytes 8a030094
- 00bf8500 ["INT_ADD", "register:40f0:8", ["const:bf8500:8", "const:4:8"]]
- 00bf8500 ["CALL", null, ["callee:00bf956c:8"]]
+ 00bf8784 ["INT_ADD", "register:40f0:8", ["const:bf8784:8", "const:4:8"]]
+ 00bf8784 ["CALL", null, ["callee:00bf956c:8"]]
- 00bf8500 bytes 7a030094
+ 00bf8784 bytes 7a030094
- 00bf8610 ["INT_ADD", "register:40f0:8", ["const:bf8610:8", "const:4:8"]]
- 00bf8610 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bf8894 ["INT_ADD", "register:40f0:8", ["const:bf8894:8", "const:4:8"]]
+ 00bf8894 ["CALL", null, ["callee:00c591c0:8"]]
- 00bf8610 bytes 48820194
+ 00bf8894 bytes 4b820194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0b390060153383de29aa12e3af8d287f"></a>

### [`00bf8708`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf8/00bf8708.md) → [`00bf898c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf8/00bf898c.md) _ZNSt6__ndk110to_wstringEy

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`006d7aa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d7/006d7aa8.md) [`00bf92e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf92e8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`006d7ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7ab4.md) [`00bf956c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf956c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf8738`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf8/00bf8708.md#insn-00bf8738) · [`00bf8778`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf8/00bf8708.md#insn-00bf8778) · [`00bf8888`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf8/00bf8708.md#insn-00bf8888)
- 新版 [`00bf89bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf8/00bf898c.md#insn-00bf89bc) · [`00bf89fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf8/00bf898c.md#insn-00bf89fc) · [`00bf8b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf8/00bf898c.md#insn-00bf8b0c)

~~~diff
- 00bf8738 ["INT_ADD", "register:40f0:8", ["const:bf8738:8", "const:4:8"]]
- 00bf8738 ["CALL", null, ["callee:00bf956c:8"]]
+ 00bf89bc ["INT_ADD", "register:40f0:8", ["const:bf89bc:8", "const:4:8"]]
+ 00bf89bc ["CALL", null, ["callee:00bf956c:8"]]
- 00bf8738 bytes ec020094
+ 00bf89bc bytes ec020094
- 00bf8778 ["INT_ADD", "register:40f0:8", ["const:bf8778:8", "const:4:8"]]
- 00bf8778 ["CALL", null, ["callee:00bf956c:8"]]
+ 00bf89fc ["INT_ADD", "register:40f0:8", ["const:bf89fc:8", "const:4:8"]]
+ 00bf89fc ["CALL", null, ["callee:00bf956c:8"]]
- 00bf8778 bytes dc020094
+ 00bf89fc bytes dc020094
- 00bf8888 ["INT_ADD", "register:40f0:8", ["const:bf8888:8", "const:4:8"]]
- 00bf8888 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bf8b0c ["INT_ADD", "register:40f0:8", ["const:bf8b0c:8", "const:4:8"]]
+ 00bf8b0c ["CALL", null, ["callee:00c591c0:8"]]
- 00bf8888 bytes aa810194
+ 00bf8b0c bytes ad810194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-83d5c5bf33d9ee775b46b3affd8d2690"></a>

### [`00bf8980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf8/00bf8980.md) → [`00bf8c04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf8/00bf8c04.md) _ZNSt6__ndk19to_stringEf

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5b070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b070.md) · 呼出先 3件 [`00c5cf10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cf10.md) [`00c5f0f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f0f0.md) [`00c5f1a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f1a0.md)
- 新版 呼出元 1件 [`00c5b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b300.md) · 呼出先 3件 [`00c5d1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1a0.md) [`00c5f380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f380.md) [`00c5f430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f430.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf89c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf8/00bf8980.md#insn-00bf89c0) · [`00bf89f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf8/00bf8980.md#insn-00bf89f8) · [`00bf8a18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf8/00bf8980.md#insn-00bf8a18)
- 新版 [`00bf8c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf8/00bf8c04.md#insn-00bf8c44) · [`00bf8c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf8/00bf8c04.md#insn-00bf8c7c) · [`00bf8c9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf8/00bf8c04.md#insn-00bf8c9c)

~~~diff
- 00bf89c0 ["INT_ADD", "register:40f0:8", ["const:bf89c0:8", "const:4:8"]]
- 00bf89c0 ["CALL", null, ["callee:00c5d1a0:8"]]
+ 00bf8c44 ["INT_ADD", "register:40f0:8", ["const:bf8c44:8", "const:4:8"]]
+ 00bf8c44 ["CALL", null, ["callee:00c5d1a0:8"]]
- 00bf89c0 bytes 54910194
+ 00bf8c44 bytes 57910194
- 00bf89f8 ["INT_ADD", "register:40f0:8", ["const:bf89f8:8", "const:4:8"]]
- 00bf89f8 ["CALL", null, ["callee:00c5d1a0:8"]]
+ 00bf8c7c ["INT_ADD", "register:40f0:8", ["const:bf8c7c:8", "const:4:8"]]
+ 00bf8c7c ["CALL", null, ["callee:00c5d1a0:8"]]
- 00bf89f8 bytes 46910194
+ 00bf8c7c bytes 49910194
- 00bf8a18 ["INT_ADD", "register:40f0:8", ["const:bf8a18:8", "const:4:8"]]
- 00bf8a18 ["CALL", null, ["callee:00c5f430:8"]]
+ 00bf8c9c ["INT_ADD", "register:40f0:8", ["const:bf8c9c:8", "const:4:8"]]
+ 00bf8c9c ["CALL", null, ["callee:00c5f430:8"]]
- 00bf8a18 bytes e2990194
+ 00bf8c9c bytes e5990194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d92d0486dd8901b60fe4a106b760e821"></a>

### [`00bf8b1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf8/00bf8b1c.md) → [`00bf8da0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf8/00bf8da0.md) _ZNSt6__ndk19to_stringEd

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5b800`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b800.md) · 呼出先 3件 [`00c5cf10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cf10.md) [`00c5f0f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f0f0.md) [`00c5f1a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f1a0.md)
- 新版 呼出元 1件 [`00c5ba90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5ba90.md) · 呼出先 3件 [`00c5d1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1a0.md) [`00c5f380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f380.md) [`00c5f430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f430.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf8b5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf8/00bf8b1c.md#insn-00bf8b5c) · [`00bf8b90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf8/00bf8b1c.md#insn-00bf8b90) · [`00bf8bb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf8/00bf8b1c.md#insn-00bf8bb0)
- 新版 [`00bf8de0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf8/00bf8da0.md#insn-00bf8de0) · [`00bf8e14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf8/00bf8da0.md#insn-00bf8e14) · [`00bf8e34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf8/00bf8da0.md#insn-00bf8e34)

~~~diff
- 00bf8b5c ["INT_ADD", "register:40f0:8", ["const:bf8b5c:8", "const:4:8"]]
- 00bf8b5c ["CALL", null, ["callee:00c5d1a0:8"]]
+ 00bf8de0 ["INT_ADD", "register:40f0:8", ["const:bf8de0:8", "const:4:8"]]
+ 00bf8de0 ["CALL", null, ["callee:00c5d1a0:8"]]
- 00bf8b5c bytes ed900194
+ 00bf8de0 bytes f0900194
- 00bf8b90 ["INT_ADD", "register:40f0:8", ["const:bf8b90:8", "const:4:8"]]
- 00bf8b90 ["CALL", null, ["callee:00c5d1a0:8"]]
+ 00bf8e14 ["INT_ADD", "register:40f0:8", ["const:bf8e14:8", "const:4:8"]]
+ 00bf8e14 ["CALL", null, ["callee:00c5d1a0:8"]]
- 00bf8b90 bytes e0900194
+ 00bf8e14 bytes e3900194
- 00bf8bb0 ["INT_ADD", "register:40f0:8", ["const:bf8bb0:8", "const:4:8"]]
- 00bf8bb0 ["CALL", null, ["callee:00c5f430:8"]]
+ 00bf8e34 ["INT_ADD", "register:40f0:8", ["const:bf8e34:8", "const:4:8"]]
+ 00bf8e34 ["CALL", null, ["callee:00c5f430:8"]]
- 00bf8bb0 bytes 7c990194
+ 00bf8e34 bytes 7f990194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0932dc2af98dd78bc73850fb0136dc4f"></a>

### [`00bf8e44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf8/00bf8e44.md) → [`00bf90c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf90c8.md) _ZNSt6__ndk110to_wstringEf

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c5b930`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b930.md) [`00c5f1b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f1b0.md) [`00c5f1c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f1c0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5bbc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bbc0.md) [`00c5f440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f440.md) [`00c5f450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f450.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf8e70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf8/00bf8e44.md#insn-00bf8e70) · [`00bf8ea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf8/00bf8e44.md#insn-00bf8ea8) · [`00bf8eec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf8/00bf8e44.md#insn-00bf8eec)
- 新版 [`00bf90f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf90c8.md#insn-00bf90f4) · [`00bf912c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf90c8.md#insn-00bf912c) · [`00bf9170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf90c8.md#insn-00bf9170)

~~~diff
- 00bf8e70 ["INT_ADD", "register:40f0:8", ["const:bf8e70:8", "const:4:8"]]
- 00bf8e70 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bf90f4 ["INT_ADD", "register:40f0:8", ["const:bf90f4:8", "const:4:8"]]
+ 00bf90f4 ["CALL", null, ["callee:00c591c0:8"]]
- 00bf8e70 bytes 30800194
+ 00bf90f4 bytes 33800194
- 00bf8ea8 ["INT_ADD", "register:40f0:8", ["const:bf8ea8:8", "const:4:8"]]
- 00bf8ea8 ["CALL", null, ["callee:00c5bbc0:8"]]
+ 00bf912c ["INT_ADD", "register:40f0:8", ["const:bf912c:8", "const:4:8"]]
+ 00bf912c ["CALL", null, ["callee:00c5bbc0:8"]]
- 00bf8ea8 bytes a28a0194
+ 00bf912c bytes a58a0194
- 00bf8eec ["INT_ADD", "register:40f0:8", ["const:bf8eec:8", "const:4:8"]]
- 00bf8eec ["CALL", null, ["callee:00c5f440:8"]]
+ 00bf9170 ["INT_ADD", "register:40f0:8", ["const:bf9170:8", "const:4:8"]]
+ 00bf9170 ["CALL", null, ["callee:00c5f440:8"]]
- 00bf8eec bytes b1980194
+ 00bf9170 bytes b4980194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5bfa6da306766da042790247f1b89f0f"></a>

### [`00bf8f8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf8/00bf8f8c.md) → [`00bf9210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9210.md) _ZNSt6__ndk110to_wstringEd

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c5b930`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b930.md) [`00c5f1b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f1b0.md) [`00c5f1c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f1c0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5bbc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bbc0.md) [`00c5f440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f440.md) [`00c5f450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f450.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf8fb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf8/00bf8f8c.md#insn-00bf8fb8) · [`00bf8ff0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf8/00bf8f8c.md#insn-00bf8ff0) · [`00bf9030`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf8/00bf8f8c.md#insn-00bf9030)
- 新版 [`00bf923c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9210.md#insn-00bf923c) · [`00bf9274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9210.md#insn-00bf9274) · [`00bf92b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9210.md#insn-00bf92b4)

~~~diff
- 00bf8fb8 ["INT_ADD", "register:40f0:8", ["const:bf8fb8:8", "const:4:8"]]
- 00bf8fb8 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bf923c ["INT_ADD", "register:40f0:8", ["const:bf923c:8", "const:4:8"]]
+ 00bf923c ["CALL", null, ["callee:00c591c0:8"]]
- 00bf8fb8 bytes de7f0194
+ 00bf923c bytes e17f0194
- 00bf8ff0 ["INT_ADD", "register:40f0:8", ["const:bf8ff0:8", "const:4:8"]]
- 00bf8ff0 ["CALL", null, ["callee:00c5bbc0:8"]]
+ 00bf9274 ["INT_ADD", "register:40f0:8", ["const:bf9274:8", "const:4:8"]]
+ 00bf9274 ["CALL", null, ["callee:00c5bbc0:8"]]
- 00bf8ff0 bytes 508a0194
+ 00bf9274 bytes 538a0194
- 00bf9030 ["INT_ADD", "register:40f0:8", ["const:bf9030:8", "const:4:8"]]
- 00bf9030 ["CALL", null, ["callee:00c5f440:8"]]
+ 00bf92b4 ["INT_ADD", "register:40f0:8", ["const:bf92b4:8", "const:4:8"]]
+ 00bf92b4 ["CALL", null, ["callee:00c5f440:8"]]
- 00bf9030 bytes 60980194
+ 00bf92b4 bytes 63980194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3d50dc2e5a905877f5b74899f2ee5868"></a>

### [`00bf90d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf90d0.md) → [`00bf9354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9354.md) _ZNSt6__ndk110to_wstringEe

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c5b930`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b930.md) [`00c5f1b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f1b0.md) [`00c5f1c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f1c0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5bbc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bbc0.md) [`00c5f440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f440.md) [`00c5f450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f450.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf90f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf90d0.md#insn-00bf90f8) · [`00bf9130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf90d0.md#insn-00bf9130) · [`00bf9170`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf90d0.md#insn-00bf9170)
- 新版 [`00bf937c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9354.md#insn-00bf937c) · [`00bf93b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9354.md#insn-00bf93b4) · [`00bf93f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9354.md#insn-00bf93f4)

~~~diff
- 00bf90f8 ["INT_ADD", "register:40f0:8", ["const:bf90f8:8", "const:4:8"]]
- 00bf90f8 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bf937c ["INT_ADD", "register:40f0:8", ["const:bf937c:8", "const:4:8"]]
+ 00bf937c ["CALL", null, ["callee:00c591c0:8"]]
- 00bf90f8 bytes 8e7f0194
+ 00bf937c bytes 917f0194
- 00bf9130 ["INT_ADD", "register:40f0:8", ["const:bf9130:8", "const:4:8"]]
- 00bf9130 ["CALL", null, ["callee:00c5bbc0:8"]]
+ 00bf93b4 ["INT_ADD", "register:40f0:8", ["const:bf93b4:8", "const:4:8"]]
+ 00bf93b4 ["CALL", null, ["callee:00c5bbc0:8"]]
- 00bf9130 bytes 008a0194
+ 00bf93b4 bytes 038a0194
- 00bf9170 ["INT_ADD", "register:40f0:8", ["const:bf9170:8", "const:4:8"]]
- 00bf9170 ["CALL", null, ["callee:00c5f440:8"]]
+ 00bf93f4 ["INT_ADD", "register:40f0:8", ["const:bf93f4:8", "const:4:8"]]
+ 00bf93f4 ["CALL", null, ["callee:00c5f440:8"]]
- 00bf9170 bytes 10980194
+ 00bf93f4 bytes 13980194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a0bc1fb8c73d375014af3c681da32c43"></a>

### [`00bf989c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf989c.md) → [`00bf9b20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9b20.md) FUN_00bf9b20

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00bf96a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf96a0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00bf9924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9924.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf98c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf989c.md#insn-00bf98c0)
- 新版 [`00bf9b44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9b20.md#insn-00bf9b44)

~~~diff
- 00bf98c0 ["INT_ADD", "register:40f0:8", ["const:bf98c0:8", "const:4:8"]]
- 00bf98c0 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bf9b44 ["INT_ADD", "register:40f0:8", ["const:bf9b44:8", "const:4:8"]]
+ 00bf9b44 ["CALL", null, ["callee:00c591c0:8"]]
- 00bf98c0 bytes 9c7d0194
+ 00bf9b44 bytes 9f7d0194
~~~


<a id="compare-8fabde912d2f65fa3fe2f1fb245c1127"></a>

### [`00bfa0cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa0cc.md) → [`00bfa350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa350.md) _ZNSt6__ndk112system_errorD0Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5f220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f220.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5f4b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f4b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfa0e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa0cc.md#insn-00bfa0e0)
- 新版 [`00bfa364`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa350.md#insn-00bfa364)

~~~diff
- 00bfa0e0 ["INT_ADD", "register:40f0:8", ["const:bfa0e0:8", "const:4:8"]]
- 00bfa0e0 ["CALL", null, ["callee:00c5f4b0:8"]]
+ 00bfa364 ["INT_ADD", "register:40f0:8", ["const:bfa364:8", "const:4:8"]]
+ 00bfa364 ["CALL", null, ["callee:00c5f4b0:8"]]
- 00bfa0e0 bytes 50940194
+ 00bfa364 bytes 53940194
~~~


