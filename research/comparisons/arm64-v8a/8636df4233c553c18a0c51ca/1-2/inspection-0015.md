# v16.0.3 → v16.0.4 · 要調査の変更候補 (15)

[一覧の目次](README.md)

<a id="compare-4b3ef3de71413ebf6126aa3627b94584"></a>

### [`00588ca8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588ca8.md) → [`00588cb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588cb8.md) FUN_00588cb8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00588cd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588ca8.md#insn-00588cd4) · [`00588d04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588ca8.md#insn-00588d04)
- 新版 [`00588ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588cb8.md#insn-00588ce4) · [`00588d14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588cb8.md#insn-00588d14)

~~~diff
- 00588cd4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00588cd4 ["INT_ADD", "register:40f0:8", ["const:588cd4:8", "const:4:8"]]
- 00588cd4 ["CALLIND", null, ["register:0:8"]]
+ 00588ce4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00588ce4 ["INT_ADD", "register:40f0:8", ["const:588ce4:8", "const:4:8"]]
+ 00588ce4 ["CALLIND", null, ["register:0:8"]]
- 00588cd4 bytes 00013fd6
+ 00588ce4 bytes 00013fd6
- 00588d04 ["COPY", "register:0:8", ["register:4040:8"]]
- 00588d04 ["INT_ADD", "register:40f0:8", ["const:588d04:8", "const:4:8"]]
- 00588d04 ["CALLIND", null, ["register:0:8"]]
+ 00588d14 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00588d14 ["INT_ADD", "register:40f0:8", ["const:588d14:8", "const:4:8"]]
+ 00588d14 ["CALLIND", null, ["register:0:8"]]
- 00588d04 bytes 00013fd6
+ 00588d14 bytes 00013fd6
~~~


<a id="compare-2f30f1418b6140dae8ddbefce941c14f"></a>

### [`00588d58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588d58.md) → [`00588d68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588d68.md) FUN_00588d68

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00588d70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588d58.md#insn-00588d70)
- 新版 [`00588d80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588d68.md#insn-00588d80)

~~~diff
- 00588d70 ["COPY", "register:0:8", ["register:4040:8"]]
- 00588d70 ["INT_ADD", "register:40f0:8", ["const:588d70:8", "const:4:8"]]
- 00588d70 ["CALLIND", null, ["register:0:8"]]
+ 00588d80 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00588d80 ["INT_ADD", "register:40f0:8", ["const:588d80:8", "const:4:8"]]
+ 00588d80 ["CALLIND", null, ["register:0:8"]]
- 00588d70 bytes 00013fd6
+ 00588d80 bytes 00013fd6
~~~


<a id="compare-b8937dde1fd5c1ca5d91f1a9c02f9d20"></a>

### [`00588da8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588da8.md) → [`00588db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588db8.md) FUN_00588db8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00588dd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588da8.md#insn-00588dd4) · [`00588e04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588da8.md#insn-00588e04)
- 新版 [`00588de4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588db8.md#insn-00588de4) · [`00588e14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588db8.md#insn-00588e14)

~~~diff
- 00588dd4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00588dd4 ["INT_ADD", "register:40f0:8", ["const:588dd4:8", "const:4:8"]]
- 00588dd4 ["CALLIND", null, ["register:0:8"]]
+ 00588de4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00588de4 ["INT_ADD", "register:40f0:8", ["const:588de4:8", "const:4:8"]]
+ 00588de4 ["CALLIND", null, ["register:0:8"]]
- 00588dd4 bytes 00013fd6
+ 00588de4 bytes 00013fd6
- 00588e04 ["COPY", "register:0:8", ["register:4040:8"]]
- 00588e04 ["INT_ADD", "register:40f0:8", ["const:588e04:8", "const:4:8"]]
- 00588e04 ["CALLIND", null, ["register:0:8"]]
+ 00588e14 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00588e14 ["INT_ADD", "register:40f0:8", ["const:588e14:8", "const:4:8"]]
+ 00588e14 ["CALLIND", null, ["register:0:8"]]
- 00588e04 bytes 00013fd6
+ 00588e14 bytes 00013fd6
~~~


<a id="compare-d87da06e84ac3a78ff6dc225f04af73c"></a>

### [`00588e58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588e58.md) → [`00588e68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588e68.md) FUN_00588e68

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00597960`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597960.md) · 呼出先 5件 [`00550f04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00550/00550f04.md) [`00588f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588f20.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00597970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597970.md) · 呼出先 5件 [`00550f14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550f14.md) [`00588f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588f30.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00588e80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588e58.md#insn-00588e80) · [`00588e94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588e58.md#insn-00588e94) · [`00588eb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588e58.md#insn-00588eb8)
- 新版 [`00588e90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588e68.md#insn-00588e90) · [`00588ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588e68.md#insn-00588ea4) · [`00588ec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588e68.md#insn-00588ec8)

~~~diff
- 00588e80 ["INT_ADD", "register:40f0:8", ["const:588e80:8", "const:4:8"]]
- 00588e80 ["CALL", null, ["callee:00550f14:8"]]
+ 00588e90 ["INT_ADD", "register:40f0:8", ["const:588e90:8", "const:4:8"]]
+ 00588e90 ["CALL", null, ["callee:00550f14:8"]]
- 00588e80 bytes 2120ff97
+ 00588e90 bytes 2120ff97
- 00588e94 ["INT_ADD", "register:40f0:8", ["const:588e94:8", "const:4:8"]]
- 00588e94 ["CALL", null, ["callee:00588f30:8"]]
+ 00588ea4 ["INT_ADD", "register:40f0:8", ["const:588ea4:8", "const:4:8"]]
+ 00588ea4 ["CALL", null, ["callee:00588f30:8"]]
- 00588e94 bytes 23000094
+ 00588ea4 bytes 23000094
- 00588eb8 ["INT_ADD", "register:40f0:8", ["const:588eb8:8", "const:4:8"]]
- 00588eb8 ["CALL", null, ["callee:00c55020:8"]]
+ 00588ec8 ["INT_ADD", "register:40f0:8", ["const:588ec8:8", "const:4:8"]]
+ 00588ec8 ["CALL", null, ["callee:00c55020:8"]]
- 00588eb8 bytes b62f1b94
+ 00588ec8 bytes 56301b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ff7dcd2720c5b3f9b45409d974e9a3ee"></a>

### [`0058904c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/0058904c.md) → [`0058905c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/0058905c.md) FUN_0058905c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`00588958`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588958.md) [`0058b490`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b490.md) [`0058b510`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b510.md) [`00595388`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00595/00595388.md) · 呼出先 4件 [`0049f78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f78c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 4件 [`00588968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588968.md) [`0058b4a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b4a0.md) [`0058b520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b520.md) [`00595398`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/00595398.md) · 呼出先 4件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005890e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/0058904c.md#insn-005890e0) · [`0058910c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/0058904c.md#insn-0058910c) · [`00589120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/0058904c.md#insn-00589120)
- 新版 [`005890f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/0058905c.md#insn-005890f0) · [`0058911c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/0058905c.md#insn-0058911c) · [`00589130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/0058905c.md#insn-00589130)

~~~diff
- 005890e0 ["INT_ADD", "register:40f0:8", ["const:5890e0:8", "const:4:8"]]
- 005890e0 ["CALL", null, ["callee:00c591c0:8"]]
+ 005890f0 ["INT_ADD", "register:40f0:8", ["const:5890f0:8", "const:4:8"]]
+ 005890f0 ["CALL", null, ["callee:00c591c0:8"]]
- 005890e0 bytes 943f1b94
+ 005890f0 bytes 34401b94
- 0058910c ["INT_ADD", "register:40f0:8", ["const:58910c:8", "const:4:8"]]
- 0058910c ["CALL", null, ["callee:00c59330:8"]]
+ 0058911c ["INT_ADD", "register:40f0:8", ["const:58911c:8", "const:4:8"]]
+ 0058911c ["CALL", null, ["callee:00c59330:8"]]
- 0058910c bytes e53f1b94
+ 0058911c bytes 85401b94
- 00589120 ["INT_ADD", "register:40f0:8", ["const:589120:8", "const:4:8"]]
- 00589120 ["CALL", null, ["callee:00c591e0:8"]]
+ 00589130 ["INT_ADD", "register:40f0:8", ["const:589130:8", "const:4:8"]]
+ 00589130 ["CALL", null, ["callee:00c591e0:8"]]
- 00589120 bytes 8c3f1b94
+ 00589130 bytes 2c401b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8e1765343241971ab99d960e205e19a5"></a>

### [`00589a54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589a54.md) → [`00589a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589a64.md) FUN_00589a64

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 33件 [`005894f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894f0.md) [`00b423c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b42/00b423c4.md) [`00b429f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b42/00b429f0.md) [`00b42af4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b42/00b42af4.md) [`00b42fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b42/00b42fe0.md) · 呼出先 1件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 33件 [`00589500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589500.md) [`00b42648`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b42/00b42648.md) [`00b42c74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b42/00b42c74.md) [`00b42d78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b42/00b42d78.md) [`00b43264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b43/00b43264.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00589ac8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589a54.md#insn-00589ac8) · [`00589aec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589a54.md#insn-00589aec)
- 新版 [`00589ad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589a64.md#insn-00589ad8) · [`00589afc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589a64.md#insn-00589afc)

~~~diff
- 00589ac8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00589ac8 ["INT_ADD", "register:40f0:8", ["const:589ac8:8", "const:4:8"]]
- 00589ac8 ["CALLIND", null, ["register:0:8"]]
+ 00589ad8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00589ad8 ["INT_ADD", "register:40f0:8", ["const:589ad8:8", "const:4:8"]]
+ 00589ad8 ["CALLIND", null, ["register:0:8"]]
- 00589ac8 bytes 00013fd6
+ 00589ad8 bytes 00013fd6
- 00589aec ["INT_ADD", "register:40f0:8", ["const:589aec:8", "const:4:8"]]
- 00589aec ["CALL", null, ["callee:00c59210:8"]]
+ 00589afc ["INT_ADD", "register:40f0:8", ["const:589afc:8", "const:4:8"]]
+ 00589afc ["CALL", null, ["callee:00c59210:8"]]
- 00589aec bytes 253d1b94
+ 00589afc bytes c53d1b94
~~~


<a id="compare-c77a99de14bffeb47d9069c596a99d1e"></a>

### [`00589bc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589bc0.md) → [`00589bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bd0.md) FUN_00589bd0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0058d4d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058d/0058d4d0.md) · 呼出先 1件 [`0058922c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/0058922c.md)
- 新版 呼出元 1件 [`0058d4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058d4e0.md) · 呼出先 1件 [`0058923c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/0058923c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00589bd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589bc0.md#insn-00589bd8)
- 新版 [`00589be8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bd0.md#insn-00589be8)

~~~diff
- 00589bd8 ["INT_ADD", "register:40f0:8", ["const:589bd8:8", "const:4:8"]]
- 00589bd8 ["CALL", null, ["callee:0058923c:8"]]
+ 00589be8 ["INT_ADD", "register:40f0:8", ["const:589be8:8", "const:4:8"]]
+ 00589be8 ["CALL", null, ["callee:0058923c:8"]]
- 00589bd8 bytes 95fdff97
+ 00589be8 bytes 95fdff97
~~~


<a id="compare-1d39b7d8f5a1cf7a916f2e666f5e28e2"></a>

### [`00589bec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589bec.md) → [`00589bfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bfc.md) FUN_00589bfc

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00589c08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589bec.md#insn-00589c08)
- 新版 [`00589c18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bfc.md#insn-00589c18)

~~~diff
- 00589c08 ["INT_ADD", "register:40f0:8", ["const:589c08:8", "const:4:8"]]
- 00589c08 ["CALL", null, ["callee:00c591e0:8"]]
+ 00589c18 ["INT_ADD", "register:40f0:8", ["const:589c18:8", "const:4:8"]]
+ 00589c18 ["CALL", null, ["callee:00c591e0:8"]]
- 00589c08 bytes d23c1b94
+ 00589c18 bytes 723d1b94
~~~


<a id="compare-ac4ebd4c32229a87efee831cb02f2d6e"></a>

### [`00589cb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589cb4.md) → [`00589cc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589cc4.md) FUN_00589cc4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 33件 [`0043b788`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043b788.md) [`0043b91c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043b91c.md) [`0043ba34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043ba34.md) [`00497a04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497a04.md) [`00573ec0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00573/00573ec0.md) · 呼出先 6件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 33件 [`0043b798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b798.md) [`0043b92c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b92c.md) [`0043ba44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043ba44.md) [`00497a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497a14.md) [`00573ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00573/00573ed0.md) · 呼出先 6件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00589cf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589cb4.md#insn-00589cf8) · [`00589d14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589cb4.md#insn-00589d14) · [`00589d1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589cb4.md#insn-00589d1c)
- 新版 [`00589d08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589cc4.md#insn-00589d08) · [`00589d24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589cc4.md#insn-00589d24) · [`00589d2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589cc4.md#insn-00589d2c)

~~~diff
- 00589cf8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00589cf8 ["INT_ADD", "register:40f0:8", ["const:589cf8:8", "const:4:8"]]
- 00589cf8 ["CALLIND", null, ["register:0:8"]]
+ 00589d08 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00589d08 ["INT_ADD", "register:40f0:8", ["const:589d08:8", "const:4:8"]]
+ 00589d08 ["CALLIND", null, ["register:0:8"]]
- 00589cf8 bytes 00013fd6
+ 00589d08 bytes 00013fd6
- 00589d14 ["COPY", "register:0:8", ["register:4040:8"]]
- 00589d14 ["INT_ADD", "register:40f0:8", ["const:589d14:8", "const:4:8"]]
- 00589d14 ["CALLIND", null, ["register:0:8"]]
+ 00589d24 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00589d24 ["INT_ADD", "register:40f0:8", ["const:589d24:8", "const:4:8"]]
+ 00589d24 ["CALLIND", null, ["register:0:8"]]
- 00589d14 bytes 00013fd6
+ 00589d24 bytes 00013fd6
- 00589d1c ["INT_ADD", "register:40f0:8", ["const:589d1c:8", "const:4:8"]]
- 00589d1c ["CALL", null, ["callee:00c59310:8"]]
+ 00589d2c ["INT_ADD", "register:40f0:8", ["const:589d2c:8", "const:4:8"]]
+ 00589d2c ["CALL", null, ["callee:00c59310:8"]]
- 00589d1c bytes d93c1b94
+ 00589d2c bytes 793d1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-14683e62bf4918ec302aaedae1e9f943"></a>

### [`0058a3a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058a3a8.md) → [`0058a3b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a3b8.md) FUN_0058a3b8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0058a268`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058a268.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0058a278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a278.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058a3b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058a3a8.md#insn-0058a3b8)
- 新版 [`0058a3c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a3b8.md#insn-0058a3c8)

~~~diff
- 0058a3b8 ["INT_ADD", "register:40f0:8", ["const:58a3b8:8", "const:4:8"]]
- 0058a3b8 ["CALL", null, ["callee:0058a278:8"]]
+ 0058a3c8 ["INT_ADD", "register:40f0:8", ["const:58a3c8:8", "const:4:8"]]
+ 0058a3c8 ["CALL", null, ["callee:0058a278:8"]]
- 0058a3b8 bytes acffff97
+ 0058a3c8 bytes acffff97
~~~


<a id="compare-b3a40f4c7c17534883d7839401351db9"></a>

### [`0058aa04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058aa04.md) → [`0058aa14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058aa14.md) FUN_0058aa14

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 5件 [`005727c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/005727c0.md) [`0057921c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00579/0057921c.md) [`0057b4c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057b/0057b4c4.md) [`00583c0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/00583c0c.md) [`0058450c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00584/0058450c.md) · 呼出先 0件 
- 新版 呼出元 5件 [`005727d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/005727d0.md) [`0057922c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00579/0057922c.md) [`0057b4d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057b4d4.md) [`00583c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583c1c.md) [`0058451c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/0058451c.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058aa3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058aa04.md#insn-0058aa3c) · [`0058aa5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058aa04.md#insn-0058aa5c)
- 新版 [`0058aa4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058aa14.md#insn-0058aa4c) · [`0058aa6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058aa14.md#insn-0058aa6c)

~~~diff
- 0058aa3c ["COPY", "register:0:8", ["register:4040:8"]]
- 0058aa3c ["INT_ADD", "register:40f0:8", ["const:58aa3c:8", "const:4:8"]]
- 0058aa3c ["CALLIND", null, ["register:0:8"]]
+ 0058aa4c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058aa4c ["INT_ADD", "register:40f0:8", ["const:58aa4c:8", "const:4:8"]]
+ 0058aa4c ["CALLIND", null, ["register:0:8"]]
- 0058aa3c bytes 00013fd6
+ 0058aa4c bytes 00013fd6
- 0058aa5c ["COPY", "register:0:8", ["register:4040:8"]]
- 0058aa5c ["INT_ADD", "register:40f0:8", ["const:58aa5c:8", "const:4:8"]]
- 0058aa5c ["CALLIND", null, ["register:0:8"]]
+ 0058aa6c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058aa6c ["INT_ADD", "register:40f0:8", ["const:58aa6c:8", "const:4:8"]]
+ 0058aa6c ["CALLIND", null, ["register:0:8"]]
- 0058aa5c bytes 00013fd6
+ 0058aa6c bytes 00013fd6
~~~


<a id="compare-0fdc57366a6890e7e00dcce49e72e7f7"></a>

### [`0058aa80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058aa80.md) → [`0058aa90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058aa90.md) FUN_0058aa90

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`00572fc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/00572fc8.md) [`005741e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/005741e0.md) [`00574440`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574440.md) · 呼出先 1件 [`00589cb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589cb4.md)
- 新版 呼出元 3件 [`00572fd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572fd8.md) [`005741f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/005741f0.md) [`00574450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574450.md) · 呼出先 1件 [`00589cc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589cc4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058aaa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058aa80.md#insn-0058aaa8) · [`0058aabc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058aa80.md#insn-0058aabc) · [`0058aad4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058aa80.md#insn-0058aad4)
- 新版 [`0058aab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058aa90.md#insn-0058aab8) · [`0058aacc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058aa90.md#insn-0058aacc) · [`0058aae4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058aa90.md#insn-0058aae4)

~~~diff
- 0058aaa8 ["COPY", "register:0:8", ["register:4048:8"]]
- 0058aaa8 ["INT_ADD", "register:40f0:8", ["const:58aaa8:8", "const:4:8"]]
- 0058aaa8 ["CALLIND", null, ["register:0:8"]]
+ 0058aab8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0058aab8 ["INT_ADD", "register:40f0:8", ["const:58aab8:8", "const:4:8"]]
+ 0058aab8 ["CALLIND", null, ["register:0:8"]]
- 0058aaa8 bytes 20013fd6
+ 0058aab8 bytes 20013fd6
- 0058aabc ["COPY", "register:0:8", ["register:4040:8"]]
- 0058aabc ["INT_ADD", "register:40f0:8", ["const:58aabc:8", "const:4:8"]]
- 0058aabc ["CALLIND", null, ["register:0:8"]]
+ 0058aacc ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058aacc ["INT_ADD", "register:40f0:8", ["const:58aacc:8", "const:4:8"]]
+ 0058aacc ["CALLIND", null, ["register:0:8"]]
- 0058aabc bytes 00013fd6
+ 0058aacc bytes 00013fd6
- 0058aad4 ["COPY", "register:0:8", ["register:4040:8"]]
- 0058aad4 ["INT_ADD", "register:40f0:8", ["const:58aad4:8", "const:4:8"]]
- 0058aad4 ["CALLIND", null, ["register:0:8"]]
+ 0058aae4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058aae4 ["INT_ADD", "register:40f0:8", ["const:58aae4:8", "const:4:8"]]
+ 0058aae4 ["CALLIND", null, ["register:0:8"]]
- 0058aad4 bytes 00013fd6
+ 0058aae4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-187181568028deaef6b20357bb986a1a"></a>

### [`0058acac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058acac.md) → [`0058acbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058acbc.md) FUN_0058acbc

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 8件 [`0058922c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/0058922c.md) [`00589b54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589b54.md) [`0058a614`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058a614.md) [`0058ab84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058ab84.md) [`0058abd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058abd0.md) · 呼出先 2件 [`0058acac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058acac.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 8件 [`0058923c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/0058923c.md) [`00589b64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589b64.md) [`0058a624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a624.md) [`0058ab94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ab94.md) [`0058abe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058abe0.md) · 呼出先 2件 [`0058acbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058acbc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058acc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058acac.md#insn-0058acc8) · [`0058acd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058acac.md#insn-0058acd4) · [`0058ace4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058acac.md#insn-0058ace4)
- 新版 [`0058acd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058acbc.md#insn-0058acd8) · [`0058ace4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058acbc.md#insn-0058ace4) · [`0058acf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058acbc.md#insn-0058acf4)

~~~diff
- 0058acc8 ["INT_ADD", "register:40f0:8", ["const:58acc8:8", "const:4:8"]]
- 0058acc8 ["CALL", null, ["local:b0:8"]]
+ 0058acd8 ["INT_ADD", "register:40f0:8", ["const:58acd8:8", "const:4:8"]]
+ 0058acd8 ["CALL", null, ["local:b0:8"]]
- 0058acc8 bytes f9ffff97
+ 0058acd8 bytes f9ffff97
- 0058acd4 ["INT_ADD", "register:40f0:8", ["const:58acd4:8", "const:4:8"]]
- 0058acd4 ["CALL", null, ["local:b0:8"]]
+ 0058ace4 ["INT_ADD", "register:40f0:8", ["const:58ace4:8", "const:4:8"]]
+ 0058ace4 ["CALL", null, ["local:b0:8"]]
- 0058acd4 bytes f6ffff97
+ 0058ace4 bytes f6ffff97
- 0058ace4 ["INT_ADD", "register:40f0:8", ["const:58ace4:8", "const:4:8"]]
- 0058ace4 ["CALL", null, ["callee:00c591e0:8"]]
+ 0058acf4 ["INT_ADD", "register:40f0:8", ["const:58acf4:8", "const:4:8"]]
+ 0058acf4 ["CALL", null, ["callee:00c591e0:8"]]
- 0058ace4 bytes 9b381b94
+ 0058acf4 bytes 3b391b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-902366b76a4f4dd606417f2f481a1780"></a>

### [`0058ad0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058ad0c.md) → [`0058ad1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ad1c.md) FUN_0058ad1c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md) [`0058ae34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058ae34.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 2件 [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) [`0058ae44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ae44.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058ad70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058ad0c.md#insn-0058ad70) · [`0058ada0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058ad0c.md#insn-0058ada0) · [`0058ae04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058ad0c.md#insn-0058ae04)
- 新版 [`0058ad80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ad1c.md#insn-0058ad80) · [`0058adb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ad1c.md#insn-0058adb0) · [`0058ae14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ad1c.md#insn-0058ae14)

~~~diff
- 0058ad70 ["INT_ADD", "register:40f0:8", ["const:58ad70:8", "const:4:8"]]
- 0058ad70 ["CALL", null, ["callee:00c59380:8"]]
+ 0058ad80 ["INT_ADD", "register:40f0:8", ["const:58ad80:8", "const:4:8"]]
+ 0058ad80 ["CALL", null, ["callee:00c59380:8"]]
- 0058ad70 bytes e0381b94
+ 0058ad80 bytes 80391b94
- 0058ada0 ["INT_ADD", "register:40f0:8", ["const:58ada0:8", "const:4:8"]]
- 0058ada0 ["CALL", null, ["callee:00c59380:8"]]
+ 0058adb0 ["INT_ADD", "register:40f0:8", ["const:58adb0:8", "const:4:8"]]
+ 0058adb0 ["CALL", null, ["callee:00c59380:8"]]
- 0058ada0 bytes d4381b94
+ 0058adb0 bytes 74391b94
- 0058ae04 ["INT_ADD", "register:40f0:8", ["const:58ae04:8", "const:4:8"]]
- 0058ae04 ["CALL", null, ["callee:00c59380:8"]]
+ 0058ae14 ["INT_ADD", "register:40f0:8", ["const:58ae14:8", "const:4:8"]]
+ 0058ae14 ["CALL", null, ["callee:00c59380:8"]]
- 0058ae04 bytes bb381b94
+ 0058ae14 bytes 5b391b94
~~~


<a id="compare-1aabf52f6d970e4f556bcd959c3cc976"></a>

### [`0058ae34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058ae34.md) → [`0058ae44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ae44.md) FUN_0058ae44

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md) · 呼出先 3件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`0058ad0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058ad0c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) · 呼出先 3件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0058ad1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ad1c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058ae7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058ae34.md#insn-0058ae7c) · [`0058ae8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058ae34.md#insn-0058ae8c) · [`0058aeac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058ae34.md#insn-0058aeac)
- 新版 [`0058ae8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ae44.md#insn-0058ae8c) · [`0058ae9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ae44.md#insn-0058ae9c) · [`0058aebc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ae44.md#insn-0058aebc)

~~~diff
- 0058ae7c ["INT_ADD", "register:40f0:8", ["const:58ae7c:8", "const:4:8"]]
- 0058ae7c ["CALL", null, ["callee:0058ad1c:8"]]
+ 0058ae8c ["INT_ADD", "register:40f0:8", ["const:58ae8c:8", "const:4:8"]]
+ 0058ae8c ["CALL", null, ["callee:0058ad1c:8"]]
- 0058ae7c bytes a4ffff97
+ 0058ae8c bytes a4ffff97
- 0058ae8c ["INT_ADD", "register:40f0:8", ["const:58ae8c:8", "const:4:8"]]
- 0058ae8c ["CALL", null, ["callee:0058ad1c:8"]]
+ 0058ae9c ["INT_ADD", "register:40f0:8", ["const:58ae9c:8", "const:4:8"]]
+ 0058ae9c ["CALL", null, ["callee:0058ad1c:8"]]
- 0058ae8c bytes a0ffff97
+ 0058ae9c bytes a0ffff97
- 0058aeac ["INT_ADD", "register:40f0:8", ["const:58aeac:8", "const:4:8"]]
- 0058aeac ["CALL", null, ["callee:00c591c0:8"]]
+ 0058aebc ["INT_ADD", "register:40f0:8", ["const:58aebc:8", "const:4:8"]]
+ 0058aebc ["CALL", null, ["callee:00c591c0:8"]]
- 0058aeac bytes 21381b94
+ 0058aebc bytes c1381b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fb753079f91eb3905c331dae5f200f50"></a>

### [`0058b030`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b030.md) → [`0058b040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b040.md) FUN_0058b040

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058b08c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b030.md#insn-0058b08c) · [`0058b0ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b030.md#insn-0058b0ac) · [`0058b0c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b030.md#insn-0058b0c8)
- 新版 [`0058b09c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b040.md#insn-0058b09c) · [`0058b0bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b040.md#insn-0058b0bc) · [`0058b0d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b040.md#insn-0058b0d8)

~~~diff
- 0058b08c ["INT_ADD", "register:40f0:8", ["const:58b08c:8", "const:4:8"]]
- 0058b08c ["CALL", null, ["callee:00c591c0:8"]]
+ 0058b09c ["INT_ADD", "register:40f0:8", ["const:58b09c:8", "const:4:8"]]
+ 0058b09c ["CALL", null, ["callee:00c591c0:8"]]
- 0058b08c bytes a9371b94
+ 0058b09c bytes 49381b94
- 0058b0ac ["INT_ADD", "register:40f0:8", ["const:58b0ac:8", "const:4:8"]]
- 0058b0ac ["CALL", null, ["callee:00c59270:8"]]
+ 0058b0bc ["INT_ADD", "register:40f0:8", ["const:58b0bc:8", "const:4:8"]]
+ 0058b0bc ["CALL", null, ["callee:00c59270:8"]]
- 0058b0ac bytes cd371b94
+ 0058b0bc bytes 6d381b94
- 0058b0c8 ["INT_ADD", "register:40f0:8", ["const:58b0c8:8", "const:4:8"]]
- 0058b0c8 ["CALL", null, ["callee:0043bad4:8"]]
+ 0058b0d8 ["INT_ADD", "register:40f0:8", ["const:58b0d8:8", "const:4:8"]]
+ 0058b0d8 ["CALL", null, ["callee:0043bad4:8"]]
- 0058b0c8 bytes 7fc2fa97
+ 0058b0d8 bytes 7fc2fa97
~~~


<a id="compare-850e2067004e5d28380e1f71ec095a9e"></a>

### [`0058b0cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b0cc.md) → [`0058b0dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b0dc.md) FUN_0058b0dc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005850fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00585/005850fc.md) · 呼出先 2件 [`0058b974`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b974.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`0058510c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/0058510c.md) · 呼出先 2件 [`0058b984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b984.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058b0f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b0cc.md#insn-0058b0f8) · [`0058b124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b0cc.md#insn-0058b124)
- 新版 [`0058b108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b0dc.md#insn-0058b108) · [`0058b134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b0dc.md#insn-0058b134)

~~~diff
- 0058b0f8 ["INT_ADD", "register:40f0:8", ["const:58b0f8:8", "const:4:8"]]
- 0058b0f8 ["CALL", null, ["callee:0058b984:8"]]
+ 0058b108 ["INT_ADD", "register:40f0:8", ["const:58b108:8", "const:4:8"]]
+ 0058b108 ["CALL", null, ["callee:0058b984:8"]]
- 0058b0f8 bytes 1f020094
+ 0058b108 bytes 1f020094
- 0058b124 ["INT_ADD", "register:40f0:8", ["const:58b124:8", "const:4:8"]]
- 0058b124 ["CALL", null, ["callee:00c59210:8"]]
+ 0058b134 ["INT_ADD", "register:40f0:8", ["const:58b134:8", "const:4:8"]]
+ 0058b134 ["CALL", null, ["callee:00c59210:8"]]
- 0058b124 bytes 97371b94
+ 0058b134 bytes 37381b94
~~~


<a id="compare-b5661c1e2a0530671e466f319c9ece33"></a>

### [`0058b128`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b128.md) → [`0058b138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b138.md) FUN_0058b138

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00597968`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597968.md) [`0087e384`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0087e/0087e384.md) · 呼出先 5件 [`0049f78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f78c.md) [`0058b974`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b974.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 2件 [`00597978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597978.md) [`0087e6ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087e/0087e6ec.md) · 呼出先 5件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`0058b984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b984.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058b178`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b128.md#insn-0058b178) · [`0058b20c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b128.md#insn-0058b20c) · [`0058b224`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b128.md#insn-0058b224)
- 新版 [`0058b188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b138.md#insn-0058b188) · [`0058b21c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b138.md#insn-0058b21c) · [`0058b234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b138.md#insn-0058b234)

~~~diff
- 0058b178 ["INT_ADD", "register:40f0:8", ["const:58b178:8", "const:4:8"]]
- 0058b178 ["CALL", null, ["callee:00c591c0:8"]]
+ 0058b188 ["INT_ADD", "register:40f0:8", ["const:58b188:8", "const:4:8"]]
+ 0058b188 ["CALL", null, ["callee:00c591c0:8"]]
- 0058b178 bytes 6e371b94
+ 0058b188 bytes 0e381b94
- 0058b20c ["INT_ADD", "register:40f0:8", ["const:58b20c:8", "const:4:8"]]
- 0058b20c ["CALL", null, ["callee:0058b984:8"]]
+ 0058b21c ["INT_ADD", "register:40f0:8", ["const:58b21c:8", "const:4:8"]]
+ 0058b21c ["CALL", null, ["callee:0058b984:8"]]
- 0058b20c bytes da010094
+ 0058b21c bytes da010094
- 0058b224 ["INT_ADD", "register:40f0:8", ["const:58b224:8", "const:4:8"]]
- 0058b224 ["CALL", null, ["callee:00c591e0:8"]]
+ 0058b234 ["INT_ADD", "register:40f0:8", ["const:58b234:8", "const:4:8"]]
+ 0058b234 ["CALL", null, ["callee:00c591e0:8"]]
- 0058b224 bytes 4b371b94
+ 0058b234 bytes eb371b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5b7fe9c128af5d96e4157b4bdaacd272"></a>

### [`0058b29c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b29c.md) → [`0058b2ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b2ac.md) FUN_0058b2ac

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0059796c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/0059796c.md) · 呼出先 6件 [`0049f78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f78c.md) [`0058b974`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b974.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`0059797c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059797c.md) · 呼出先 6件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`0058b984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b984.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058b2e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b29c.md#insn-0058b2e0) · [`0058b2f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b29c.md#insn-0058b2f8) · [`0058b30c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b29c.md#insn-0058b30c)
- 新版 [`0058b2f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b2ac.md#insn-0058b2f0) · [`0058b308`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b2ac.md#insn-0058b308) · [`0058b31c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b2ac.md#insn-0058b31c)

~~~diff
- 0058b2e0 ["INT_ADD", "register:40f0:8", ["const:58b2e0:8", "const:4:8"]]
- 0058b2e0 ["CALL", null, ["callee:00c591c0:8"]]
+ 0058b2f0 ["INT_ADD", "register:40f0:8", ["const:58b2f0:8", "const:4:8"]]
+ 0058b2f0 ["CALL", null, ["callee:00c591c0:8"]]
- 0058b2e0 bytes 14371b94
+ 0058b2f0 bytes b4371b94
- 0058b2f8 ["INT_ADD", "register:40f0:8", ["const:58b2f8:8", "const:4:8"]]
- 0058b2f8 ["CALL", null, ["callee:00c59330:8"]]
+ 0058b308 ["INT_ADD", "register:40f0:8", ["const:58b308:8", "const:4:8"]]
+ 0058b308 ["CALL", null, ["callee:00c59330:8"]]
- 0058b2f8 bytes 6a371b94
+ 0058b308 bytes 0a381b94
- 0058b30c ["INT_ADD", "register:40f0:8", ["const:58b30c:8", "const:4:8"]]
- 0058b30c ["CALL", null, ["callee:0058b984:8"]]
+ 0058b31c ["INT_ADD", "register:40f0:8", ["const:58b31c:8", "const:4:8"]]
+ 0058b31c ["CALL", null, ["callee:0058b984:8"]]
- 0058b30c bytes 9a010094
+ 0058b31c bytes 9a010094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-31bede90b9d3070738374dbe60bc2af9"></a>

### [`0058b3b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b3b4.md) → [`0058b3c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b3c4.md) FUN_0058b3c4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058b410`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b3b4.md#insn-0058b410) · [`0058b430`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b3b4.md#insn-0058b430) · [`0058b44c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b3b4.md#insn-0058b44c)
- 新版 [`0058b420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b3c4.md#insn-0058b420) · [`0058b440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b3c4.md#insn-0058b440) · [`0058b45c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b3c4.md#insn-0058b45c)

~~~diff
- 0058b410 ["INT_ADD", "register:40f0:8", ["const:58b410:8", "const:4:8"]]
- 0058b410 ["CALL", null, ["callee:00c591c0:8"]]
+ 0058b420 ["INT_ADD", "register:40f0:8", ["const:58b420:8", "const:4:8"]]
+ 0058b420 ["CALL", null, ["callee:00c591c0:8"]]
- 0058b410 bytes c8361b94
+ 0058b420 bytes 68371b94
- 0058b430 ["INT_ADD", "register:40f0:8", ["const:58b430:8", "const:4:8"]]
- 0058b430 ["CALL", null, ["callee:00c59270:8"]]
+ 0058b440 ["INT_ADD", "register:40f0:8", ["const:58b440:8", "const:4:8"]]
+ 0058b440 ["CALL", null, ["callee:00c59270:8"]]
- 0058b430 bytes ec361b94
+ 0058b440 bytes 8c371b94
- 0058b44c ["INT_ADD", "register:40f0:8", ["const:58b44c:8", "const:4:8"]]
- 0058b44c ["CALL", null, ["callee:0043bad4:8"]]
+ 0058b45c ["INT_ADD", "register:40f0:8", ["const:58b45c:8", "const:4:8"]]
+ 0058b45c ["CALL", null, ["callee:0043bad4:8"]]
- 0058b44c bytes 9ec1fa97
+ 0058b45c bytes 9ec1fa97
~~~


<a id="compare-111c82225a6c7b1c684ac989e995b6c4"></a>

### [`0058b490`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b490.md) → [`0058b4a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b4a0.md) FUN_0058b4a0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`0058904c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/0058904c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0058905c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/0058905c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058b4bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b490.md#insn-0058b4bc) · [`0058b4d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b490.md#insn-0058b4d4) · [`0058b4ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b490.md#insn-0058b4ec)
- 新版 [`0058b4cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b4a0.md#insn-0058b4cc) · [`0058b4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b4a0.md#insn-0058b4e4) · [`0058b4fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b4a0.md#insn-0058b4fc)

~~~diff
- 0058b4bc ["COPY", "register:0:8", ["register:4048:8"]]
- 0058b4bc ["INT_ADD", "register:40f0:8", ["const:58b4bc:8", "const:4:8"]]
- 0058b4bc ["CALLIND", null, ["register:0:8"]]
+ 0058b4cc ["COPY", "register:0:8", ["register:4048:8"]]
+ 0058b4cc ["INT_ADD", "register:40f0:8", ["const:58b4cc:8", "const:4:8"]]
+ 0058b4cc ["CALLIND", null, ["register:0:8"]]
- 0058b4bc bytes 20013fd6
+ 0058b4cc bytes 20013fd6
- 0058b4d4 ["COPY", "register:0:8", ["register:4048:8"]]
- 0058b4d4 ["INT_ADD", "register:40f0:8", ["const:58b4d4:8", "const:4:8"]]
- 0058b4d4 ["CALLIND", null, ["register:0:8"]]
+ 0058b4e4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0058b4e4 ["INT_ADD", "register:40f0:8", ["const:58b4e4:8", "const:4:8"]]
+ 0058b4e4 ["CALLIND", null, ["register:0:8"]]
- 0058b4d4 bytes 20013fd6
+ 0058b4e4 bytes 20013fd6
- 0058b4ec ["COPY", "register:0:8", ["register:4048:8"]]
- 0058b4ec ["INT_ADD", "register:40f0:8", ["const:58b4ec:8", "const:4:8"]]
- 0058b4ec ["CALLIND", null, ["register:0:8"]]
+ 0058b4fc ["COPY", "register:0:8", ["register:4048:8"]]
+ 0058b4fc ["INT_ADD", "register:40f0:8", ["const:58b4fc:8", "const:4:8"]]
+ 0058b4fc ["CALLIND", null, ["register:0:8"]]
- 0058b4ec bytes 20013fd6
+ 0058b4fc bytes 20013fd6
~~~


<a id="compare-b1cdcaf50f1da9a40ec315c76f837eaf"></a>

### [`0058b530`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b530.md) → [`0058b540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b540.md) FUN_0058b540

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00597970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597970.md) · 呼出先 3件 [`0058bb54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058bb54.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00597980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597980.md) · 呼出先 3件 [`0058bb64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058bb64.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058b564`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b530.md#insn-0058b564) · [`0058b57c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b530.md#insn-0058b57c) · [`0058b5d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b530.md#insn-0058b5d0)
- 新版 [`0058b574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b540.md#insn-0058b574) · [`0058b58c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b540.md#insn-0058b58c) · [`0058b5e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b540.md#insn-0058b5e0)

~~~diff
- 0058b564 ["INT_ADD", "register:40f0:8", ["const:58b564:8", "const:4:8"]]
- 0058b564 ["CALL", null, ["callee:0058bb64:8"]]
+ 0058b574 ["INT_ADD", "register:40f0:8", ["const:58b574:8", "const:4:8"]]
+ 0058b574 ["CALL", null, ["callee:0058bb64:8"]]
- 0058b564 bytes 7c010094
+ 0058b574 bytes 7c010094
- 0058b57c ["INT_ADD", "register:40f0:8", ["const:58b57c:8", "const:4:8"]]
- 0058b57c ["CALL", null, ["callee:00c591e0:8"]]
+ 0058b58c ["INT_ADD", "register:40f0:8", ["const:58b58c:8", "const:4:8"]]
+ 0058b58c ["CALL", null, ["callee:00c591e0:8"]]
- 0058b57c bytes 75361b94
+ 0058b58c bytes 15371b94
- 0058b5d0 ["INT_ADD", "register:40f0:8", ["const:58b5d0:8", "const:4:8"]]
- 0058b5d0 ["CALL", null, ["callee:00c59210:8"]]
+ 0058b5e0 ["INT_ADD", "register:40f0:8", ["const:58b5e0:8", "const:4:8"]]
+ 0058b5e0 ["CALL", null, ["callee:00c59210:8"]]
- 0058b5d0 bytes 6c361b94
+ 0058b5e0 bytes 0c371b94
~~~


<a id="compare-524cc2309df37c47bb36c21681e47485"></a>

### [`0058b5d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b5d4.md) → [`0058b5e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b5e4.md) FUN_0058b5e4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00597974`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597974.md) · 呼出先 5件 [`0049f78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f78c.md) [`0058bb54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058bb54.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00597984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597984.md) · 呼出先 5件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`0058bb64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058bb64.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058b624`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b5d4.md#insn-0058b624) · [`0058b6b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b5d4.md#insn-0058b6b8) · [`0058b6d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b5d4.md#insn-0058b6d0)
- 新版 [`0058b634`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b5e4.md#insn-0058b634) · [`0058b6c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b5e4.md#insn-0058b6c8) · [`0058b6e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b5e4.md#insn-0058b6e0)

~~~diff
- 0058b624 ["INT_ADD", "register:40f0:8", ["const:58b624:8", "const:4:8"]]
- 0058b624 ["CALL", null, ["callee:00c591c0:8"]]
+ 0058b634 ["INT_ADD", "register:40f0:8", ["const:58b634:8", "const:4:8"]]
+ 0058b634 ["CALL", null, ["callee:00c591c0:8"]]
- 0058b624 bytes 43361b94
+ 0058b634 bytes e3361b94
- 0058b6b8 ["INT_ADD", "register:40f0:8", ["const:58b6b8:8", "const:4:8"]]
- 0058b6b8 ["CALL", null, ["callee:0058bb64:8"]]
+ 0058b6c8 ["INT_ADD", "register:40f0:8", ["const:58b6c8:8", "const:4:8"]]
+ 0058b6c8 ["CALL", null, ["callee:0058bb64:8"]]
- 0058b6b8 bytes 27010094
+ 0058b6c8 bytes 27010094
- 0058b6d0 ["INT_ADD", "register:40f0:8", ["const:58b6d0:8", "const:4:8"]]
- 0058b6d0 ["CALL", null, ["callee:00c591e0:8"]]
+ 0058b6e0 ["INT_ADD", "register:40f0:8", ["const:58b6e0:8", "const:4:8"]]
+ 0058b6e0 ["CALL", null, ["callee:00c591e0:8"]]
- 0058b6d0 bytes 20361b94
+ 0058b6e0 bytes c0361b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fb8ff1877c0b78fe775ff28ffd9fed8e"></a>

### [`0058b748`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b748.md) → [`0058b758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b758.md) FUN_0058b758

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00597978`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597978.md) · 呼出先 6件 [`0049f78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f78c.md) [`0058bb54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058bb54.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00597988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597988.md) · 呼出先 6件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`0058bb64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058bb64.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058b784`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b748.md#insn-0058b784) · [`0058b79c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b748.md#insn-0058b79c) · [`0058b7b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b748.md#insn-0058b7b4)
- 新版 [`0058b794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b758.md#insn-0058b794) · [`0058b7ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b758.md#insn-0058b7ac) · [`0058b7c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b758.md#insn-0058b7c4)

~~~diff
- 0058b784 ["COPY", "register:0:8", ["register:4040:8"]]
- 0058b784 ["INT_ADD", "register:40f0:8", ["const:58b784:8", "const:4:8"]]
- 0058b784 ["CALLIND", null, ["register:0:8"]]
+ 0058b794 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058b794 ["INT_ADD", "register:40f0:8", ["const:58b794:8", "const:4:8"]]
+ 0058b794 ["CALLIND", null, ["register:0:8"]]
- 0058b784 bytes 00013fd6
+ 0058b794 bytes 00013fd6
- 0058b79c ["COPY", "register:0:8", ["register:4048:8"]]
- 0058b79c ["INT_ADD", "register:40f0:8", ["const:58b79c:8", "const:4:8"]]
- 0058b79c ["CALLIND", null, ["register:0:8"]]
+ 0058b7ac ["COPY", "register:0:8", ["register:4048:8"]]
+ 0058b7ac ["INT_ADD", "register:40f0:8", ["const:58b7ac:8", "const:4:8"]]
+ 0058b7ac ["CALLIND", null, ["register:0:8"]]
- 0058b79c bytes 20013fd6
+ 0058b7ac bytes 20013fd6
- 0058b7b4 ["COPY", "register:0:8", ["register:4048:8"]]
- 0058b7b4 ["INT_ADD", "register:40f0:8", ["const:58b7b4:8", "const:4:8"]]
- 0058b7b4 ["CALLIND", null, ["register:0:8"]]
+ 0058b7c4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0058b7c4 ["INT_ADD", "register:40f0:8", ["const:58b7c4:8", "const:4:8"]]
+ 0058b7c4 ["CALLIND", null, ["register:0:8"]]
- 0058b7b4 bytes 20013fd6
+ 0058b7c4 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-409587b14b28f7c20c63bee868a60dbe"></a>

### [`0058ba4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058ba4c.md) → [`0058ba5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058ba5c.md) FUN_0058ba5c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0058b458`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b458.md) · 呼出先 4件 [`0049f78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f78c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`0058b468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b468.md) · 呼出先 4件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058bae0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058ba4c.md#insn-0058bae0) · [`0058bb08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058ba4c.md#insn-0058bb08) · [`0058bb1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058ba4c.md#insn-0058bb1c)
- 新版 [`0058baf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058ba5c.md#insn-0058baf0) · [`0058bb18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058ba5c.md#insn-0058bb18) · [`0058bb2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058ba5c.md#insn-0058bb2c)

~~~diff
- 0058bae0 ["INT_ADD", "register:40f0:8", ["const:58bae0:8", "const:4:8"]]
- 0058bae0 ["CALL", null, ["callee:00c591c0:8"]]
+ 0058baf0 ["INT_ADD", "register:40f0:8", ["const:58baf0:8", "const:4:8"]]
+ 0058baf0 ["CALL", null, ["callee:00c591c0:8"]]
- 0058bae0 bytes 14351b94
+ 0058baf0 bytes b4351b94
- 0058bb08 ["INT_ADD", "register:40f0:8", ["const:58bb08:8", "const:4:8"]]
- 0058bb08 ["CALL", null, ["callee:00c59330:8"]]
+ 0058bb18 ["INT_ADD", "register:40f0:8", ["const:58bb18:8", "const:4:8"]]
+ 0058bb18 ["CALL", null, ["callee:00c59330:8"]]
- 0058bb08 bytes 66351b94
+ 0058bb18 bytes 06361b94
- 0058bb1c ["INT_ADD", "register:40f0:8", ["const:58bb1c:8", "const:4:8"]]
- 0058bb1c ["CALL", null, ["callee:00c591e0:8"]]
+ 0058bb2c ["INT_ADD", "register:40f0:8", ["const:58bb2c:8", "const:4:8"]]
+ 0058bb2c ["CALL", null, ["callee:00c591e0:8"]]
- 0058bb1c bytes 0d351b94
+ 0058bb2c bytes ad351b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4c4ae53e637d3bd6d2ac6800a8e0dc34"></a>

### [`0058be3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058be3c.md) → [`0058be4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058be4c.md) FUN_0058be4c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00597984`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597984.md) · 呼出先 9件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894a4.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md)
- 新版 呼出元 1件 [`00597994`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597994.md) · 呼出先 9件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058be60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058be3c.md#insn-0058be60) · [`0058be68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058be3c.md#insn-0058be68) · [`0058bec8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058be3c.md#insn-0058bec8)
- 新版 [`0058be70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058be4c.md#insn-0058be70) · [`0058be78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058be4c.md#insn-0058be78) · [`0058bed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058be4c.md#insn-0058bed8)

~~~diff
- 0058be60 ["INT_ADD", "register:40f0:8", ["const:58be60:8", "const:4:8"]]
- 0058be60 ["CALL", null, ["callee:005891dc:8"]]
+ 0058be70 ["INT_ADD", "register:40f0:8", ["const:58be70:8", "const:4:8"]]
+ 0058be70 ["CALL", null, ["callee:005891dc:8"]]
- 0058be60 bytes dbf4ff97
+ 0058be70 bytes dbf4ff97
- 0058be68 ["INT_ADD", "register:40f0:8", ["const:58be68:8", "const:4:8"]]
- 0058be68 ["CALL", null, ["callee:005894cc:8"]]
+ 0058be78 ["INT_ADD", "register:40f0:8", ["const:58be78:8", "const:4:8"]]
+ 0058be78 ["CALL", null, ["callee:005894cc:8"]]
- 0058be68 bytes 95f5ff97
+ 0058be78 bytes 95f5ff97
- 0058bec8 ["INT_ADD", "register:40f0:8", ["const:58bec8:8", "const:4:8"]]
- 0058bec8 ["CALL", null, ["callee:00589690:8"]]
+ 0058bed8 ["INT_ADD", "register:40f0:8", ["const:58bed8:8", "const:4:8"]]
+ 0058bed8 ["CALL", null, ["callee:00589690:8"]]
- 0058bec8 bytes eef5ff97
+ 0058bed8 bytes eef5ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7c1cd6e0f8dadf72b0f89718fde1d25e"></a>

### [`0058d964`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058d/0058d964.md) → [`0058d974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058d974.md) FUN_0058d974

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 12件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894a4.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md) [`00589ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589ba0.md)
- 新版 呼出元 0件  · 呼出先 12件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) [`00589bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bb0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058d990`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058d/0058d964.md#insn-0058d990) · [`0058d998`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058d/0058d964.md#insn-0058d998) · [`0058d9c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058d/0058d964.md#insn-0058d9c4)
- 新版 [`0058d9a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058d974.md#insn-0058d9a0) · [`0058d9a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058d974.md#insn-0058d9a8) · [`0058d9d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058d974.md#insn-0058d9d4)

~~~diff
- 0058d990 ["INT_ADD", "register:40f0:8", ["const:58d990:8", "const:4:8"]]
- 0058d990 ["CALL", null, ["callee:00589bb0:8"]]
+ 0058d9a0 ["INT_ADD", "register:40f0:8", ["const:58d9a0:8", "const:4:8"]]
+ 0058d9a0 ["CALL", null, ["callee:00589bb0:8"]]
- 0058d990 bytes 84f0ff97
+ 0058d9a0 bytes 84f0ff97
- 0058d998 ["INT_ADD", "register:40f0:8", ["const:58d998:8", "const:4:8"]]
- 0058d998 ["CALL", null, ["callee:005891dc:8"]]
+ 0058d9a8 ["INT_ADD", "register:40f0:8", ["const:58d9a8:8", "const:4:8"]]
+ 0058d9a8 ["CALL", null, ["callee:005891dc:8"]]
- 0058d998 bytes 0deeff97
+ 0058d9a8 bytes 0deeff97
- 0058d9c4 ["INT_ADD", "register:40f0:8", ["const:58d9c4:8", "const:4:8"]]
- 0058d9c4 ["CALL", null, ["callee:00c591c0:8"]]
+ 0058d9d4 ["INT_ADD", "register:40f0:8", ["const:58d9d4:8", "const:4:8"]]
+ 0058d9d4 ["CALL", null, ["callee:00c591c0:8"]]
- 0058d9c4 bytes 5b2d1b94
+ 0058d9d4 bytes fb2d1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-093e61e932a5ce266227f932f2079868"></a>

### [`0058eea4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058e/0058eea4.md) → [`0058eeb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058eeb4.md) FUN_0058eeb4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 8件 [`00497da8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497da8.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894a4.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md) [`00589ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589ba0.md)
- 新版 呼出元 0件  · 呼出先 8件 [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) [`00589bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bb0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058eecc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058e/0058eea4.md#insn-0058eecc) · [`0058eed4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058e/0058eea4.md#insn-0058eed4) · [`0058ef20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058e/0058eea4.md#insn-0058ef20)
- 新版 [`0058eedc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058eeb4.md#insn-0058eedc) · [`0058eee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058eeb4.md#insn-0058eee4) · [`0058ef30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058eeb4.md#insn-0058ef30)

~~~diff
- 0058eecc ["INT_ADD", "register:40f0:8", ["const:58eecc:8", "const:4:8"]]
- 0058eecc ["CALL", null, ["callee:00589bb0:8"]]
+ 0058eedc ["INT_ADD", "register:40f0:8", ["const:58eedc:8", "const:4:8"]]
+ 0058eedc ["CALL", null, ["callee:00589bb0:8"]]
- 0058eecc bytes 35ebff97
+ 0058eedc bytes 35ebff97
- 0058eed4 ["INT_ADD", "register:40f0:8", ["const:58eed4:8", "const:4:8"]]
- 0058eed4 ["CALL", null, ["callee:005891dc:8"]]
+ 0058eee4 ["INT_ADD", "register:40f0:8", ["const:58eee4:8", "const:4:8"]]
+ 0058eee4 ["CALL", null, ["callee:005891dc:8"]]
- 0058eed4 bytes bee8ff97
+ 0058eee4 bytes bee8ff97
- 0058ef20 ["INT_ADD", "register:40f0:8", ["const:58ef20:8", "const:4:8"]]
- 0058ef20 ["CALL", null, ["callee:00589690:8"]]
+ 0058ef30 ["INT_ADD", "register:40f0:8", ["const:58ef30:8", "const:4:8"]]
+ 0058ef30 ["CALL", null, ["callee:00589690:8"]]
- 0058ef20 bytes d8e9ff97
+ 0058ef30 bytes d8e9ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-76048184b5c13839046542aebd8ce703"></a>

### [`0058f094`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058f094.md) → [`0058f0a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f0a4.md) FUN_0058f0a4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00598220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00598/00598220.md) · 呼出先 8件 [`00497da8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497da8.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894a4.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md)
- 新版 呼出元 1件 [`00598230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598230.md) · 呼出先 8件 [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058f0b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058f094.md#insn-0058f0b4) · [`0058f0bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058f094.md#insn-0058f0bc) · [`0058f100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058f094.md#insn-0058f100)
- 新版 [`0058f0c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f0a4.md#insn-0058f0c4) · [`0058f0cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f0a4.md#insn-0058f0cc) · [`0058f110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f0a4.md#insn-0058f110)

~~~diff
- 0058f0b4 ["INT_ADD", "register:40f0:8", ["const:58f0b4:8", "const:4:8"]]
- 0058f0b4 ["CALL", null, ["callee:005891dc:8"]]
+ 0058f0c4 ["INT_ADD", "register:40f0:8", ["const:58f0c4:8", "const:4:8"]]
+ 0058f0c4 ["CALL", null, ["callee:005891dc:8"]]
- 0058f0b4 bytes 46e8ff97
+ 0058f0c4 bytes 46e8ff97
- 0058f0bc ["INT_ADD", "register:40f0:8", ["const:58f0bc:8", "const:4:8"]]
- 0058f0bc ["CALL", null, ["callee:005894cc:8"]]
+ 0058f0cc ["INT_ADD", "register:40f0:8", ["const:58f0cc:8", "const:4:8"]]
+ 0058f0cc ["CALL", null, ["callee:005894cc:8"]]
- 0058f0bc bytes 00e9ff97
+ 0058f0cc bytes 00e9ff97
- 0058f100 ["INT_ADD", "register:40f0:8", ["const:58f100:8", "const:4:8"]]
- 0058f100 ["CALL", null, ["callee:00589690:8"]]
+ 0058f110 ["INT_ADD", "register:40f0:8", ["const:58f110:8", "const:4:8"]]
+ 0058f110 ["CALL", null, ["callee:00589690:8"]]
- 0058f100 bytes 60e9ff97
+ 0058f110 bytes 60e9ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e9941f30d48a43a886043300a245056e"></a>

### [`0058f670`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058f670.md) → [`0058f680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f680.md) FUN_0058f680

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0058c8c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058c/0058c8c4.md) · 呼出先 2件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`0058c8d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058c8d4.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058f6dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058f670.md#insn-0058f6dc) · [`0058f738`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058f670.md#insn-0058f738) · [`0058f764`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058f670.md#insn-0058f764)
- 新版 [`0058f6ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f680.md#insn-0058f6ec) · [`0058f748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f680.md#insn-0058f748) · [`0058f774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f680.md#insn-0058f774)

~~~diff
- 0058f6dc ["INT_ADD", "register:40f0:8", ["const:58f6dc:8", "const:4:8"]]
- 0058f6dc ["CALL", null, ["callee:00c591c0:8"]]
+ 0058f6ec ["INT_ADD", "register:40f0:8", ["const:58f6ec:8", "const:4:8"]]
+ 0058f6ec ["CALL", null, ["callee:00c591c0:8"]]
- 0058f6dc bytes 15261b94
+ 0058f6ec bytes b5261b94
- 0058f738 ["COPY", "register:0:8", ["register:4048:8"]]
- 0058f738 ["INT_ADD", "register:40f0:8", ["const:58f738:8", "const:4:8"]]
- 0058f738 ["CALLIND", null, ["register:0:8"]]
+ 0058f748 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0058f748 ["INT_ADD", "register:40f0:8", ["const:58f748:8", "const:4:8"]]
+ 0058f748 ["CALLIND", null, ["register:0:8"]]
- 0058f738 bytes 20013fd6
+ 0058f748 bytes 20013fd6
- 0058f764 ["INT_ADD", "register:40f0:8", ["const:58f764:8", "const:4:8"]]
- 0058f764 ["CALL", null, ["callee:0043bf14:8"]]
+ 0058f774 ["INT_ADD", "register:40f0:8", ["const:58f774:8", "const:4:8"]]
+ 0058f774 ["CALL", null, ["callee:0043bf14:8"]]
- 0058f764 bytes e8b1fa97
+ 0058f774 bytes e8b1fa97
~~~


<a id="compare-99a8f5bf145327a9aeffff6209102480"></a>

### [`0058f794`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058f794.md) → [`0058f7a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f7a4.md) FUN_0058f7a4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 7件 [`0058d010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058d/0058d010.md) [`0058d2b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058d/0058d2b8.md) [`005ad7a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005ad7a8.md) [`0088942c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00889/0088942c.md) [`00891614`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00891/00891614.md) · 呼出先 1件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 7件 [`0058d020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058d020.md) [`0058d2c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058d2c8.md) [`005ad7b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad7b8.md) [`00889794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00889/00889794.md) [`0089197c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00891/0089197c.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058f800`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058f794.md#insn-0058f800) · [`0058f810`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058f794.md#insn-0058f810) · [`0058f830`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058f794.md#insn-0058f830)
- 新版 [`0058f810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f7a4.md#insn-0058f810) · [`0058f820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f7a4.md#insn-0058f820) · [`0058f840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f7a4.md#insn-0058f840)

~~~diff
- 0058f800 ["COPY", "register:0:8", ["register:4040:8"]]
- 0058f800 ["INT_ADD", "register:40f0:8", ["const:58f800:8", "const:4:8"]]
- 0058f800 ["CALLIND", null, ["register:0:8"]]
+ 0058f810 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058f810 ["INT_ADD", "register:40f0:8", ["const:58f810:8", "const:4:8"]]
+ 0058f810 ["CALLIND", null, ["register:0:8"]]
- 0058f800 bytes 00013fd6
+ 0058f810 bytes 00013fd6
- 0058f810 ["COPY", "register:0:8", ["register:4040:8"]]
- 0058f810 ["INT_ADD", "register:40f0:8", ["const:58f810:8", "const:4:8"]]
- 0058f810 ["CALLIND", null, ["register:0:8"]]
+ 0058f820 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058f820 ["INT_ADD", "register:40f0:8", ["const:58f820:8", "const:4:8"]]
+ 0058f820 ["CALLIND", null, ["register:0:8"]]
- 0058f810 bytes 00013fd6
+ 0058f820 bytes 00013fd6
- 0058f830 ["COPY", "register:0:8", ["register:4040:8"]]
- 0058f830 ["INT_ADD", "register:40f0:8", ["const:58f830:8", "const:4:8"]]
- 0058f830 ["CALLIND", null, ["register:0:8"]]
+ 0058f840 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058f840 ["INT_ADD", "register:40f0:8", ["const:58f840:8", "const:4:8"]]
+ 0058f840 ["CALLIND", null, ["register:0:8"]]
- 0058f830 bytes 00013fd6
+ 0058f840 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cd32eea0fad8edf2a23e859e5cf6d2ce"></a>

### [`0058f8fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058f8fc.md) → [`0058f90c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f90c.md) FUN_0058f90c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 9件 [`0058deec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058d/0058deec.md) [`00b53a44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b53/00b53a44.md) [`00b55378`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b55378.md) [`00bc60ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc6/00bc60ec.md) [`00bc63e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc6/00bc63e8.md) · 呼出先 1件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 9件 [`0058defc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058defc.md) [`00b53cc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b53/00b53cc8.md) [`00b555fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b555fc.md) [`00bc6370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6370.md) [`00bc666c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc666c.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058f970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058f8fc.md#insn-0058f970) · [`0058f994`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058f8fc.md#insn-0058f994)
- 新版 [`0058f980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f90c.md#insn-0058f980) · [`0058f9a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f90c.md#insn-0058f9a4)

~~~diff
- 0058f970 ["COPY", "register:0:8", ["register:4040:8"]]
- 0058f970 ["INT_ADD", "register:40f0:8", ["const:58f970:8", "const:4:8"]]
- 0058f970 ["CALLIND", null, ["register:0:8"]]
+ 0058f980 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058f980 ["INT_ADD", "register:40f0:8", ["const:58f980:8", "const:4:8"]]
+ 0058f980 ["CALLIND", null, ["register:0:8"]]
- 0058f970 bytes 00013fd6
+ 0058f980 bytes 00013fd6
- 0058f994 ["INT_ADD", "register:40f0:8", ["const:58f994:8", "const:4:8"]]
- 0058f994 ["CALL", null, ["callee:00c59210:8"]]
+ 0058f9a4 ["INT_ADD", "register:40f0:8", ["const:58f9a4:8", "const:4:8"]]
+ 0058f9a4 ["CALL", null, ["callee:00c59210:8"]]
- 0058f994 bytes 7b251b94
+ 0058f9a4 bytes 1b261b94
~~~


<a id="compare-5e1939fbd527d0eff152d40bef312e9f"></a>

### [`0058fa88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058fa88.md) → [`0058fa98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058fa98.md) FUN_0058fa98

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00591078`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591078.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`00591088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591088.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058faa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058fa88.md#insn-0058faa4) · [`0058fac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058fa88.md#insn-0058fac4)
- 新版 [`0058fab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058fa98.md#insn-0058fab4) · [`0058fad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058fa98.md#insn-0058fad4)

~~~diff
- 0058faa4 ["INT_ADD", "register:40f0:8", ["const:58faa4:8", "const:4:8"]]
- 0058faa4 ["CALL", null, ["callee:00c55020:8"]]
+ 0058fab4 ["INT_ADD", "register:40f0:8", ["const:58fab4:8", "const:4:8"]]
+ 0058fab4 ["CALL", null, ["callee:00c55020:8"]]
- 0058faa4 bytes bb141b94
+ 0058fab4 bytes 5b151b94
- 0058fac4 ["COPY", "register:0:8", ["register:4040:8"]]
- 0058fac4 ["INT_ADD", "register:40f0:8", ["const:58fac4:8", "const:4:8"]]
- 0058fac4 ["CALLIND", null, ["register:0:8"]]
+ 0058fad4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058fad4 ["INT_ADD", "register:40f0:8", ["const:58fad4:8", "const:4:8"]]
+ 0058fad4 ["CALLIND", null, ["register:0:8"]]
- 0058fac4 bytes 00013fd6
+ 0058fad4 bytes 00013fd6
~~~


<a id="compare-1dd59bacba0896d3d2ce6ae49beebf0d"></a>

### [`00590648`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/00590648.md) → [`00590658`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590658.md) FUN_00590658

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0058fad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058fad8.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`0058fae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058fae8.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00590678`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/00590648.md#insn-00590678) · [`005906c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/00590648.md#insn-005906c4)
- 新版 [`00590688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590658.md#insn-00590688) · [`005906d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590658.md#insn-005906d4)

~~~diff
- 00590678 ["INT_ADD", "register:40f0:8", ["const:590678:8", "const:4:8"]]
- 00590678 ["CALL", null, ["callee:00c591e0:8"]]
+ 00590688 ["INT_ADD", "register:40f0:8", ["const:590688:8", "const:4:8"]]
+ 00590688 ["CALL", null, ["callee:00c591e0:8"]]
- 00590678 bytes 36221b94
+ 00590688 bytes d6221b94
- 005906c4 ["INT_ADD", "register:40f0:8", ["const:5906c4:8", "const:4:8"]]
- 005906c4 ["CALL", null, ["callee:00c591e0:8"]]
+ 005906d4 ["INT_ADD", "register:40f0:8", ["const:5906d4:8", "const:4:8"]]
+ 005906d4 ["CALL", null, ["callee:00c591e0:8"]]
- 005906c4 bytes 23221b94
+ 005906d4 bytes c3221b94
~~~


<a id="compare-54b723cfc6cf09e10474ac4c7f09756c"></a>

### [`00590718`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/00590718.md) → [`00590728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590728.md) FUN_00590728

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005900fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/005900fc.md) · 呼出先 8件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00590bd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/00590bd8.md) [`00590d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/00590d60.md) [`00590eec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/00590eec.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`0059010c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/0059010c.md) · 呼出先 8件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00590be8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590be8.md) [`00590d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590d70.md) [`00590efc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590efc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005907b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/00590718.md#insn-005907b0) · [`005907f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/00590718.md#insn-005907f4) · [`00590804`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/00590718.md#insn-00590804)
- 新版 [`005907c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590728.md#insn-005907c0) · [`00590804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590728.md#insn-00590804) · [`00590814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590728.md#insn-00590814)

~~~diff
- 005907b0 ["INT_ADD", "register:40f0:8", ["const:5907b0:8", "const:4:8"]]
- 005907b0 ["CALL", null, ["callee:00c59270:8"]]
+ 005907c0 ["INT_ADD", "register:40f0:8", ["const:5907c0:8", "const:4:8"]]
+ 005907c0 ["CALL", null, ["callee:00c59270:8"]]
- 005907b0 bytes 0c221b94
+ 005907c0 bytes ac221b94
- 005907f4 ["INT_ADD", "register:40f0:8", ["const:5907f4:8", "const:4:8"]]
- 005907f4 ["CALL", null, ["callee:00c591c0:8"]]
+ 00590804 ["INT_ADD", "register:40f0:8", ["const:590804:8", "const:4:8"]]
+ 00590804 ["CALL", null, ["callee:00c591c0:8"]]
- 005907f4 bytes cf211b94
+ 00590804 bytes 6f221b94
- 00590804 ["INT_ADD", "register:40f0:8", ["const:590804:8", "const:4:8"]]
- 00590804 ["CALL", null, ["callee:00590be8:8"]]
+ 00590814 ["INT_ADD", "register:40f0:8", ["const:590814:8", "const:4:8"]]
+ 00590814 ["CALL", null, ["callee:00590be8:8"]]
- 00590804 bytes f5000094
+ 00590814 bytes f5000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1daefdd1bb171af5aa2cdef16be859c6"></a>

### [`00590bd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/00590bd8.md) → [`00590be8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590be8.md) FUN_00590be8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00590718`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/00590718.md) · 呼出先 4件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`00590728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590728.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00590c40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/00590bd8.md#insn-00590c40) · [`00590c78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/00590bd8.md#insn-00590c78) · [`00590d28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/00590bd8.md#insn-00590d28)
- 新版 [`00590c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590be8.md#insn-00590c50) · [`00590c88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590be8.md#insn-00590c88) · [`00590d38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590be8.md#insn-00590d38)

~~~diff
- 00590c40 ["INT_ADD", "register:40f0:8", ["const:590c40:8", "const:4:8"]]
- 00590c40 ["CALL", null, ["callee:00c59270:8"]]
+ 00590c50 ["INT_ADD", "register:40f0:8", ["const:590c50:8", "const:4:8"]]
+ 00590c50 ["CALL", null, ["callee:00c59270:8"]]
- 00590c40 bytes e8201b94
+ 00590c50 bytes 88211b94
- 00590c78 ["INT_ADD", "register:40f0:8", ["const:590c78:8", "const:4:8"]]
- 00590c78 ["CALL", null, ["callee:00c591c0:8"]]
+ 00590c88 ["INT_ADD", "register:40f0:8", ["const:590c88:8", "const:4:8"]]
+ 00590c88 ["CALL", null, ["callee:00c591c0:8"]]
- 00590c78 bytes ae201b94
+ 00590c88 bytes 4e211b94
- 00590d28 ["INT_ADD", "register:40f0:8", ["const:590d28:8", "const:4:8"]]
- 00590d28 ["CALL", null, ["callee:00c591e0:8"]]
+ 00590d38 ["INT_ADD", "register:40f0:8", ["const:590d38:8", "const:4:8"]]
+ 00590d38 ["CALL", null, ["callee:00c591e0:8"]]
- 00590d28 bytes 8a201b94
+ 00590d38 bytes 2a211b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c02a1a0d77f2325977963a087721e258"></a>

### [`00590d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/00590d60.md) → [`00590d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590d70.md) FUN_00590d70

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00590718`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/00590718.md) · 呼出先 4件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`00590728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590728.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00590dd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/00590d60.md#insn-00590dd0) · [`00590e08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/00590d60.md#insn-00590e08) · [`00590eb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/00590d60.md#insn-00590eb8)
- 新版 [`00590de0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590d70.md#insn-00590de0) · [`00590e18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590d70.md#insn-00590e18) · [`00590ec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590d70.md#insn-00590ec8)

~~~diff
- 00590dd0 ["INT_ADD", "register:40f0:8", ["const:590dd0:8", "const:4:8"]]
- 00590dd0 ["CALL", null, ["callee:00c59270:8"]]
+ 00590de0 ["INT_ADD", "register:40f0:8", ["const:590de0:8", "const:4:8"]]
+ 00590de0 ["CALL", null, ["callee:00c59270:8"]]
- 00590dd0 bytes 84201b94
+ 00590de0 bytes 24211b94
- 00590e08 ["INT_ADD", "register:40f0:8", ["const:590e08:8", "const:4:8"]]
- 00590e08 ["CALL", null, ["callee:00c591c0:8"]]
+ 00590e18 ["INT_ADD", "register:40f0:8", ["const:590e18:8", "const:4:8"]]
+ 00590e18 ["CALL", null, ["callee:00c591c0:8"]]
- 00590e08 bytes 4a201b94
+ 00590e18 bytes ea201b94
- 00590eb8 ["INT_ADD", "register:40f0:8", ["const:590eb8:8", "const:4:8"]]
- 00590eb8 ["CALL", null, ["callee:00c591e0:8"]]
+ 00590ec8 ["INT_ADD", "register:40f0:8", ["const:590ec8:8", "const:4:8"]]
+ 00590ec8 ["CALL", null, ["callee:00c591e0:8"]]
- 00590eb8 bytes 26201b94
+ 00590ec8 bytes c6201b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b58b2f055de653d98edc93259c7793d4"></a>

### [`00590eec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/00590eec.md) → [`00590efc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590efc.md) FUN_00590efc

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00590718`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/00590718.md) · 呼出先 4件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`00590728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590728.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00590f5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/00590eec.md#insn-00590f5c) · [`00590f94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/00590eec.md#insn-00590f94) · [`00591044`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/00590eec.md#insn-00591044)
- 新版 [`00590f6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590efc.md#insn-00590f6c) · [`00590fa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590efc.md#insn-00590fa4) · [`00591054`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590efc.md#insn-00591054)

~~~diff
- 00590f5c ["INT_ADD", "register:40f0:8", ["const:590f5c:8", "const:4:8"]]
- 00590f5c ["CALL", null, ["callee:00c59270:8"]]
+ 00590f6c ["INT_ADD", "register:40f0:8", ["const:590f6c:8", "const:4:8"]]
+ 00590f6c ["CALL", null, ["callee:00c59270:8"]]
- 00590f5c bytes 21201b94
+ 00590f6c bytes c1201b94
- 00590f94 ["INT_ADD", "register:40f0:8", ["const:590f94:8", "const:4:8"]]
- 00590f94 ["CALL", null, ["callee:00c591c0:8"]]
+ 00590fa4 ["INT_ADD", "register:40f0:8", ["const:590fa4:8", "const:4:8"]]
+ 00590fa4 ["CALL", null, ["callee:00c591c0:8"]]
- 00590f94 bytes e71f1b94
+ 00590fa4 bytes 87201b94
- 00591044 ["INT_ADD", "register:40f0:8", ["const:591044:8", "const:4:8"]]
- 00591044 ["CALL", null, ["callee:00c591e0:8"]]
+ 00591054 ["INT_ADD", "register:40f0:8", ["const:591054:8", "const:4:8"]]
+ 00591054 ["CALL", null, ["callee:00c591e0:8"]]
- 00591044 bytes c31f1b94
+ 00591054 bytes 63201b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e4767d44a58bb808d5c0a6a042c8eabf"></a>

### [`0059156c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/0059156c.md) → [`0059157c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/0059157c.md) FUN_0059157c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00591588`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/0059156c.md#insn-00591588) · [`005915a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/0059156c.md#insn-005915a8)
- 新版 [`00591598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/0059157c.md#insn-00591598) · [`005915b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/0059157c.md#insn-005915b8)

~~~diff
- 00591588 ["INT_ADD", "register:40f0:8", ["const:591588:8", "const:4:8"]]
- 00591588 ["CALL", null, ["callee:00c55020:8"]]
+ 00591598 ["INT_ADD", "register:40f0:8", ["const:591598:8", "const:4:8"]]
+ 00591598 ["CALL", null, ["callee:00c55020:8"]]
- 00591588 bytes 020e1b94
+ 00591598 bytes a20e1b94
- 005915a8 ["COPY", "register:0:8", ["register:4040:8"]]
- 005915a8 ["INT_ADD", "register:40f0:8", ["const:5915a8:8", "const:4:8"]]
- 005915a8 ["CALLIND", null, ["register:0:8"]]
+ 005915b8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005915b8 ["INT_ADD", "register:40f0:8", ["const:5915b8:8", "const:4:8"]]
+ 005915b8 ["CALLIND", null, ["register:0:8"]]
- 005915a8 bytes 00013fd6
+ 005915b8 bytes 00013fd6
~~~


<a id="compare-24b49165d8cb1c6447d9c54ee1b4ea20"></a>

### [`005915bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/005915bc.md) → [`005915cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/005915cc.md) FUN_005915cc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00591118`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591118.md) · 呼出先 2件 [`00594004`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00594/00594004.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00591128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591128.md) · 呼出先 2件 [`00594014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594014.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005915e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/005915bc.md#insn-005915e8) · [`00591614`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/005915bc.md#insn-00591614)
- 新版 [`005915f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/005915cc.md#insn-005915f8) · [`00591624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/005915cc.md#insn-00591624)

~~~diff
- 005915e8 ["INT_ADD", "register:40f0:8", ["const:5915e8:8", "const:4:8"]]
- 005915e8 ["CALL", null, ["callee:00594014:8"]]
+ 005915f8 ["INT_ADD", "register:40f0:8", ["const:5915f8:8", "const:4:8"]]
+ 005915f8 ["CALL", null, ["callee:00594014:8"]]
- 005915e8 bytes 870a0094
+ 005915f8 bytes 870a0094
- 00591614 ["INT_ADD", "register:40f0:8", ["const:591614:8", "const:4:8"]]
- 00591614 ["CALL", null, ["callee:00c59210:8"]]
+ 00591624 ["INT_ADD", "register:40f0:8", ["const:591624:8", "const:4:8"]]
+ 00591624 ["CALL", null, ["callee:00c59210:8"]]
- 00591614 bytes 5b1e1b94
+ 00591624 bytes fb1e1b94
~~~


<a id="compare-5cea5ccbae80625d6df5db6d918238fc"></a>

### [`00591a2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591a2c.md) → [`00591a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591a3c.md) FUN_00591a3c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00592ecc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/00592ecc.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00592edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592edc.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00591a54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591a2c.md#insn-00591a54) · [`00591a80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591a2c.md#insn-00591a80)
- 新版 [`00591a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591a3c.md#insn-00591a64) · [`00591a90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591a3c.md#insn-00591a90)

~~~diff
- 00591a54 ["INT_ADD", "register:40f0:8", ["const:591a54:8", "const:4:8"]]
- 00591a54 ["CALL", null, ["callee:00592edc:8"]]
+ 00591a64 ["INT_ADD", "register:40f0:8", ["const:591a64:8", "const:4:8"]]
+ 00591a64 ["CALL", null, ["callee:00592edc:8"]]
- 00591a54 bytes 1e050094
+ 00591a64 bytes 1e050094
- 00591a80 ["INT_ADD", "register:40f0:8", ["const:591a80:8", "const:4:8"]]
- 00591a80 ["CALL", null, ["callee:00c59210:8"]]
+ 00591a90 ["INT_ADD", "register:40f0:8", ["const:591a90:8", "const:4:8"]]
+ 00591a90 ["CALL", null, ["callee:00c59210:8"]]
- 00591a80 bytes 401d1b94
+ 00591a90 bytes e01d1b94
~~~


<a id="compare-51ca612f6cc5bb207c4064019de96c7e"></a>

### [`00591ae8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591ae8.md) → [`00591af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591af8.md) FUN_00591af8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`005928d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/005928d8.md)
- 新版 呼出元 0件  · 呼出先 1件 [`005928e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/005928e8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00591b0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591ae8.md#insn-00591b0c)
- 新版 [`00591b1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591af8.md#insn-00591b1c)

~~~diff
- 00591b0c ["INT_ADD", "register:40f0:8", ["const:591b0c:8", "const:4:8"]]
- 00591b0c ["CALL", null, ["callee:005928e8:8"]]
+ 00591b1c ["INT_ADD", "register:40f0:8", ["const:591b1c:8", "const:4:8"]]
+ 00591b1c ["CALL", null, ["callee:005928e8:8"]]
- 00591b0c bytes 73030094
+ 00591b1c bytes 73030094
~~~


<a id="compare-8f20dfa0898846c6366ba621ece41f1a"></a>

### [`00591b30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591b30.md) → [`00591b40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591b40.md) FUN_00591b40

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b450`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b450.md) [`00c5b4b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b4b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5b6e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b6e0.md) [`00c5b740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b740.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00591b44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591b30.md#insn-00591b44)
- 新版 [`00591b54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591b40.md#insn-00591b54)

~~~diff
- 00591b44 ["INT_ADD", "register:40f0:8", ["const:591b44:8", "const:4:8"]]
- 00591b44 ["CALL", null, ["callee:00c5b6e0:8"]]
+ 00591b54 ["INT_ADD", "register:40f0:8", ["const:591b54:8", "const:4:8"]]
+ 00591b54 ["CALL", null, ["callee:00c5b6e0:8"]]
- 00591b44 bytes 43261b94
+ 00591b54 bytes e3261b94
~~~


<a id="compare-446af64c1423ac4182fbe881ba9eaa1d"></a>

### [`00591b6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591b6c.md) → [`00591b7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591b7c.md) FUN_00591b7c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c5b450`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b450.md) [`00c5b4c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b4c0.md) [`00c5b4f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b4f0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5b6e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b6e0.md) [`00c5b750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b750.md) [`00c5b780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b780.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00591b84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591b6c.md#insn-00591b84)
- 新版 [`00591b94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591b7c.md#insn-00591b94)

~~~diff
- 00591b84 ["INT_ADD", "register:40f0:8", ["const:591b84:8", "const:4:8"]]
- 00591b84 ["CALL", null, ["callee:00c5b6e0:8"]]
+ 00591b94 ["INT_ADD", "register:40f0:8", ["const:591b94:8", "const:4:8"]]
+ 00591b94 ["CALL", null, ["callee:00c5b6e0:8"]]
- 00591b84 bytes 33261b94
+ 00591b94 bytes d3261b94
~~~


<a id="compare-196ba98c7e03bf8968f2281602e3c03b"></a>

### [`00591c80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591c80.md) → [`00591c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591c90.md) FUN_00591c90

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c58f70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f70.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5b450`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b450.md) [`00c5b500`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b500.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c59200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59200.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5b6e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b6e0.md) [`00c5b790`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b790.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00591cb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591c80.md#insn-00591cb8) · [`00591cc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591c80.md#insn-00591cc4) · [`00591ce0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591c80.md#insn-00591ce0)
- 新版 [`00591cc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591c90.md#insn-00591cc8) · [`00591cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591c90.md#insn-00591cd4) · [`00591cf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591c90.md#insn-00591cf0)

~~~diff
- 00591cb8 ["INT_ADD", "register:40f0:8", ["const:591cb8:8", "const:4:8"]]
- 00591cb8 ["CALL", null, ["callee:00c5b6e0:8"]]
+ 00591cc8 ["INT_ADD", "register:40f0:8", ["const:591cc8:8", "const:4:8"]]
+ 00591cc8 ["CALL", null, ["callee:00c5b6e0:8"]]
- 00591cb8 bytes e6251b94
+ 00591cc8 bytes 86261b94
- 00591cc4 ["INT_ADD", "register:40f0:8", ["const:591cc4:8", "const:4:8"]]
- 00591cc4 ["CALL", null, ["callee:00c59200:8"]]
+ 00591cd4 ["INT_ADD", "register:40f0:8", ["const:591cd4:8", "const:4:8"]]
+ 00591cd4 ["CALL", null, ["callee:00c59200:8"]]
- 00591cc4 bytes ab1c1b94
+ 00591cd4 bytes 4b1d1b94
- 00591ce0 ["INT_ADD", "register:40f0:8", ["const:591ce0:8", "const:4:8"]]
- 00591ce0 ["CALL", null, ["callee:00c5b790:8"]]
+ 00591cf0 ["INT_ADD", "register:40f0:8", ["const:591cf0:8", "const:4:8"]]
+ 00591cf0 ["CALL", null, ["callee:00c5b790:8"]]
- 00591ce0 bytes 08261b94
+ 00591cf0 bytes a8261b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-965d1b561943aad8d7ff4c8af890780a"></a>

### [`00591e1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591e1c.md) → [`00591e2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591e2c.md) FUN_00591e2c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c5b450`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b450.md) [`00c5b520`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b520.md) [`00c5b530`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b530.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5b6e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b6e0.md) [`00c5b7b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b7b0.md) [`00c5b7c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b7c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00591e34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591e1c.md#insn-00591e34) · [`00591e44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591e1c.md#insn-00591e44)
- 新版 [`00591e44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591e2c.md#insn-00591e44) · [`00591e54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591e2c.md#insn-00591e54)

~~~diff
- 00591e34 ["INT_ADD", "register:40f0:8", ["const:591e34:8", "const:4:8"]]
- 00591e34 ["CALL", null, ["callee:00c5b6e0:8"]]
+ 00591e44 ["INT_ADD", "register:40f0:8", ["const:591e44:8", "const:4:8"]]
+ 00591e44 ["CALL", null, ["callee:00c5b6e0:8"]]
- 00591e34 bytes 87251b94
+ 00591e44 bytes 27261b94
- 00591e44 ["INT_ADD", "register:40f0:8", ["const:591e44:8", "const:4:8"]]
- 00591e44 ["CALL", null, ["callee:00c5b7b0:8"]]
+ 00591e54 ["INT_ADD", "register:40f0:8", ["const:591e54:8", "const:4:8"]]
+ 00591e54 ["CALL", null, ["callee:00c5b7b0:8"]]
- 00591e44 bytes b7251b94
+ 00591e54 bytes 57261b94
~~~


<a id="compare-366eb30160fa53fb962a382af92e784c"></a>

### [`00591e7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591e7c.md) → [`00591e8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591e8c.md) FUN_00591e8c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b550`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b550.md) [`00c5b560`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b560.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5b7e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b7e0.md) [`00c5b7f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b7f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00591e84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591e7c.md#insn-00591e84)
- 新版 [`00591e94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591e8c.md#insn-00591e94)

~~~diff
- 00591e84 ["INT_ADD", "register:40f0:8", ["const:591e84:8", "const:4:8"]]
- 00591e84 ["CALL", null, ["callee:00c5b7e0:8"]]
+ 00591e94 ["INT_ADD", "register:40f0:8", ["const:591e94:8", "const:4:8"]]
+ 00591e94 ["CALL", null, ["callee:00c5b7e0:8"]]
- 00591e84 bytes b3251b94
+ 00591e94 bytes 53261b94
~~~


<a id="compare-b884314457579d5e9698a0973b9c8257"></a>

### [`00591e94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591e94.md) → [`00591ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591ea4.md) FUN_00591ea4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`0058ff24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058ff24.md) [`00c5b410`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b410.md) [`00c5b570`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b570.md) [`00c5b580`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b580.md) [`00c5b590`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b590.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0058ff34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058ff34.md) [`00c5b6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b6a0.md) [`00c5b800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b800.md) [`00c5b810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b810.md) [`00c5b820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b820.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00591ebc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591e94.md#insn-00591ebc) · [`00591ec0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591e94.md#insn-00591ec0) · [`00591edc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591e94.md#insn-00591edc)
- 新版 [`00591ecc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591ea4.md#insn-00591ecc) · [`00591ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591ea4.md#insn-00591ed0) · [`00591eec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591ea4.md#insn-00591eec)

~~~diff
- 00591ebc ["INT_ADD", "register:40f0:8", ["const:591ebc:8", "const:4:8"]]
- 00591ebc ["CALL", null, ["callee:00c5b6a0:8"]]
+ 00591ecc ["INT_ADD", "register:40f0:8", ["const:591ecc:8", "const:4:8"]]
+ 00591ecc ["CALL", null, ["callee:00c5b6a0:8"]]
- 00591ebc bytes 55251b94
+ 00591ecc bytes f5251b94
- 00591ec0 ["INT_ADD", "register:40f0:8", ["const:591ec0:8", "const:4:8"]]
- 00591ec0 ["CALL", null, ["callee:0058ff34:8"]]
+ 00591ed0 ["INT_ADD", "register:40f0:8", ["const:591ed0:8", "const:4:8"]]
+ 00591ed0 ["CALL", null, ["callee:0058ff34:8"]]
- 00591ec0 bytes 19f8ff97
+ 00591ed0 bytes 19f8ff97
- 00591edc ["INT_ADD", "register:40f0:8", ["const:591edc:8", "const:4:8"]]
- 00591edc ["CALL", null, ["callee:00c5b800:8"]]
+ 00591eec ["INT_ADD", "register:40f0:8", ["const:591eec:8", "const:4:8"]]
+ 00591eec ["CALL", null, ["callee:00c5b800:8"]]
- 00591edc bytes a5251b94
+ 00591eec bytes 45261b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-636265e8c1604f7993dea6d90fd7b42b"></a>

### [`005924a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/005924a8.md) → [`005924b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/005924b8.md) FUN_005924b8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00592420`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/00592420.md) · 呼出先 9件 [`0049f78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f78c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f70.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00592430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592430.md) · 呼出先 9件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59200.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005924f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/005924a8.md#insn-005924f0) · [`005924fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/005924a8.md#insn-005924fc) · [`0059250c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/005924a8.md#insn-0059250c)
- 新版 [`00592500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/005924b8.md#insn-00592500) · [`0059250c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/005924b8.md#insn-0059250c) · [`0059251c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/005924b8.md#insn-0059251c)

~~~diff
- 005924f0 ["INT_ADD", "register:40f0:8", ["const:5924f0:8", "const:4:8"]]
- 005924f0 ["CALL", null, ["callee:00c59200:8"]]
+ 00592500 ["INT_ADD", "register:40f0:8", ["const:592500:8", "const:4:8"]]
+ 00592500 ["CALL", null, ["callee:00c59200:8"]]
- 005924f0 bytes a01a1b94
+ 00592500 bytes 401b1b94
- 005924fc ["INT_ADD", "register:40f0:8", ["const:5924fc:8", "const:4:8"]]
- 005924fc ["CALL", null, ["callee:00c5b850:8"]]
+ 0059250c ["INT_ADD", "register:40f0:8", ["const:59250c:8", "const:4:8"]]
+ 0059250c ["CALL", null, ["callee:00c5b850:8"]]
- 005924fc bytes 31241b94
+ 0059250c bytes d1241b94
- 0059250c ["COPY", "register:0:8", ["register:4040:8"]]
- 0059250c ["INT_ADD", "register:40f0:8", ["const:59250c:8", "const:4:8"]]
- 0059250c ["CALLIND", null, ["register:0:8"]]
+ 0059251c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0059251c ["INT_ADD", "register:40f0:8", ["const:59251c:8", "const:4:8"]]
+ 0059251c ["CALLIND", null, ["register:0:8"]]
- 0059250c bytes 00013fd6
+ 0059251c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-04c4b4b4ac96a331131e6f0a761a89bb"></a>

### [`005928d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/005928d8.md) → [`005928e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/005928e8.md) FUN_005928e8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 7件 [`00591118`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591118.md) [`00591ae8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591ae8.md) [`00591ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591ba0.md) [`00591be8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591be8.md) [`00591c38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591c38.md) · 呼出先 1件 [`005928d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/005928d8.md)
- 新版 呼出元 7件 [`00591128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591128.md) [`00591af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591af8.md) [`00591bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591bb0.md) [`00591bf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591bf8.md) [`00591c48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591c48.md) · 呼出先 1件 [`005928e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/005928e8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00592904`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/005928d8.md#insn-00592904)
- 新版 [`00592914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/005928e8.md#insn-00592914)

~~~diff
- 00592904 ["INT_ADD", "register:40f0:8", ["const:592904:8", "const:4:8"]]
- 00592904 ["CALL", null, ["local:b0:8"]]
+ 00592914 ["INT_ADD", "register:40f0:8", ["const:592914:8", "const:4:8"]]
+ 00592914 ["CALL", null, ["local:b0:8"]]
- 00592904 bytes f5ffff97
+ 00592914 bytes f5ffff97
~~~


<a id="compare-272e0be50f86c15618d1f3bf1e33f3f4"></a>

### [`00592a08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/00592a08.md) → [`00592a18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592a18.md) FUN_00592a18

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`005555e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00555/005555e8.md)
- 新版 呼出元 0件  · 呼出先 1件 [`005555f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/005555f8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00592a18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/00592a08.md#insn-00592a18)
- 新版 [`00592a28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592a18.md#insn-00592a28)

~~~diff
- 00592a18 ["INT_ADD", "register:40f0:8", ["const:592a18:8", "const:4:8"]]
- 00592a18 ["CALL", null, ["callee:005555f8:8"]]
+ 00592a28 ["INT_ADD", "register:40f0:8", ["const:592a28:8", "const:4:8"]]
+ 00592a28 ["CALL", null, ["callee:005555f8:8"]]
- 00592a18 bytes f40aff97
+ 00592a28 bytes f40aff97
~~~


<a id="compare-34d3533d9f0f5d3d30d5b90725a0b780"></a>

### [`00592a30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/00592a30.md) → [`00592a40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592a40.md) FUN_00592a40

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c58f70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f70.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5b410`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b410.md) [`00c5b430`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b430.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c59200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59200.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5b6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b6a0.md) [`00c5b6c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b6c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00592a74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/00592a30.md#insn-00592a74) · [`00592a80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/00592a30.md#insn-00592a80) · [`00592aa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/00592a30.md#insn-00592aa8)
- 新版 [`00592a84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592a40.md#insn-00592a84) · [`00592a90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592a40.md#insn-00592a90) · [`00592ab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592a40.md#insn-00592ab8)

~~~diff
- 00592a74 ["INT_ADD", "register:40f0:8", ["const:592a74:8", "const:4:8"]]
- 00592a74 ["CALL", null, ["callee:00c59200:8"]]
+ 00592a84 ["INT_ADD", "register:40f0:8", ["const:592a84:8", "const:4:8"]]
+ 00592a84 ["CALL", null, ["callee:00c59200:8"]]
- 00592a74 bytes 3f191b94
+ 00592a84 bytes df191b94
- 00592a80 ["INT_ADD", "register:40f0:8", ["const:592a80:8", "const:4:8"]]
- 00592a80 ["CALL", null, ["callee:00c5b6a0:8"]]
+ 00592a90 ["INT_ADD", "register:40f0:8", ["const:592a90:8", "const:4:8"]]
+ 00592a90 ["CALL", null, ["callee:00c5b6a0:8"]]
- 00592a80 bytes 64221b94
+ 00592a90 bytes 04231b94
- 00592aa8 ["INT_ADD", "register:40f0:8", ["const:592aa8:8", "const:4:8"]]
- 00592aa8 ["CALL", null, ["callee:00c5b6c0:8"]]
+ 00592ab8 ["INT_ADD", "register:40f0:8", ["const:592ab8:8", "const:4:8"]]
+ 00592ab8 ["CALL", null, ["callee:00c5b6c0:8"]]
- 00592aa8 bytes 62221b94
+ 00592ab8 bytes 02231b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7f605f46f89a5ba9d5ce67a7368605c5"></a>

### [`00592ae4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/00592ae4.md) → [`00592af4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592af4.md) FUN_00592af4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c58f70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f70.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5b410`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b410.md) [`00c5b420`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b420.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c59200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59200.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5b6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b6a0.md) [`00c5b6b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b6b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00592b14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/00592ae4.md#insn-00592b14) · [`00592b20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/00592ae4.md#insn-00592b20) · [`00592b30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/00592ae4.md#insn-00592b30)
- 新版 [`00592b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592af4.md#insn-00592b24) · [`00592b30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592af4.md#insn-00592b30) · [`00592b40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592af4.md#insn-00592b40)

~~~diff
- 00592b14 ["INT_ADD", "register:40f0:8", ["const:592b14:8", "const:4:8"]]
- 00592b14 ["CALL", null, ["callee:00c59200:8"]]
+ 00592b24 ["INT_ADD", "register:40f0:8", ["const:592b24:8", "const:4:8"]]
+ 00592b24 ["CALL", null, ["callee:00c59200:8"]]
- 00592b14 bytes 17191b94
+ 00592b24 bytes b7191b94
- 00592b20 ["INT_ADD", "register:40f0:8", ["const:592b20:8", "const:4:8"]]
- 00592b20 ["CALL", null, ["callee:00c5b6a0:8"]]
+ 00592b30 ["INT_ADD", "register:40f0:8", ["const:592b30:8", "const:4:8"]]
+ 00592b30 ["CALL", null, ["callee:00c5b6a0:8"]]
- 00592b20 bytes 3c221b94
+ 00592b30 bytes dc221b94
- 00592b30 ["INT_ADD", "register:40f0:8", ["const:592b30:8", "const:4:8"]]
- 00592b30 ["CALL", null, ["callee:00c5b6b0:8"]]
+ 00592b40 ["INT_ADD", "register:40f0:8", ["const:592b40:8", "const:4:8"]]
+ 00592b40 ["CALL", null, ["callee:00c5b6b0:8"]]
- 00592b30 bytes 3c221b94
+ 00592b40 bytes dc221b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f2600a8ae1249b24e8459fb59a621d24"></a>

### [`00592c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/00592c90.md) → [`00592ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592ca0.md) FUN_00592ca0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`005555e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00555/005555e8.md)
- 新版 呼出元 0件  · 呼出先 1件 [`005555f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/005555f8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00592ca0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/00592c90.md#insn-00592ca0)
- 新版 [`00592cb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592ca0.md#insn-00592cb0)

~~~diff
- 00592ca0 ["INT_ADD", "register:40f0:8", ["const:592ca0:8", "const:4:8"]]
- 00592ca0 ["CALL", null, ["callee:005555f8:8"]]
+ 00592cb0 ["INT_ADD", "register:40f0:8", ["const:592cb0:8", "const:4:8"]]
+ 00592cb0 ["CALL", null, ["callee:005555f8:8"]]
- 00592ca0 bytes 520aff97
+ 00592cb0 bytes 520aff97
~~~


<a id="compare-7cd9560daf0fe438f621ad02964158ef"></a>

### [`00592dbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/00592dbc.md) → [`00592dcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592dcc.md) FUN_00592dcc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c5b5a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b5a0.md) [`00c5b620`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b620.md) [`00c5b630`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b630.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5b830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b830.md) [`00c5b8b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b8b0.md) [`00c5b8c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b8c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00592de8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/00592dbc.md#insn-00592de8) · [`00592e00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/00592dbc.md#insn-00592e00) · [`00592e14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/00592dbc.md#insn-00592e14)
- 新版 [`00592df8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592dcc.md#insn-00592df8) · [`00592e10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592dcc.md#insn-00592e10) · [`00592e24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592dcc.md#insn-00592e24)

~~~diff
- 00592de8 ["INT_ADD", "register:40f0:8", ["const:592de8:8", "const:4:8"]]
- 00592de8 ["CALL", null, ["callee:00c5b830:8"]]
+ 00592df8 ["INT_ADD", "register:40f0:8", ["const:592df8:8", "const:4:8"]]
+ 00592df8 ["CALL", null, ["callee:00c5b830:8"]]
- 00592de8 bytes ee211b94
+ 00592df8 bytes 8e221b94
- 00592e00 ["INT_ADD", "register:40f0:8", ["const:592e00:8", "const:4:8"]]
- 00592e00 ["CALL", null, ["callee:00c5b8b0:8"]]
+ 00592e10 ["INT_ADD", "register:40f0:8", ["const:592e10:8", "const:4:8"]]
+ 00592e10 ["CALL", null, ["callee:00c5b8b0:8"]]
- 00592e00 bytes 08221b94
+ 00592e10 bytes a8221b94
- 00592e14 ["INT_ADD", "register:40f0:8", ["const:592e14:8", "const:4:8"]]
- 00592e14 ["CALL", null, ["callee:00c5b8c0:8"]]
+ 00592e24 ["INT_ADD", "register:40f0:8", ["const:592e24:8", "const:4:8"]]
+ 00592e24 ["CALL", null, ["callee:00c5b8c0:8"]]
- 00592e14 bytes 07221b94
+ 00592e24 bytes a7221b94
~~~


<a id="compare-5f261dd679715e21b75900e6c53b8d14"></a>

### [`00592e30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/00592e30.md) → [`00592e40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592e40.md) FUN_00592e40

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5b5a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b5a0.md) [`00c5b640`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b640.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5b830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b830.md) [`00c5b8d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b8d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00592e58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/00592e30.md#insn-00592e58) · [`00592e68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/00592e30.md#insn-00592e68) · [`00592e74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/00592e30.md#insn-00592e74)
- 新版 [`00592e68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592e40.md#insn-00592e68) · [`00592e78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592e40.md#insn-00592e78) · [`00592e84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592e40.md#insn-00592e84)

~~~diff
- 00592e58 ["INT_ADD", "register:40f0:8", ["const:592e58:8", "const:4:8"]]
- 00592e58 ["CALL", null, ["callee:00c5b830:8"]]
+ 00592e68 ["INT_ADD", "register:40f0:8", ["const:592e68:8", "const:4:8"]]
+ 00592e68 ["CALL", null, ["callee:00c5b830:8"]]
- 00592e58 bytes d2211b94
+ 00592e68 bytes 72221b94
- 00592e68 ["INT_ADD", "register:40f0:8", ["const:592e68:8", "const:4:8"]]
- 00592e68 ["CALL", null, ["callee:00c5b8d0:8"]]
+ 00592e78 ["INT_ADD", "register:40f0:8", ["const:592e78:8", "const:4:8"]]
+ 00592e78 ["CALL", null, ["callee:00c5b8d0:8"]]
- 00592e68 bytes f6211b94
+ 00592e78 bytes 96221b94
- 00592e74 ["INT_ADD", "register:40f0:8", ["const:592e74:8", "const:4:8"]]
- 00592e74 ["CALL", null, ["callee:00c5b830:8"]]
+ 00592e84 ["INT_ADD", "register:40f0:8", ["const:592e84:8", "const:4:8"]]
+ 00592e84 ["CALL", null, ["callee:00c5b830:8"]]
- 00592e74 bytes cb211b94
+ 00592e84 bytes 6b221b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-31ad89e0d4961245365cc661f19330ee"></a>

### [`00592ea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/00592ea0.md) → [`00592eb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592eb0.md) FUN_00592eb0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`005555e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00555/005555e8.md)
- 新版 呼出元 0件  · 呼出先 1件 [`005555f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/005555f8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00592eb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/00592ea0.md#insn-00592eb0)
- 新版 [`00592ec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592eb0.md#insn-00592ec0)

~~~diff
- 00592eb0 ["INT_ADD", "register:40f0:8", ["const:592eb0:8", "const:4:8"]]
- 00592eb0 ["CALL", null, ["callee:005555f8:8"]]
+ 00592ec0 ["INT_ADD", "register:40f0:8", ["const:592ec0:8", "const:4:8"]]
+ 00592ec0 ["CALL", null, ["callee:005555f8:8"]]
- 00592eb0 bytes ce09ff97
+ 00592ec0 bytes ce09ff97
~~~


<a id="compare-2596b85ef13e8749f70597b8b0e63e36"></a>

### [`00592fc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/00592fc4.md) → [`00592fd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592fd4.md) FUN_00592fd4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00592fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/00592fc4.md#insn-00592fe0) · [`00593000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/00592fc4.md#insn-00593000)
- 新版 [`00592ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592fd4.md#insn-00592ff0) · [`00593010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592fd4.md#insn-00593010)

~~~diff
- 00592fe0 ["INT_ADD", "register:40f0:8", ["const:592fe0:8", "const:4:8"]]
- 00592fe0 ["CALL", null, ["callee:00c55020:8"]]
+ 00592ff0 ["INT_ADD", "register:40f0:8", ["const:592ff0:8", "const:4:8"]]
+ 00592ff0 ["CALL", null, ["callee:00c55020:8"]]
- 00592fe0 bytes 6c071b94
+ 00592ff0 bytes 0c081b94
- 00593000 ["COPY", "register:0:8", ["register:4040:8"]]
- 00593000 ["INT_ADD", "register:40f0:8", ["const:593000:8", "const:4:8"]]
- 00593000 ["CALLIND", null, ["register:0:8"]]
+ 00593010 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00593010 ["INT_ADD", "register:40f0:8", ["const:593010:8", "const:4:8"]]
+ 00593010 ["CALLIND", null, ["register:0:8"]]
- 00593000 bytes 00013fd6
+ 00593010 bytes 00013fd6
~~~


<a id="compare-5efed03a4a0879f0f8afc8811b362880"></a>

### [`00593b24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00593/00593b24.md) → [`00593b34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/00593b34.md) FUN_00593b34

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005936e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00593/005936e0.md) · 呼出先 7件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`005928d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/005928d8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5b6a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b6a0.md)
- 新版 呼出元 1件 [`005936f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/005936f0.md) · 呼出先 7件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`005928e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/005928e8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5b930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b930.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00593b6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00593/00593b24.md#insn-00593b6c) · [`00593ba4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00593/00593b24.md#insn-00593ba4) · [`00593be0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00593/00593b24.md#insn-00593be0)
- 新版 [`00593b7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/00593b34.md#insn-00593b7c) · [`00593bb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/00593b34.md#insn-00593bb4) · [`00593bf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/00593b34.md#insn-00593bf0)

~~~diff
- 00593b6c ["INT_ADD", "register:40f0:8", ["const:593b6c:8", "const:4:8"]]
- 00593b6c ["CALL", null, ["callee:00c5b930:8"]]
+ 00593b7c ["INT_ADD", "register:40f0:8", ["const:593b7c:8", "const:4:8"]]
+ 00593b7c ["CALL", null, ["callee:00c5b930:8"]]
- 00593b6c bytes cd1e1b94
+ 00593b7c bytes 6d1f1b94
- 00593ba4 ["INT_ADD", "register:40f0:8", ["const:593ba4:8", "const:4:8"]]
- 00593ba4 ["CALL", null, ["callee:0043bf14:8"]]
+ 00593bb4 ["INT_ADD", "register:40f0:8", ["const:593bb4:8", "const:4:8"]]
+ 00593bb4 ["CALL", null, ["callee:0043bf14:8"]]
- 00593ba4 bytes d8a0fa97
+ 00593bb4 bytes d8a0fa97
- 00593be0 ["INT_ADD", "register:40f0:8", ["const:593be0:8", "const:4:8"]]
- 00593be0 ["CALL", null, ["callee:00c5b950:8"]]
+ 00593bf0 ["INT_ADD", "register:40f0:8", ["const:593bf0:8", "const:4:8"]]
+ 00593bf0 ["CALL", null, ["callee:00c5b950:8"]]
- 00593be0 bytes b81e1b94
+ 00593bf0 bytes 581f1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6f9cbf6d18f689994f5ec2f3ecba8d7f"></a>

### [`00593e08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00593/00593e08.md) → [`00593e18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/00593e18.md) FUN_00593e18

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b510`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b510.md) [`00c5b6f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b6f0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5b7a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b7a0.md) [`00c5b980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b980.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00593e6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00593/00593e08.md#insn-00593e6c)
- 新版 [`00593e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/00593e18.md#insn-00593e7c)

~~~diff
- 00593e6c ["INT_ADD", "register:40f0:8", ["const:593e6c:8", "const:4:8"]]
- 00593e6c ["CALL", null, ["callee:00c5b7a0:8"]]
+ 00593e7c ["INT_ADD", "register:40f0:8", ["const:593e7c:8", "const:4:8"]]
+ 00593e7c ["CALL", null, ["callee:00c5b7a0:8"]]
- 00593e6c bytes a91d1b94
+ 00593e7c bytes 491e1b94
~~~


<a id="compare-e5a03957151c9df54836b847dc986385"></a>

### [`00593e88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00593/00593e88.md) → [`00593e98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/00593e98.md) FUN_00593e98

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b510`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b510.md) [`00c5b700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b700.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5b7a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b7a0.md) [`00c5b990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b990.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00593ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00593/00593e88.md#insn-00593ef0)
- 新版 [`00593f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/00593e98.md#insn-00593f00)

~~~diff
- 00593ef0 ["INT_ADD", "register:40f0:8", ["const:593ef0:8", "const:4:8"]]
- 00593ef0 ["CALL", null, ["callee:00c5b7a0:8"]]
+ 00593f00 ["INT_ADD", "register:40f0:8", ["const:593f00:8", "const:4:8"]]
+ 00593f00 ["CALL", null, ["callee:00c5b7a0:8"]]
- 00593ef0 bytes 881d1b94
+ 00593f00 bytes 281e1b94
~~~


<a id="compare-3cf6ad0a7d47003c3955ef742f47cc42"></a>

### [`00593f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00593/00593f10.md) → [`00593f20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/00593f20.md) FUN_00593f20

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b510`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b510.md) [`00c5b710`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b710.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5b7a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b7a0.md) [`00c5b9a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b9a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00593f6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00593/00593f10.md#insn-00593f6c)
- 新版 [`00593f7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/00593f20.md#insn-00593f7c)

~~~diff
- 00593f6c ["INT_ADD", "register:40f0:8", ["const:593f6c:8", "const:4:8"]]
- 00593f6c ["CALL", null, ["callee:00c5b7a0:8"]]
+ 00593f7c ["INT_ADD", "register:40f0:8", ["const:593f7c:8", "const:4:8"]]
+ 00593f7c ["CALL", null, ["callee:00c5b7a0:8"]]
- 00593f6c bytes 691d1b94
+ 00593f7c bytes 091e1b94
~~~


<a id="compare-e0dcbf2d1f4591675cc594ab1f602123"></a>

### [`00593f88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00593/00593f88.md) → [`00593f98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/00593f98.md) FUN_00593f98

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b510`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b510.md) [`00c5b720`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b720.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5b7a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b7a0.md) [`00c5b9b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b9b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00593fe4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00593/00593f88.md#insn-00593fe4)
- 新版 [`00593ff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/00593f98.md#insn-00593ff4)

~~~diff
- 00593fe4 ["INT_ADD", "register:40f0:8", ["const:593fe4:8", "const:4:8"]]
- 00593fe4 ["CALL", null, ["callee:00c5b7a0:8"]]
+ 00593ff4 ["INT_ADD", "register:40f0:8", ["const:593ff4:8", "const:4:8"]]
+ 00593ff4 ["CALL", null, ["callee:00c5b7a0:8"]]
- 00593fe4 bytes 4b1d1b94
+ 00593ff4 bytes eb1d1b94
~~~


<a id="compare-be3047f91e8db7f360b3f62a2b2ab807"></a>

### [`005946a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00594/005946a0.md) → [`005946b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/005946b0.md) FUN_005946b0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`005946a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00594/005946a0.md) [`00594c40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00594/00594c40.md) · 呼出先 2件 [`005946a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00594/005946a0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`005946b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/005946b0.md) [`00594c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594c50.md) · 呼出先 2件 [`005946b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/005946b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005946c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00594/005946a0.md#insn-005946c0) · [`005946cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00594/005946a0.md#insn-005946cc)
- 新版 [`005946d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/005946b0.md#insn-005946d0) · [`005946dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/005946b0.md#insn-005946dc)

~~~diff
- 005946c0 ["INT_ADD", "register:40f0:8", ["const:5946c0:8", "const:4:8"]]
- 005946c0 ["CALL", null, ["local:b0:8"]]
+ 005946d0 ["INT_ADD", "register:40f0:8", ["const:5946d0:8", "const:4:8"]]
+ 005946d0 ["CALL", null, ["local:b0:8"]]
- 005946c0 bytes f8ffff97
+ 005946d0 bytes f8ffff97
- 005946cc ["INT_ADD", "register:40f0:8", ["const:5946cc:8", "const:4:8"]]
- 005946cc ["CALL", null, ["local:b0:8"]]
+ 005946dc ["INT_ADD", "register:40f0:8", ["const:5946dc:8", "const:4:8"]]
+ 005946dc ["CALL", null, ["local:b0:8"]]
- 005946cc bytes f5ffff97
+ 005946dc bytes f5ffff97
~~~


<a id="compare-52a7bb8e23839f7b1f4b5ac8459de1c4"></a>

### [`005946e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00594/005946e4.md) → [`005946f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/005946f4.md) FUN_005946f4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`005936e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00593/005936e0.md) [`00b08a58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b08/00b08a58.md) · 呼出先 5件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00594810`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00594/00594810.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 2件 [`005936f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/005936f0.md) [`00b08cdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b08/00b08cdc.md) · 呼出先 5件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00594820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594820.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0059471c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00594/005946e4.md#insn-0059471c) · [`0059473c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00594/005946e4.md#insn-0059473c) · [`00594770`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00594/005946e4.md#insn-00594770)
- 新版 [`0059472c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/005946f4.md#insn-0059472c) · [`0059474c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/005946f4.md#insn-0059474c) · [`00594780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/005946f4.md#insn-00594780)

~~~diff
- 0059471c ["INT_ADD", "register:40f0:8", ["const:59471c:8", "const:4:8"]]
- 0059471c ["CALL", null, ["callee:00594820:8"]]
+ 0059472c ["INT_ADD", "register:40f0:8", ["const:59472c:8", "const:4:8"]]
+ 0059472c ["CALL", null, ["callee:00594820:8"]]
- 0059471c bytes 3d000094
+ 0059472c bytes 3d000094
- 0059473c ["INT_ADD", "register:40f0:8", ["const:59473c:8", "const:4:8"]]
- 0059473c ["CALL", null, ["callee:00c591c0:8"]]
+ 0059474c ["INT_ADD", "register:40f0:8", ["const:59474c:8", "const:4:8"]]
+ 0059474c ["CALL", null, ["callee:00c591c0:8"]]
- 0059473c bytes fd111b94
+ 0059474c bytes 9d121b94
- 00594770 ["INT_ADD", "register:40f0:8", ["const:594770:8", "const:4:8"]]
- 00594770 ["CALL", null, ["callee:0043be90:8"]]
+ 00594780 ["INT_ADD", "register:40f0:8", ["const:594780:8", "const:4:8"]]
+ 00594780 ["CALL", null, ["callee:0043be90:8"]]
- 00594770 bytes c49dfa97
+ 00594780 bytes c49dfa97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-088970c4a5c8f8e1f81676519ac4f49c"></a>

### [`00594810`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00594/00594810.md) → [`00594820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594820.md) FUN_00594820

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005946e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00594/005946e4.md) · 呼出先 2件 [`0044b02c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0044b/0044b02c.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`005946f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/005946f4.md) · 呼出先 2件 [`0044b03c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044b03c.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00594898`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00594/00594810.md#insn-00594898) · [`005948ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00594/00594810.md#insn-005948ec) · [`00594988`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00594/00594810.md#insn-00594988)
- 新版 [`005948a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594820.md#insn-005948a8) · [`005948fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594820.md#insn-005948fc) · [`00594998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594820.md#insn-00594998)

~~~diff
- 00594898 ["INT_ADD", "register:40f0:8", ["const:594898:8", "const:4:8"]]
- 00594898 ["CALL", null, ["callee:00c59380:8"]]
+ 005948a8 ["INT_ADD", "register:40f0:8", ["const:5948a8:8", "const:4:8"]]
+ 005948a8 ["CALL", null, ["callee:00c59380:8"]]
- 00594898 bytes 16121b94
+ 005948a8 bytes b6121b94
- 005948ec ["INT_ADD", "register:40f0:8", ["const:5948ec:8", "const:4:8"]]
- 005948ec ["CALL", null, ["callee:00c59380:8"]]
+ 005948fc ["INT_ADD", "register:40f0:8", ["const:5948fc:8", "const:4:8"]]
+ 005948fc ["CALL", null, ["callee:00c59380:8"]]
- 005948ec bytes 01121b94
+ 005948fc bytes a1121b94
- 00594988 ["INT_ADD", "register:40f0:8", ["const:594988:8", "const:4:8"]]
- 00594988 ["CALL", null, ["callee:00c59380:8"]]
+ 00594998 ["INT_ADD", "register:40f0:8", ["const:594998:8", "const:4:8"]]
+ 00594998 ["CALL", null, ["callee:00c59380:8"]]
- 00594988 bytes da111b94
+ 00594998 bytes 7a121b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f35bbe0d127c132a268be5877856420a"></a>

### [`00594aac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00594/00594aac.md) → [`00594abc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594abc.md) FUN_00594abc

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00594ae4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00594/00594aac.md#insn-00594ae4)
- 新版 [`00594af4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594abc.md#insn-00594af4)

~~~diff
- 00594ae4 ["INT_ADD", "register:40f0:8", ["const:594ae4:8", "const:4:8"]]
- 00594ae4 ["CALL", null, ["callee:00c591e0:8"]]
+ 00594af4 ["INT_ADD", "register:40f0:8", ["const:594af4:8", "const:4:8"]]
+ 00594af4 ["CALL", null, ["callee:00c591e0:8"]]
- 00594ae4 bytes 1b111b94
+ 00594af4 bytes bb111b94
~~~


<a id="compare-0de353d8464c27d174e0c7af3a86a1bf"></a>

### [`00594afc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00594/00594afc.md) → [`00594b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594b0c.md) FUN_00594b0c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005936e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00593/005936e0.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`005936f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00593/005936f0.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00594b68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00594/00594afc.md#insn-00594b68) · [`00594bc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00594/00594afc.md#insn-00594bc4)
- 新版 [`00594b78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594b0c.md#insn-00594b78) · [`00594bd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594b0c.md#insn-00594bd4)

~~~diff
- 00594b68 ["INT_ADD", "register:40f0:8", ["const:594b68:8", "const:4:8"]]
- 00594b68 ["CALL", null, ["callee:00c59380:8"]]
+ 00594b78 ["INT_ADD", "register:40f0:8", ["const:594b78:8", "const:4:8"]]
+ 00594b78 ["CALL", null, ["callee:00c59380:8"]]
- 00594b68 bytes 62111b94
+ 00594b78 bytes 02121b94
- 00594bc4 ["INT_ADD", "register:40f0:8", ["const:594bc4:8", "const:4:8"]]
- 00594bc4 ["CALL", null, ["callee:00c59380:8"]]
+ 00594bd4 ["INT_ADD", "register:40f0:8", ["const:594bd4:8", "const:4:8"]]
+ 00594bd4 ["CALL", null, ["callee:00c59380:8"]]
- 00594bc4 bytes 4b111b94
+ 00594bd4 bytes eb111b94
~~~


<a id="compare-c9596d3a0852894b58a7ad6bb74db42a"></a>

### [`00595388`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00595/00595388.md) → [`00595398`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/00595398.md) FUN_00595398

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`0058904c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/0058904c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0058905c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/0058905c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005953bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00595/00595388.md#insn-005953bc) · [`005953f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00595/00595388.md#insn-005953f0)
- 新版 [`005953cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/00595398.md#insn-005953cc) · [`00595400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/00595398.md#insn-00595400)

~~~diff
- 005953bc ["COPY", "register:0:8", ["register:4048:8"]]
- 005953bc ["INT_ADD", "register:40f0:8", ["const:5953bc:8", "const:4:8"]]
- 005953bc ["CALLIND", null, ["register:0:8"]]
+ 005953cc ["COPY", "register:0:8", ["register:4048:8"]]
+ 005953cc ["INT_ADD", "register:40f0:8", ["const:5953cc:8", "const:4:8"]]
+ 005953cc ["CALLIND", null, ["register:0:8"]]
- 005953bc bytes 20013fd6
+ 005953cc bytes 20013fd6
- 005953f0 ["INT_ADD", "register:40f0:8", ["const:5953f0:8", "const:4:8"]]
- 005953f0 ["CALL", null, ["callee:0058905c:8"]]
+ 00595400 ["INT_ADD", "register:40f0:8", ["const:595400:8", "const:4:8"]]
+ 00595400 ["CALL", null, ["callee:0058905c:8"]]
- 005953f0 bytes 17cfff97
+ 00595400 bytes 17cfff97
~~~


<a id="compare-cbc361ee06689f2e2e6c182ca02881df"></a>

### [`005954f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00595/005954f0.md) → [`00595500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/00595500.md) FUN_00595500

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00594ecc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00594/00594ecc.md) · 呼出先 2件 [`0055f824`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055f/0055f824.md) [`0055f8a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055f/0055f8a0.md)
- 新版 呼出元 1件 [`00594edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594edc.md) · 呼出先 2件 [`0055f834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f834.md) [`0055f8b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f8b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00595508`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00595/005954f0.md#insn-00595508)
- 新版 [`00595518`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/00595500.md#insn-00595518)

~~~diff
- 00595508 ["INT_ADD", "register:40f0:8", ["const:595508:8", "const:4:8"]]
- 00595508 ["CALL", null, ["callee:0055f834:8"]]
+ 00595518 ["INT_ADD", "register:40f0:8", ["const:595518:8", "const:4:8"]]
+ 00595518 ["CALL", null, ["callee:0055f834:8"]]
- 00595508 bytes c728ff97
+ 00595518 bytes c728ff97
~~~


<a id="compare-3d4af09a758f4ff431f5e4d2f309c517"></a>

### [`00595530`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00595/00595530.md) → [`00595540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/00595540.md) FUN_00595540

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00594ecc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00594/00594ecc.md) · 呼出先 2件 [`0055f824`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055f/0055f824.md) [`0055f8c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055f/0055f8c8.md)
- 新版 呼出元 1件 [`00594edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594edc.md) · 呼出先 2件 [`0055f834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f834.md) [`0055f8d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f8d8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00595548`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00595/00595530.md#insn-00595548)
- 新版 [`00595558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/00595540.md#insn-00595558)

~~~diff
- 00595548 ["INT_ADD", "register:40f0:8", ["const:595548:8", "const:4:8"]]
- 00595548 ["CALL", null, ["callee:0055f834:8"]]
+ 00595558 ["INT_ADD", "register:40f0:8", ["const:595558:8", "const:4:8"]]
+ 00595558 ["CALL", null, ["callee:0055f834:8"]]
- 00595548 bytes b728ff97
+ 00595558 bytes b728ff97
~~~


<a id="compare-04d9fcdad2410f6d2010cfa18745cced"></a>

### [`00596534`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00596/00596534.md) → [`00596544`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00596/00596544.md) FUN_00596544

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0059607c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00596/0059607c.md) · 呼出先 2件 [`00597590`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597590.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`0059608c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00596/0059608c.md) · 呼出先 2件 [`005975a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005975a0.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005965b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00596/00596534.md#insn-005965b0) · [`0059660c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00596/00596534.md#insn-0059660c) · [`00596648`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00596/00596534.md#insn-00596648)
- 新版 [`005965c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00596/00596544.md#insn-005965c0) · [`0059661c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00596/00596544.md#insn-0059661c) · [`00596658`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00596/00596544.md#insn-00596658)

~~~diff
- 005965b0 ["INT_ADD", "register:40f0:8", ["const:5965b0:8", "const:4:8"]]
- 005965b0 ["CALL", null, ["callee:00c59380:8"]]
+ 005965c0 ["INT_ADD", "register:40f0:8", ["const:5965c0:8", "const:4:8"]]
+ 005965c0 ["CALL", null, ["callee:00c59380:8"]]
- 005965b0 bytes d00a1b94
+ 005965c0 bytes 700b1b94
- 0059660c ["INT_ADD", "register:40f0:8", ["const:59660c:8", "const:4:8"]]
- 0059660c ["CALL", null, ["callee:00c59380:8"]]
+ 0059661c ["INT_ADD", "register:40f0:8", ["const:59661c:8", "const:4:8"]]
+ 0059661c ["CALL", null, ["callee:00c59380:8"]]
- 0059660c bytes b90a1b94
+ 0059661c bytes 590b1b94
- 00596648 ["COPY", "register:0:8", ["register:4040:8"]]
- 00596648 ["INT_ADD", "register:40f0:8", ["const:596648:8", "const:4:8"]]
- 00596648 ["CALLIND", null, ["register:0:8"]]
+ 00596658 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00596658 ["INT_ADD", "register:40f0:8", ["const:596658:8", "const:4:8"]]
+ 00596658 ["CALLIND", null, ["register:0:8"]]
- 00596648 bytes 00013fd6
+ 00596658 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-00caa9b2a14b14cef8b9c56017d94611"></a>

### [`0059669c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00596/0059669c.md) → [`005966ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00596/005966ac.md) FUN_005966ac

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0059607c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00596/0059607c.md) · 呼出先 2件 [`005976cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/005976cc.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`0059608c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00596/0059608c.md) · 呼出先 2件 [`005976dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005976dc.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00596718`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00596/0059669c.md#insn-00596718) · [`00596774`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00596/0059669c.md#insn-00596774) · [`005967b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00596/0059669c.md#insn-005967b0)
- 新版 [`00596728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00596/005966ac.md#insn-00596728) · [`00596784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00596/005966ac.md#insn-00596784) · [`005967c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00596/005966ac.md#insn-005967c0)

~~~diff
- 00596718 ["INT_ADD", "register:40f0:8", ["const:596718:8", "const:4:8"]]
- 00596718 ["CALL", null, ["callee:00c59380:8"]]
+ 00596728 ["INT_ADD", "register:40f0:8", ["const:596728:8", "const:4:8"]]
+ 00596728 ["CALL", null, ["callee:00c59380:8"]]
- 00596718 bytes 760a1b94
+ 00596728 bytes 160b1b94
- 00596774 ["INT_ADD", "register:40f0:8", ["const:596774:8", "const:4:8"]]
- 00596774 ["CALL", null, ["callee:00c59380:8"]]
+ 00596784 ["INT_ADD", "register:40f0:8", ["const:596784:8", "const:4:8"]]
+ 00596784 ["CALL", null, ["callee:00c59380:8"]]
- 00596774 bytes 5f0a1b94
+ 00596784 bytes ff0a1b94
- 005967b0 ["COPY", "register:0:8", ["register:4040:8"]]
- 005967b0 ["INT_ADD", "register:40f0:8", ["const:5967b0:8", "const:4:8"]]
- 005967b0 ["CALLIND", null, ["register:0:8"]]
+ 005967c0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005967c0 ["INT_ADD", "register:40f0:8", ["const:5967c0:8", "const:4:8"]]
+ 005967c0 ["CALLIND", null, ["register:0:8"]]
- 005967b0 bytes 00013fd6
+ 005967c0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d116489aa12f07c9824abec894ee30f6"></a>

### [`0059717c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/0059717c.md) → [`0059718c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059718c.md) FUN_0059718c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0059737c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/0059737c.md) · 呼出先 5件 [`00550f04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00550/00550f04.md) [`00597070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597070.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`0059738c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059738c.md) · 呼出先 5件 [`00550f14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550f14.md) [`00597080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597080.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005971a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/0059717c.md#insn-005971a4) · [`005971bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/0059717c.md#insn-005971bc) · [`005971c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/0059717c.md#insn-005971c8)
- 新版 [`005971b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059718c.md#insn-005971b4) · [`005971cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059718c.md#insn-005971cc) · [`005971d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059718c.md#insn-005971d8)

~~~diff
- 005971a4 ["INT_ADD", "register:40f0:8", ["const:5971a4:8", "const:4:8"]]
- 005971a4 ["CALL", null, ["callee:00550f14:8"]]
+ 005971b4 ["INT_ADD", "register:40f0:8", ["const:5971b4:8", "const:4:8"]]
+ 005971b4 ["CALL", null, ["callee:00550f14:8"]]
- 005971a4 bytes 58e7fe97
+ 005971b4 bytes 58e7fe97
- 005971bc ["COPY", "register:0:8", ["register:4048:8"]]
- 005971bc ["INT_ADD", "register:40f0:8", ["const:5971bc:8", "const:4:8"]]
- 005971bc ["CALLIND", null, ["register:0:8"]]
+ 005971cc ["COPY", "register:0:8", ["register:4048:8"]]
+ 005971cc ["INT_ADD", "register:40f0:8", ["const:5971cc:8", "const:4:8"]]
+ 005971cc ["CALLIND", null, ["register:0:8"]]
- 005971bc bytes 20013fd6
+ 005971cc bytes 20013fd6
- 005971c8 ["INT_ADD", "register:40f0:8", ["const:5971c8:8", "const:4:8"]]
- 005971c8 ["CALL", null, ["callee:00597080:8"]]
+ 005971d8 ["INT_ADD", "register:40f0:8", ["const:5971d8:8", "const:4:8"]]
+ 005971d8 ["CALL", null, ["callee:00597080:8"]]
- 005971c8 bytes aaffff97
+ 005971d8 bytes aaffff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-134fd490978403926930ab53321ae0a3"></a>

### [`00597590`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597590.md) → [`005975a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005975a0.md) FUN_005975a0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00596534`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00596/00596534.md) · 呼出先 5件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`0045932c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/0045932c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00596544`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00596/00596544.md) · 呼出先 5件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0045933c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/0045933c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005975d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597590.md#insn-005975d0) · [`005975f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597590.md#insn-005975f0) · [`00597624`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597590.md#insn-00597624)
- 新版 [`005975e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005975a0.md#insn-005975e0) · [`00597600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005975a0.md#insn-00597600) · [`00597634`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005975a0.md#insn-00597634)

~~~diff
- 005975d0 ["INT_ADD", "register:40f0:8", ["const:5975d0:8", "const:4:8"]]
- 005975d0 ["CALL", null, ["callee:0045933c:8"]]
+ 005975e0 ["INT_ADD", "register:40f0:8", ["const:5975e0:8", "const:4:8"]]
+ 005975e0 ["CALL", null, ["callee:0045933c:8"]]
- 005975d0 bytes 5707fb97
+ 005975e0 bytes 5707fb97
- 005975f0 ["INT_ADD", "register:40f0:8", ["const:5975f0:8", "const:4:8"]]
- 005975f0 ["CALL", null, ["callee:00c591c0:8"]]
+ 00597600 ["INT_ADD", "register:40f0:8", ["const:597600:8", "const:4:8"]]
+ 00597600 ["CALL", null, ["callee:00c591c0:8"]]
- 005975f0 bytes 50061b94
+ 00597600 bytes f0061b94
- 00597624 ["INT_ADD", "register:40f0:8", ["const:597624:8", "const:4:8"]]
- 00597624 ["CALL", null, ["callee:0043be90:8"]]
+ 00597634 ["INT_ADD", "register:40f0:8", ["const:597634:8", "const:4:8"]]
+ 00597634 ["CALL", null, ["callee:0043be90:8"]]
- 00597624 bytes 1792fa97
+ 00597634 bytes 1792fa97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0ba171994c911c56a480c1775e622d4a"></a>

### [`005976cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/005976cc.md) → [`005976dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005976dc.md) FUN_005976dc

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0059669c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00596/0059669c.md) · 呼出先 5件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`0045932c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/0045932c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`005966ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00596/005966ac.md) · 呼出先 5件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0045933c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/0045933c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0059770c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/005976cc.md#insn-0059770c) · [`0059772c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/005976cc.md#insn-0059772c) · [`00597760`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/005976cc.md#insn-00597760)
- 新版 [`0059771c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005976dc.md#insn-0059771c) · [`0059773c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005976dc.md#insn-0059773c) · [`00597770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005976dc.md#insn-00597770)

~~~diff
- 0059770c ["INT_ADD", "register:40f0:8", ["const:59770c:8", "const:4:8"]]
- 0059770c ["CALL", null, ["callee:0045933c:8"]]
+ 0059771c ["INT_ADD", "register:40f0:8", ["const:59771c:8", "const:4:8"]]
+ 0059771c ["CALL", null, ["callee:0045933c:8"]]
- 0059770c bytes 0807fb97
+ 0059771c bytes 0807fb97
- 0059772c ["INT_ADD", "register:40f0:8", ["const:59772c:8", "const:4:8"]]
- 0059772c ["CALL", null, ["callee:00c591c0:8"]]
+ 0059773c ["INT_ADD", "register:40f0:8", ["const:59773c:8", "const:4:8"]]
+ 0059773c ["CALL", null, ["callee:00c591c0:8"]]
- 0059772c bytes 01061b94
+ 0059773c bytes a1061b94
- 00597760 ["INT_ADD", "register:40f0:8", ["const:597760:8", "const:4:8"]]
- 00597760 ["CALL", null, ["callee:0043be90:8"]]
+ 00597770 ["INT_ADD", "register:40f0:8", ["const:597770:8", "const:4:8"]]
+ 00597770 ["CALL", null, ["callee:0043be90:8"]]
- 00597760 bytes c891fa97
+ 00597770 bytes c891fa97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-966b85859e035b272277148550c03bb7"></a>

### [`00597808`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597808.md) → [`00597818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597818.md) FUN_00597818

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f40.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00597818`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597808.md#insn-00597818)
- 新版 [`00597828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597818.md#insn-00597828)

~~~diff
- 00597818 ["INT_ADD", "register:40f0:8", ["const:597818:8", "const:4:8"]]
- 00597818 ["CALL", null, ["callee:00c591d0:8"]]
+ 00597828 ["INT_ADD", "register:40f0:8", ["const:597828:8", "const:4:8"]]
+ 00597828 ["CALL", null, ["callee:00c591d0:8"]]
- 00597818 bytes ca051b94
+ 00597828 bytes 6a061b94
~~~


<a id="compare-0b6131433043dd0e2fe1403ca77a3889"></a>

### [`00597864`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597864.md) → [`00597874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597874.md) FUN_00597874

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 5件 [`005a17d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a1/005a17d0.md) [`00766690`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00766/00766690.md) [`0076757c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00767/0076757c.md) [`007992d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00799/007992d4.md) [`00b0fb0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b0f/00b0fb0c.md) · 呼出先 5件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`0059757c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/0059757c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 5件 [`005a17e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a17e0.md) [`0076669c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00766/0076669c.md) [`00767588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00767/00767588.md) [`0079930c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00799/0079930c.md) [`00b0fd90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b0f/00b0fd90.md) · 呼出先 5件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`0059758c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059758c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005978e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597864.md#insn-005978e4) · [`00597920`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597864.md#insn-00597920) · [`00597934`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597864.md#insn-00597934)
- 新版 [`005978f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597874.md#insn-005978f4) · [`00597930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597874.md#insn-00597930) · [`00597944`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597874.md#insn-00597944)

~~~diff
- 005978e4 ["INT_ADD", "register:40f0:8", ["const:5978e4:8", "const:4:8"]]
- 005978e4 ["CALL", null, ["callee:00c591c0:8"]]
+ 005978f4 ["INT_ADD", "register:40f0:8", ["const:5978f4:8", "const:4:8"]]
+ 005978f4 ["CALL", null, ["callee:00c591c0:8"]]
- 005978e4 bytes 93051b94
+ 005978f4 bytes 33061b94
- 00597920 ["INT_ADD", "register:40f0:8", ["const:597920:8", "const:4:8"]]
- 00597920 ["CALL", null, ["callee:00c59330:8"]]
+ 00597930 ["INT_ADD", "register:40f0:8", ["const:597930:8", "const:4:8"]]
+ 00597930 ["CALL", null, ["callee:00c59330:8"]]
- 00597920 bytes e0051b94
+ 00597930 bytes 80061b94
- 00597934 ["INT_ADD", "register:40f0:8", ["const:597934:8", "const:4:8"]]
- 00597934 ["CALL", null, ["callee:00c591e0:8"]]
+ 00597944 ["INT_ADD", "register:40f0:8", ["const:597944:8", "const:4:8"]]
+ 00597944 ["CALL", null, ["callee:00c591e0:8"]]
- 00597934 bytes 87051b94
+ 00597944 bytes 27061b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dbd2b62152373a9fcead02016d2866d6"></a>

### [`005979bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/005979bc.md) → [`005979cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005979cc.md) FUN_005979cc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 18件 [`0043fc7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043f/0043fc7c.md) [`00450d10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00450/00450d10.md) [`00452238`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00452/00452238.md) [`0047a128`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047a/0047a128.md) [`00574f04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574f04.md) · 呼出先 3件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59090`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59090.md) [`00c5b3c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b3c0.md)
- 新版 呼出元 18件 [`0043fc8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043f/0043fc8c.md) [`00450d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/00450d20.md) [`00452248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/00452248.md) [`0047a138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047a138.md) [`00574f14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574f14.md) · 呼出先 3件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59320.md) [`00c5b650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b650.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005979e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/005979bc.md#insn-005979e0) · [`00597a00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/005979bc.md#insn-00597a00) · [`00597a44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/005979bc.md#insn-00597a44)
- 新版 [`005979f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005979cc.md#insn-005979f0) · [`00597a10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005979cc.md#insn-00597a10) · [`00597a54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005979cc.md#insn-00597a54)

~~~diff
- 005979e0 ["INT_ADD", "register:40f0:8", ["const:5979e0:8", "const:4:8"]]
- 005979e0 ["CALL", null, ["callee:00c59320:8"]]
+ 005979f0 ["INT_ADD", "register:40f0:8", ["const:5979f0:8", "const:4:8"]]
+ 005979f0 ["CALL", null, ["callee:00c59320:8"]]
- 005979e0 bytes ac051b94
+ 005979f0 bytes 4c061b94
- 00597a00 ["INT_ADD", "register:40f0:8", ["const:597a00:8", "const:4:8"]]
- 00597a00 ["CALL", null, ["callee:00c5b650:8"]]
+ 00597a10 ["INT_ADD", "register:40f0:8", ["const:597a10:8", "const:4:8"]]
+ 00597a10 ["CALL", null, ["callee:00c5b650:8"]]
- 00597a00 bytes 700e1b94
+ 00597a10 bytes 100f1b94
- 00597a44 ["INT_ADD", "register:40f0:8", ["const:597a44:8", "const:4:8"]]
- 00597a44 ["CALL", null, ["callee:00c59210:8"]]
+ 00597a54 ["INT_ADD", "register:40f0:8", ["const:597a54:8", "const:4:8"]]
+ 00597a54 ["CALL", null, ["callee:00c59210:8"]]
- 00597a44 bytes 4f051b94
+ 00597a54 bytes ef051b94
~~~


<a id="compare-d6ace9709f772c6e2ba0da461d0d03ec"></a>

### [`00597a48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597a48.md) → [`00597a58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597a58.md) FUN_00597a58

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 17件 [`00571640`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571640.md) [`00579884`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00579/00579884.md) [`0062c4b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062c/0062c4b0.md) [`0069a90c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0069a/0069a90c.md) [`0075db64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0075d/0075db64.md) · 呼出先 3件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59a50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59a50.md) [`00c5b3c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b3c0.md)
- 新版 呼出元 17件 [`00571650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571650.md) [`00579894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00579/00579894.md) [`0062c4c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062c/0062c4c0.md) [`0069a91c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069a/0069a91c.md) [`0075db70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0075d/0075db70.md) · 呼出先 3件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59ce0.md) [`00c5b650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b650.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00597a88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597a48.md#insn-00597a88) · [`00597a90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597a48.md#insn-00597a90) · [`00597ad4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597a48.md#insn-00597ad4)
- 新版 [`00597a98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597a58.md#insn-00597a98) · [`00597aa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597a58.md#insn-00597aa0) · [`00597ae4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597a58.md#insn-00597ae4)

~~~diff
- 00597a88 ["INT_ADD", "register:40f0:8", ["const:597a88:8", "const:4:8"]]
- 00597a88 ["CALL", null, ["callee:00c59ce0:8"]]
+ 00597a98 ["INT_ADD", "register:40f0:8", ["const:597a98:8", "const:4:8"]]
+ 00597a98 ["CALL", null, ["callee:00c59ce0:8"]]
- 00597a88 bytes f2071b94
+ 00597a98 bytes 92081b94
- 00597a90 ["INT_ADD", "register:40f0:8", ["const:597a90:8", "const:4:8"]]
- 00597a90 ["CALL", null, ["callee:00c5b650:8"]]
+ 00597aa0 ["INT_ADD", "register:40f0:8", ["const:597aa0:8", "const:4:8"]]
+ 00597aa0 ["CALL", null, ["callee:00c5b650:8"]]
- 00597a90 bytes 4c0e1b94
+ 00597aa0 bytes ec0e1b94
- 00597ad4 ["INT_ADD", "register:40f0:8", ["const:597ad4:8", "const:4:8"]]
- 00597ad4 ["CALL", null, ["callee:00c59210:8"]]
+ 00597ae4 ["INT_ADD", "register:40f0:8", ["const:597ae4:8", "const:4:8"]]
+ 00597ae4 ["CALL", null, ["callee:00c59210:8"]]
- 00597ad4 bytes 2b051b94
+ 00597ae4 bytes cb051b94
~~~


<a id="compare-0ba8cd3dcb22222424506e9bbbdc5200"></a>

### [`00597ad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597ad8.md) → [`00597ae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597ae8.md) FUN_00597ae8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 20件 [`00480c5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480c5c.md) [`0062c4b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062c/0062c4b0.md) [`00637810`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00637/00637810.md) [`0069a90c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0069a/0069a90c.md) [`0075db64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0075d/0075db64.md) · 呼出先 1件 [`00c5b3d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b3d0.md)
- 新版 呼出元 20件 [`00480c6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480c6c.md) [`0062c4c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062c/0062c4c0.md) [`00637820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00637/00637820.md) [`0069a91c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069a/0069a91c.md) [`0075db70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0075d/0075db70.md) · 呼出先 1件 [`00c5b660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b660.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00597b08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597ad8.md#insn-00597b08)
- 新版 [`00597b18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597ae8.md#insn-00597b18)

~~~diff
- 00597b08 ["INT_ADD", "register:40f0:8", ["const:597b08:8", "const:4:8"]]
- 00597b08 ["CALL", null, ["callee:00c5b660:8"]]
+ 00597b18 ["INT_ADD", "register:40f0:8", ["const:597b18:8", "const:4:8"]]
+ 00597b18 ["CALL", null, ["callee:00c5b660:8"]]
- 00597b08 bytes 320e1b94
+ 00597b18 bytes d20e1b94
~~~


<a id="compare-62eac8172e236316c60a78e302288c3e"></a>

### [`00598168`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00598/00598168.md) → [`00598178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598178.md) FUN_00598178

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 5件 [`00476a28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00476/00476a28.md) [`0075e990`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0075e/0075e990.md) [`008d7ce0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008d7/008d7ce0.md) [`008e57f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008e5/008e57f8.md) [`00b30a9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b30/00b30a9c.md) · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b3d0.md) [`00c5b3e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b3e0.md)
- 新版 呼出元 5件 [`00476a38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00476/00476a38.md) [`0075e99c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0075e/0075e99c.md) [`008d8048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d8/008d8048.md) [`008e5b60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e5/008e5b60.md) [`00b30d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b30/00b30d20.md) · 呼出先 2件 [`00c5b660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b660.md) [`00c5b670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b670.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00598178`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00598/00598168.md#insn-00598178) · [`00598184`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00598/00598168.md#insn-00598184)
- 新版 [`00598188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598178.md#insn-00598188) · [`00598194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598178.md#insn-00598194)

~~~diff
- 00598178 ["INT_ADD", "register:40f0:8", ["const:598178:8", "const:4:8"]]
- 00598178 ["CALL", null, ["callee:00c5b660:8"]]
+ 00598188 ["INT_ADD", "register:40f0:8", ["const:598188:8", "const:4:8"]]
+ 00598188 ["CALL", null, ["callee:00c5b660:8"]]
- 00598178 bytes 960c1b94
+ 00598188 bytes 360d1b94
- 00598184 ["INT_ADD", "register:40f0:8", ["const:598184:8", "const:4:8"]]
- 00598184 ["CALL", null, ["callee:00c5b670:8"]]
+ 00598194 ["INT_ADD", "register:40f0:8", ["const:598194:8", "const:4:8"]]
+ 00598194 ["CALL", null, ["callee:00c5b670:8"]]
- 00598184 bytes 970c1b94
+ 00598194 bytes 370d1b94
~~~


<a id="compare-f8cc25ee0c310778aa7af2991cde756b"></a>

### [`005981a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00598/005981a8.md) → [`005981b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/005981b8.md) FUN_005981b8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 16件 [`00476a28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00476/00476a28.md) [`007a13d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a1/007a13d4.md) [`007a1544`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a1/007a1544.md) [`007ac08c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007ac/007ac08c.md) [`007acf48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007ac/007acf48.md) · 呼出先 3件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59090`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59090.md) [`00c5b3c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b3c0.md)
- 新版 呼出元 16件 [`00476a38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00476/00476a38.md) [`007a1514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1514.md) [`007a1684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1684.md) [`007ac1cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ac/007ac1cc.md) [`007ad088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ad/007ad088.md) · 呼出先 3件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59320.md) [`00c5b650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b650.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005981cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00598/005981a8.md#insn-005981cc) · [`005981ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00598/005981a8.md#insn-005981ec) · [`00598218`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00598/005981a8.md#insn-00598218)
- 新版 [`005981dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/005981b8.md#insn-005981dc) · [`005981fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/005981b8.md#insn-005981fc) · [`00598228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/005981b8.md#insn-00598228)

~~~diff
- 005981cc ["INT_ADD", "register:40f0:8", ["const:5981cc:8", "const:4:8"]]
- 005981cc ["CALL", null, ["callee:00c59320:8"]]
+ 005981dc ["INT_ADD", "register:40f0:8", ["const:5981dc:8", "const:4:8"]]
+ 005981dc ["CALL", null, ["callee:00c59320:8"]]
- 005981cc bytes b1031b94
+ 005981dc bytes 51041b94
- 005981ec ["INT_ADD", "register:40f0:8", ["const:5981ec:8", "const:4:8"]]
- 005981ec ["CALL", null, ["callee:00c5b650:8"]]
+ 005981fc ["INT_ADD", "register:40f0:8", ["const:5981fc:8", "const:4:8"]]
+ 005981fc ["CALL", null, ["callee:00c5b650:8"]]
- 005981ec bytes 750c1b94
+ 005981fc bytes 150d1b94
- 00598218 ["INT_ADD", "register:40f0:8", ["const:598218:8", "const:4:8"]]
- 00598218 ["CALL", null, ["callee:00c59210:8"]]
+ 00598228 ["INT_ADD", "register:40f0:8", ["const:598228:8", "const:4:8"]]
+ 00598228 ["CALL", null, ["callee:00c59210:8"]]
- 00598218 bytes 5a031b94
+ 00598228 bytes fa031b94
~~~


<a id="compare-0496025c320a77bd8aacebe3c8c8a044"></a>

### [`00599054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00599/00599054.md) → [`00599064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599064.md) FUN_00599064

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 17件 [`005b2214`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b2/005b2214.md) [`005b2b4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b2/005b2b4c.md) [`005b39e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b3/005b39e8.md) [`005b3f64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b3/005b3f64.md) [`005b4410`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b4/005b4410.md) · 呼出先 2件 [`0059a690`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059a/0059a690.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 17件 [`005b2224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2224.md) [`005b2b5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2b5c.md) [`005b39f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b39f8.md) [`005b3f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3f74.md) [`005b4420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b4420.md) · 呼出先 2件 [`0059a6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a6a0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00599090`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00599/00599054.md#insn-00599090) · [`005990bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00599/00599054.md#insn-005990bc) · [`005990cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00599/00599054.md#insn-005990cc)
- 新版 [`005990a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599064.md#insn-005990a0) · [`005990cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599064.md#insn-005990cc) · [`005990dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599064.md#insn-005990dc)

~~~diff
- 00599090 ["COPY", "register:0:8", ["register:4048:8"]]
- 00599090 ["INT_ADD", "register:40f0:8", ["const:599090:8", "const:4:8"]]
- 00599090 ["CALLIND", null, ["register:0:8"]]
+ 005990a0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005990a0 ["INT_ADD", "register:40f0:8", ["const:5990a0:8", "const:4:8"]]
+ 005990a0 ["CALLIND", null, ["register:0:8"]]
- 00599090 bytes 20013fd6
+ 005990a0 bytes 20013fd6
- 005990bc ["COPY", "register:0:8", ["register:4040:8"]]
- 005990bc ["INT_ADD", "register:40f0:8", ["const:5990bc:8", "const:4:8"]]
- 005990bc ["CALLIND", null, ["register:0:8"]]
+ 005990cc ["COPY", "register:0:8", ["register:4040:8"]]
+ 005990cc ["INT_ADD", "register:40f0:8", ["const:5990cc:8", "const:4:8"]]
+ 005990cc ["CALLIND", null, ["register:0:8"]]
- 005990bc bytes 00013fd6
+ 005990cc bytes 00013fd6
- 005990cc ["INT_ADD", "register:40f0:8", ["const:5990cc:8", "const:4:8"]]
- 005990cc ["CALL", null, ["callee:0059a6a0:8"]]
+ 005990dc ["INT_ADD", "register:40f0:8", ["const:5990dc:8", "const:4:8"]]
+ 005990dc ["CALL", null, ["callee:0059a6a0:8"]]
- 005990cc bytes 71050094
+ 005990dc bytes 71050094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bb7afe1e0182a6d5cf4e15b82487c23d"></a>

### [`0059952c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00599/0059952c.md) → [`0059953c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/0059953c.md) FUN_0059953c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`005adbd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005adbd0.md) [`005aecd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ae/005aecd4.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 2件 [`005adbe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005adbe0.md) [`005aece4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aece4.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00599548`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00599/0059952c.md#insn-00599548) · [`00599568`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00599/0059952c.md#insn-00599568)
- 新版 [`00599558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/0059953c.md#insn-00599558) · [`00599578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/0059953c.md#insn-00599578)

~~~diff
- 00599548 ["INT_ADD", "register:40f0:8", ["const:599548:8", "const:4:8"]]
- 00599548 ["CALL", null, ["callee:00c55020:8"]]
+ 00599558 ["INT_ADD", "register:40f0:8", ["const:599558:8", "const:4:8"]]
+ 00599558 ["CALL", null, ["callee:00c55020:8"]]
- 00599548 bytes 12ee1a94
+ 00599558 bytes b2ee1a94
- 00599568 ["COPY", "register:0:8", ["register:4040:8"]]
- 00599568 ["INT_ADD", "register:40f0:8", ["const:599568:8", "const:4:8"]]
- 00599568 ["CALLIND", null, ["register:0:8"]]
+ 00599578 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00599578 ["INT_ADD", "register:40f0:8", ["const:599578:8", "const:4:8"]]
+ 00599578 ["CALLIND", null, ["register:0:8"]]
- 00599568 bytes 00013fd6
+ 00599578 bytes 00013fd6
~~~


<a id="compare-16ae4a945f5c238a7b60c5d845d8aa6b"></a>

### [`0059957c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00599/0059957c.md) → [`0059958c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/0059958c.md) FUN_0059958c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00599120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00599/00599120.md) · 呼出先 2件 [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00599130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599130.md) · 呼出先 2件 [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00599598`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00599/0059957c.md#insn-00599598)
- 新版 [`005995a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/0059958c.md#insn-005995a8)

~~~diff
- 00599598 ["INT_ADD", "register:40f0:8", ["const:599598:8", "const:4:8"]]
- 00599598 ["CALL", null, ["callee:00c591e0:8"]]
+ 005995a8 ["INT_ADD", "register:40f0:8", ["const:5995a8:8", "const:4:8"]]
+ 005995a8 ["CALL", null, ["callee:00c591e0:8"]]
- 00599598 bytes 6efe1a94
+ 005995a8 bytes 0eff1a94
~~~


<a id="compare-ac1c1281e6342cfa47f696c960f94821"></a>

### [`005999b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00599/005999b0.md) → [`005999c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/005999c0.md) FUN_005999c0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005999cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00599/005999b0.md#insn-005999cc) · [`005999e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00599/005999b0.md#insn-005999e0) · [`00599a00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00599/005999b0.md#insn-00599a00)
- 新版 [`005999dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/005999c0.md#insn-005999dc) · [`005999f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/005999c0.md#insn-005999f0) · [`00599a10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/005999c0.md#insn-00599a10)

~~~diff
- 005999cc ["INT_ADD", "register:40f0:8", ["const:5999cc:8", "const:4:8"]]
- 005999cc ["CALL", null, ["callee:00c591e0:8"]]
+ 005999dc ["INT_ADD", "register:40f0:8", ["const:5999dc:8", "const:4:8"]]
+ 005999dc ["CALL", null, ["callee:00c591e0:8"]]
- 005999cc bytes 61fd1a94
+ 005999dc bytes 01fe1a94
- 005999e0 ["INT_ADD", "register:40f0:8", ["const:5999e0:8", "const:4:8"]]
- 005999e0 ["CALL", null, ["callee:00c55020:8"]]
+ 005999f0 ["INT_ADD", "register:40f0:8", ["const:5999f0:8", "const:4:8"]]
+ 005999f0 ["CALL", null, ["callee:00c55020:8"]]
- 005999e0 bytes ecec1a94
+ 005999f0 bytes 8ced1a94
- 00599a00 ["COPY", "register:0:8", ["register:4040:8"]]
- 00599a00 ["INT_ADD", "register:40f0:8", ["const:599a00:8", "const:4:8"]]
- 00599a00 ["CALLIND", null, ["register:0:8"]]
+ 00599a10 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00599a10 ["INT_ADD", "register:40f0:8", ["const:599a10:8", "const:4:8"]]
+ 00599a10 ["CALLIND", null, ["register:0:8"]]
- 00599a00 bytes 00013fd6
+ 00599a10 bytes 00013fd6
~~~


<a id="compare-71cf6773238471e589b1b7e4780810c0"></a>

### [`00599d84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00599/00599d84.md) → [`00599d94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599d94.md) FUN_00599d94

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00599da0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00599/00599d84.md#insn-00599da0) · [`00599dc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00599/00599d84.md#insn-00599dc0)
- 新版 [`00599db0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599d94.md#insn-00599db0) · [`00599dd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599d94.md#insn-00599dd0)

~~~diff
- 00599da0 ["INT_ADD", "register:40f0:8", ["const:599da0:8", "const:4:8"]]
- 00599da0 ["CALL", null, ["callee:00c55020:8"]]
+ 00599db0 ["INT_ADD", "register:40f0:8", ["const:599db0:8", "const:4:8"]]
+ 00599db0 ["CALL", null, ["callee:00c55020:8"]]
- 00599da0 bytes fceb1a94
+ 00599db0 bytes 9cec1a94
- 00599dc0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00599dc0 ["INT_ADD", "register:40f0:8", ["const:599dc0:8", "const:4:8"]]
- 00599dc0 ["CALLIND", null, ["register:0:8"]]
+ 00599dd0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00599dd0 ["INT_ADD", "register:40f0:8", ["const:599dd0:8", "const:4:8"]]
+ 00599dd0 ["CALLIND", null, ["register:0:8"]]
- 00599dc0 bytes 00013fd6
+ 00599dd0 bytes 00013fd6
~~~


<a id="compare-10a35975aaeec722586bdbd701460c55"></a>

### [`00599fd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00599/00599fd0.md) → [`00599fe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599fe0.md) FUN_00599fe0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`0059aa68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059a/0059aa68.md) [`0059b178`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059b/0059b178.md) · 呼出先 4件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 2件 [`0059aa78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059aa78.md) [`0059b188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b188.md) · 呼出先 4件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0059a008`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00599/00599fd0.md#insn-0059a008) · [`0059a028`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00599/00599fd0.md#insn-0059a028) · [`0059a040`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00599/00599fd0.md#insn-0059a040)
- 新版 [`0059a018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599fe0.md#insn-0059a018) · [`0059a038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599fe0.md#insn-0059a038) · [`0059a050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599fe0.md#insn-0059a050)

~~~diff
- 0059a008 ["COPY", "register:0:8", ["register:4048:8"]]
- 0059a008 ["INT_ADD", "register:40f0:8", ["const:59a008:8", "const:4:8"]]
- 0059a008 ["CALLIND", null, ["register:0:8"]]
+ 0059a018 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0059a018 ["INT_ADD", "register:40f0:8", ["const:59a018:8", "const:4:8"]]
+ 0059a018 ["CALLIND", null, ["register:0:8"]]
- 0059a008 bytes 20013fd6
+ 0059a018 bytes 20013fd6
- 0059a028 ["COPY", "register:0:8", ["register:4048:8"]]
- 0059a028 ["INT_ADD", "register:40f0:8", ["const:59a028:8", "const:4:8"]]
- 0059a028 ["CALLIND", null, ["register:0:8"]]
+ 0059a038 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0059a038 ["INT_ADD", "register:40f0:8", ["const:59a038:8", "const:4:8"]]
+ 0059a038 ["CALLIND", null, ["register:0:8"]]
- 0059a028 bytes 20013fd6
+ 0059a038 bytes 20013fd6
- 0059a040 ["COPY", "register:0:8", ["register:4040:8"]]
- 0059a040 ["INT_ADD", "register:40f0:8", ["const:59a040:8", "const:4:8"]]
- 0059a040 ["CALLIND", null, ["register:0:8"]]
+ 0059a050 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0059a050 ["INT_ADD", "register:40f0:8", ["const:59a050:8", "const:4:8"]]
+ 0059a050 ["CALLIND", null, ["register:0:8"]]
- 0059a040 bytes 00013fd6
+ 0059a050 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7c974edd68e1ddaca0b07e43e184344f"></a>

### [`0059a114`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059a/0059a114.md) → [`0059a124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a124.md) FUN_0059a124

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`005adbd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005adbd0.md) [`005aecd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ae/005aecd4.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 2件 [`005adbe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005adbe0.md) [`005aece4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aece4.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0059a130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059a/0059a114.md#insn-0059a130) · [`0059a150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059a/0059a114.md#insn-0059a150)
- 新版 [`0059a140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a124.md#insn-0059a140) · [`0059a160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a124.md#insn-0059a160)

~~~diff
- 0059a130 ["INT_ADD", "register:40f0:8", ["const:59a130:8", "const:4:8"]]
- 0059a130 ["CALL", null, ["callee:00c55020:8"]]
+ 0059a140 ["INT_ADD", "register:40f0:8", ["const:59a140:8", "const:4:8"]]
+ 0059a140 ["CALL", null, ["callee:00c55020:8"]]
- 0059a130 bytes 18eb1a94
+ 0059a140 bytes b8eb1a94
- 0059a150 ["COPY", "register:0:8", ["register:4040:8"]]
- 0059a150 ["INT_ADD", "register:40f0:8", ["const:59a150:8", "const:4:8"]]
- 0059a150 ["CALLIND", null, ["register:0:8"]]
+ 0059a160 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0059a160 ["INT_ADD", "register:40f0:8", ["const:59a160:8", "const:4:8"]]
+ 0059a160 ["CALLIND", null, ["register:0:8"]]
- 0059a150 bytes 00013fd6
+ 0059a160 bytes 00013fd6
~~~


<a id="compare-3a50715cd9cdd6d1a18bf3528e4db1e3"></a>

### [`0059a164`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059a/0059a164.md) → [`0059a174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a174.md) FUN_0059a174

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`005adbd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005adbd0.md) [`005aecd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ae/005aecd4.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 2件 [`005adbe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005adbe0.md) [`005aece4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aece4.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0059a180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059a/0059a164.md#insn-0059a180) · [`0059a1a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059a/0059a164.md#insn-0059a1a0)
- 新版 [`0059a190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a174.md#insn-0059a190) · [`0059a1b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a174.md#insn-0059a1b0)

~~~diff
- 0059a180 ["INT_ADD", "register:40f0:8", ["const:59a180:8", "const:4:8"]]
- 0059a180 ["CALL", null, ["callee:00c55020:8"]]
+ 0059a190 ["INT_ADD", "register:40f0:8", ["const:59a190:8", "const:4:8"]]
+ 0059a190 ["CALL", null, ["callee:00c55020:8"]]
- 0059a180 bytes 04eb1a94
+ 0059a190 bytes a4eb1a94
- 0059a1a0 ["COPY", "register:0:8", ["register:4040:8"]]
- 0059a1a0 ["INT_ADD", "register:40f0:8", ["const:59a1a0:8", "const:4:8"]]
- 0059a1a0 ["CALLIND", null, ["register:0:8"]]
+ 0059a1b0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0059a1b0 ["INT_ADD", "register:40f0:8", ["const:59a1b0:8", "const:4:8"]]
+ 0059a1b0 ["CALLIND", null, ["register:0:8"]]
- 0059a1a0 bytes 00013fd6
+ 0059a1b0 bytes 00013fd6
~~~


<a id="compare-7a472a802a4087bd6f8d177ae265b9b5"></a>

### [`0059a298`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059a/0059a298.md) → [`0059a2a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a2a8.md) FUN_0059a2a8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0059a1b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059a/0059a1b4.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0059a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a1c4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0059a2a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059a/0059a298.md#insn-0059a2a8)
- 新版 [`0059a2b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a2a8.md#insn-0059a2b8)

~~~diff
- 0059a2a8 ["INT_ADD", "register:40f0:8", ["const:59a2a8:8", "const:4:8"]]
- 0059a2a8 ["CALL", null, ["callee:0059a1c4:8"]]
+ 0059a2b8 ["INT_ADD", "register:40f0:8", ["const:59a2b8:8", "const:4:8"]]
+ 0059a2b8 ["CALL", null, ["callee:0059a1c4:8"]]
- 0059a2a8 bytes c3ffff97
+ 0059a2b8 bytes c3ffff97
~~~


<a id="compare-cfca0ec58a38c705c4d295ba5e0fafe2"></a>

### [`0059a490`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059a/0059a490.md) → [`0059a4a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a4a0.md) FUN_0059a4a0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0059a4cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059a/0059a490.md#insn-0059a4cc)
- 新版 [`0059a4dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a4a0.md#insn-0059a4dc)

~~~diff
- 0059a4cc ["COPY", "register:0:8", ["register:4040:8"]]
- 0059a4cc ["INT_ADD", "register:40f0:8", ["const:59a4cc:8", "const:4:8"]]
- 0059a4cc ["CALLIND", null, ["register:0:8"]]
+ 0059a4dc ["COPY", "register:0:8", ["register:4040:8"]]
+ 0059a4dc ["INT_ADD", "register:40f0:8", ["const:59a4dc:8", "const:4:8"]]
+ 0059a4dc ["CALLIND", null, ["register:0:8"]]
- 0059a4cc bytes 00013fd6
+ 0059a4dc bytes 00013fd6
~~~


<a id="compare-6b763e38dcb365561d136a8a57a160d6"></a>

### [`0059a4e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059a/0059a4e0.md) → [`0059a4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a4f0.md) FUN_0059a4f0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0059a4fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059a/0059a4e0.md#insn-0059a4fc)
- 新版 [`0059a50c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a4f0.md#insn-0059a50c)

~~~diff
- 0059a4fc ["INT_ADD", "register:40f0:8", ["const:59a4fc:8", "const:4:8"]]
- 0059a4fc ["CALL", null, ["callee:0045a0e4:8"]]
+ 0059a50c ["INT_ADD", "register:40f0:8", ["const:59a50c:8", "const:4:8"]]
+ 0059a50c ["CALL", null, ["callee:0045a0e4:8"]]
- 0059a4fc bytes f6fefa97
+ 0059a50c bytes f6fefa97
~~~


<a id="compare-389b63e9b7535fb4e7768f0cc25e98a1"></a>

### [`0059a528`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059a/0059a528.md) → [`0059a538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a538.md) FUN_0059a538

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00598e9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00598/00598e9c.md) · 呼出先 1件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00598eac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598eac.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0059a594`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059a/0059a528.md#insn-0059a594) · [`0059a5a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059a/0059a528.md#insn-0059a5a4) · [`0059a5c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059a/0059a528.md#insn-0059a5c4)
- 新版 [`0059a5a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a538.md#insn-0059a5a4) · [`0059a5b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a538.md#insn-0059a5b4) · [`0059a5d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a538.md#insn-0059a5d4)

~~~diff
- 0059a594 ["COPY", "register:0:8", ["register:4040:8"]]
- 0059a594 ["INT_ADD", "register:40f0:8", ["const:59a594:8", "const:4:8"]]
- 0059a594 ["CALLIND", null, ["register:0:8"]]
+ 0059a5a4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0059a5a4 ["INT_ADD", "register:40f0:8", ["const:59a5a4:8", "const:4:8"]]
+ 0059a5a4 ["CALLIND", null, ["register:0:8"]]
- 0059a594 bytes 00013fd6
+ 0059a5a4 bytes 00013fd6
- 0059a5a4 ["COPY", "register:0:8", ["register:4040:8"]]
- 0059a5a4 ["INT_ADD", "register:40f0:8", ["const:59a5a4:8", "const:4:8"]]
- 0059a5a4 ["CALLIND", null, ["register:0:8"]]
+ 0059a5b4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0059a5b4 ["INT_ADD", "register:40f0:8", ["const:59a5b4:8", "const:4:8"]]
+ 0059a5b4 ["CALLIND", null, ["register:0:8"]]
- 0059a5a4 bytes 00013fd6
+ 0059a5b4 bytes 00013fd6
- 0059a5c4 ["COPY", "register:0:8", ["register:4040:8"]]
- 0059a5c4 ["INT_ADD", "register:40f0:8", ["const:59a5c4:8", "const:4:8"]]
- 0059a5c4 ["CALLIND", null, ["register:0:8"]]
+ 0059a5d4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0059a5d4 ["INT_ADD", "register:40f0:8", ["const:59a5d4:8", "const:4:8"]]
+ 0059a5d4 ["CALLIND", null, ["register:0:8"]]
- 0059a5c4 bytes 00013fd6
+ 0059a5d4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fc2676ad7b190f62231accd14350f642"></a>

### [`0059a690`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059a/0059a690.md) → [`0059a6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a6a0.md) FUN_0059a6a0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00599054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00599/00599054.md) · 呼出先 1件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00599064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599064.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0059a6fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059a/0059a690.md#insn-0059a6fc) · [`0059a70c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059a/0059a690.md#insn-0059a70c) · [`0059a72c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059a/0059a690.md#insn-0059a72c)
- 新版 [`0059a70c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a6a0.md#insn-0059a70c) · [`0059a71c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a6a0.md#insn-0059a71c) · [`0059a73c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a6a0.md#insn-0059a73c)

~~~diff
- 0059a6fc ["COPY", "register:0:8", ["register:4040:8"]]
- 0059a6fc ["INT_ADD", "register:40f0:8", ["const:59a6fc:8", "const:4:8"]]
- 0059a6fc ["CALLIND", null, ["register:0:8"]]
+ 0059a70c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0059a70c ["INT_ADD", "register:40f0:8", ["const:59a70c:8", "const:4:8"]]
+ 0059a70c ["CALLIND", null, ["register:0:8"]]
- 0059a6fc bytes 00013fd6
+ 0059a70c bytes 00013fd6
- 0059a70c ["COPY", "register:0:8", ["register:4040:8"]]
- 0059a70c ["INT_ADD", "register:40f0:8", ["const:59a70c:8", "const:4:8"]]
- 0059a70c ["CALLIND", null, ["register:0:8"]]
+ 0059a71c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0059a71c ["INT_ADD", "register:40f0:8", ["const:59a71c:8", "const:4:8"]]
+ 0059a71c ["CALLIND", null, ["register:0:8"]]
- 0059a70c bytes 00013fd6
+ 0059a71c bytes 00013fd6
- 0059a72c ["COPY", "register:0:8", ["register:4040:8"]]
- 0059a72c ["INT_ADD", "register:40f0:8", ["const:59a72c:8", "const:4:8"]]
- 0059a72c ["CALLIND", null, ["register:0:8"]]
+ 0059a73c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0059a73c ["INT_ADD", "register:40f0:8", ["const:59a73c:8", "const:4:8"]]
+ 0059a73c ["CALLIND", null, ["register:0:8"]]
- 0059a72c bytes 00013fd6
+ 0059a73c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1f56546730831b2bbd83a34cdf7594bf"></a>

### [`0059a9ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059a/0059a9ec.md) → [`0059a9fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a9fc.md) FUN_0059a9fc

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0059aa08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059a/0059a9ec.md#insn-0059aa08)
- 新版 [`0059aa18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a9fc.md#insn-0059aa18)

~~~diff
- 0059aa08 ["INT_ADD", "register:40f0:8", ["const:59aa08:8", "const:4:8"]]
- 0059aa08 ["CALL", null, ["callee:00c591e0:8"]]
+ 0059aa18 ["INT_ADD", "register:40f0:8", ["const:59aa18:8", "const:4:8"]]
+ 0059aa18 ["CALL", null, ["callee:00c591e0:8"]]
- 0059aa08 bytes 52f91a94
+ 0059aa18 bytes f2f91a94
~~~


<a id="compare-420dc7888811a9faf703263226a02f0d"></a>

### [`0059aa2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059a/0059aa2c.md) → [`0059aa3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059aa3c.md) FUN_0059aa3c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00599120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00599/00599120.md) · 呼出先 2件 [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00599130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599130.md) · 呼出先 2件 [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0059aa48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059a/0059aa2c.md#insn-0059aa48) · [`0059aa54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059a/0059aa2c.md#insn-0059aa54)
- 新版 [`0059aa58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059aa3c.md#insn-0059aa58) · [`0059aa64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059aa3c.md#insn-0059aa64)

~~~diff
- 0059aa48 ["INT_ADD", "register:40f0:8", ["const:59aa48:8", "const:4:8"]]
- 0059aa48 ["CALL", null, ["callee:00c591e0:8"]]
+ 0059aa58 ["INT_ADD", "register:40f0:8", ["const:59aa58:8", "const:4:8"]]
+ 0059aa58 ["CALL", null, ["callee:00c591e0:8"]]
- 0059aa48 bytes 42f91a94
+ 0059aa58 bytes e2f91a94
- 0059aa54 ["INT_ADD", "register:40f0:8", ["const:59aa54:8", "const:4:8"]]
- 0059aa54 ["CALL", null, ["callee:00c591b0:8"]]
+ 0059aa64 ["INT_ADD", "register:40f0:8", ["const:59aa64:8", "const:4:8"]]
+ 0059aa64 ["CALL", null, ["callee:00c591b0:8"]]
- 0059aa54 bytes 33f91a94
+ 0059aa64 bytes d3f91a94
~~~


<a id="compare-d6afbd3a9520761f2c2d8223407d93f9"></a>

### [`0059aa68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059a/0059aa68.md) → [`0059aa78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059aa78.md) FUN_0059aa78

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 12件 [`0059728c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/0059728c.md) [`00599a14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00599/00599a14.md) [`00599dd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00599/00599dd4.md) [`00599fd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00599/00599fd0.md) [`00796258`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00796/00796258.md)
- 新版 呼出元 0件  · 呼出先 12件 [`0059729c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059729c.md) [`00599a24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599a24.md) [`00599de4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599de4.md) [`00599fe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599fe0.md) [`00796264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/00796264.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0059aaa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059a/0059aa68.md#insn-0059aaa8) · [`0059aad0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059a/0059aa68.md#insn-0059aad0) · [`0059aae8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059a/0059aa68.md#insn-0059aae8)
- 新版 [`0059aab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059aa78.md#insn-0059aab8) · [`0059aae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059aa78.md#insn-0059aae0) · [`0059aaf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059aa78.md#insn-0059aaf8)

~~~diff
- 0059aaa8 ["INT_ADD", "register:40f0:8", ["const:59aaa8:8", "const:4:8"]]
- 0059aaa8 ["CALL", null, ["callee:00c59820:8"]]
+ 0059aab8 ["INT_ADD", "register:40f0:8", ["const:59aab8:8", "const:4:8"]]
+ 0059aab8 ["CALL", null, ["callee:00c59820:8"]]
- 0059aaa8 bytes bafa1a94
+ 0059aab8 bytes 5afb1a94
- 0059aad0 ["COPY", "register:0:8", ["register:4040:8"]]
- 0059aad0 ["INT_ADD", "register:40f0:8", ["const:59aad0:8", "const:4:8"]]
- 0059aad0 ["CALLIND", null, ["register:0:8"]]
+ 0059aae0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0059aae0 ["INT_ADD", "register:40f0:8", ["const:59aae0:8", "const:4:8"]]
+ 0059aae0 ["CALLIND", null, ["register:0:8"]]
- 0059aad0 bytes 00013fd6
+ 0059aae0 bytes 00013fd6
- 0059aae8 ["COPY", "register:0:8", ["register:4048:8"]]
- 0059aae8 ["INT_ADD", "register:40f0:8", ["const:59aae8:8", "const:4:8"]]
- 0059aae8 ["CALLIND", null, ["register:0:8"]]
+ 0059aaf8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0059aaf8 ["INT_ADD", "register:40f0:8", ["const:59aaf8:8", "const:4:8"]]
+ 0059aaf8 ["CALLIND", null, ["register:0:8"]]
- 0059aae8 bytes 20013fd6
+ 0059aaf8 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-67bd6d03001937cb61fba6323f437e8b"></a>

### [`0059b0b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059b/0059b0b4.md) → [`0059b0c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b0c4.md) FUN_0059b0c4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0059b0d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059b/0059b0b4.md#insn-0059b0d0) · [`0059b0e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059b/0059b0b4.md#insn-0059b0e4) · [`0059b104`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059b/0059b0b4.md#insn-0059b104)
- 新版 [`0059b0e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b0c4.md#insn-0059b0e0) · [`0059b0f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b0c4.md#insn-0059b0f4) · [`0059b114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b0c4.md#insn-0059b114)

~~~diff
- 0059b0d0 ["INT_ADD", "register:40f0:8", ["const:59b0d0:8", "const:4:8"]]
- 0059b0d0 ["CALL", null, ["callee:00c591e0:8"]]
+ 0059b0e0 ["INT_ADD", "register:40f0:8", ["const:59b0e0:8", "const:4:8"]]
+ 0059b0e0 ["CALL", null, ["callee:00c591e0:8"]]
- 0059b0d0 bytes a0f71a94
+ 0059b0e0 bytes 40f81a94
- 0059b0e4 ["INT_ADD", "register:40f0:8", ["const:59b0e4:8", "const:4:8"]]
- 0059b0e4 ["CALL", null, ["callee:00c55020:8"]]
+ 0059b0f4 ["INT_ADD", "register:40f0:8", ["const:59b0f4:8", "const:4:8"]]
+ 0059b0f4 ["CALL", null, ["callee:00c55020:8"]]
- 0059b0e4 bytes 2be71a94
+ 0059b0f4 bytes cbe71a94
- 0059b104 ["COPY", "register:0:8", ["register:4040:8"]]
- 0059b104 ["INT_ADD", "register:40f0:8", ["const:59b104:8", "const:4:8"]]
- 0059b104 ["CALLIND", null, ["register:0:8"]]
+ 0059b114 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0059b114 ["INT_ADD", "register:40f0:8", ["const:59b114:8", "const:4:8"]]
+ 0059b114 ["CALLIND", null, ["register:0:8"]]
- 0059b104 bytes 00013fd6
+ 0059b114 bytes 00013fd6
~~~


