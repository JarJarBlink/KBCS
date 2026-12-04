# v16.0.3 → v16.0.4 · 要調査の変更候補 (8)

[一覧の目次](README.md)

<a id="compare-405938f1bf9dbdb0473defa56b397b37"></a>

### [`004f106c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f106c.md) → [`004f107c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f107c.md) _ZN5Botan14dl_work_factorEm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c594e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c594e0.md) [`00c5a750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a750.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c59770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59770.md) [`00c5a9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a9e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004f108c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f106c.md#insn-004f108c) · [`004f10a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f106c.md#insn-004f10a4)
- 新版 [`004f109c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f107c.md#insn-004f109c) · [`004f10b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f107c.md#insn-004f10b4)

~~~diff
- 004f108c ["INT_ADD", "register:40f0:8", ["const:4f108c:8", "const:4:8"]]
- 004f108c ["CALL", null, ["callee:00c5a9e0:8"]]
+ 004f109c ["INT_ADD", "register:40f0:8", ["const:4f109c:8", "const:4:8"]]
+ 004f109c ["CALL", null, ["callee:00c5a9e0:8"]]
- 004f108c bytes b1a51d94
+ 004f109c bytes 51a61d94
- 004f10a4 ["INT_ADD", "register:40f0:8", ["const:4f10a4:8", "const:4:8"]]
- 004f10a4 ["CALL", null, ["callee:00c59770:8"]]
+ 004f10b4 ["INT_ADD", "register:40f0:8", ["const:4f10b4:8", "const:4:8"]]
+ 004f10b4 ["CALL", null, ["callee:00c59770:8"]]
- 004f10a4 bytes 0fa11d94
+ 004f10b4 bytes afa11d94
~~~


<a id="compare-0610d964fa961af8433f7ca2eac0905c"></a>

### [`004f10d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f10d0.md) → [`004f10e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f10e0.md) _ZN5Botan16dl_exponent_sizeEm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c594e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c594e0.md) [`00c5a750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a750.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c59770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59770.md) [`00c5a9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a9e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004f1100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f10d0.md#insn-004f1100) · [`004f1114`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f10d0.md#insn-004f1114) · [`004f1124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f10d0.md#insn-004f1124)
- 新版 [`004f1110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f10e0.md#insn-004f1110) · [`004f1124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f10e0.md#insn-004f1124) · [`004f1134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f10e0.md#insn-004f1134)

~~~diff
- 004f1100 ["INT_ADD", "register:40f0:8", ["const:4f1100:8", "const:4:8"]]
- 004f1100 ["CALL", null, ["callee:00c59770:8"]]
+ 004f1110 ["INT_ADD", "register:40f0:8", ["const:4f1110:8", "const:4:8"]]
+ 004f1110 ["CALL", null, ["callee:00c59770:8"]]
- 004f1100 bytes f8a01d94
+ 004f1110 bytes 98a11d94
- 004f1114 ["INT_ADD", "register:40f0:8", ["const:4f1114:8", "const:4:8"]]
- 004f1114 ["CALL", null, ["callee:00c5a9e0:8"]]
+ 004f1124 ["INT_ADD", "register:40f0:8", ["const:4f1124:8", "const:4:8"]]
+ 004f1124 ["CALL", null, ["callee:00c5a9e0:8"]]
- 004f1114 bytes 8fa51d94
+ 004f1124 bytes 2fa61d94
- 004f1124 ["INT_ADD", "register:40f0:8", ["const:4f1124:8", "const:4:8"]]
- 004f1124 ["CALL", null, ["callee:00c59770:8"]]
+ 004f1134 ["INT_ADD", "register:40f0:8", ["const:4f1134:8", "const:4:8"]]
+ 004f1134 ["CALL", null, ["callee:00c59770:8"]]
- 004f1124 bytes efa01d94
+ 004f1134 bytes 8fa11d94
~~~


<a id="compare-f4d572326f12a11b2989ea5f4a15d1a3"></a>

### [`004f1158`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f1158.md) → [`004f1168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1168.md) _ZN5Botan4X50910PEM_encodeERKNS_10Public_KeyE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5a760`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a760.md) · 呼出先 4件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5a530`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a530.md) [`00c5a670`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a670.md)
- 新版 呼出元 1件 [`00c5a9f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a9f0.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a7c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a7c0.md) [`00c5a900`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a900.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004f117c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f1158.md#insn-004f117c) · [`004f11b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f1158.md#insn-004f11b8) · [`004f11c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f1158.md#insn-004f11c8)
- 新版 [`004f118c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1168.md#insn-004f118c) · [`004f11c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1168.md#insn-004f11c8) · [`004f11d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1168.md#insn-004f11d8)

~~~diff
- 004f117c ["INT_ADD", "register:40f0:8", ["const:4f117c:8", "const:4:8"]]
- 004f117c ["CALL", null, ["callee:00c5a900:8"]]
+ 004f118c ["INT_ADD", "register:40f0:8", ["const:4f118c:8", "const:4:8"]]
+ 004f118c ["CALL", null, ["callee:00c5a900:8"]]
- 004f117c bytes 3da51d94
+ 004f118c bytes dda51d94
- 004f11b8 ["INT_ADD", "register:40f0:8", ["const:4f11b8:8", "const:4:8"]]
- 004f11b8 ["CALL", null, ["callee:00c5a7c0:8"]]
+ 004f11c8 ["INT_ADD", "register:40f0:8", ["const:4f11c8:8", "const:4:8"]]
+ 004f11c8 ["CALL", null, ["callee:00c5a7c0:8"]]
- 004f11b8 bytes dea41d94
+ 004f11c8 bytes 7ea51d94
- 004f11c8 ["INT_ADD", "register:40f0:8", ["const:4f11c8:8", "const:4:8"]]
- 004f11c8 ["CALL", null, ["callee:00c591e0:8"]]
+ 004f11d8 ["INT_ADD", "register:40f0:8", ["const:4f11d8:8", "const:4:8"]]
+ 004f11d8 ["CALL", null, ["callee:00c591e0:8"]]
- 004f11c8 bytes 629f1d94
+ 004f11d8 bytes 02a01d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0012063b91f8a78cf868e094c70f2982"></a>

### [`004f18a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f18a8.md) → [`004f18b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f18b8.md) _ZN5Botan4X5098load_keyERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5a700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a700.md) [`00c5a710`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a710.md) [`00c5a770`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a770.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a990.md) [`00c5a9a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a9a0.md) [`00c5aa00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aa00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004f18d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f18a8.md#insn-004f18d0) · [`004f18d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f18a8.md#insn-004f18d8) · [`004f18e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f18a8.md#insn-004f18e4)
- 新版 [`004f18e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f18b8.md#insn-004f18e0) · [`004f18e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f18b8.md#insn-004f18e8) · [`004f18f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f18b8.md#insn-004f18f4)

~~~diff
- 004f18d0 ["INT_ADD", "register:40f0:8", ["const:4f18d0:8", "const:4:8"]]
- 004f18d0 ["CALL", null, ["callee:00c5a990:8"]]
+ 004f18e0 ["INT_ADD", "register:40f0:8", ["const:4f18e0:8", "const:4:8"]]
+ 004f18e0 ["CALL", null, ["callee:00c5a990:8"]]
- 004f18d0 bytes 8ca31d94
+ 004f18e0 bytes 2ca41d94
- 004f18d8 ["INT_ADD", "register:40f0:8", ["const:4f18d8:8", "const:4:8"]]
- 004f18d8 ["CALL", null, ["callee:00c5aa00:8"]]
+ 004f18e8 ["INT_ADD", "register:40f0:8", ["const:4f18e8:8", "const:4:8"]]
+ 004f18e8 ["CALL", null, ["callee:00c5aa00:8"]]
- 004f18d8 bytes a6a31d94
+ 004f18e8 bytes 46a41d94
- 004f18e4 ["INT_ADD", "register:40f0:8", ["const:4f18e4:8", "const:4:8"]]
- 004f18e4 ["CALL", null, ["callee:00c5a9a0:8"]]
+ 004f18f4 ["INT_ADD", "register:40f0:8", ["const:4f18f4:8", "const:4:8"]]
+ 004f18f4 ["CALL", null, ["callee:00c5a9a0:8"]]
- 004f18e4 bytes 8ba31d94
+ 004f18f4 bytes 2ba41d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d6df139424a71435953e025bc5b50027"></a>

### [`004f1afc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f1afc.md) → [`004f1b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1b0c.md) _ZN5Botan21RandomNumberGenerator23randomize_with_ts_inputEPhm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59620`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59620.md) [`00c5a7a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a7a0.md) [`00c5a7b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a7b0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c598b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c598b0.md) [`00c5aa30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aa30.md) [`00c5aa40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aa40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004f1b30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f1afc.md#insn-004f1b30) · [`004f1b38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f1afc.md#insn-004f1b38) · [`004f1b5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f1afc.md#insn-004f1b5c)
- 新版 [`004f1b40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1b0c.md#insn-004f1b40) · [`004f1b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1b0c.md#insn-004f1b48) · [`004f1b6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1b0c.md#insn-004f1b6c)

~~~diff
- 004f1b30 ["INT_ADD", "register:40f0:8", ["const:4f1b30:8", "const:4:8"]]
- 004f1b30 ["CALL", null, ["callee:00c5aa30:8"]]
+ 004f1b40 ["INT_ADD", "register:40f0:8", ["const:4f1b40:8", "const:4:8"]]
+ 004f1b40 ["CALL", null, ["callee:00c5aa30:8"]]
- 004f1b30 bytes 1ca31d94
+ 004f1b40 bytes bca31d94
- 004f1b38 ["INT_ADD", "register:40f0:8", ["const:4f1b38:8", "const:4:8"]]
- 004f1b38 ["CALL", null, ["callee:00c598b0:8"]]
+ 004f1b48 ["INT_ADD", "register:40f0:8", ["const:4f1b48:8", "const:4:8"]]
+ 004f1b48 ["CALL", null, ["callee:00c598b0:8"]]
- 004f1b38 bytes ba9e1d94
+ 004f1b48 bytes 5a9f1d94
- 004f1b5c ["INT_ADD", "register:40f0:8", ["const:4f1b5c:8", "const:4:8"]]
- 004f1b5c ["CALL", null, ["callee:00c5aa40:8"]]
+ 004f1b6c ["INT_ADD", "register:40f0:8", ["const:4f1b6c:8", "const:4:8"]]
+ 004f1b6c ["CALL", null, ["callee:00c5aa40:8"]]
- 004f1b5c bytes 15a31d94
+ 004f1b6c bytes b5a31d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fcd8bee230e50e2408ecefe7dfb6a878"></a>

### [`004f1bac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f1bac.md) → [`004f1bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1bbc.md) _ZN5Botan2OS23get_system_timestamp_nsEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59620`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59620.md) [`00c5a7a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a7a0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c598b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c598b0.md) [`00c5aa30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aa30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004f1bd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f1bac.md#insn-004f1bd0) · [`004f1bd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f1bac.md#insn-004f1bd8) · [`004f1c18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f1bac.md#insn-004f1c18)
- 新版 [`004f1be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1bbc.md#insn-004f1be0) · [`004f1be8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1bbc.md#insn-004f1be8) · [`004f1c28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1bbc.md#insn-004f1c28)

~~~diff
- 004f1bd0 ["INT_ADD", "register:40f0:8", ["const:4f1bd0:8", "const:4:8"]]
- 004f1bd0 ["CALL", null, ["callee:00c5aa30:8"]]
+ 004f1be0 ["INT_ADD", "register:40f0:8", ["const:4f1be0:8", "const:4:8"]]
+ 004f1be0 ["CALL", null, ["callee:00c5aa30:8"]]
- 004f1bd0 bytes f4a21d94
+ 004f1be0 bytes 94a31d94
- 004f1bd8 ["INT_ADD", "register:40f0:8", ["const:4f1bd8:8", "const:4:8"]]
- 004f1bd8 ["CALL", null, ["callee:00c598b0:8"]]
+ 004f1be8 ["INT_ADD", "register:40f0:8", ["const:4f1be8:8", "const:4:8"]]
+ 004f1be8 ["CALL", null, ["callee:00c598b0:8"]]
- 004f1bd8 bytes 929e1d94
+ 004f1be8 bytes 329f1d94
- 004f1c18 ["INT_ADD", "register:40f0:8", ["const:4f1c18:8", "const:4:8"]]
- 004f1c18 ["CALL", null, ["callee:00c59210:8"]]
+ 004f1c28 ["INT_ADD", "register:40f0:8", ["const:4f1c28:8", "const:4:8"]]
+ 004f1c28 ["CALL", null, ["callee:00c59210:8"]]
- 004f1c18 bytes da9c1d94
+ 004f1c28 bytes 7a9d1d94
~~~


<a id="compare-9a83f74b9fa8062150af205b1316ef20"></a>

### [`004f1c1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f1c1c.md) → [`004f1c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1c2c.md) _ZN5Botan2OS25get_high_resolution_clockEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5a7b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a7b0.md) · 呼出先 3件 [`00c58f60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f60.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5a7a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a7a0.md)
- 新版 呼出元 1件 [`00c5aa40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aa40.md) · 呼出先 3件 [`00c591f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591f0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5aa30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aa30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004f1c40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f1c1c.md#insn-004f1c40) · [`004f1c50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f1c1c.md#insn-004f1c50) · [`004f1c60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f1c1c.md#insn-004f1c60)
- 新版 [`004f1c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1c2c.md#insn-004f1c50) · [`004f1c60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1c2c.md#insn-004f1c60) · [`004f1c70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1c2c.md#insn-004f1c70)

~~~diff
- 004f1c40 ["INT_ADD", "register:40f0:8", ["const:4f1c40:8", "const:4:8"]]
- 004f1c40 ["CALL", null, ["callee:00c5aa30:8"]]
+ 004f1c50 ["INT_ADD", "register:40f0:8", ["const:4f1c50:8", "const:4:8"]]
+ 004f1c50 ["CALL", null, ["callee:00c5aa30:8"]]
- 004f1c40 bytes d8a21d94
+ 004f1c50 bytes 78a31d94
- 004f1c50 ["INT_ADD", "register:40f0:8", ["const:4f1c50:8", "const:4:8"]]
- 004f1c50 ["CALL", null, ["callee:00c5aa30:8"]]
+ 004f1c60 ["INT_ADD", "register:40f0:8", ["const:4f1c60:8", "const:4:8"]]
+ 004f1c60 ["CALL", null, ["callee:00c5aa30:8"]]
- 004f1c50 bytes d4a21d94
+ 004f1c60 bytes 74a31d94
- 004f1c60 ["INT_ADD", "register:40f0:8", ["const:4f1c60:8", "const:4:8"]]
- 004f1c60 ["CALL", null, ["callee:00c5aa30:8"]]
+ 004f1c70 ["INT_ADD", "register:40f0:8", ["const:4f1c70:8", "const:4:8"]]
+ 004f1c70 ["CALL", null, ["callee:00c5aa30:8"]]
- 004f1c60 bytes d0a21d94
+ 004f1c70 bytes 70a31d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8a1ea27155e7e80c581e1f818c541fb2"></a>

### [`004f1cbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f1cbc.md) → [`004f1ccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1ccc.md) _ZN5Botan21RandomNumberGenerator20randomize_with_inputEPhmPKhm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004f1ce8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f1cbc.md#insn-004f1ce8)
- 新版 [`004f1cf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1ccc.md#insn-004f1cf8)

~~~diff
- 004f1ce8 ["COPY", "register:0:8", ["register:4040:8"]]
- 004f1ce8 ["INT_ADD", "register:40f0:8", ["const:4f1ce8:8", "const:4:8"]]
- 004f1ce8 ["CALLIND", null, ["register:0:8"]]
+ 004f1cf8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004f1cf8 ["INT_ADD", "register:40f0:8", ["const:4f1cf8:8", "const:4:8"]]
+ 004f1cf8 ["CALLIND", null, ["register:0:8"]]
- 004f1ce8 bytes 00013fd6
+ 004f1cf8 bytes 00013fd6
~~~


<a id="compare-350d699dba15b5572adce24e74f7155d"></a>

### [`004f1d10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f1d10.md) → [`004f1d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1d20.md) _ZN5Botan21RandomNumberGenerator6reseedERNS_15Entropy_SourcesEmNSt6__ndk16chrono8durationIxNS3_5ratioILl1ELl1000EEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59620`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59620.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c598b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c598b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004f1d34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f1d10.md#insn-004f1d34) · [`004f1d64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f1d10.md#insn-004f1d64) · [`004f1d74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f1/004f1d10.md#insn-004f1d74)
- 新版 [`004f1d44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1d20.md#insn-004f1d44) · [`004f1d74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1d20.md#insn-004f1d74) · [`004f1d84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1d20.md#insn-004f1d84)

~~~diff
- 004f1d34 ["INT_ADD", "register:40f0:8", ["const:4f1d34:8", "const:4:8"]]
- 004f1d34 ["CALL", null, ["callee:00c598b0:8"]]
+ 004f1d44 ["INT_ADD", "register:40f0:8", ["const:4f1d44:8", "const:4:8"]]
+ 004f1d44 ["CALL", null, ["callee:00c598b0:8"]]
- 004f1d34 bytes 3b9e1d94
+ 004f1d44 bytes db9e1d94
- 004f1d64 ["COPY", "register:0:8", ["register:4040:8"]]
- 004f1d64 ["INT_ADD", "register:40f0:8", ["const:4f1d64:8", "const:4:8"]]
- 004f1d64 ["CALLIND", null, ["register:0:8"]]
+ 004f1d74 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004f1d74 ["INT_ADD", "register:40f0:8", ["const:4f1d74:8", "const:4:8"]]
+ 004f1d74 ["CALLIND", null, ["register:0:8"]]
- 004f1d64 bytes 00013fd6
+ 004f1d74 bytes 00013fd6
- 004f1d74 ["INT_ADD", "register:40f0:8", ["const:4f1d74:8", "const:4:8"]]
- 004f1d74 ["CALL", null, ["callee:00c598b0:8"]]
+ 004f1d84 ["INT_ADD", "register:40f0:8", ["const:4f1d84:8", "const:4:8"]]
+ 004f1d84 ["CALL", null, ["callee:00c598b0:8"]]
- 004f1d74 bytes 2b9e1d94
+ 004f1d84 bytes cb9e1d94
~~~


<a id="compare-1f691a417d0ed9b412d645c44b4575ab"></a>

### [`004f21b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f2/004f21b8.md) → [`004f21c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f21c8.md) _ZNK5Botan13RSA_PublicKey18estimated_strengthEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c594e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c594e0.md) [`00c5a750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a750.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c59770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59770.md) [`00c5a9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a9e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004f21cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f2/004f21b8.md#insn-004f21cc) · [`004f21e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f2/004f21b8.md#insn-004f21e4) · [`004f21fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f2/004f21b8.md#insn-004f21fc)
- 新版 [`004f21dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f21c8.md#insn-004f21dc) · [`004f21f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f21c8.md#insn-004f21f4) · [`004f220c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f21c8.md#insn-004f220c)

~~~diff
- 004f21cc ["COPY", "register:0:8", ["register:4040:8"]]
- 004f21cc ["INT_ADD", "register:40f0:8", ["const:4f21cc:8", "const:4:8"]]
- 004f21cc ["CALLIND", null, ["register:0:8"]]
+ 004f21dc ["COPY", "register:0:8", ["register:4040:8"]]
+ 004f21dc ["INT_ADD", "register:40f0:8", ["const:4f21dc:8", "const:4:8"]]
+ 004f21dc ["CALLIND", null, ["register:0:8"]]
- 004f21cc bytes 00013fd6
+ 004f21dc bytes 00013fd6
- 004f21e4 ["INT_ADD", "register:40f0:8", ["const:4f21e4:8", "const:4:8"]]
- 004f21e4 ["CALL", null, ["callee:00c5a9e0:8"]]
+ 004f21f4 ["INT_ADD", "register:40f0:8", ["const:4f21f4:8", "const:4:8"]]
+ 004f21f4 ["CALL", null, ["callee:00c5a9e0:8"]]
- 004f21e4 bytes 5ba11d94
+ 004f21f4 bytes fba11d94
- 004f21fc ["INT_ADD", "register:40f0:8", ["const:4f21fc:8", "const:4:8"]]
- 004f21fc ["CALL", null, ["callee:00c59770:8"]]
+ 004f220c ["INT_ADD", "register:40f0:8", ["const:4f220c:8", "const:4:8"]]
+ 004f220c ["CALL", null, ["callee:00c59770:8"]]
- 004f21fc bytes b99c1d94
+ 004f220c bytes 599d1d94
~~~


<a id="compare-6c3b2282781bd00384ea753032e65938"></a>

### [`004f2228`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f2/004f2228.md) → [`004f2238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f2238.md) _ZTv0_n40_NK5Botan13RSA_PublicKey18estimated_strengthEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c594e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c594e0.md) [`00c5a750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a750.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c59770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59770.md) [`00c5a9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a9e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004f2248`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f2/004f2228.md#insn-004f2248) · [`004f2260`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f2/004f2228.md#insn-004f2260) · [`004f2278`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f2/004f2228.md#insn-004f2278)
- 新版 [`004f2258`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f2238.md#insn-004f2258) · [`004f2270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f2238.md#insn-004f2270) · [`004f2288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f2238.md#insn-004f2288)

~~~diff
- 004f2248 ["COPY", "register:0:8", ["register:4048:8"]]
- 004f2248 ["INT_ADD", "register:40f0:8", ["const:4f2248:8", "const:4:8"]]
- 004f2248 ["CALLIND", null, ["register:0:8"]]
+ 004f2258 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004f2258 ["INT_ADD", "register:40f0:8", ["const:4f2258:8", "const:4:8"]]
+ 004f2258 ["CALLIND", null, ["register:0:8"]]
- 004f2248 bytes 20013fd6
+ 004f2258 bytes 20013fd6
- 004f2260 ["INT_ADD", "register:40f0:8", ["const:4f2260:8", "const:4:8"]]
- 004f2260 ["CALL", null, ["callee:00c5a9e0:8"]]
+ 004f2270 ["INT_ADD", "register:40f0:8", ["const:4f2270:8", "const:4:8"]]
+ 004f2270 ["CALL", null, ["callee:00c5a9e0:8"]]
- 004f2260 bytes 3ca11d94
+ 004f2270 bytes dca11d94
- 004f2278 ["INT_ADD", "register:40f0:8", ["const:4f2278:8", "const:4:8"]]
- 004f2278 ["CALL", null, ["callee:00c59770:8"]]
+ 004f2288 ["INT_ADD", "register:40f0:8", ["const:4f2288:8", "const:4:8"]]
+ 004f2288 ["CALL", null, ["callee:00c59770:8"]]
- 004f2278 bytes 9a9c1d94
+ 004f2288 bytes 3a9d1d94
~~~


<a id="compare-419190d4cd37c481c90c497d25e760c5"></a>

### [`004f22a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f2/004f22a4.md) → [`004f22b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f22b4.md) _ZNK5Botan13RSA_PublicKey20algorithm_identifierEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5a7c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a7c0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5aa50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aa50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004f22dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f2/004f22a4.md#insn-004f22dc) · [`004f22ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f2/004f22a4.md#insn-004f22ec) · [`004f22fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f2/004f22a4.md#insn-004f22fc)
- 新版 [`004f22ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f22b4.md#insn-004f22ec) · [`004f22fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f22b4.md#insn-004f22fc) · [`004f230c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f22b4.md#insn-004f230c)

~~~diff
- 004f22dc ["COPY", "register:0:8", ["register:4050:8"]]
- 004f22dc ["INT_ADD", "register:40f0:8", ["const:4f22dc:8", "const:4:8"]]
- 004f22dc ["CALLIND", null, ["register:0:8"]]
+ 004f22ec ["COPY", "register:0:8", ["register:4050:8"]]
+ 004f22ec ["INT_ADD", "register:40f0:8", ["const:4f22ec:8", "const:4:8"]]
+ 004f22ec ["CALLIND", null, ["register:0:8"]]
- 004f22dc bytes 40013fd6
+ 004f22ec bytes 40013fd6
- 004f22ec ["INT_ADD", "register:40f0:8", ["const:4f22ec:8", "const:4:8"]]
- 004f22ec ["CALL", null, ["callee:00c5aa50:8"]]
+ 004f22fc ["INT_ADD", "register:40f0:8", ["const:4f22fc:8", "const:4:8"]]
+ 004f22fc ["CALL", null, ["callee:00c5aa50:8"]]
- 004f22ec bytes 35a11d94
+ 004f22fc bytes d5a11d94
- 004f22fc ["INT_ADD", "register:40f0:8", ["const:4f22fc:8", "const:4:8"]]
- 004f22fc ["CALL", null, ["callee:00c591e0:8"]]
+ 004f230c ["INT_ADD", "register:40f0:8", ["const:4f230c:8", "const:4:8"]]
+ 004f230c ["CALL", null, ["callee:00c591e0:8"]]
- 004f22fc bytes 159b1d94
+ 004f230c bytes b59b1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-43d28510ead6cd1de29d35ac6beb6864"></a>

### [`004f2354`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f2/004f2354.md) → [`004f2364`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f2364.md) _ZTv0_n72_NK5Botan13RSA_PublicKey20algorithm_identifierEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5a7c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a7c0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5aa50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aa50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004f2398`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f2/004f2354.md#insn-004f2398) · [`004f23a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f2/004f2354.md#insn-004f23a8) · [`004f23b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f2/004f2354.md#insn-004f23b8)
- 新版 [`004f23a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f2364.md#insn-004f23a8) · [`004f23b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f2364.md#insn-004f23b8) · [`004f23c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f2364.md#insn-004f23c8)

~~~diff
- 004f2398 ["COPY", "register:0:8", ["register:4058:8"]]
- 004f2398 ["INT_ADD", "register:40f0:8", ["const:4f2398:8", "const:4:8"]]
- 004f2398 ["CALLIND", null, ["register:0:8"]]
+ 004f23a8 ["COPY", "register:0:8", ["register:4058:8"]]
+ 004f23a8 ["INT_ADD", "register:40f0:8", ["const:4f23a8:8", "const:4:8"]]
+ 004f23a8 ["CALLIND", null, ["register:0:8"]]
- 004f2398 bytes 60013fd6
+ 004f23a8 bytes 60013fd6
- 004f23a8 ["INT_ADD", "register:40f0:8", ["const:4f23a8:8", "const:4:8"]]
- 004f23a8 ["CALL", null, ["callee:00c5aa50:8"]]
+ 004f23b8 ["INT_ADD", "register:40f0:8", ["const:4f23b8:8", "const:4:8"]]
+ 004f23b8 ["CALL", null, ["callee:00c5aa50:8"]]
- 004f23a8 bytes 06a11d94
+ 004f23b8 bytes a6a11d94
- 004f23b8 ["INT_ADD", "register:40f0:8", ["const:4f23b8:8", "const:4:8"]]
- 004f23b8 ["CALL", null, ["callee:00c591e0:8"]]
+ 004f23c8 ["INT_ADD", "register:40f0:8", ["const:4f23c8:8", "const:4:8"]]
+ 004f23c8 ["CALL", null, ["callee:00c591e0:8"]]
- 004f23b8 bytes e69a1d94
+ 004f23c8 bytes 869b1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dfa71914085e3ef0079996f74a24195c"></a>

### [`004f5568`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f5/004f5568.md) → [`004f5578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5578.md) _ZTv0_n104_NK5Botan13RSA_PublicKey20create_encryption_opERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9a

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5a800`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a800.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5aa90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aa90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004f557c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f5/004f5568.md#insn-004f557c)
- 新版 [`004f558c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5578.md#insn-004f558c)

~~~diff
- 004f557c ["INT_ADD", "register:40f0:8", ["const:4f557c:8", "const:4:8"]]
- 004f557c ["CALL", null, ["callee:00c5aa90:8"]]
+ 004f558c ["INT_ADD", "register:40f0:8", ["const:4f558c:8", "const:4:8"]]
+ 004f558c ["CALL", null, ["callee:00c5aa90:8"]]
- 004f557c bytes a1941d94
+ 004f558c bytes 41951d94
~~~


<a id="compare-87274b02f48295275ce6797613ee1902"></a>

### [`004f5ea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f5/004f5ea8.md) → [`004f5eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5eb8.md) _ZN5Botan7SHA_16010compress_nEPKhm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00540c80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/00540c80.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00540c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540c90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004f5f08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f5/004f5ea8.md#insn-004f5f08)
- 新版 [`004f5f18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5eb8.md#insn-004f5f18)

~~~diff
- 004f5f08 ["INT_ADD", "register:40f0:8", ["const:4f5f08:8", "const:4:8"]]
- 004f5f08 ["CALL", null, ["callee:00540c90:8"]]
+ 004f5f18 ["INT_ADD", "register:40f0:8", ["const:4f5f18:8", "const:4:8"]]
+ 004f5f18 ["CALL", null, ["callee:00540c90:8"]]
- 004f5f08 bytes 5e2b0194
+ 004f5f18 bytes 5e2b0194
~~~


<a id="compare-ce0f5d110e35e081a561f89752c3197d"></a>

### [`004f6cbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f6/004f6cbc.md) → [`004f6ccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f6/004f6ccc.md) _ZN5Botan7SHA_1605clearEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004f6ce0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f6/004f6cbc.md#insn-004f6ce0) · [`004f6cf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f6/004f6cbc.md#insn-004f6cf8)
- 新版 [`004f6cf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f6/004f6ccc.md#insn-004f6cf0) · [`004f6d08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f6/004f6ccc.md#insn-004f6d08)

~~~diff
- 004f6ce0 ["INT_ADD", "register:40f0:8", ["const:4f6ce0:8", "const:4:8"]]
- 004f6ce0 ["CALL", null, ["callee:00c593c0:8"]]
+ 004f6cf0 ["INT_ADD", "register:40f0:8", ["const:4f6cf0:8", "const:4:8"]]
+ 004f6cf0 ["CALL", null, ["callee:00c593c0:8"]]
- 004f6ce0 bytes 14891d94
+ 004f6cf0 bytes b4891d94
- 004f6cf8 ["INT_ADD", "register:40f0:8", ["const:4f6cf8:8", "const:4:8"]]
- 004f6cf8 ["CALL", null, ["callee:00c593c0:8"]]
+ 004f6d08 ["INT_ADD", "register:40f0:8", ["const:4f6d08:8", "const:4:8"]]
+ 004f6d08 ["CALL", null, ["callee:00c593c0:8"]]
- 004f6cf8 bytes 0e891d94
+ 004f6d08 bytes ae891d94
~~~


<a id="compare-c3ef8d189d7ea321a4bab57e4524fb31"></a>

### [`004f8d50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f8/004f8d50.md) → [`004f8d60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f8/004f8d60.md) _ZN5Botan7SHA_2245clearEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004f8d74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f8/004f8d50.md#insn-004f8d74)
- 新版 [`004f8d84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f8/004f8d60.md#insn-004f8d84)

~~~diff
- 004f8d74 ["INT_ADD", "register:40f0:8", ["const:4f8d74:8", "const:4:8"]]
- 004f8d74 ["CALL", null, ["callee:00c593c0:8"]]
+ 004f8d84 ["INT_ADD", "register:40f0:8", ["const:4f8d84:8", "const:4:8"]]
+ 004f8d84 ["CALL", null, ["callee:00c593c0:8"]]
- 004f8d74 bytes ef801d94
+ 004f8d84 bytes 8f811d94
~~~


<a id="compare-7cbf745932083a01e2a1bda4d1bc1dc1"></a>

### [`004f8e18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f8/004f8e18.md) → [`004f8e28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f8/004f8e28.md) _ZN5Botan7SHA_2565clearEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004f8e3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f8/004f8e18.md#insn-004f8e3c)
- 新版 [`004f8e4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f8/004f8e28.md#insn-004f8e4c)

~~~diff
- 004f8e3c ["INT_ADD", "register:40f0:8", ["const:4f8e3c:8", "const:4:8"]]
- 004f8e3c ["CALL", null, ["callee:00c593c0:8"]]
+ 004f8e4c ["INT_ADD", "register:40f0:8", ["const:4f8e4c:8", "const:4:8"]]
+ 004f8e4c ["CALL", null, ["callee:00c593c0:8"]]
- 004f8e3c bytes bd801d94
+ 004f8e4c bytes 5d811d94
~~~


<a id="compare-4d43f08fa03d6441140dbc221d8db78d"></a>

### [`004f8e68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f8/004f8e68.md) → [`004f8e78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f8/004f8e78.md) _ZN5Botan12StreamCipher9providersERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`004738a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00473/004738a0.md) [`004f8fcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f8/004f8fcc.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 4件 [`004738b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/004738b0.md) [`004f8fdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f8/004f8fdc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004f8ed8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f8/004f8e68.md#insn-004f8ed8) · [`004f8ee8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f8/004f8e68.md#insn-004f8ee8) · [`004f8f24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f8/004f8e68.md#insn-004f8f24)
- 新版 [`004f8ee8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f8/004f8e78.md#insn-004f8ee8) · [`004f8ef8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f8/004f8e78.md#insn-004f8ef8) · [`004f8f34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f8/004f8e78.md#insn-004f8f34)

~~~diff
- 004f8ed8 ["INT_ADD", "register:40f0:8", ["const:4f8ed8:8", "const:4:8"]]
- 004f8ed8 ["CALL", null, ["callee:004738b0:8"]]
+ 004f8ee8 ["INT_ADD", "register:40f0:8", ["const:4f8ee8:8", "const:4:8"]]
+ 004f8ee8 ["CALL", null, ["callee:004738b0:8"]]
- 004f8ed8 bytes 72eafd97
+ 004f8ee8 bytes 72eafd97
- 004f8ee8 ["INT_ADD", "register:40f0:8", ["const:4f8ee8:8", "const:4:8"]]
- 004f8ee8 ["CALL", null, ["callee:004f8fdc:8"]]
+ 004f8ef8 ["INT_ADD", "register:40f0:8", ["const:4f8ef8:8", "const:4:8"]]
+ 004f8ef8 ["CALL", null, ["callee:004f8fdc:8"]]
- 004f8ee8 bytes 39000094
+ 004f8ef8 bytes 39000094
- 004f8f24 ["INT_ADD", "register:40f0:8", ["const:4f8f24:8", "const:4:8"]]
- 004f8f24 ["CALL", null, ["callee:00c591e0:8"]]
+ 004f8f34 ["INT_ADD", "register:40f0:8", ["const:4f8f34:8", "const:4:8"]]
+ 004f8f34 ["CALL", null, ["callee:00c591e0:8"]]
- 004f8f24 bytes 0b801d94
+ 004f8f34 bytes ab801d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d3d412d4e1f317c6dca10d7bc4dfdd72"></a>

### [`004f8fcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f8/004f8fcc.md) → [`004f8fdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f8/004f8fdc.md) FUN_004f8fdc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`004f8e68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f8/004f8e68.md) · 呼出先 4件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`005410dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00541/005410dc.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59f00.md)
- 新版 呼出元 1件 [`004f8e78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f8/004f8e78.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`005410ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/005410ec.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a190.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004f901c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f8/004f8fcc.md#insn-004f901c) · [`004f9030`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f8/004f8fcc.md#insn-004f9030) · [`004f9048`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f8/004f8fcc.md#insn-004f9048)
- 新版 [`004f902c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f8/004f8fdc.md#insn-004f902c) · [`004f9040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f8/004f8fdc.md#insn-004f9040) · [`004f9058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f8/004f8fdc.md#insn-004f9058)

~~~diff
- 004f901c ["INT_ADD", "register:40f0:8", ["const:4f901c:8", "const:4:8"]]
- 004f901c ["CALL", null, ["callee:005410ec:8"]]
+ 004f902c ["INT_ADD", "register:40f0:8", ["const:4f902c:8", "const:4:8"]]
+ 004f902c ["CALL", null, ["callee:005410ec:8"]]
- 004f901c bytes 30200194
+ 004f902c bytes 30200194
- 004f9030 ["COPY", "register:0:8", ["register:4040:8"]]
- 004f9030 ["INT_ADD", "register:40f0:8", ["const:4f9030:8", "const:4:8"]]
- 004f9030 ["CALLIND", null, ["register:0:8"]]
+ 004f9040 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004f9040 ["INT_ADD", "register:40f0:8", ["const:4f9040:8", "const:4:8"]]
+ 004f9040 ["CALLIND", null, ["register:0:8"]]
- 004f9030 bytes 00013fd6
+ 004f9040 bytes 00013fd6
- 004f9048 ["INT_ADD", "register:40f0:8", ["const:4f9048:8", "const:4:8"]]
- 004f9048 ["CALL", null, ["callee:00c5a190:8"]]
+ 004f9058 ["INT_ADD", "register:40f0:8", ["const:4f9058:8", "const:4:8"]]
+ 004f9058 ["CALL", null, ["callee:00c5a190:8"]]
- 004f9048 bytes ae831d94
+ 004f9058 bytes 4e841d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0a646c41a677c8e954eeaaac880b67c8"></a>

### [`004f92cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f9/004f92cc.md) → [`004f92dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f92dc.md) FUN_004f92dc

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`004f9108`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f9/004f9108.md) [`005362c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00536/005362c4.md) · 呼出先 1件 [`00c5a870`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a870.md)
- 新版 呼出元 2件 [`004f9118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9118.md) [`005362d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/005362d4.md) · 呼出先 1件 [`00c5ab00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ab00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004f92e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f9/004f92cc.md#insn-004f92e0)
- 新版 [`004f92f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f92dc.md#insn-004f92f0)

~~~diff
- 004f92e0 ["INT_ADD", "register:40f0:8", ["const:4f92e0:8", "const:4:8"]]
- 004f92e0 ["CALL", null, ["callee:00c5ab00:8"]]
+ 004f92f0 ["INT_ADD", "register:40f0:8", ["const:4f92f0:8", "const:4:8"]]
+ 004f92f0 ["CALL", null, ["callee:00c5ab00:8"]]
- 004f92e0 bytes 64851d94
+ 004f92f0 bytes 04861d94
~~~


<a id="compare-e31d156067e0c337b99fd3e6f59263bd"></a>

### [`004f9ce4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f9/004f9ce4.md) → [`004f9cf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9cf4.md) _ZN5Botan10DataSource12discard_nextEm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004f9d40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f9/004f9ce4.md#insn-004f9d40) · [`004f9d7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f9/004f9ce4.md#insn-004f9d7c)
- 新版 [`004f9d50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9cf4.md#insn-004f9d50) · [`004f9d8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9cf4.md#insn-004f9d8c)

~~~diff
- 004f9d40 ["COPY", "register:0:8", ["register:4040:8"]]
- 004f9d40 ["INT_ADD", "register:40f0:8", ["const:4f9d40:8", "const:4:8"]]
- 004f9d40 ["CALLIND", null, ["register:0:8"]]
+ 004f9d50 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004f9d50 ["INT_ADD", "register:40f0:8", ["const:4f9d50:8", "const:4:8"]]
+ 004f9d50 ["CALLIND", null, ["register:0:8"]]
- 004f9d40 bytes 00013fd6
+ 004f9d50 bytes 00013fd6
- 004f9d7c ["INT_ADD", "register:40f0:8", ["const:4f9d7c:8", "const:4:8"]]
- 004f9d7c ["CALL", null, ["callee:00c59210:8"]]
+ 004f9d8c ["INT_ADD", "register:40f0:8", ["const:4f9d8c:8", "const:4:8"]]
+ 004f9d8c ["CALL", null, ["callee:00c59210:8"]]
- 004f9d7c bytes 817c1d94
+ 004f9d8c bytes 217d1d94
~~~


<a id="compare-02792d0dc1c98376c259d87863a13d28"></a>

### [`004f9d80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f9/004f9d80.md) → [`004f9d90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9d90.md) _ZN5Botan17DataSource_Memory4readEPhm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`004aff70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004af/004aff70.md) · 呼出先 1件 [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`004aff80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004af/004aff80.md) · 呼出先 1件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004f9db8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f9/004f9d80.md#insn-004f9db8)
- 新版 [`004f9dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9d90.md#insn-004f9dc8)

~~~diff
- 004f9db8 ["INT_ADD", "register:40f0:8", ["const:4f9db8:8", "const:4:8"]]
- 004f9db8 ["CALL", null, ["callee:00c59270:8"]]
+ 004f9dc8 ["INT_ADD", "register:40f0:8", ["const:4f9dc8:8", "const:4:8"]]
+ 004f9dc8 ["CALL", null, ["callee:00c59270:8"]]
- 004f9db8 bytes 8a7c1d94
+ 004f9dc8 bytes 2a7d1d94
~~~


<a id="compare-64b7a3ba35c0393cfc4710a20751c133"></a>

### [`004f9df4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f9/004f9df4.md) → [`004f9e04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9e04.md) _ZNK5Botan17DataSource_Memory4peekEPhmm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004f9e34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f9/004f9df4.md#insn-004f9e34)
- 新版 [`004f9e44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9e04.md#insn-004f9e44)

~~~diff
- 004f9e34 ["INT_ADD", "register:40f0:8", ["const:4f9e34:8", "const:4:8"]]
- 004f9e34 ["CALL", null, ["callee:00c59270:8"]]
+ 004f9e44 ["INT_ADD", "register:40f0:8", ["const:4f9e44:8", "const:4:8"]]
+ 004f9e44 ["CALL", null, ["callee:00c59270:8"]]
- 004f9e34 bytes 6b7c1d94
+ 004f9e44 bytes 0b7d1d94
~~~


<a id="compare-89466e8df2b6b21fd8f7f5c221463cdb"></a>

### [`004f9fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f9/004f9fec.md) → [`004f9ffc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9ffc.md) _ZN5Botan17DataSource_Stream15check_availableEm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c5a880`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a880.md) [`00c5a890`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a890.md) [`00c5a8a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a8a0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5ab10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ab10.md) [`00c5ab20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ab20.md) [`00c5ab30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ab30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004fa008`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f9/004f9fec.md#insn-004fa008) · [`004fa020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f9/004f9fec.md#insn-004fa020) · [`004fa028`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004f9/004f9fec.md#insn-004fa028)
- 新版 [`004fa018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9ffc.md#insn-004fa018) · [`004fa030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9ffc.md#insn-004fa030) · [`004fa038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9ffc.md#insn-004fa038)

~~~diff
- 004fa008 ["INT_ADD", "register:40f0:8", ["const:4fa008:8", "const:4:8"]]
- 004fa008 ["CALL", null, ["callee:00c5ab10:8"]]
+ 004fa018 ["INT_ADD", "register:40f0:8", ["const:4fa018:8", "const:4:8"]]
+ 004fa018 ["CALL", null, ["callee:00c5ab10:8"]]
- 004fa008 bytes 1e821d94
+ 004fa018 bytes be821d94
- 004fa020 ["INT_ADD", "register:40f0:8", ["const:4fa020:8", "const:4:8"]]
- 004fa020 ["CALL", null, ["callee:00c5ab20:8"]]
+ 004fa030 ["INT_ADD", "register:40f0:8", ["const:4fa030:8", "const:4:8"]]
+ 004fa030 ["CALL", null, ["callee:00c5ab20:8"]]
- 004fa020 bytes 1c821d94
+ 004fa030 bytes bc821d94
- 004fa028 ["INT_ADD", "register:40f0:8", ["const:4fa028:8", "const:4:8"]]
- 004fa028 ["CALL", null, ["callee:00c5ab10:8"]]
+ 004fa038 ["INT_ADD", "register:40f0:8", ["const:4fa038:8", "const:4:8"]]
+ 004fa038 ["CALL", null, ["callee:00c5ab10:8"]]
- 004fa028 bytes 16821d94
+ 004fa038 bytes b6821d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ba53472bdab22adfe9ef90c23c81bf65"></a>

### [`004fa6e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fa/004fa6e4.md) → [`004fa6f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa6f4.md) _ZN5Botan17DataSource_StreamD1Ev

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a710`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a710.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00c5a9a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a9a0.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004fa708`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fa/004fa6e4.md#insn-004fa708)
- 新版 [`004fa718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa6f4.md#insn-004fa718)

~~~diff
- 004fa708 ["COPY", "register:0:8", ["register:4040:8"]]
- 004fa708 ["INT_ADD", "register:40f0:8", ["const:4fa708:8", "const:4:8"]]
- 004fa708 ["CALLIND", null, ["register:0:8"]]
+ 004fa718 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004fa718 ["INT_ADD", "register:40f0:8", ["const:4fa718:8", "const:4:8"]]
+ 004fa718 ["CALLIND", null, ["register:0:8"]]
- 004fa708 bytes 00013fd6
+ 004fa718 bytes 00013fd6
~~~


<a id="compare-58a059f3bacfa7e4209194f5e3606a35"></a>

### [`004fa730`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fa/004fa730.md) → [`004fa740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa740.md) _ZN5Botan17DataSource_StreamD0Ev

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5a710`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a710.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5a9a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a9a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004fa740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fa/004fa730.md#insn-004fa740)
- 新版 [`004fa750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa740.md#insn-004fa750)

~~~diff
- 004fa740 ["INT_ADD", "register:40f0:8", ["const:4fa740:8", "const:4:8"]]
- 004fa740 ["CALL", null, ["callee:00c5a9a0:8"]]
+ 004fa750 ["INT_ADD", "register:40f0:8", ["const:4fa750:8", "const:4:8"]]
+ 004fa750 ["CALL", null, ["callee:00c5a9a0:8"]]
- 004fa740 bytes f47f1d94
+ 004fa750 bytes 94801d94
~~~


<a id="compare-f9f60def72f3ec67166bf39a0db0e03f"></a>

### [`004fca3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fc/004fca3c.md) → [`004fca4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fca4c.md) FUN_004fca4c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`004fdcdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fd/004fdcdc.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`004fdcec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fd/004fdcec.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004fca8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fc/004fca3c.md#insn-004fca8c) · [`004fca9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fc/004fca3c.md#insn-004fca9c)
- 新版 [`004fca9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fca4c.md#insn-004fca9c) · [`004fcaac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fca4c.md#insn-004fcaac)

~~~diff
- 004fca8c ["INT_ADD", "register:40f0:8", ["const:4fca8c:8", "const:4:8"]]
- 004fca8c ["CALL", null, ["callee:00c591e0:8"]]
+ 004fca9c ["INT_ADD", "register:40f0:8", ["const:4fca9c:8", "const:4:8"]]
+ 004fca9c ["CALL", null, ["callee:00c591e0:8"]]
- 004fca8c bytes 31711d94
+ 004fca9c bytes d1711d94
- 004fca9c ["INT_ADD", "register:40f0:8", ["const:4fca9c:8", "const:4:8"]]
- 004fca9c ["CALL", null, ["callee:00c591e0:8"]]
+ 004fcaac ["INT_ADD", "register:40f0:8", ["const:4fcaac:8", "const:4:8"]]
+ 004fcaac ["CALL", null, ["callee:00c591e0:8"]]
- 004fca9c bytes 2d711d94
+ 004fcaac bytes cd711d94
~~~


<a id="compare-b65633530d27479bc49b244a8d4a8f47"></a>

### [`004fda7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fd/004fda7c.md) → [`004fda8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fd/004fda8c.md) _ZN5Botan11erase_charsERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKNS0_3setIcNS0_4lessIcEES5_EE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c596a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c596a0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59930.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004fdac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fd/004fda7c.md#insn-004fdac4)
- 新版 [`004fdad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fd/004fda8c.md#insn-004fdad4)

~~~diff
- 004fdac4 ["INT_ADD", "register:40f0:8", ["const:4fdac4:8", "const:4:8"]]
- 004fdac4 ["CALL", null, ["callee:00c59930:8"]]
+ 004fdad4 ["INT_ADD", "register:40f0:8", ["const:4fdad4:8", "const:4:8"]]
+ 004fdad4 ["CALL", null, ["callee:00c59930:8"]]
- 004fdac4 bytes f76e1d94
+ 004fdad4 bytes 976f1d94
~~~


<a id="compare-92e44e5d3a72920558ae62b8d920c2ce"></a>

### [`004fdb34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fd/004fdb34.md) → [`004fdb44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fd/004fdb44.md) _ZN5Botan13replace_charsERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKNS0_3setIcNS0_4lessIcEES5_EEc

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004fdb74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fd/004fdb34.md#insn-004fdb74)
- 新版 [`004fdb84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fd/004fdb44.md#insn-004fdb84)

~~~diff
- 004fdb74 ["INT_ADD", "register:40f0:8", ["const:4fdb74:8", "const:4:8"]]
- 004fdb74 ["CALL", null, ["callee:0043be90:8"]]
+ 004fdb84 ["INT_ADD", "register:40f0:8", ["const:4fdb84:8", "const:4:8"]]
+ 004fdb84 ["CALL", null, ["callee:0043be90:8"]]
- 004fdb74 bytes c3f8fc97
+ 004fdb84 bytes c3f8fc97
~~~


<a id="compare-3dbec54f85e214925e11a0a56edbd751"></a>

### [`004fdc18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fd/004fdc18.md) → [`004fdc28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fd/004fdc28.md) _ZN5Botan12replace_charERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEcc

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004fdc58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fd/004fdc18.md#insn-004fdc58)
- 新版 [`004fdc68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fd/004fdc28.md#insn-004fdc68)

~~~diff
- 004fdc58 ["INT_ADD", "register:40f0:8", ["const:4fdc58:8", "const:4:8"]]
- 004fdc58 ["CALL", null, ["callee:0043be90:8"]]
+ 004fdc68 ["INT_ADD", "register:40f0:8", ["const:4fdc68:8", "const:4:8"]]
+ 004fdc68 ["CALL", null, ["callee:0043be90:8"]]
- 004fdc58 bytes 8af8fc97
+ 004fdc68 bytes 8af8fc97
~~~


<a id="compare-f12ec8a7e6540a35c0d48def022cf49c"></a>

### [`004fe600`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fe/004fe600.md) → [`004fe610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fe/004fe610.md) _ZN5Botan8clean_wsERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5a9e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a9e0.md) · 呼出先 4件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00442c7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c7c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`00c5ac70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ac70.md) · 呼出先 4件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00442c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442c8c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004fe738`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fe/004fe600.md#insn-004fe738) · [`004fe758`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fe/004fe600.md#insn-004fe758) · [`004fe77c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fe/004fe600.md#insn-004fe77c)
- 新版 [`004fe748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fe/004fe610.md#insn-004fe748) · [`004fe768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fe/004fe610.md#insn-004fe768) · [`004fe78c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fe/004fe610.md#insn-004fe78c)

~~~diff
- 004fe738 ["INT_ADD", "register:40f0:8", ["const:4fe738:8", "const:4:8"]]
- 004fe738 ["CALL", null, ["callee:00c591c0:8"]]
+ 004fe748 ["INT_ADD", "register:40f0:8", ["const:4fe748:8", "const:4:8"]]
+ 004fe748 ["CALL", null, ["callee:00c591c0:8"]]
- 004fe738 bytes fe691d94
+ 004fe748 bytes 9e6a1d94
- 004fe758 ["INT_ADD", "register:40f0:8", ["const:4fe758:8", "const:4:8"]]
- 004fe758 ["CALL", null, ["callee:00c59270:8"]]
+ 004fe768 ["INT_ADD", "register:40f0:8", ["const:4fe768:8", "const:4:8"]]
+ 004fe768 ["CALL", null, ["callee:00c59270:8"]]
- 004fe758 bytes 226a1d94
+ 004fe768 bytes c26a1d94
- 004fe77c ["INT_ADD", "register:40f0:8", ["const:4fe77c:8", "const:4:8"]]
- 004fe77c ["CALL", null, ["callee:00442c8c:8"]]
+ 004fe78c ["INT_ADD", "register:40f0:8", ["const:4fe78c:8", "const:4:8"]]
+ 004fe78c ["CALL", null, ["callee:00442c8c:8"]]
- 004fe77c bytes 4011fd97
+ 004fe78c bytes 4011fd97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0a06c05fbd7975cdcfc0eba6c297ade5"></a>

### [`004ff3a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ff3a0.md) → [`004ff3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff3b0.md) _ZN5Botan15AlternativeName13add_attributeERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5a9f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a9f0.md) · 呼出先 3件 [`004ff500`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ff500.md) [`00547f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00547/00547f10.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00c5ac80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ac80.md) · 呼出先 3件 [`004ff510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff510.md) [`00547f20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547f20.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ff3f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ff3a0.md#insn-004ff3f8) · [`004ff48c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ff3a0.md#insn-004ff48c)
- 新版 [`004ff408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff3b0.md#insn-004ff408) · [`004ff49c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff3b0.md#insn-004ff49c)

~~~diff
- 004ff3f8 ["INT_ADD", "register:40f0:8", ["const:4ff3f8:8", "const:4:8"]]
- 004ff3f8 ["CALL", null, ["callee:00547f20:8"]]
+ 004ff408 ["INT_ADD", "register:40f0:8", ["const:4ff408:8", "const:4:8"]]
+ 004ff408 ["CALL", null, ["callee:00547f20:8"]]
- 004ff3f8 bytes c6220194
+ 004ff408 bytes c6220194
- 004ff48c ["INT_ADD", "register:40f0:8", ["const:4ff48c:8", "const:4:8"]]
- 004ff48c ["CALL", null, ["callee:00c59380:8"]]
+ 004ff49c ["INT_ADD", "register:40f0:8", ["const:4ff49c:8", "const:4:8"]]
+ 004ff49c ["CALL", null, ["callee:00c59380:8"]]
- 004ff48c bytes 19671d94
+ 004ff49c bytes b9671d94
~~~


<a id="compare-fd7bc96232a17dee0651f2bf6e1fce6c"></a>

### [`004ff500`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ff500.md) → [`004ff510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff510.md) FUN_004ff510

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 18件 [`004ff3a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ff3a0.md) [`004ff788`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ff788.md) [`00504d24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00504/00504d24.md) [`00504d28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00504/00504d28.md) [`00504dd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00504/00504dd0.md) · 呼出先 4件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00549434`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00549/00549434.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 18件 [`004ff3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff3b0.md) [`004ff798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff798.md) [`00504d34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/00504d34.md) [`00504d38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/00504d38.md) [`00504de0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/00504de0.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00549444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/00549444.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ff550`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ff500.md#insn-004ff550) · [`004ff57c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ff500.md#insn-004ff57c) · [`004ff588`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ff500.md#insn-004ff588)
- 新版 [`004ff560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff510.md#insn-004ff560) · [`004ff58c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff510.md#insn-004ff58c) · [`004ff598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff510.md#insn-004ff598)

~~~diff
- 004ff550 ["INT_ADD", "register:40f0:8", ["const:4ff550:8", "const:4:8"]]
- 004ff550 ["CALL", null, ["callee:0043be90:8"]]
+ 004ff560 ["INT_ADD", "register:40f0:8", ["const:4ff560:8", "const:4:8"]]
+ 004ff560 ["CALL", null, ["callee:0043be90:8"]]
- 004ff550 bytes 4cf2fc97
+ 004ff560 bytes 4cf2fc97
- 004ff57c ["INT_ADD", "register:40f0:8", ["const:4ff57c:8", "const:4:8"]]
- 004ff57c ["CALL", null, ["callee:0043be90:8"]]
+ 004ff58c ["INT_ADD", "register:40f0:8", ["const:4ff58c:8", "const:4:8"]]
+ 004ff58c ["CALL", null, ["callee:0043be90:8"]]
- 004ff57c bytes 41f2fc97
+ 004ff58c bytes 41f2fc97
- 004ff588 ["INT_ADD", "register:40f0:8", ["const:4ff588:8", "const:4:8"]]
- 004ff588 ["CALL", null, ["callee:00549444:8"]]
+ 004ff598 ["INT_ADD", "register:40f0:8", ["const:4ff598:8", "const:4:8"]]
+ 004ff598 ["CALL", null, ["callee:00549444:8"]]
- 004ff588 bytes ab270194
+ 004ff598 bytes ab270194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2caf3d33aa395b2a22ef3b1588a7c7c7"></a>

### [`004ff610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ff610.md) → [`004ff620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff620.md) _ZN5Botan15AlternativeName13add_othernameERKNS_3OIDERKNSt6__ndk112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEENS_8ASN1_TagE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`004ff6dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ff6dc.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5aa00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aa00.md)
- 新版 呼出元 0件  · 呼出先 4件 [`004ff6ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff6ec.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5ac90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ac90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ff65c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ff610.md#insn-004ff65c) · [`004ff66c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ff610.md#insn-004ff66c) · [`004ff67c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ff610.md#insn-004ff67c)
- 新版 [`004ff66c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff620.md#insn-004ff66c) · [`004ff67c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff620.md#insn-004ff67c) · [`004ff68c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff620.md#insn-004ff68c)

~~~diff
- 004ff65c ["INT_ADD", "register:40f0:8", ["const:4ff65c:8", "const:4:8"]]
- 004ff65c ["CALL", null, ["callee:00c5ac90:8"]]
+ 004ff66c ["INT_ADD", "register:40f0:8", ["const:4ff66c:8", "const:4:8"]]
+ 004ff66c ["CALL", null, ["callee:00c5ac90:8"]]
- 004ff65c bytes e96c1d94
+ 004ff66c bytes 896d1d94
- 004ff66c ["INT_ADD", "register:40f0:8", ["const:4ff66c:8", "const:4:8"]]
- 004ff66c ["CALL", null, ["callee:004ff6ec:8"]]
+ 004ff67c ["INT_ADD", "register:40f0:8", ["const:4ff67c:8", "const:4:8"]]
+ 004ff67c ["CALL", null, ["callee:004ff6ec:8"]]
- 004ff66c bytes 1c000094
+ 004ff67c bytes 1c000094
- 004ff67c ["INT_ADD", "register:40f0:8", ["const:4ff67c:8", "const:4:8"]]
- 004ff67c ["CALL", null, ["callee:00c591e0:8"]]
+ 004ff68c ["INT_ADD", "register:40f0:8", ["const:4ff68c:8", "const:4:8"]]
+ 004ff68c ["CALL", null, ["callee:00c591e0:8"]]
- 004ff67c bytes 35661d94
+ 004ff68c bytes d5661d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-65355b2a0d407c32575b5b8a23a6087b"></a>

### [`004ff6dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ff6dc.md) → [`004ff6ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff6ec.md) FUN_004ff6ec

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`004ff610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ff610.md) [`00500180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00500/00500180.md) [`00514418`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00514/00514418.md) [`0052e17c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052e/0052e17c.md) · 呼出先 4件 [`00548124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00548/00548124.md) [`0054828c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00548/0054828c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 4件 [`004ff620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff620.md) [`00500190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00500/00500190.md) [`00514428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/00514428.md) [`0052e18c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052e/0052e18c.md) · 呼出先 4件 [`00548134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548134.md) [`0054829c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/0054829c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ff700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ff6dc.md#insn-004ff700) · [`004ff70c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ff6dc.md#insn-004ff70c) · [`004ff71c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ff6dc.md#insn-004ff71c)
- 新版 [`004ff710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff6ec.md#insn-004ff710) · [`004ff71c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff6ec.md#insn-004ff71c) · [`004ff72c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff6ec.md#insn-004ff72c)

~~~diff
- 004ff700 ["INT_ADD", "register:40f0:8", ["const:4ff700:8", "const:4:8"]]
- 004ff700 ["CALL", null, ["callee:0054829c:8"]]
+ 004ff710 ["INT_ADD", "register:40f0:8", ["const:4ff710:8", "const:4:8"]]
+ 004ff710 ["CALL", null, ["callee:0054829c:8"]]
- 004ff700 bytes e3220194
+ 004ff710 bytes e3220194
- 004ff70c ["INT_ADD", "register:40f0:8", ["const:4ff70c:8", "const:4:8"]]
- 004ff70c ["CALL", null, ["callee:00548134:8"]]
+ 004ff71c ["INT_ADD", "register:40f0:8", ["const:4ff71c:8", "const:4:8"]]
+ 004ff71c ["CALL", null, ["callee:00548134:8"]]
- 004ff70c bytes 86220194
+ 004ff71c bytes 86220194
- 004ff71c ["INT_ADD", "register:40f0:8", ["const:4ff71c:8", "const:4:8"]]
- 004ff71c ["CALL", null, ["callee:00c591e0:8"]]
+ 004ff72c ["INT_ADD", "register:40f0:8", ["const:4ff72c:8", "const:4:8"]]
+ 004ff72c ["CALL", null, ["callee:00c591e0:8"]]
- 004ff71c bytes 0d661d94
+ 004ff72c bytes ad661d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-99e7a04d9a84bbe74b6495528665f677"></a>

### [`004ff788`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ff788.md) → [`004ff798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff798.md) _ZNK5Botan15AlternativeName8contentsEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5aa10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aa10.md) · 呼出先 4件 [`004ff500`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ff500.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59950`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59950.md)
- 新版 呼出元 1件 [`00c5aca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aca0.md) · 呼出先 4件 [`004ff510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff510.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59be0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ff824`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ff788.md#insn-004ff824) · [`004ff86c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ff788.md#insn-004ff86c) · [`004ff87c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ff788.md#insn-004ff87c)
- 新版 [`004ff834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff798.md#insn-004ff834) · [`004ff87c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff798.md#insn-004ff87c) · [`004ff88c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff798.md#insn-004ff88c)

~~~diff
- 004ff824 ["INT_ADD", "register:40f0:8", ["const:4ff824:8", "const:4:8"]]
- 004ff824 ["CALL", null, ["callee:004ff510:8"]]
+ 004ff834 ["INT_ADD", "register:40f0:8", ["const:4ff834:8", "const:4:8"]]
+ 004ff834 ["CALL", null, ["callee:004ff510:8"]]
- 004ff824 bytes 37ffff97
+ 004ff834 bytes 37ffff97
- 004ff86c ["INT_ADD", "register:40f0:8", ["const:4ff86c:8", "const:4:8"]]
- 004ff86c ["CALL", null, ["callee:00c59be0:8"]]
+ 004ff87c ["INT_ADD", "register:40f0:8", ["const:4ff87c:8", "const:4:8"]]
+ 004ff87c ["CALL", null, ["callee:00c59be0:8"]]
- 004ff86c bytes 39681d94
+ 004ff87c bytes d9681d94
- 004ff87c ["INT_ADD", "register:40f0:8", ["const:4ff87c:8", "const:4:8"]]
- 004ff87c ["CALL", null, ["callee:004ff510:8"]]
+ 004ff88c ["INT_ADD", "register:40f0:8", ["const:4ff88c:8", "const:4:8"]]
+ 004ff88c ["CALL", null, ["callee:004ff510:8"]]
- 004ff87c bytes 21ffff97
+ 004ff88c bytes 21ffff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5d4c5349f366263d241dbc0272e47df0"></a>

### [`004ff908`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ff908.md) → [`004ff918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff918.md) _ZNK5Botan15AlternativeName9has_fieldERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`005483f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00548/005483f8.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00548408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548408.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ff914`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ff908.md#insn-004ff914)
- 新版 [`004ff924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff918.md#insn-004ff924)

~~~diff
- 004ff914 ["INT_ADD", "register:40f0:8", ["const:4ff914:8", "const:4:8"]]
- 004ff914 ["CALL", null, ["callee:00548408:8"]]
+ 004ff924 ["INT_ADD", "register:40f0:8", ["const:4ff924:8", "const:4:8"]]
+ 004ff924 ["CALL", null, ["callee:00548408:8"]]
- 004ff914 bytes b9220194
+ 004ff924 bytes b9220194
~~~


<a id="compare-19286e6ce0cd9079ed407a649c068247"></a>

### [`004ff928`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ff928.md) → [`004ff938`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff938.md) _ZNK5Botan15AlternativeName19get_first_attributeERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ff998`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ff928.md#insn-004ff998) · [`004ffa20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ff928.md#insn-004ffa20)
- 新版 [`004ff9a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff938.md#insn-004ff9a8) · [`004ffa30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff938.md#insn-004ffa30)

~~~diff
- 004ff998 ["INT_ADD", "register:40f0:8", ["const:4ff998:8", "const:4:8"]]
- 004ff998 ["CALL", null, ["callee:00c59380:8"]]
+ 004ff9a8 ["INT_ADD", "register:40f0:8", ["const:4ff9a8:8", "const:4:8"]]
+ 004ff9a8 ["CALL", null, ["callee:00c59380:8"]]
- 004ff998 bytes d6651d94
+ 004ff9a8 bytes 76661d94
- 004ffa20 ["INT_ADD", "register:40f0:8", ["const:4ffa20:8", "const:4:8"]]
- 004ffa20 ["CALL", null, ["callee:00c59380:8"]]
+ 004ffa30 ["INT_ADD", "register:40f0:8", ["const:4ffa30:8", "const:4:8"]]
+ 004ffa30 ["CALL", null, ["callee:00c59380:8"]]
- 004ffa20 bytes b4651d94
+ 004ffa30 bytes 54661d94
~~~


<a id="compare-7a596b8a6fe16d9cb812bb1cc5bfc8bd"></a>

### [`004ffa84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ffa84.md) → [`004ffa94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ffa94.md) _ZNK5Botan15AlternativeName13get_attributeERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5aa20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aa20.md) · 呼出先 3件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`005410dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00541/005410dc.md) [`005483f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00548/005483f8.md)
- 新版 呼出元 1件 [`00c5acb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5acb0.md) · 呼出先 3件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`005410ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/005410ec.md) [`00548408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548408.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ffaa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ffa84.md#insn-004ffaa4) · [`004ffafc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ffa84.md#insn-004ffafc) · [`004ffb10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ffa84.md#insn-004ffb10)
- 新版 [`004ffab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ffa94.md#insn-004ffab4) · [`004ffb0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ffa94.md#insn-004ffb0c) · [`004ffb20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ffa94.md#insn-004ffb20)

~~~diff
- 004ffaa4 ["INT_ADD", "register:40f0:8", ["const:4ffaa4:8", "const:4:8"]]
- 004ffaa4 ["CALL", null, ["callee:00548408:8"]]
+ 004ffab4 ["INT_ADD", "register:40f0:8", ["const:4ffab4:8", "const:4:8"]]
+ 004ffab4 ["CALL", null, ["callee:00548408:8"]]
- 004ffaa4 bytes 55220194
+ 004ffab4 bytes 55220194
- 004ffafc ["INT_ADD", "register:40f0:8", ["const:4ffafc:8", "const:4:8"]]
- 004ffafc ["CALL", null, ["callee:005410ec:8"]]
+ 004ffb0c ["INT_ADD", "register:40f0:8", ["const:4ffb0c:8", "const:4:8"]]
+ 004ffb0c ["CALL", null, ["callee:005410ec:8"]]
- 004ffafc bytes 78050194
+ 004ffb0c bytes 78050194
- 004ffb10 ["INT_ADD", "register:40f0:8", ["const:4ffb10:8", "const:4:8"]]
- 004ffb10 ["CALL", null, ["callee:0043be90:8"]]
+ 004ffb20 ["INT_ADD", "register:40f0:8", ["const:4ffb20:8", "const:4:8"]]
+ 004ffb20 ["CALL", null, ["callee:0043be90:8"]]
- 004ffb10 bytes dcf0fc97
+ 004ffb20 bytes dcf0fc97
~~~


<a id="compare-bdd855ba3397ea037b0605385b278cee"></a>

### [`004ffb98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ffb98.md) → [`004ffba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ffba8.md) _ZNK5Botan15AlternativeName11encode_intoERNS_11DER_EncoderE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`004ffe0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ffe0c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59750.md) [`00c59770`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59770.md)
- 新版 呼出元 0件  · 呼出先 5件 [`004ffe1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ffe1c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c599e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599e0.md) [`00c59a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59a00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ffbd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ffb98.md#insn-004ffbd0) · [`004ffc04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ffb98.md#insn-004ffc04) · [`004ffc14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ffb98.md#insn-004ffc14)
- 新版 [`004ffbe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ffba8.md#insn-004ffbe0) · [`004ffc14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ffba8.md#insn-004ffc14) · [`004ffc24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ffba8.md#insn-004ffc24)

~~~diff
- 004ffbd0 ["INT_ADD", "register:40f0:8", ["const:4ffbd0:8", "const:4:8"]]
- 004ffbd0 ["CALL", null, ["callee:00c599e0:8"]]
+ 004ffbe0 ["INT_ADD", "register:40f0:8", ["const:4ffbe0:8", "const:4:8"]]
+ 004ffbe0 ["CALL", null, ["callee:00c599e0:8"]]
- 004ffbd0 bytes e0661d94
+ 004ffbe0 bytes 80671d94
- 004ffc04 ["INT_ADD", "register:40f0:8", ["const:4ffc04:8", "const:4:8"]]
- 004ffc04 ["CALL", null, ["callee:004ffe1c:8"]]
+ 004ffc14 ["INT_ADD", "register:40f0:8", ["const:4ffc14:8", "const:4:8"]]
+ 004ffc14 ["CALL", null, ["callee:004ffe1c:8"]]
- 004ffc04 bytes 82000094
+ 004ffc14 bytes 82000094
- 004ffc14 ["INT_ADD", "register:40f0:8", ["const:4ffc14:8", "const:4:8"]]
- 004ffc14 ["CALL", null, ["callee:00c591e0:8"]]
+ 004ffc24 ["INT_ADD", "register:40f0:8", ["const:4ffc24:8", "const:4:8"]]
+ 004ffc24 ["CALL", null, ["callee:00c591e0:8"]]
- 004ffc14 bytes cf641d94
+ 004ffc24 bytes 6f651d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-239546c9d4df03fd8a0e65798cca69c1"></a>

### [`0050126c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00501/0050126c.md) → [`0050127c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/0050127c.md) FUN_0050127c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0052d870`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052d/0052d870.md) [`0052e694`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052e/0052e694.md) · 呼出先 2件 [`0053b2f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053b2f0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`0052d880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052d880.md) [`0052e6a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052e/0052e6a4.md) · 呼出先 2件 [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00501288`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00501/0050126c.md#insn-00501288)
- 新版 [`00501298`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/0050127c.md#insn-00501298)

~~~diff
- 00501288 ["INT_ADD", "register:40f0:8", ["const:501288:8", "const:4:8"]]
- 00501288 ["CALL", null, ["callee:00c591e0:8"]]
+ 00501298 ["INT_ADD", "register:40f0:8", ["const:501298:8", "const:4:8"]]
+ 00501298 ["CALL", null, ["callee:00c591e0:8"]]
- 00501288 bytes 325f1d94
+ 00501298 bytes d25f1d94
~~~


<a id="compare-cc96b538768ac2a28631675d1ebf6041"></a>

### [`005018d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00501/005018d4.md) → [`005018e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/005018e4.md) _ZNK5Botan16X509_CertificateeqERKS0_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md) [`00c59740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59740.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c599d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00501900`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00501/005018d4.md#insn-00501900) · [`00501910`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00501/005018d4.md#insn-00501910) · [`00501930`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00501/005018d4.md#insn-00501930)
- 新版 [`00501910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/005018e4.md#insn-00501910) · [`00501920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/005018e4.md#insn-00501920) · [`00501940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/005018e4.md#insn-00501940)

~~~diff
- 00501900 ["INT_ADD", "register:40f0:8", ["const:501900:8", "const:4:8"]]
- 00501900 ["CALL", null, ["callee:00c59380:8"]]
+ 00501910 ["INT_ADD", "register:40f0:8", ["const:501910:8", "const:4:8"]]
+ 00501910 ["CALL", null, ["callee:00c59380:8"]]
- 00501900 bytes fc5d1d94
+ 00501910 bytes 9c5e1d94
- 00501910 ["INT_ADD", "register:40f0:8", ["const:501910:8", "const:4:8"]]
- 00501910 ["CALL", null, ["callee:00c599d0:8"]]
+ 00501920 ["INT_ADD", "register:40f0:8", ["const:501920:8", "const:4:8"]]
+ 00501920 ["CALL", null, ["callee:00c599d0:8"]]
- 00501910 bytes 8c5f1d94
+ 00501920 bytes 2c601d94
- 00501930 ["INT_ADD", "register:40f0:8", ["const:501930:8", "const:4:8"]]
- 00501930 ["CALL", null, ["callee:00c59380:8"]]
+ 00501940 ["INT_ADD", "register:40f0:8", ["const:501940:8", "const:4:8"]]
+ 00501940 ["CALL", null, ["callee:00c59380:8"]]
- 00501930 bytes f05d1d94
+ 00501940 bytes 905e1d94
~~~


<a id="compare-ad8714befd3a46800877c9268841b103"></a>

### [`00501950`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00501/00501950.md) → [`00501960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501960.md) FUN_00501960

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00528188`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00528/00528188.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`00528198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00528/00528198.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0050196c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00501/00501950.md#insn-0050196c) · [`0050198c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00501/00501950.md#insn-0050198c)
- 新版 [`0050197c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501960.md#insn-0050197c) · [`0050199c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501960.md#insn-0050199c)

~~~diff
- 0050196c ["INT_ADD", "register:40f0:8", ["const:50196c:8", "const:4:8"]]
- 0050196c ["CALL", null, ["callee:00c55020:8"]]
+ 0050197c ["INT_ADD", "register:40f0:8", ["const:50197c:8", "const:4:8"]]
+ 0050197c ["CALL", null, ["callee:00c55020:8"]]
- 0050196c bytes 094d1d94
+ 0050197c bytes a94d1d94
- 0050198c ["COPY", "register:0:8", ["register:4040:8"]]
- 0050198c ["INT_ADD", "register:40f0:8", ["const:50198c:8", "const:4:8"]]
- 0050198c ["CALLIND", null, ["register:0:8"]]
+ 0050199c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0050199c ["INT_ADD", "register:40f0:8", ["const:50199c:8", "const:4:8"]]
+ 0050199c ["CALLIND", null, ["register:0:8"]]
- 0050198c bytes 00013fd6
+ 0050199c bytes 00013fd6
~~~


<a id="compare-c933a7f0b186ae824c20a959a241107a"></a>

### [`005019a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00501/005019a0.md) → [`005019b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/005019b0.md) _ZN5Botan27Certificate_Store_In_Memory15add_certificateENSt6__ndk110shared_ptrIKNS_16X509_CertificateEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5aa80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aa80.md) · 呼出先 4件 [`005488f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00548/005488f8.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md) [`00c59740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59740.md)
- 新版 呼出元 1件 [`00c5ad10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad10.md) · 呼出先 4件 [`00548908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548908.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c599d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00501a0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00501/005019a0.md#insn-00501a0c) · [`00501a1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00501/005019a0.md#insn-00501a1c) · [`00501a3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00501/005019a0.md#insn-00501a3c)
- 新版 [`00501a1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/005019b0.md#insn-00501a1c) · [`00501a2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/005019b0.md#insn-00501a2c) · [`00501a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/005019b0.md#insn-00501a4c)

~~~diff
- 00501a0c ["INT_ADD", "register:40f0:8", ["const:501a0c:8", "const:4:8"]]
- 00501a0c ["CALL", null, ["callee:00c59380:8"]]
+ 00501a1c ["INT_ADD", "register:40f0:8", ["const:501a1c:8", "const:4:8"]]
+ 00501a1c ["CALL", null, ["callee:00c59380:8"]]
- 00501a0c bytes b95d1d94
+ 00501a1c bytes 595e1d94
- 00501a1c ["INT_ADD", "register:40f0:8", ["const:501a1c:8", "const:4:8"]]
- 00501a1c ["CALL", null, ["callee:00c599d0:8"]]
+ 00501a2c ["INT_ADD", "register:40f0:8", ["const:501a2c:8", "const:4:8"]]
+ 00501a2c ["CALL", null, ["callee:00c599d0:8"]]
- 00501a1c bytes 495f1d94
+ 00501a2c bytes e95f1d94
- 00501a3c ["INT_ADD", "register:40f0:8", ["const:501a3c:8", "const:4:8"]]
- 00501a3c ["CALL", null, ["callee:00c59380:8"]]
+ 00501a4c ["INT_ADD", "register:40f0:8", ["const:501a4c:8", "const:4:8"]]
+ 00501a4c ["CALL", null, ["callee:00c59380:8"]]
- 00501a3c bytes ad5d1d94
+ 00501a4c bytes 4d5e1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0d3b16b18eb62b5d37d8596343b50add"></a>

### [`00501aa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00501/00501aa0.md) → [`00501ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501ab0.md) _ZNK5Botan27Certificate_Store_In_Memory12all_subjectsEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00502b58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/00502b58.md) [`00548a54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00548/00548a54.md) [`00c5aa90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aa90.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00502b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502b68.md) [`00548a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548a64.md) [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00501ad4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00501/00501aa0.md#insn-00501ad4) · [`00501aec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00501/00501aa0.md#insn-00501aec) · [`00501b04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00501/00501aa0.md#insn-00501b04)
- 新版 [`00501ae4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501ab0.md#insn-00501ae4) · [`00501afc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501ab0.md#insn-00501afc) · [`00501b14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501ab0.md#insn-00501b14)

~~~diff
- 00501ad4 ["INT_ADD", "register:40f0:8", ["const:501ad4:8", "const:4:8"]]
- 00501ad4 ["CALL", null, ["callee:00548a64:8"]]
+ 00501ae4 ["INT_ADD", "register:40f0:8", ["const:501ae4:8", "const:4:8"]]
+ 00501ae4 ["CALL", null, ["callee:00548a64:8"]]
- 00501ad4 bytes e01b0194
+ 00501ae4 bytes e01b0194
- 00501aec ["INT_ADD", "register:40f0:8", ["const:501aec:8", "const:4:8"]]
- 00501aec ["CALL", null, ["callee:00c5ad20:8"]]
+ 00501afc ["INT_ADD", "register:40f0:8", ["const:501afc:8", "const:4:8"]]
+ 00501afc ["CALL", null, ["callee:00c5ad20:8"]]
- 00501aec bytes e9631d94
+ 00501afc bytes 89641d94
- 00501b04 ["INT_ADD", "register:40f0:8", ["const:501b04:8", "const:4:8"]]
- 00501b04 ["CALL", null, ["callee:00502b68:8"]]
+ 00501b14 ["INT_ADD", "register:40f0:8", ["const:501b14:8", "const:4:8"]]
+ 00501b14 ["CALL", null, ["callee:00502b68:8"]]
- 00501b04 bytes 15040094
+ 00501b14 bytes 15040094
~~~


<a id="compare-c482ff7429ec41df460c63f4226688ce"></a>

### [`00501b40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00501/00501b40.md) → [`00501b50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501b50.md) _ZNK5Botan16X509_Certificate10subject_dnEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5aa90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aa90.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00501b48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00501/00501b40.md#insn-00501b48)
- 新版 [`00501b58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501b50.md#insn-00501b58)

~~~diff
- 00501b48 ["INT_ADD", "register:40f0:8", ["const:501b48:8", "const:4:8"]]
- 00501b48 ["CALL", null, ["callee:00c5ad20:8"]]
+ 00501b58 ["INT_ADD", "register:40f0:8", ["const:501b58:8", "const:4:8"]]
+ 00501b58 ["CALL", null, ["callee:00c5ad20:8"]]
- 00501b48 bytes d2631d94
+ 00501b58 bytes 72641d94
~~~


<a id="compare-84eb0bc3aaa716472f3cd27a7b029985"></a>

### [`00501b58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00501/00501b58.md) → [`00501b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501b68.md) FUN_00501b68

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0053b2f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053b2f0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00501b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00501/00501b58.md#insn-00501b94) · [`00501bb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00501/00501b58.md#insn-00501bb0)
- 新版 [`00501ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501b68.md#insn-00501ba4) · [`00501bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501b68.md#insn-00501bc0)

~~~diff
- 00501b94 ["INT_ADD", "register:40f0:8", ["const:501b94:8", "const:4:8"]]
- 00501b94 ["CALL", null, ["callee:0053b300:8"]]
+ 00501ba4 ["INT_ADD", "register:40f0:8", ["const:501ba4:8", "const:4:8"]]
+ 00501ba4 ["CALL", null, ["callee:0053b300:8"]]
- 00501b94 bytes d7e50094
+ 00501ba4 bytes d7e50094
- 00501bb0 ["INT_ADD", "register:40f0:8", ["const:501bb0:8", "const:4:8"]]
- 00501bb0 ["CALL", null, ["callee:00c591e0:8"]]
+ 00501bc0 ["INT_ADD", "register:40f0:8", ["const:501bc0:8", "const:4:8"]]
+ 00501bc0 ["CALL", null, ["callee:00c591e0:8"]]
- 00501bb0 bytes e85c1d94
+ 00501bc0 bytes 885d1d94
~~~


<a id="compare-1456b1d44c1ff247a5efc19b7eedd95b"></a>

### [`00501be0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00501/00501be0.md) → [`00501bf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501bf0.md) _ZNK5Botan27Certificate_Store_In_Memory9find_certERKNS_7X509_DNERKNSt6__ndk16vectorIhNS4_9allocatorIhEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5aaa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aaa0.md) · 呼出先 9件 [`0049f78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f78c.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00c5ad30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad30.md) · 呼出先 9件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00501c2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00501/00501be0.md#insn-00501c2c) · [`00501c34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00501/00501be0.md#insn-00501c34) · [`00501c40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00501/00501be0.md#insn-00501c40)
- 新版 [`00501c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501bf0.md#insn-00501c3c) · [`00501c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501bf0.md#insn-00501c44) · [`00501c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501bf0.md#insn-00501c50)

~~~diff
- 00501c2c ["INT_ADD", "register:40f0:8", ["const:501c2c:8", "const:4:8"]]
- 00501c2c ["CALL", null, ["callee:00c591e0:8"]]
+ 00501c3c ["INT_ADD", "register:40f0:8", ["const:501c3c:8", "const:4:8"]]
+ 00501c3c ["CALL", null, ["callee:00c591e0:8"]]
- 00501c2c bytes c95c1d94
+ 00501c3c bytes 695d1d94
- 00501c34 ["INT_ADD", "register:40f0:8", ["const:501c34:8", "const:4:8"]]
- 00501c34 ["CALL", null, ["callee:00c5ad20:8"]]
+ 00501c44 ["INT_ADD", "register:40f0:8", ["const:501c44:8", "const:4:8"]]
+ 00501c44 ["CALL", null, ["callee:00c5ad20:8"]]
- 00501c34 bytes 97631d94
+ 00501c44 bytes 37641d94
- 00501c40 ["INT_ADD", "register:40f0:8", ["const:501c40:8", "const:4:8"]]
- 00501c40 ["CALL", null, ["callee:00c5ad40:8"]]
+ 00501c50 ["INT_ADD", "register:40f0:8", ["const:501c50:8", "const:4:8"]]
+ 00501c50 ["CALL", null, ["callee:00c5ad40:8"]]
- 00501c40 bytes 9c631d94
+ 00501c50 bytes 3c641d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7a560f7f8b31bee8ca399a12bd198a7a"></a>

### [`00501d7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00501/00501d7c.md) → [`00501d8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501d8c.md) _ZNK5Botan16X509_Certificate14subject_key_idEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5aa90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aa90.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00501d84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00501/00501d7c.md#insn-00501d84)
- 新版 [`00501d94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501d8c.md#insn-00501d94)

~~~diff
- 00501d84 ["INT_ADD", "register:40f0:8", ["const:501d84:8", "const:4:8"]]
- 00501d84 ["CALL", null, ["callee:00c5ad20:8"]]
+ 00501d94 ["INT_ADD", "register:40f0:8", ["const:501d94:8", "const:4:8"]]
+ 00501d94 ["CALL", null, ["callee:00c5ad20:8"]]
- 00501d84 bytes 43631d94
+ 00501d94 bytes e3631d94
~~~


<a id="compare-caf1f0b1c4619adbb5685e595f89584b"></a>

### [`00501d94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00501/00501d94.md) → [`00501da4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501da4.md) _ZN5BotaneqERKNS_7X509_DNES2_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5aab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aab0.md) · 呼出先 4件 [`005499c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00549/005499c8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5a990`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a990.md) [`00c5aac0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aac0.md)
- 新版 呼出元 1件 [`00c5ad40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad40.md) · 呼出先 4件 [`005499d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/005499d8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5ac20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ac20.md) [`00c5ad50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00501dc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00501/00501d94.md#insn-00501dc0) · [`00501dcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00501/00501d94.md#insn-00501dcc) · [`00501e4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00501/00501d94.md#insn-00501e4c)
- 新版 [`00501dd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501da4.md#insn-00501dd0) · [`00501ddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501da4.md#insn-00501ddc) · [`00501e5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501da4.md#insn-00501e5c)

~~~diff
- 00501dc0 ["INT_ADD", "register:40f0:8", ["const:501dc0:8", "const:4:8"]]
- 00501dc0 ["CALL", null, ["callee:00c5ad50:8"]]
+ 00501dd0 ["INT_ADD", "register:40f0:8", ["const:501dd0:8", "const:4:8"]]
+ 00501dd0 ["CALL", null, ["callee:00c5ad50:8"]]
- 00501dc0 bytes 40631d94
+ 00501dd0 bytes e0631d94
- 00501dcc ["INT_ADD", "register:40f0:8", ["const:501dcc:8", "const:4:8"]]
- 00501dcc ["CALL", null, ["callee:00c5ad50:8"]]
+ 00501ddc ["INT_ADD", "register:40f0:8", ["const:501ddc:8", "const:4:8"]]
+ 00501ddc ["CALL", null, ["callee:00c5ad50:8"]]
- 00501dcc bytes 3d631d94
+ 00501ddc bytes dd631d94
- 00501e4c ["INT_ADD", "register:40f0:8", ["const:501e4c:8", "const:4:8"]]
- 00501e4c ["CALL", null, ["callee:00c5ac20:8"]]
+ 00501e5c ["INT_ADD", "register:40f0:8", ["const:501e5c:8", "const:4:8"]]
+ 00501e5c ["CALL", null, ["callee:00c5ac20:8"]]
- 00501e4c bytes d1621d94
+ 00501e5c bytes 71631d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cbe168a8bf94132096430770d288d870"></a>

### [`00501f4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00501/00501f4c.md) → [`00501f5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501f5c.md) _ZNK5Botan27Certificate_Store_In_Memory14find_all_certsERKNS_7X509_DNERKNSt6__ndk16vectorIhNS4_9allocatorIhEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5aad0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aad0.md) · 呼出先 10件 [`0049f78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f78c.md) [`005488f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00548/005488f8.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00c5ad60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad60.md) · 呼出先 10件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00548908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548908.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00501fa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00501/00501f4c.md#insn-00501fa0) · [`00501fc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00501/00501f4c.md#insn-00501fc0) · [`00501fe4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00501/00501f4c.md#insn-00501fe4)
- 新版 [`00501fb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501f5c.md#insn-00501fb0) · [`00501fd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501f5c.md#insn-00501fd0) · [`00501ff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501f5c.md#insn-00501ff4)

~~~diff
- 00501fa0 ["INT_ADD", "register:40f0:8", ["const:501fa0:8", "const:4:8"]]
- 00501fa0 ["CALL", null, ["callee:00c591e0:8"]]
+ 00501fb0 ["INT_ADD", "register:40f0:8", ["const:501fb0:8", "const:4:8"]]
+ 00501fb0 ["CALL", null, ["callee:00c591e0:8"]]
- 00501fa0 bytes ec5b1d94
+ 00501fb0 bytes 8c5c1d94
- 00501fc0 ["INT_ADD", "register:40f0:8", ["const:501fc0:8", "const:4:8"]]
- 00501fc0 ["CALL", null, ["callee:00c5ad20:8"]]
+ 00501fd0 ["INT_ADD", "register:40f0:8", ["const:501fd0:8", "const:4:8"]]
+ 00501fd0 ["CALL", null, ["callee:00c5ad20:8"]]
- 00501fc0 bytes b4621d94
+ 00501fd0 bytes 54631d94
- 00501fe4 ["INT_ADD", "register:40f0:8", ["const:501fe4:8", "const:4:8"]]
- 00501fe4 ["CALL", null, ["callee:00c591c0:8"]]
+ 00501ff4 ["INT_ADD", "register:40f0:8", ["const:501ff4:8", "const:4:8"]]
+ 00501ff4 ["CALL", null, ["callee:00c591c0:8"]]
- 00501fe4 bytes d35b1d94
+ 00501ff4 bytes 735c1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-de48eebb49d802b72e9abc1fa86c9c2e"></a>

### [`00502118`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/00502118.md) → [`00502128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502128.md) FUN_00502128

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0052d150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052d/0052d150.md) · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`0052d160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052d160.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00502164`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/00502118.md#insn-00502164) · [`00502178`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/00502118.md#insn-00502178) · [`00502180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/00502118.md#insn-00502180)
- 新版 [`00502174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502128.md#insn-00502174) · [`00502188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502128.md#insn-00502188) · [`00502190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502128.md#insn-00502190)

~~~diff
- 00502164 ["INT_ADD", "register:40f0:8", ["const:502164:8", "const:4:8"]]
- 00502164 ["CALL", null, ["callee:00c55020:8"]]
+ 00502174 ["INT_ADD", "register:40f0:8", ["const:502174:8", "const:4:8"]]
+ 00502174 ["CALL", null, ["callee:00c55020:8"]]
- 00502164 bytes 0b4b1d94
+ 00502174 bytes ab4b1d94
- 00502178 ["COPY", "register:0:8", ["register:4040:8"]]
- 00502178 ["INT_ADD", "register:40f0:8", ["const:502178:8", "const:4:8"]]
- 00502178 ["CALLIND", null, ["register:0:8"]]
+ 00502188 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00502188 ["INT_ADD", "register:40f0:8", ["const:502188:8", "const:4:8"]]
+ 00502188 ["CALLIND", null, ["register:0:8"]]
- 00502178 bytes 00013fd6
+ 00502188 bytes 00013fd6
- 00502180 ["INT_ADD", "register:40f0:8", ["const:502180:8", "const:4:8"]]
- 00502180 ["CALL", null, ["callee:00c591b0:8"]]
+ 00502190 ["INT_ADD", "register:40f0:8", ["const:502190:8", "const:4:8"]]
+ 00502190 ["CALL", null, ["callee:00c591b0:8"]]
- 00502180 bytes 685b1d94
+ 00502190 bytes 085c1d94
~~~


<a id="compare-262d63a8c82c8ef9782ad45d7bb7559a"></a>

### [`005024b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/005024b0.md) → [`005024c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/005024c0.md) _ZNK5Botan16X509_Certificate28subject_public_key_bitstringEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5aa90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aa90.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005024b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/005024b0.md#insn-005024b8)
- 新版 [`005024c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/005024c0.md#insn-005024c8)

~~~diff
- 005024b8 ["INT_ADD", "register:40f0:8", ["const:5024b8:8", "const:4:8"]]
- 005024b8 ["CALL", null, ["callee:00c5ad20:8"]]
+ 005024c8 ["INT_ADD", "register:40f0:8", ["const:5024c8:8", "const:4:8"]]
+ 005024c8 ["CALL", null, ["callee:00c5ad20:8"]]
- 005024b8 bytes 76611d94
+ 005024c8 bytes 16621d94
~~~


<a id="compare-cd4b6b732f17098fb0b307688e1738e2"></a>

### [`005027d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/005027d0.md) → [`005027e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/005027e0.md) _ZNK5Botan16X509_Certificate14raw_subject_dnEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5aa90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aa90.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005027d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/005027d0.md#insn-005027d8)
- 新版 [`005027e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/005027e0.md#insn-005027e8)

~~~diff
- 005027d8 ["INT_ADD", "register:40f0:8", ["const:5027d8:8", "const:4:8"]]
- 005027d8 ["CALL", null, ["callee:00c5ad20:8"]]
+ 005027e8 ["INT_ADD", "register:40f0:8", ["const:5027e8:8", "const:4:8"]]
+ 005027e8 ["CALL", null, ["callee:00c5ad20:8"]]
- 005027d8 bytes ae601d94
+ 005027e8 bytes 4e611d94
~~~


<a id="compare-3d239106fac9ca37a93b23c01fae7b8f"></a>

### [`0050295c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/0050295c.md) → [`0050296c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/0050296c.md) _ZN5Botan27Certificate_Store_In_Memory7add_crlENSt6__ndk110shared_ptrIKNS_8X509_CRLEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5aae0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aae0.md) · 呼出先 11件 [`00502b58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/00502b58.md) [`0053b2f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053b2f0.md) [`00548f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00548/00548f20.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md)
- 新版 呼出元 1件 [`00c5ad70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad70.md) · 呼出先 11件 [`00502b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502b68.md) [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md) [`00548f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548f30.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00502990`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/0050295c.md#insn-00502990) · [`0050299c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/0050295c.md#insn-0050299c) · [`005029b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/0050295c.md#insn-005029b4)
- 新版 [`005029a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/0050296c.md#insn-005029a0) · [`005029ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/0050296c.md#insn-005029ac) · [`005029c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/0050296c.md#insn-005029c4)

~~~diff
- 00502990 ["INT_ADD", "register:40f0:8", ["const:502990:8", "const:4:8"]]
- 00502990 ["CALL", null, ["callee:00c5ad80:8"]]
+ 005029a0 ["INT_ADD", "register:40f0:8", ["const:5029a0:8", "const:4:8"]]
+ 005029a0 ["CALL", null, ["callee:00c5ad80:8"]]
- 00502990 bytes 58601d94
+ 005029a0 bytes f8601d94
- 0050299c ["INT_ADD", "register:40f0:8", ["const:50299c:8", "const:4:8"]]
- 0050299c ["CALL", null, ["callee:00502b68:8"]]
+ 005029ac ["INT_ADD", "register:40f0:8", ["const:5029ac:8", "const:4:8"]]
+ 005029ac ["CALL", null, ["callee:00502b68:8"]]
- 0050299c bytes 6f000094
+ 005029ac bytes 6f000094
- 005029b4 ["INT_ADD", "register:40f0:8", ["const:5029b4:8", "const:4:8"]]
- 005029b4 ["CALL", null, ["callee:00c5ad80:8"]]
+ 005029c4 ["INT_ADD", "register:40f0:8", ["const:5029c4:8", "const:4:8"]]
+ 005029c4 ["CALL", null, ["callee:00c5ad80:8"]]
- 005029b4 bytes 4f601d94
+ 005029c4 bytes ef601d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7470b6f082ca234f66d8e489611f698f"></a>

### [`00502b04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/00502b04.md) → [`00502b14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502b14.md) FUN_00502b14

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00502b20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/00502b04.md#insn-00502b20) · [`00502b40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/00502b04.md#insn-00502b40)
- 新版 [`00502b30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502b14.md#insn-00502b30) · [`00502b50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502b14.md#insn-00502b50)

~~~diff
- 00502b20 ["INT_ADD", "register:40f0:8", ["const:502b20:8", "const:4:8"]]
- 00502b20 ["CALL", null, ["callee:00c55020:8"]]
+ 00502b30 ["INT_ADD", "register:40f0:8", ["const:502b30:8", "const:4:8"]]
+ 00502b30 ["CALL", null, ["callee:00c55020:8"]]
- 00502b20 bytes 9c481d94
+ 00502b30 bytes 3c491d94
- 00502b40 ["COPY", "register:0:8", ["register:4040:8"]]
- 00502b40 ["INT_ADD", "register:40f0:8", ["const:502b40:8", "const:4:8"]]
- 00502b40 ["CALLIND", null, ["register:0:8"]]
+ 00502b50 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00502b50 ["INT_ADD", "register:40f0:8", ["const:502b50:8", "const:4:8"]]
+ 00502b50 ["CALLIND", null, ["register:0:8"]]
- 00502b40 bytes 00013fd6
+ 00502b50 bytes 00013fd6
~~~


<a id="compare-17c66fe0850da9b00ace754180c3ac84"></a>

### [`00502c84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/00502c84.md) → [`00502c94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502c94.md) _ZNK5Botan8X509_CRL11this_updateEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5aaf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aaf0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ad80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad80.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00502c8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/00502c84.md#insn-00502c8c)
- 新版 [`00502c9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502c94.md#insn-00502c9c)

~~~diff
- 00502c8c ["INT_ADD", "register:40f0:8", ["const:502c8c:8", "const:4:8"]]
- 00502c8c ["CALL", null, ["callee:00c5ad80:8"]]
+ 00502c9c ["INT_ADD", "register:40f0:8", ["const:502c9c:8", "const:4:8"]]
+ 00502c9c ["CALL", null, ["callee:00c5ad80:8"]]
- 00502c8c bytes 995f1d94
+ 00502c9c bytes 39601d94
~~~


<a id="compare-c28a3735d454f2bd420dac12ff36c3c0"></a>

### [`00502c9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/00502c9c.md) → [`00502cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502cac.md) _ZNK5Botan27Certificate_Store_In_Memory12find_crl_forERKNS_16X509_CertificateE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 10件 [`0049f78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f78c.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 10件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00502cd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/00502c9c.md#insn-00502cd8) · [`00502cf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/00502c9c.md#insn-00502cf4) · [`00502cfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/00502c9c.md#insn-00502cfc)
- 新版 [`00502ce8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502cac.md#insn-00502ce8) · [`00502d04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502cac.md#insn-00502d04) · [`00502d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502cac.md#insn-00502d0c)

~~~diff
- 00502cd8 ["INT_ADD", "register:40f0:8", ["const:502cd8:8", "const:4:8"]]
- 00502cd8 ["CALL", null, ["callee:00c5ad20:8"]]
+ 00502ce8 ["INT_ADD", "register:40f0:8", ["const:502ce8:8", "const:4:8"]]
+ 00502ce8 ["CALL", null, ["callee:00c5ad20:8"]]
- 00502cd8 bytes 6e5f1d94
+ 00502ce8 bytes 0e601d94
- 00502cf4 ["INT_ADD", "register:40f0:8", ["const:502cf4:8", "const:4:8"]]
- 00502cf4 ["CALL", null, ["callee:00c591e0:8"]]
+ 00502d04 ["INT_ADD", "register:40f0:8", ["const:502d04:8", "const:4:8"]]
+ 00502d04 ["CALL", null, ["callee:00c591e0:8"]]
- 00502cf4 bytes 97581d94
+ 00502d04 bytes 37591d94
- 00502cfc ["INT_ADD", "register:40f0:8", ["const:502cfc:8", "const:4:8"]]
- 00502cfc ["CALL", null, ["callee:00c5ad80:8"]]
+ 00502d0c ["INT_ADD", "register:40f0:8", ["const:502d0c:8", "const:4:8"]]
+ 00502d0c ["CALL", null, ["callee:00c5ad80:8"]]
- 00502cfc bytes 7d5f1d94
+ 00502d0c bytes 1d601d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-94431987394ad9780bae90ede84cbed6"></a>

### [`00502e54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/00502e54.md) → [`00502e64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502e64.md) _ZNK5Botan16X509_Certificate16authority_key_idEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5aa90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aa90.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00502e5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/00502e54.md#insn-00502e5c)
- 新版 [`00502e6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502e64.md#insn-00502e6c)

~~~diff
- 00502e5c ["INT_ADD", "register:40f0:8", ["const:502e5c:8", "const:4:8"]]
- 00502e5c ["CALL", null, ["callee:00c5ad20:8"]]
+ 00502e6c ["INT_ADD", "register:40f0:8", ["const:502e6c:8", "const:4:8"]]
+ 00502e6c ["CALL", null, ["callee:00c5ad20:8"]]
- 00502e5c bytes 0d5f1d94
+ 00502e6c bytes ad5f1d94
~~~


<a id="compare-6f1f10427016906b76868ed1066f9882"></a>

### [`00502e6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/00502e6c.md) → [`00502e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502e7c.md) _ZNK5Botan8X509_CRL16authority_key_idEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5aaf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aaf0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ad80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad80.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00502e74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/00502e6c.md#insn-00502e74)
- 新版 [`00502e84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502e7c.md#insn-00502e84)

~~~diff
- 00502e74 ["INT_ADD", "register:40f0:8", ["const:502e74:8", "const:4:8"]]
- 00502e74 ["CALL", null, ["callee:00c5ad80:8"]]
+ 00502e84 ["INT_ADD", "register:40f0:8", ["const:502e84:8", "const:4:8"]]
+ 00502e84 ["CALL", null, ["callee:00c5ad80:8"]]
- 00502e74 bytes 1f5f1d94
+ 00502e84 bytes bf5f1d94
~~~


<a id="compare-e325b442fda3eefc07bfa4a9345b71bd"></a>

### [`00502e84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/00502e84.md) → [`00502e94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502e94.md) _ZNK5Botan16X509_Certificate9issuer_dnEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5aa90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aa90.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00502e8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/00502e84.md#insn-00502e8c)
- 新版 [`00502e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502e94.md#insn-00502e9c)

~~~diff
- 00502e8c ["INT_ADD", "register:40f0:8", ["const:502e8c:8", "const:4:8"]]
- 00502e8c ["CALL", null, ["callee:00c5ad20:8"]]
+ 00502e9c ["INT_ADD", "register:40f0:8", ["const:502e9c:8", "const:4:8"]]
+ 00502e9c ["CALL", null, ["callee:00c5ad20:8"]]
- 00502e8c bytes 015f1d94
+ 00502e9c bytes a15f1d94
~~~


<a id="compare-529e2b572b4d6b638cb07bcc34e791bc"></a>

### [`00502f04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/00502f04.md) → [`00502f14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502f14.md) FUN_00502f14

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00502f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/00502f04.md#insn-00502f50) · [`00502f64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/00502f04.md#insn-00502f64) · [`00502f6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/00502f04.md#insn-00502f6c)
- 新版 [`00502f60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502f14.md#insn-00502f60) · [`00502f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502f14.md#insn-00502f74) · [`00502f7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502f14.md#insn-00502f7c)

~~~diff
- 00502f50 ["INT_ADD", "register:40f0:8", ["const:502f50:8", "const:4:8"]]
- 00502f50 ["CALL", null, ["callee:00c55020:8"]]
+ 00502f60 ["INT_ADD", "register:40f0:8", ["const:502f60:8", "const:4:8"]]
+ 00502f60 ["CALL", null, ["callee:00c55020:8"]]
- 00502f50 bytes 90471d94
+ 00502f60 bytes 30481d94
- 00502f64 ["COPY", "register:0:8", ["register:4040:8"]]
- 00502f64 ["INT_ADD", "register:40f0:8", ["const:502f64:8", "const:4:8"]]
- 00502f64 ["CALLIND", null, ["register:0:8"]]
+ 00502f74 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00502f74 ["INT_ADD", "register:40f0:8", ["const:502f74:8", "const:4:8"]]
+ 00502f74 ["CALLIND", null, ["register:0:8"]]
- 00502f64 bytes 00013fd6
+ 00502f74 bytes 00013fd6
- 00502f6c ["INT_ADD", "register:40f0:8", ["const:502f6c:8", "const:4:8"]]
- 00502f6c ["CALL", null, ["callee:00c591b0:8"]]
+ 00502f7c ["INT_ADD", "register:40f0:8", ["const:502f7c:8", "const:4:8"]]
+ 00502f7c ["CALL", null, ["callee:00c591b0:8"]]
- 00502f6c bytes ed571d94
+ 00502f7c bytes 8d581d94
~~~


<a id="compare-4348afd5020871fdecd643e60c25c09f"></a>

### [`00503220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00503/00503220.md) → [`00503230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503230.md) FUN_00503230

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0050323c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00503/00503220.md#insn-0050323c) · [`0050325c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00503/00503220.md#insn-0050325c)
- 新版 [`0050324c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503230.md#insn-0050324c) · [`0050326c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503230.md#insn-0050326c)

~~~diff
- 0050323c ["INT_ADD", "register:40f0:8", ["const:50323c:8", "const:4:8"]]
- 0050323c ["CALL", null, ["callee:00c55020:8"]]
+ 0050324c ["INT_ADD", "register:40f0:8", ["const:50324c:8", "const:4:8"]]
+ 0050324c ["CALL", null, ["callee:00c55020:8"]]
- 0050323c bytes d5461d94
+ 0050324c bytes 75471d94
- 0050325c ["COPY", "register:0:8", ["register:4040:8"]]
- 0050325c ["INT_ADD", "register:40f0:8", ["const:50325c:8", "const:4:8"]]
- 0050325c ["CALLIND", null, ["register:0:8"]]
+ 0050326c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0050326c ["INT_ADD", "register:40f0:8", ["const:50326c:8", "const:4:8"]]
+ 0050326c ["CALLIND", null, ["register:0:8"]]
- 0050325c bytes 00013fd6
+ 0050326c bytes 00013fd6
~~~


<a id="compare-37805a762d49a69713dd1f60002cf9f0"></a>

### [`00503820`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00503/00503820.md) → [`00503830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503830.md) FUN_00503830

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0050383c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00503/00503820.md#insn-0050383c) · [`0050385c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00503/00503820.md#insn-0050385c)
- 新版 [`0050384c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503830.md#insn-0050384c) · [`0050386c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503830.md#insn-0050386c)

~~~diff
- 0050383c ["INT_ADD", "register:40f0:8", ["const:50383c:8", "const:4:8"]]
- 0050383c ["CALL", null, ["callee:00c55020:8"]]
+ 0050384c ["INT_ADD", "register:40f0:8", ["const:50384c:8", "const:4:8"]]
+ 0050384c ["CALL", null, ["callee:00c55020:8"]]
- 0050383c bytes 55451d94
+ 0050384c bytes f5451d94
- 0050385c ["COPY", "register:0:8", ["register:4040:8"]]
- 0050385c ["INT_ADD", "register:40f0:8", ["const:50385c:8", "const:4:8"]]
- 0050385c ["CALLIND", null, ["register:0:8"]]
+ 0050386c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0050386c ["INT_ADD", "register:40f0:8", ["const:50386c:8", "const:4:8"]]
+ 0050386c ["CALLIND", null, ["register:0:8"]]
- 0050385c bytes 00013fd6
+ 0050386c bytes 00013fd6
~~~


<a id="compare-bb632da9db8d7f7777a511c43d937f19"></a>

### [`00503870`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00503/00503870.md) → [`00503880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503880.md) _ZN5BotaneqERKNS_9CRL_EntryES2_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ab30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5ab30.md) · 呼出先 3件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md) [`00c59a80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59a80.md) [`00c5ab40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5ab40.md)
- 新版 呼出元 1件 [`00c5adc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5adc0.md) · 呼出先 3件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c59d10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59d10.md) [`00c5add0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5add0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00503888`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00503/00503870.md#insn-00503888) · [`00503894`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00503/00503870.md#insn-00503894) · [`005038b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00503/00503870.md#insn-005038b4)
- 新版 [`00503898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503880.md#insn-00503898) · [`005038a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503880.md#insn-005038a4) · [`005038c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503880.md#insn-005038c4)

~~~diff
- 00503888 ["INT_ADD", "register:40f0:8", ["const:503888:8", "const:4:8"]]
- 00503888 ["CALL", null, ["callee:00c5add0:8"]]
+ 00503898 ["INT_ADD", "register:40f0:8", ["const:503898:8", "const:4:8"]]
+ 00503898 ["CALL", null, ["callee:00c5add0:8"]]
- 00503888 bytes ae5c1d94
+ 00503898 bytes 4e5d1d94
- 00503894 ["INT_ADD", "register:40f0:8", ["const:503894:8", "const:4:8"]]
- 00503894 ["CALL", null, ["callee:00c5add0:8"]]
+ 005038a4 ["INT_ADD", "register:40f0:8", ["const:5038a4:8", "const:4:8"]]
+ 005038a4 ["CALL", null, ["callee:00c5add0:8"]]
- 00503894 bytes ab5c1d94
+ 005038a4 bytes 4b5d1d94
- 005038b4 ["INT_ADD", "register:40f0:8", ["const:5038b4:8", "const:4:8"]]
- 005038b4 ["CALL", null, ["callee:00c59380:8"]]
+ 005038c4 ["INT_ADD", "register:40f0:8", ["const:5038c4:8", "const:4:8"]]
+ 005038c4 ["CALL", null, ["callee:00c59380:8"]]
- 005038b4 bytes 0f561d94
+ 005038c4 bytes af561d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-69e728bd727605fab8ce54fb0a1e5831"></a>

### [`00503920`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00503/00503920.md) → [`00503930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503930.md) _ZNK5Botan9CRL_Entry11expire_timeEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ab40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5ab40.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5add0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5add0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00503928`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00503/00503920.md#insn-00503928)
- 新版 [`00503938`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503930.md#insn-00503938)

~~~diff
- 00503928 ["INT_ADD", "register:40f0:8", ["const:503928:8", "const:4:8"]]
- 00503928 ["CALL", null, ["callee:00c5add0:8"]]
+ 00503938 ["INT_ADD", "register:40f0:8", ["const:503938:8", "const:4:8"]]
+ 00503938 ["CALL", null, ["callee:00c5add0:8"]]
- 00503928 bytes 865c1d94
+ 00503938 bytes 265d1d94
~~~


<a id="compare-9885cfc43aa7e0b64680aa3f0ae95299"></a>

### [`00503938`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00503/00503938.md) → [`00503948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503948.md) _ZNK5Botan9CRL_Entry11reason_codeEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ab40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5ab40.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5add0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5add0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00503940`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00503/00503938.md#insn-00503940)
- 新版 [`00503950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503948.md#insn-00503950)

~~~diff
- 00503940 ["INT_ADD", "register:40f0:8", ["const:503940:8", "const:4:8"]]
- 00503940 ["CALL", null, ["callee:00c5add0:8"]]
+ 00503950 ["INT_ADD", "register:40f0:8", ["const:503950:8", "const:4:8"]]
+ 00503950 ["CALL", null, ["callee:00c5add0:8"]]
- 00503940 bytes 805c1d94
+ 00503950 bytes 205d1d94
~~~


<a id="compare-2d7d04c84c6aec06ce119fd0a3e2ae69"></a>

### [`00503950`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00503/00503950.md) → [`00503960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503960.md) _ZN5BotanneERKNS_9CRL_EntryES2_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ab30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5ab30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5adc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5adc0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00503958`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00503/00503950.md#insn-00503958)
- 新版 [`00503968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503960.md#insn-00503968)

~~~diff
- 00503958 ["INT_ADD", "register:40f0:8", ["const:503958:8", "const:4:8"]]
- 00503958 ["CALL", null, ["callee:00c5adc0:8"]]
+ 00503968 ["INT_ADD", "register:40f0:8", ["const:503968:8", "const:4:8"]]
+ 00503968 ["CALL", null, ["callee:00c5adc0:8"]]
- 00503958 bytes 765c1d94
+ 00503968 bytes 165d1d94
~~~


<a id="compare-7764e5c27fc2ece478cfc3821b7ac2d8"></a>

### [`00503ab4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00503/00503ab4.md) → [`00503ac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503ac4.md) _ZNK5Botan9CRL_Entry10extensionsEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ab40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5ab40.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5add0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5add0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00503abc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00503/00503ab4.md#insn-00503abc)
- 新版 [`00503acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503ac4.md#insn-00503acc)

~~~diff
- 00503abc ["INT_ADD", "register:40f0:8", ["const:503abc:8", "const:4:8"]]
- 00503abc ["CALL", null, ["callee:00c5add0:8"]]
+ 00503acc ["INT_ADD", "register:40f0:8", ["const:503acc:8", "const:4:8"]]
+ 00503acc ["CALL", null, ["callee:00c5add0:8"]]
- 00503abc bytes 215c1d94
+ 00503acc bytes c15c1d94
~~~


<a id="compare-eb264b8463a0c614eaa205a6f24c0c72"></a>

### [`005040f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00504/005040f8.md) → [`00504108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/00504108.md) _ZNK5Botan10Data_StoreeqERKS0_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`005492e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00549/005492e8.md)
- 新版 呼出元 0件  · 呼出先 1件 [`005492f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/005492f8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00504144`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00504/005040f8.md#insn-00504144)
- 新版 [`00504154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/00504108.md#insn-00504154)

~~~diff
- 00504144 ["INT_ADD", "register:40f0:8", ["const:504144:8", "const:4:8"]]
- 00504144 ["CALL", null, ["callee:005492f8:8"]]
+ 00504154 ["INT_ADD", "register:40f0:8", ["const:504154:8", "const:4:8"]]
+ 00504154 ["CALL", null, ["callee:005492f8:8"]]
- 00504144 bytes 69140194
+ 00504154 bytes 69140194
~~~


<a id="compare-0535fc3675c7a544905f1f76098b83d3"></a>

### [`005041d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00504/005041d4.md) → [`005041e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/005041e4.md) _ZNK5Botan10Data_Store9has_valueERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00504240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00504/005041d4.md#insn-00504240)
- 新版 [`00504250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/005041e4.md#insn-00504250)

~~~diff
- 00504240 ["INT_ADD", "register:40f0:8", ["const:504240:8", "const:4:8"]]
- 00504240 ["CALL", null, ["callee:00c59380:8"]]
+ 00504250 ["INT_ADD", "register:40f0:8", ["const:504250:8", "const:4:8"]]
+ 00504250 ["CALL", null, ["callee:00c59380:8"]]
- 00504240 bytes ac531d94
+ 00504250 bytes 4c541d94
~~~


<a id="compare-5aafb5f7b2d17e748e6dea7e7809b0b5"></a>

### [`00504294`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00504/00504294.md) → [`005042a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/005042a4.md) _ZNK5Botan10Data_Store10search_forENSt6__ndk18functionIFbNS1_12basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES8_EEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5ab70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5ab70.md) · 呼出先 5件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`00549434`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00549/00549434.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00c5ae00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ae00.md) · 呼出先 5件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00549444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/00549444.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00504324`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00504/00504294.md#insn-00504324) · [`00504350`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00504/00504294.md#insn-00504350) · [`0050436c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00504/00504294.md#insn-0050436c)
- 新版 [`00504334`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/005042a4.md#insn-00504334) · [`00504360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/005042a4.md#insn-00504360) · [`0050437c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/005042a4.md#insn-0050437c)

~~~diff
- 00504324 ["INT_ADD", "register:40f0:8", ["const:504324:8", "const:4:8"]]
- 00504324 ["CALL", null, ["callee:0043be90:8"]]
+ 00504334 ["INT_ADD", "register:40f0:8", ["const:504334:8", "const:4:8"]]
+ 00504334 ["CALL", null, ["callee:0043be90:8"]]
- 00504324 bytes d7defc97
+ 00504334 bytes d7defc97
- 00504350 ["INT_ADD", "register:40f0:8", ["const:504350:8", "const:4:8"]]
- 00504350 ["CALL", null, ["callee:0043be90:8"]]
+ 00504360 ["INT_ADD", "register:40f0:8", ["const:504360:8", "const:4:8"]]
+ 00504360 ["CALL", null, ["callee:0043be90:8"]]
- 00504350 bytes ccdefc97
+ 00504360 bytes ccdefc97
- 0050436c ["COPY", "register:0:8", ["register:4040:8"]]
- 0050436c ["INT_ADD", "register:40f0:8", ["const:50436c:8", "const:4:8"]]
- 0050436c ["CALLIND", null, ["register:0:8"]]
+ 0050437c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0050437c ["INT_ADD", "register:40f0:8", ["const:50437c:8", "const:4:8"]]
+ 0050437c ["CALLIND", null, ["register:0:8"]]
- 0050436c bytes 00013fd6
+ 0050437c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-905901ccefab9518f8e31f0f38f48b6e"></a>

### [`00504520`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00504/00504520.md) → [`00504530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/00504530.md) _ZNK5Botan10Data_Store3getERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ab80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5ab80.md) · 呼出先 3件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`005410dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00541/005410dc.md) [`005483f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00548/005483f8.md)
- 新版 呼出元 1件 [`00c5ae10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ae10.md) · 呼出先 3件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`005410ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/005410ec.md) [`00548408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548408.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0050453c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00504/00504520.md#insn-0050453c) · [`00504594`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00504/00504520.md#insn-00504594) · [`005045a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00504/00504520.md#insn-005045a8)
- 新版 [`0050454c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/00504530.md#insn-0050454c) · [`005045a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/00504530.md#insn-005045a4) · [`005045b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/00504530.md#insn-005045b8)

~~~diff
- 0050453c ["INT_ADD", "register:40f0:8", ["const:50453c:8", "const:4:8"]]
- 0050453c ["CALL", null, ["callee:00548408:8"]]
+ 0050454c ["INT_ADD", "register:40f0:8", ["const:50454c:8", "const:4:8"]]
+ 0050454c ["CALL", null, ["callee:00548408:8"]]
- 0050453c bytes af0f0194
+ 0050454c bytes af0f0194
- 00504594 ["INT_ADD", "register:40f0:8", ["const:504594:8", "const:4:8"]]
- 00504594 ["CALL", null, ["callee:005410ec:8"]]
+ 005045a4 ["INT_ADD", "register:40f0:8", ["const:5045a4:8", "const:4:8"]]
+ 005045a4 ["CALL", null, ["callee:005410ec:8"]]
- 00504594 bytes d2f20094
+ 005045a4 bytes d2f20094
- 005045a8 ["INT_ADD", "register:40f0:8", ["const:5045a8:8", "const:4:8"]]
- 005045a8 ["CALL", null, ["callee:0043be90:8"]]
+ 005045b8 ["INT_ADD", "register:40f0:8", ["const:5045b8:8", "const:4:8"]]
+ 005045b8 ["CALL", null, ["callee:0043be90:8"]]
- 005045a8 bytes 36defc97
+ 005045b8 bytes 36defc97
~~~


<a id="compare-d02e5899f886f0253108eb718ad9ba38"></a>

### [`00504d28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00504/00504d28.md) → [`00504d38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/00504d38.md) _ZN5Botan10Data_Store3addERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEj

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`004ff500`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ff500.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59830`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59830.md)
- 新版 呼出元 0件  · 呼出先 4件 [`004ff510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff510.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59ac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59ac0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00504d58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00504/00504d28.md#insn-00504d58) · [`00504d68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00504/00504d28.md#insn-00504d68) · [`00504d78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00504/00504d28.md#insn-00504d78)
- 新版 [`00504d68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/00504d38.md#insn-00504d68) · [`00504d78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/00504d38.md#insn-00504d78) · [`00504d88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/00504d38.md#insn-00504d88)

~~~diff
- 00504d58 ["INT_ADD", "register:40f0:8", ["const:504d58:8", "const:4:8"]]
- 00504d58 ["CALL", null, ["callee:00c59ac0:8"]]
+ 00504d68 ["INT_ADD", "register:40f0:8", ["const:504d68:8", "const:4:8"]]
+ 00504d68 ["CALL", null, ["callee:00c59ac0:8"]]
- 00504d58 bytes b6521d94
+ 00504d68 bytes 56531d94
- 00504d68 ["INT_ADD", "register:40f0:8", ["const:504d68:8", "const:4:8"]]
- 00504d68 ["CALL", null, ["callee:004ff510:8"]]
+ 00504d78 ["INT_ADD", "register:40f0:8", ["const:504d78:8", "const:4:8"]]
+ 00504d78 ["CALL", null, ["callee:004ff510:8"]]
- 00504d68 bytes e6e9ff97
+ 00504d78 bytes e6e9ff97
- 00504d78 ["INT_ADD", "register:40f0:8", ["const:504d78:8", "const:4:8"]]
- 00504d78 ["CALL", null, ["callee:00c591e0:8"]]
+ 00504d88 ["INT_ADD", "register:40f0:8", ["const:504d88:8", "const:4:8"]]
+ 00504d88 ["CALL", null, ["callee:00c591e0:8"]]
- 00504d78 bytes 76501d94
+ 00504d88 bytes 16511d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-560c0cd11a213282fede81a48fd6c01b"></a>

### [`00504dd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00504/00504dd0.md) → [`00504de0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/00504de0.md) _ZN5Botan10Data_Store3addERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERKNS1_6vectorIhNS_16secure_allocatorIhEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 6件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`004ff500`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ff500.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`004ff510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff510.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00504e54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00504/00504dd0.md#insn-00504e54) · [`00504e74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00504/00504dd0.md#insn-00504e74) · [`00504ed4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00504/00504dd0.md#insn-00504ed4)
- 新版 [`00504e64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/00504de0.md#insn-00504e64) · [`00504e84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/00504de0.md#insn-00504e84) · [`00504ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/00504de0.md#insn-00504ee4)

~~~diff
- 00504e54 ["INT_ADD", "register:40f0:8", ["const:504e54:8", "const:4:8"]]
- 00504e54 ["CALL", null, ["callee:00c591c0:8"]]
+ 00504e64 ["INT_ADD", "register:40f0:8", ["const:504e64:8", "const:4:8"]]
+ 00504e64 ["CALL", null, ["callee:00c591c0:8"]]
- 00504e54 bytes 37501d94
+ 00504e64 bytes d7501d94
- 00504e74 ["INT_ADD", "register:40f0:8", ["const:504e74:8", "const:4:8"]]
- 00504e74 ["CALL", null, ["callee:00c593c0:8"]]
+ 00504e84 ["INT_ADD", "register:40f0:8", ["const:504e84:8", "const:4:8"]]
+ 00504e84 ["CALL", null, ["callee:00c593c0:8"]]
- 00504e74 bytes af501d94
+ 00504e84 bytes 4f511d94
- 00504ed4 ["INT_ADD", "register:40f0:8", ["const:504ed4:8", "const:4:8"]]
- 00504ed4 ["CALL", null, ["callee:004ff510:8"]]
+ 00504ee4 ["INT_ADD", "register:40f0:8", ["const:504ee4:8", "const:4:8"]]
+ 00504ee4 ["CALL", null, ["callee:004ff510:8"]]
- 00504ed4 bytes 8be9ff97
+ 00504ee4 bytes 8be9ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f3d9364dcc9653e7fc90417a1f69e5fb"></a>

### [`00504f60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00504/00504f60.md) → [`00504f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/00504f70.md) _ZN5Botan10Data_Store3addERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERKNS1_6vectorIhNS5_IhEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ab90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5ab90.md) · 呼出先 6件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`004ff500`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ff500.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00c5ae20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ae20.md) · 呼出先 6件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`004ff510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff510.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00504fe4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00504/00504f60.md#insn-00504fe4) · [`00505004`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00504/00504f60.md#insn-00505004) · [`00505064`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00504/00504f60.md#insn-00505064)
- 新版 [`00504ff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/00504f70.md#insn-00504ff4) · [`00505014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/00504f70.md#insn-00505014) · [`00505074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/00504f70.md#insn-00505074)

~~~diff
- 00504fe4 ["INT_ADD", "register:40f0:8", ["const:504fe4:8", "const:4:8"]]
- 00504fe4 ["CALL", null, ["callee:00c591c0:8"]]
+ 00504ff4 ["INT_ADD", "register:40f0:8", ["const:504ff4:8", "const:4:8"]]
+ 00504ff4 ["CALL", null, ["callee:00c591c0:8"]]
- 00504fe4 bytes d34f1d94
+ 00504ff4 bytes 73501d94
- 00505004 ["INT_ADD", "register:40f0:8", ["const:505004:8", "const:4:8"]]
- 00505004 ["CALL", null, ["callee:00c593c0:8"]]
+ 00505014 ["INT_ADD", "register:40f0:8", ["const:505014:8", "const:4:8"]]
+ 00505014 ["CALL", null, ["callee:00c593c0:8"]]
- 00505004 bytes 4b501d94
+ 00505014 bytes eb501d94
- 00505064 ["INT_ADD", "register:40f0:8", ["const:505064:8", "const:4:8"]]
- 00505064 ["CALL", null, ["callee:004ff510:8"]]
+ 00505074 ["INT_ADD", "register:40f0:8", ["const:505074:8", "const:4:8"]]
+ 00505074 ["CALL", null, ["callee:004ff510:8"]]
- 00505064 bytes 27e9ff97
+ 00505074 bytes 27e9ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-011b38feb883e6acd82a1bfb70b512c4"></a>

### [`005050f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00505/005050f0.md) → [`00505100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00505/00505100.md) _ZN5Botan10Data_Store3addERKNSt6__ndk18multimapINS1_12basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES8_NS1_4lessIS8_EENS6_INS1_4pai

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`0053bed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053bed0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0053bee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053bee0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0050512c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00505/005050f0.md#insn-0050512c)
- 新版 [`0050513c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00505/00505100.md#insn-0050513c)

~~~diff
- 0050512c ["INT_ADD", "register:40f0:8", ["const:50512c:8", "const:4:8"]]
- 0050512c ["CALL", null, ["callee:0053bee0:8"]]
+ 0050513c ["INT_ADD", "register:40f0:8", ["const:50513c:8", "const:4:8"]]
+ 0050513c ["CALL", null, ["callee:0053bee0:8"]]
- 0050512c bytes 69db0094
+ 0050513c bytes 69db0094
~~~


<a id="compare-ff7581b444711095afc3995db5cdf2a9"></a>

### [`00505334`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00505/00505334.md) → [`00505344`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00505/00505344.md) _ZN5Botan7X509_DN13add_attributeERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59720`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59720.md) [`00c5aba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aba0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c599b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599b0.md) [`00c5ae30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ae30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00505364`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00505/00505334.md#insn-00505364) · [`00505374`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00505/00505334.md#insn-00505374) · [`00505384`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00505/00505334.md#insn-00505384)
- 新版 [`00505374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00505/00505344.md#insn-00505374) · [`00505384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00505/00505344.md#insn-00505384) · [`00505394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00505/00505344.md#insn-00505394)

~~~diff
- 00505364 ["INT_ADD", "register:40f0:8", ["const:505364:8", "const:4:8"]]
- 00505364 ["CALL", null, ["callee:00c599b0:8"]]
+ 00505374 ["INT_ADD", "register:40f0:8", ["const:505374:8", "const:4:8"]]
+ 00505374 ["CALL", null, ["callee:00c599b0:8"]]
- 00505364 bytes ef501d94
+ 00505374 bytes 8f511d94
- 00505374 ["INT_ADD", "register:40f0:8", ["const:505374:8", "const:4:8"]]
- 00505374 ["CALL", null, ["callee:00c5ae30:8"]]
+ 00505384 ["INT_ADD", "register:40f0:8", ["const:505384:8", "const:4:8"]]
+ 00505384 ["CALL", null, ["callee:00c5ae30:8"]]
- 00505374 bytes 0b561d94
+ 00505384 bytes ab561d94
- 00505384 ["INT_ADD", "register:40f0:8", ["const:505384:8", "const:4:8"]]
- 00505384 ["CALL", null, ["callee:00c591e0:8"]]
+ 00505394 ["INT_ADD", "register:40f0:8", ["const:505394:8", "const:4:8"]]
+ 00505394 ["CALL", null, ["callee:00c591e0:8"]]
- 00505384 bytes f34e1d94
+ 00505394 bytes 934f1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f582354b3f2289d631f8c4992789c076"></a>

### [`00505634`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00505/00505634.md) → [`00505644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00505/00505644.md) FUN_00505644

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0052d870`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052d/0052d870.md) [`0052e694`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052e/0052e694.md) · 呼出先 2件 [`0046d7f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d7f0.md) [`0053b2f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053b2f0.md)
- 新版 呼出元 2件 [`0052d880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052d880.md) [`0052e6a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052e/0052e6a4.md) · 呼出先 2件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0050564c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00505/00505634.md#insn-0050564c)
- 新版 [`0050565c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00505/00505644.md#insn-0050565c)

~~~diff
- 0050564c ["INT_ADD", "register:40f0:8", ["const:50564c:8", "const:4:8"]]
- 0050564c ["CALL", null, ["callee:0053b300:8"]]
+ 0050565c ["INT_ADD", "register:40f0:8", ["const:50565c:8", "const:4:8"]]
+ 0050565c ["CALL", null, ["callee:0053b300:8"]]
- 0050564c bytes 29d70094
+ 0050565c bytes 29d70094
~~~


<a id="compare-8bb43ee6a10430d3dd3291034bb1aac3"></a>

### [`00507e14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00507/00507e14.md) → [`00507e24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00507/00507e24.md) _ZNK5Botan16X509_Certificate16subject_alt_nameEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005076cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00507/005076cc.md) · 呼出先 1件 [`00c5aa90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aa90.md)
- 新版 呼出元 1件 [`005076dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00507/005076dc.md) · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00507e1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00507/00507e14.md#insn-00507e1c)
- 新版 [`00507e2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00507/00507e24.md#insn-00507e2c)

~~~diff
- 00507e1c ["INT_ADD", "register:40f0:8", ["const:507e1c:8", "const:4:8"]]
- 00507e1c ["CALL", null, ["callee:00c5ad20:8"]]
+ 00507e2c ["INT_ADD", "register:40f0:8", ["const:507e2c:8", "const:4:8"]]
+ 00507e2c ["CALL", null, ["callee:00c5ad20:8"]]
- 00507e1c bytes 1d4b1d94
+ 00507e2c bytes bd4b1d94
~~~


<a id="compare-d4527921ccf78efc002e140d7ca9d983"></a>

### [`00508164`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00508/00508164.md) → [`00508174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00508/00508174.md) _ZNK5Botan7X509_DN13get_attributeERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ac00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5ac00.md) · 呼出先 7件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`005410dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00541/005410dc.md) [`0054b5d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0054b/0054b5d4.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00c5ae90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ae90.md) · 呼出先 7件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`005410ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/005410ec.md) [`0054b5e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054b/0054b5e4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00508198`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00508/00508164.md#insn-00508198) · [`005081a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00508/00508164.md#insn-005081a4) · [`005081b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00508/00508164.md#insn-005081b4)
- 新版 [`005081a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00508/00508174.md#insn-005081a8) · [`005081b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00508/00508174.md#insn-005081b4) · [`005081c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00508/00508174.md#insn-005081c4)

~~~diff
- 00508198 ["INT_ADD", "register:40f0:8", ["const:508198:8", "const:4:8"]]
- 00508198 ["CALL", null, ["callee:00c5aea0:8"]]
+ 005081a8 ["INT_ADD", "register:40f0:8", ["const:5081a8:8", "const:4:8"]]
+ 005081a8 ["CALL", null, ["callee:00c5aea0:8"]]
- 00508198 bytes 9e4a1d94
+ 005081a8 bytes 3e4b1d94
- 005081a4 ["INT_ADD", "register:40f0:8", ["const:5081a4:8", "const:4:8"]]
- 005081a4 ["CALL", null, ["callee:00c599b0:8"]]
+ 005081b4 ["INT_ADD", "register:40f0:8", ["const:5081b4:8", "const:4:8"]]
+ 005081b4 ["CALL", null, ["callee:00c599b0:8"]]
- 005081a4 bytes 5f451d94
+ 005081b4 bytes ff451d94
- 005081b4 ["INT_ADD", "register:40f0:8", ["const:5081b4:8", "const:4:8"]]
- 005081b4 ["CALL", null, ["callee:00c591e0:8"]]
+ 005081c4 ["INT_ADD", "register:40f0:8", ["const:5081c4:8", "const:4:8"]]
+ 005081c4 ["CALL", null, ["callee:00c591e0:8"]]
- 005081b4 bytes 67431d94
+ 005081c4 bytes 07441d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fdcf91480b8e682954d380492e3332dd"></a>

### [`00508e6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00508/00508e6c.md) → [`00508e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00508/00508e7c.md) _ZNK5Botan7X509_DN14get_attributesEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5aac0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aac0.md) · 呼出先 4件 [`0054b3cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0054b/0054b3cc.md) [`0054b4fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0054b/0054b4fc.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00c5ad50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad50.md) · 呼出先 4件 [`0054b3dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054b/0054b3dc.md) [`0054b50c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054b/0054b50c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00508eec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00508/00508e6c.md#insn-00508eec) · [`00508ef8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00508/00508e6c.md#insn-00508ef8) · [`00508f08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00508/00508e6c.md#insn-00508f08)
- 新版 [`00508efc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00508/00508e7c.md#insn-00508efc) · [`00508f08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00508/00508e7c.md#insn-00508f08) · [`00508f18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00508/00508e7c.md#insn-00508f18)

~~~diff
- 00508eec ["INT_ADD", "register:40f0:8", ["const:508eec:8", "const:4:8"]]
- 00508eec ["CALL", null, ["callee:0054b50c:8"]]
+ 00508efc ["INT_ADD", "register:40f0:8", ["const:508efc:8", "const:4:8"]]
+ 00508efc ["CALL", null, ["callee:0054b50c:8"]]
- 00508eec bytes 84090194
+ 00508efc bytes 84090194
- 00508ef8 ["INT_ADD", "register:40f0:8", ["const:508ef8:8", "const:4:8"]]
- 00508ef8 ["CALL", null, ["callee:0054b3dc:8"]]
+ 00508f08 ["INT_ADD", "register:40f0:8", ["const:508f08:8", "const:4:8"]]
+ 00508f08 ["CALL", null, ["callee:0054b3dc:8"]]
- 00508ef8 bytes 35090194
+ 00508f08 bytes 35090194
- 00508f08 ["INT_ADD", "register:40f0:8", ["const:508f08:8", "const:4:8"]]
- 00508f08 ["CALL", null, ["callee:00c591e0:8"]]
+ 00508f18 ["INT_ADD", "register:40f0:8", ["const:508f18:8", "const:4:8"]]
+ 00508f18 ["CALL", null, ["callee:00c591e0:8"]]
- 00508f08 bytes 12401d94
+ 00508f18 bytes b2401d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cea8d0befb96d4a5f3f04cf153d229d5"></a>

### [`00509064`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00509/00509064.md) → [`00509074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/00509074.md) FUN_00509074

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00509080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00509/00509064.md#insn-00509080)
- 新版 [`00509090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/00509074.md#insn-00509090)

~~~diff
- 00509080 ["INT_ADD", "register:40f0:8", ["const:509080:8", "const:4:8"]]
- 00509080 ["CALL", null, ["callee:00c591e0:8"]]
+ 00509090 ["INT_ADD", "register:40f0:8", ["const:509090:8", "const:4:8"]]
+ 00509090 ["CALL", null, ["callee:00c591e0:8"]]
- 00509080 bytes b43f1d94
+ 00509090 bytes 54401d94
~~~


<a id="compare-0ff8ab2c8b7cae155706905efd8647a2"></a>

### [`00509488`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00509/00509488.md) → [`00509498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/00509498.md) FUN_00509498

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005094a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00509/00509488.md#insn-005094a4)
- 新版 [`005094b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/00509498.md#insn-005094b4)

~~~diff
- 005094a4 ["INT_ADD", "register:40f0:8", ["const:5094a4:8", "const:4:8"]]
- 005094a4 ["CALL", null, ["callee:00c591e0:8"]]
+ 005094b4 ["INT_ADD", "register:40f0:8", ["const:5094b4:8", "const:4:8"]]
+ 005094b4 ["CALL", null, ["callee:00c591e0:8"]]
- 005094a4 bytes ab3e1d94
+ 005094b4 bytes 4b3f1d94
~~~


<a id="compare-7a73e0215f8ab495b6d40215b5820a67"></a>

### [`00509b00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00509/00509b00.md) → [`00509b10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/00509b10.md) _ZN5BotanneERKNS_7X509_DNES2_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5aab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aab0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ad40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00509b08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00509/00509b00.md#insn-00509b08)
- 新版 [`00509b18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/00509b10.md#insn-00509b18)

~~~diff
- 00509b08 ["INT_ADD", "register:40f0:8", ["const:509b08:8", "const:4:8"]]
- 00509b08 ["CALL", null, ["callee:00c5ad40:8"]]
+ 00509b18 ["INT_ADD", "register:40f0:8", ["const:509b18:8", "const:4:8"]]
+ 00509b18 ["CALL", null, ["callee:00c5ad40:8"]]
- 00509b08 bytes ea431d94
+ 00509b18 bytes 8a441d94
~~~


<a id="compare-8c3e2a1553355dae6f4b99029fab5db5"></a>

### [`00509ed8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00509/00509ed8.md) → [`00509ee8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/00509ee8.md) _ZNK5Botan4OCSP7Request13base64_encodeEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59c70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59c70.md) [`00c5ac50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5ac50.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59f00.md) [`00c5aee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aee0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00509efc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00509/00509ed8.md#insn-00509efc) · [`00509f0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00509/00509ed8.md#insn-00509f0c) · [`00509f1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00509/00509ed8.md#insn-00509f1c)
- 新版 [`00509f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/00509ee8.md#insn-00509f0c) · [`00509f1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/00509ee8.md#insn-00509f1c) · [`00509f2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/00509ee8.md#insn-00509f2c)

~~~diff
- 00509efc ["INT_ADD", "register:40f0:8", ["const:509efc:8", "const:4:8"]]
- 00509efc ["CALL", null, ["callee:00c5aee0:8"]]
+ 00509f0c ["INT_ADD", "register:40f0:8", ["const:509f0c:8", "const:4:8"]]
+ 00509f0c ["CALL", null, ["callee:00c5aee0:8"]]
- 00509efc bytes 55431d94
+ 00509f0c bytes f5431d94
- 00509f0c ["INT_ADD", "register:40f0:8", ["const:509f0c:8", "const:4:8"]]
- 00509f0c ["CALL", null, ["callee:00c59f00:8"]]
+ 00509f1c ["INT_ADD", "register:40f0:8", ["const:509f1c:8", "const:4:8"]]
+ 00509f1c ["CALL", null, ["callee:00c59f00:8"]]
- 00509f0c bytes 593f1d94
+ 00509f1c bytes f93f1d94
- 00509f1c ["INT_ADD", "register:40f0:8", ["const:509f1c:8", "const:4:8"]]
- 00509f1c ["CALL", null, ["callee:00c591e0:8"]]
+ 00509f2c ["INT_ADD", "register:40f0:8", ["const:509f2c:8", "const:4:8"]]
+ 00509f2c ["CALL", null, ["callee:00c591e0:8"]]
- 00509f1c bytes 0d3c1d94
+ 00509f2c bytes ad3c1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7f4b1ac8c0c767ca80e57142a5c77840"></a>

### [`0050b6bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0050b/0050b6bc.md) → [`0050b6cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050b/0050b6cc.md) FUN_0050b6cc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005110b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00511/005110b8.md) · 呼出先 2件 [`0053b784`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053b784.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`005110c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00511/005110c8.md) · 呼出先 2件 [`0053b794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b794.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0050b6d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0050b/0050b6bc.md#insn-0050b6d8) · [`0050b710`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0050b/0050b6bc.md#insn-0050b710)
- 新版 [`0050b6e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050b/0050b6cc.md#insn-0050b6e8) · [`0050b720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050b/0050b6cc.md#insn-0050b720)

~~~diff
- 0050b6d8 ["INT_ADD", "register:40f0:8", ["const:50b6d8:8", "const:4:8"]]
- 0050b6d8 ["CALL", null, ["callee:0053b794:8"]]
+ 0050b6e8 ["INT_ADD", "register:40f0:8", ["const:50b6e8:8", "const:4:8"]]
+ 0050b6e8 ["CALL", null, ["callee:0053b794:8"]]
- 0050b6d8 bytes 2bc00094
+ 0050b6e8 bytes 2bc00094
- 0050b710 ["INT_ADD", "register:40f0:8", ["const:50b710:8", "const:4:8"]]
- 0050b710 ["CALL", null, ["callee:00c591e0:8"]]
+ 0050b720 ["INT_ADD", "register:40f0:8", ["const:50b720:8", "const:4:8"]]
+ 0050b720 ["CALL", null, ["callee:00c591e0:8"]]
- 0050b710 bytes 10361d94
+ 0050b720 bytes b0361d94
~~~


<a id="compare-6654fb35aa16ab799d308ecb65584560"></a>

### [`0050b740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0050b/0050b740.md) → [`0050b750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050b/0050b750.md) FUN_0050b750

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0054099c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/0054099c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`005409ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/005409ac.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0050b778`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0050b/0050b740.md#insn-0050b778)
- 新版 [`0050b788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050b/0050b750.md#insn-0050b788)

~~~diff
- 0050b778 ["INT_ADD", "register:40f0:8", ["const:50b778:8", "const:4:8"]]
- 0050b778 ["CALL", null, ["callee:005409ac:8"]]
+ 0050b788 ["INT_ADD", "register:40f0:8", ["const:50b788:8", "const:4:8"]]
+ 0050b788 ["CALL", null, ["callee:005409ac:8"]]
- 0050b778 bytes 89d40094
+ 0050b788 bytes 89d40094
~~~


<a id="compare-2b3df6d6111547a555af07ac7ef394df"></a>

### [`0050b7ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0050b/0050b7ac.md) → [`0050b7bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050b/0050b7bc.md) FUN_0050b7bc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0050b7ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0050b/0050b7ac.md#insn-0050b7ec)
- 新版 [`0050b7fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050b/0050b7bc.md#insn-0050b7fc)

~~~diff
- 0050b7ec ["COPY", "register:0:8", ["register:4040:8"]]
- 0050b7ec ["INT_ADD", "register:40f0:8", ["const:50b7ec:8", "const:4:8"]]
- 0050b7ec ["CALLIND", null, ["register:0:8"]]
+ 0050b7fc ["COPY", "register:0:8", ["register:4040:8"]]
+ 0050b7fc ["INT_ADD", "register:40f0:8", ["const:50b7fc:8", "const:4:8"]]
+ 0050b7fc ["CALLIND", null, ["register:0:8"]]
- 0050b7ec bytes 00013fd6
+ 0050b7fc bytes 00013fd6
~~~


<a id="compare-d8e986e60b00b2202baa4ff5693653c0"></a>

### [`0050c338`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0050c/0050c338.md) → [`0050c348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050c/0050c348.md) _ZNK5Botan16X509_Certificate13allowed_usageENS_15Key_ConstraintsE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5aa90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aa90.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0050c34c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0050c/0050c338.md#insn-0050c34c) · [`0050c35c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0050c/0050c338.md#insn-0050c35c)
- 新版 [`0050c35c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050c/0050c348.md#insn-0050c35c) · [`0050c36c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050c/0050c348.md#insn-0050c36c)

~~~diff
- 0050c34c ["INT_ADD", "register:40f0:8", ["const:50c34c:8", "const:4:8"]]
- 0050c34c ["CALL", null, ["callee:00c5ad20:8"]]
+ 0050c35c ["INT_ADD", "register:40f0:8", ["const:50c35c:8", "const:4:8"]]
+ 0050c35c ["CALL", null, ["callee:00c5ad20:8"]]
- 0050c34c bytes d1391d94
+ 0050c35c bytes 713a1d94
- 0050c35c ["INT_ADD", "register:40f0:8", ["const:50c35c:8", "const:4:8"]]
- 0050c35c ["CALL", null, ["callee:00c5ad20:8"]]
+ 0050c36c ["INT_ADD", "register:40f0:8", ["const:50c36c:8", "const:4:8"]]
+ 0050c36c ["CALL", null, ["callee:00c5ad20:8"]]
- 0050c35c bytes cd391d94
+ 0050c36c bytes 6d3a1d94
~~~


<a id="compare-dfcd11732a946b37a83501f2eb22feda"></a>

### [`0050c380`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0050c/0050c380.md) → [`0050c390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050c/0050c390.md) _ZNK5Botan16X509_Certificate22allowed_extended_usageERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ace0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5ace0.md) · 呼出先 4件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59720`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59720.md) [`00c5aa90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aa90.md)
- 新版 呼出元 1件 [`00c5af70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5af70.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c599b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599b0.md) [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0050c3a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0050c/0050c380.md#insn-0050c3a8) · [`0050c3b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0050c/0050c380.md#insn-0050c3b0) · [`0050c424`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0050c/0050c380.md#insn-0050c424)
- 新版 [`0050c3b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050c/0050c390.md#insn-0050c3b8) · [`0050c3c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050c/0050c390.md#insn-0050c3c0) · [`0050c434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050c/0050c390.md#insn-0050c434)

~~~diff
- 0050c3a8 ["INT_ADD", "register:40f0:8", ["const:50c3a8:8", "const:4:8"]]
- 0050c3a8 ["CALL", null, ["callee:00c599b0:8"]]
+ 0050c3b8 ["INT_ADD", "register:40f0:8", ["const:50c3b8:8", "const:4:8"]]
+ 0050c3b8 ["CALL", null, ["callee:00c599b0:8"]]
- 0050c3a8 bytes de341d94
+ 0050c3b8 bytes 7e351d94
- 0050c3b0 ["INT_ADD", "register:40f0:8", ["const:50c3b0:8", "const:4:8"]]
- 0050c3b0 ["CALL", null, ["callee:00c5ad20:8"]]
+ 0050c3c0 ["INT_ADD", "register:40f0:8", ["const:50c3c0:8", "const:4:8"]]
+ 0050c3c0 ["CALL", null, ["callee:00c5ad20:8"]]
- 0050c3b0 bytes b8391d94
+ 0050c3c0 bytes 583a1d94
- 0050c424 ["INT_ADD", "register:40f0:8", ["const:50c424:8", "const:4:8"]]
- 0050c424 ["CALL", null, ["callee:00c591e0:8"]]
+ 0050c434 ["INT_ADD", "register:40f0:8", ["const:50c434:8", "const:4:8"]]
+ 0050c434 ["CALL", null, ["callee:00c591e0:8"]]
- 0050c424 bytes cb321d94
+ 0050c434 bytes 6b331d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eec7f8568126344047c7fe510991e01f"></a>

### [`0050cf6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0050c/0050cf6c.md) → [`0050cf7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050c/0050cf7c.md) _ZNK5Botan16X509_Certificate13raw_issuer_dnEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5aa90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5aa90.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0050cf74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0050c/0050cf6c.md#insn-0050cf74)
- 新版 [`0050cf84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050c/0050cf7c.md#insn-0050cf84)

~~~diff
- 0050cf74 ["INT_ADD", "register:40f0:8", ["const:50cf74:8", "const:4:8"]]
- 0050cf74 ["CALL", null, ["callee:00c5ad20:8"]]
+ 0050cf84 ["INT_ADD", "register:40f0:8", ["const:50cf84:8", "const:4:8"]]
+ 0050cf84 ["CALL", null, ["callee:00c5ad20:8"]]
- 0050cf74 bytes c7361d94
+ 0050cf84 bytes 67371d94
~~~


<a id="compare-e274ba93a04557111530bffed79fbcf8"></a>

### [`0050cf84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0050c/0050cf84.md) → [`0050cf94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050c/0050cf94.md) _ZNK5Botan4OCSP6CertID11encode_intoERNS_11DER_EncoderE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c59750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59750.md) [`00c59770`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59770.md) [`00c598c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c598c0.md) [`00c59bb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59bb0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c599e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599e0.md) [`00c59a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59a00.md) [`00c59b50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59b50.md) [`00c59e40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59e40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0050cfa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0050c/0050cf84.md#insn-0050cfa4) · [`0050cfb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0050c/0050cf84.md#insn-0050cfb8) · [`0050cfd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0050c/0050cf84.md#insn-0050cfd0)
- 新版 [`0050cfb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050c/0050cf94.md#insn-0050cfb4) · [`0050cfc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050c/0050cf94.md#insn-0050cfc8) · [`0050cfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050c/0050cf94.md#insn-0050cfe0)

~~~diff
- 0050cfa4 ["INT_ADD", "register:40f0:8", ["const:50cfa4:8", "const:4:8"]]
- 0050cfa4 ["CALL", null, ["callee:00c599e0:8"]]
+ 0050cfb4 ["INT_ADD", "register:40f0:8", ["const:50cfb4:8", "const:4:8"]]
+ 0050cfb4 ["CALL", null, ["callee:00c599e0:8"]]
- 0050cfa4 bytes eb311d94
+ 0050cfb4 bytes 8b321d94
- 0050cfb8 ["COPY", "register:0:8", ["register:4040:8"]]
- 0050cfb8 ["INT_ADD", "register:40f0:8", ["const:50cfb8:8", "const:4:8"]]
- 0050cfb8 ["CALLIND", null, ["register:0:8"]]
+ 0050cfc8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0050cfc8 ["INT_ADD", "register:40f0:8", ["const:50cfc8:8", "const:4:8"]]
+ 0050cfc8 ["CALLIND", null, ["register:0:8"]]
- 0050cfb8 bytes 00013fd6
+ 0050cfc8 bytes 00013fd6
- 0050cfd0 ["INT_ADD", "register:40f0:8", ["const:50cfd0:8", "const:4:8"]]
- 0050cfd0 ["CALL", null, ["callee:00c59b50:8"]]
+ 0050cfe0 ["INT_ADD", "register:40f0:8", ["const:50cfe0:8", "const:4:8"]]
+ 0050cfe0 ["CALL", null, ["callee:00c59b50:8"]]
- 0050cfd0 bytes 3c321d94
+ 0050cfe0 bytes dc321d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e2a05d4272d1334ef52205a58b9f7d14"></a>

### [`0050e0b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0050e/0050e0b0.md) → [`0050e0c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050e/0050e0c0.md) FUN_0050e0c0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0050e0cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0050e/0050e0b0.md#insn-0050e0cc) · [`0050e0ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0050e/0050e0b0.md#insn-0050e0ec)
- 新版 [`0050e0dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050e/0050e0c0.md#insn-0050e0dc) · [`0050e0fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050e/0050e0c0.md#insn-0050e0fc)

~~~diff
- 0050e0cc ["INT_ADD", "register:40f0:8", ["const:50e0cc:8", "const:4:8"]]
- 0050e0cc ["CALL", null, ["callee:00c55020:8"]]
+ 0050e0dc ["INT_ADD", "register:40f0:8", ["const:50e0dc:8", "const:4:8"]]
+ 0050e0dc ["CALL", null, ["callee:00c55020:8"]]
- 0050e0cc bytes 311b1d94
+ 0050e0dc bytes d11b1d94
- 0050e0ec ["COPY", "register:0:8", ["register:4040:8"]]
- 0050e0ec ["INT_ADD", "register:40f0:8", ["const:50e0ec:8", "const:4:8"]]
- 0050e0ec ["CALLIND", null, ["register:0:8"]]
+ 0050e0fc ["COPY", "register:0:8", ["register:4040:8"]]
+ 0050e0fc ["INT_ADD", "register:40f0:8", ["const:50e0fc:8", "const:4:8"]]
+ 0050e0fc ["CALLIND", null, ["register:0:8"]]
- 0050e0ec bytes 00013fd6
+ 0050e0fc bytes 00013fd6
~~~


<a id="compare-505a930a120d24f902cc6f371d9038f4"></a>

### [`0050f3cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0050f/0050f3cc.md) → [`0050f3dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f3dc.md) FUN_0050f3dc

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0054a78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0054a/0054a78c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0054a79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a79c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0050f3e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0050f/0050f3cc.md#insn-0050f3e8)
- 新版 [`0050f3f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f3dc.md#insn-0050f3f8)

~~~diff
- 0050f3e8 ["INT_ADD", "register:40f0:8", ["const:50f3e8:8", "const:4:8"]]
- 0050f3e8 ["CALL", null, ["callee:0054a79c:8"]]
+ 0050f3f8 ["INT_ADD", "register:40f0:8", ["const:50f3f8:8", "const:4:8"]]
+ 0050f3f8 ["CALL", null, ["callee:0054a79c:8"]]
- 0050f3e8 bytes e9ec0094
+ 0050f3f8 bytes e9ec0094
~~~


<a id="compare-347e763b168e5ed2af616f6ef004af57"></a>

### [`0050f504`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0050f/0050f504.md) → [`0050f514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f514.md) _ZNK5Botan14PKCS10_Request18challenge_passwordEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00c5ad60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5ad60.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c5aff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aff0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0050f514`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0050f/0050f504.md#insn-0050f514)
- 新版 [`0050f524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f514.md#insn-0050f524)

~~~diff
- 0050f514 ["INT_ADD", "register:40f0:8", ["const:50f514:8", "const:4:8"]]
- 0050f514 ["CALL", null, ["callee:00c5aff0:8"]]
+ 0050f524 ["INT_ADD", "register:40f0:8", ["const:50f524:8", "const:4:8"]]
+ 0050f524 ["CALL", null, ["callee:00c5aff0:8"]]
- 0050f514 bytes 132e1d94
+ 0050f524 bytes b32e1d94
~~~


<a id="compare-311860d22dc1377a248bdaec06f712b7"></a>

### [`0050f558`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0050f/0050f558.md) → [`0050f568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f568.md) _ZNK5Botan14PKCS10_Request14raw_public_keyEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ad60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5ad60.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5aff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aff0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0050f560`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0050f/0050f558.md#insn-0050f560)
- 新版 [`0050f570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f568.md#insn-0050f570)

~~~diff
- 0050f560 ["INT_ADD", "register:40f0:8", ["const:50f560:8", "const:4:8"]]
- 0050f560 ["CALL", null, ["callee:00c5aff0:8"]]
+ 0050f570 ["INT_ADD", "register:40f0:8", ["const:50f570:8", "const:4:8"]]
+ 0050f570 ["CALL", null, ["callee:00c5aff0:8"]]
- 0050f560 bytes 002e1d94
+ 0050f570 bytes a02e1d94
~~~


<a id="compare-663c80769004cef2527ff08d188ee307"></a>

### [`0050f570`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0050f/0050f570.md) → [`0050f580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f580.md) _ZNK5Botan14PKCS10_Request16subject_alt_nameEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ad60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5ad60.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5aff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aff0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0050f578`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0050f/0050f570.md#insn-0050f578)
- 新版 [`0050f588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f580.md#insn-0050f588)

~~~diff
- 0050f578 ["INT_ADD", "register:40f0:8", ["const:50f578:8", "const:4:8"]]
- 0050f578 ["CALL", null, ["callee:00c5aff0:8"]]
+ 0050f588 ["INT_ADD", "register:40f0:8", ["const:50f588:8", "const:4:8"]]
+ 0050f588 ["CALL", null, ["callee:00c5aff0:8"]]
- 0050f578 bytes fa2d1d94
+ 0050f588 bytes 9a2e1d94
~~~


<a id="compare-d6a836aff122ea70cf80ffed3a376c44"></a>

### [`0050f588`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0050f/0050f588.md) → [`0050f598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f598.md) _ZNK5Botan14PKCS10_Request10extensionsEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ad60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5ad60.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5aff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aff0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0050f590`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0050f/0050f588.md#insn-0050f590)
- 新版 [`0050f5a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f598.md#insn-0050f5a0)

~~~diff
- 0050f590 ["INT_ADD", "register:40f0:8", ["const:50f590:8", "const:4:8"]]
- 0050f590 ["CALL", null, ["callee:00c5aff0:8"]]
+ 0050f5a0 ["INT_ADD", "register:40f0:8", ["const:50f5a0:8", "const:4:8"]]
+ 0050f5a0 ["CALL", null, ["callee:00c5aff0:8"]]
- 0050f590 bytes f42d1d94
+ 0050f5a0 bytes 942e1d94
~~~


